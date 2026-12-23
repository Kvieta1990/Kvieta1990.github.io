/*
 * soccer-scores.js — latest results for a few followed clubs, shown in the
 * navbar on both sides of the centred avatar.
 *
 * Data: ESPN's public site API (CORS-open, no key). For every club we query
 * its domestic league, domestic cups and UEFA competitions, take every match
 * that is finished or in progress, de-duplicate (a Clásico is one match), and
 * keep the 4 most recent. They are laid out 2 | avatar | 2, newest first:
 *     [1]          [3]
 *     [2]  (icon)  [4]
 * Results are cached in localStorage so the ~25 requests run at most once per
 * CACHE_MS (or LIVE_CACHE_MS while a match is being played).
 *
 * The block is mirrored around the page centre. If either column would touch
 * the site title or the nav links (narrow windows), both columns are hidden,
 * so the layout never becomes lopsided.
 */
(function () {
  "use strict";

  var API = "https://site.api.espn.com/apis/site/v2/sports/soccer/";
  var CACHE_KEY = "soccer-scores-v1";
  var CACHE_MS = 20 * 60 * 1000;
  var LIVE_CACHE_MS = 2 * 60 * 1000;
  var SHOW = 4;

  var UEFA = ["uefa.champions", "uefa.europa", "fifa.cwc"];
  var CLUBS = [
    { id: "86",  leagues: ["esp.1", "esp.copa_del_rey", "esp.super_cup"].concat(UEFA) },  // Real Madrid
    { id: "83",  leagues: ["esp.1", "esp.copa_del_rey", "esp.super_cup"].concat(UEFA) },  // Barcelona
    { id: "359", leagues: ["eng.1", "eng.fa", "eng.league_cup"].concat(UEFA) },           // Arsenal
    { id: "382", leagues: ["eng.1", "eng.fa", "eng.league_cup"].concat(UEFA) },           // Manchester City
    { id: "132", leagues: ["ger.1", "ger.dfb_pokal", "ger.super_cup"].concat(UEFA) }      // Bayern Munich
  ];
  var FOLLOWED = {};
  CLUBS.forEach(function (c) { FOLLOWED[c.id] = true; });

  // ---------- data ----------

  function readCache() {
    try {
      var c = JSON.parse(localStorage.getItem(CACHE_KEY));
      if (!c || !c.games) return null;
      var live = c.games.some(function (g) { return g.live; });
      if (Date.now() - c.t > (live ? LIVE_CACHE_MS : CACHE_MS)) return null;
      return c.games;
    } catch (e) { return null; }
  }

  function writeCache(games) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), games: games })); } catch (e) {}
  }

  function side(comp) {
    var t = comp.team || {};
    var s = comp.score || {};
    return {
      id: String(t.id),
      abbr: t.abbreviation || "",
      name: t.displayName || t.shortDisplayName || "",
      logo: (t.logos && t.logos[0] && t.logos[0].href) || "",
      score: s.displayValue != null ? s.displayValue : (typeof comp.score === "string" ? comp.score : ""),
      so: s.shootoutScore != null ? s.shootoutScore : null
    };
  }

  function parseEvent(ev) {
    var c = ev.competitions && ev.competitions[0];
    if (!c || !c.status || !c.status.type) return null;
    var state = c.status.type.state;           // "pre" | "in" | "post"
    if (state === "pre") return null;
    if (state === "post" && !c.status.type.completed) return null;  // postponed etc.
    var home = null, away = null;
    (c.competitors || []).forEach(function (x) {
      if (x.homeAway === "home") home = side(x); else away = side(x);
    });
    if (!home || !away || home.score === "" || away.score === "") return null;
    var link = "";
    (ev.links || []).some(function (l) {
      if (l.href && l.href.indexOf("https://www.espn.com/") === 0) { link = l.href; return true; }
      return false;
    });
    return {
      id: String(ev.id),
      date: ev.date,
      comp: (ev.league && (ev.league.shortName || ev.league.name)) || "",
      live: state === "in",
      detail: c.status.type.shortDetail || "",
      home: home,
      away: away,
      link: link
    };
  }

  function fetchJSON(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }

  function load() {
    var reqs = [];
    CLUBS.forEach(function (club) {
      club.leagues.forEach(function (lg) {
        reqs.push(fetchJSON(API + lg + "/teams/" + club.id + "/schedule").catch(function () { return null; }));
      });
    });
    return Promise.all(reqs).then(function (results) {
      var byId = {};
      results.forEach(function (d) {
        if (!d || !d.events) return;
        d.events.forEach(function (ev) {
          var g = parseEvent(ev);
          if (g) byId[g.id] = g;
        });
      });
      var games = Object.keys(byId).map(function (k) { return byId[k]; });
      games.sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
      return games.slice(0, SHOW);
    });
  }

  // ---------- rendering ----------

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function crest(t) {
    if (!t.logo) return el("span", "ss-abbr", t.abbr);
    var img = el("img", "ss-crest");
    img.src = t.logo;
    img.alt = t.abbr;
    img.loading = "lazy";
    img.width = 18;
    img.height = 18;
    return img;
  }

  // Result from the followed club's point of view (neutral if both or neither are followed).
  function outcome(g) {
    var h = FOLLOWED[g.home.id], a = FOLLOWED[g.away.id];
    if (g.live || h === a) return "neutral";
    var hs = +g.home.score, as = +g.away.score;
    if (hs === as && g.home.so != null && g.away.so != null) { hs = g.home.so; as = g.away.so; }
    if (hs === as) return "draw";
    return (hs > as) === !!h ? "win" : "loss";
  }

  function tooltip(g) {
    var s = g.home.name + " " + g.home.score + " – " + g.away.score + " " + g.away.name;
    if (g.home.so != null && g.away.so != null) s += " (pens " + g.home.so + "–" + g.away.so + ")";
    var when = "";
    try {
      when = new Date(g.date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    } catch (e) {}
    return s + "\n" + [g.comp, g.live ? "LIVE " + g.detail : g.detail, when].filter(Boolean).join(" · ");
  }

  function card(g) {
    var a = el(g.link ? "a" : "span", "ss-card ss-" + outcome(g) + (g.live ? " ss-live" : ""));
    if (g.link) { a.href = g.link; a.target = "_blank"; a.rel = "noopener"; }
    a.title = tooltip(g);
    a.setAttribute("aria-label", tooltip(g).replace("\n", ", "));
    a.appendChild(crest(g.home));
    a.appendChild(el("span", "ss-score", g.home.score + "\u2013" + g.away.score));
    a.appendChild(crest(g.away));
    return a;
  }

  var root, left, right, nav;

  function render(games) {
    left.textContent = "";
    right.textContent = "";
    var n = games.length - (games.length % 2);   // keep the two sides balanced
    var half = n / 2;
    for (var i = 0; i < n; i++) (i < half ? left : right).appendChild(card(games[i]));
    root.classList.toggle("ss-empty", n === 0);
    fit();
  }

  // ---------- layout guard ----------

  function visibleRect(sel) {
    var e = nav.querySelector(sel);
    if (!e) return null;
    var r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0 ? r : null;
  }

  function overlaps(a, b, pad) {
    return a.left < b.right + pad && a.right > b.left - pad &&
           a.top < b.bottom && a.bottom > b.top;
  }

  // The nav links have wide horizontal padding; collide with their text, not the padding.
  function linksRect() {
    var r = visibleRect("#main-navbar .navbar-nav");
    var first = nav.querySelector("#main-navbar .navbar-nav .nav-link");
    if (!r || !first) return r;
    var pad = parseFloat(getComputedStyle(first).paddingLeft) || 0;
    return { left: r.left + pad, right: r.right, top: r.top, bottom: r.bottom };
  }

  function fit() {
    if (!root) return;
    var blockers = [
      visibleRect(".navbar-brand"),
      visibleRect(".navbar-toggler"),
      linksRect()
    ].filter(Boolean);
    var cols = [left.getBoundingClientRect(), right.getBoundingClientRect()];
    var clash = cols.some(function (c) {
      return c.width > 0 && blockers.some(function (b) { return overlaps(c, b, 12); });
    });
    root.classList.toggle("ss-hidden", clash);
  }

  var fitQueued = false;
  function queueFit() {
    if (fitQueued) return;
    fitQueued = true;
    requestAnimationFrame(function () { fitQueued = false; fit(); });
  }

  function init() {
    root = document.getElementById("soccer-scores");
    if (!root || !window.fetch) return;
    nav = root.closest("nav") || document.body;
    left = root.querySelector(".ss-left");
    right = root.querySelector(".ss-right");

    window.addEventListener("resize", queueFit);
    // The navbar shrinks / expands via class changes; the column gap animates
    // with it, so re-check during and after the transition.
    new MutationObserver(function () {
      queueFit();
      setTimeout(fit, 550);
    }).observe(nav, { attributes: true, attributeFilter: ["class"] });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    window.addEventListener("load", fit);

    var cached = readCache();
    if (cached) { render(cached); return; }
    load().then(function (games) {
      if (games.length) writeCache(games);
      render(games);
    }).catch(function () { root.classList.add("ss-empty"); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
