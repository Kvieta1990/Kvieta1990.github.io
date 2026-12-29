/*
 * soccer-scores.js — latest results for a few followed clubs, shown in the
 * navbar on both sides of the centred avatar.
 *
 * Data: ESPN's public site API (CORS-open, no key). For every club we query
 * its domestic league, domestic cups and UEFA competitions, take every match
 * that is finished or in progress. Every club gets exactly one row, with its latest
 * result, laid out 2 | avatar | 2, newest first:
 *     [1]          [3]
 *     [2]  (icon)  [4]
 * On the outer side of each result sits that club's next scheduled match (any
 * competition). No match is shown twice: when two followed clubs met (or will
 * meet), one row shows that match and the other club's row shows its own
 * previous (or following) one.
 * Results are cached in localStorage so the ~30 requests run at most once per
 * CACHE_MS. While a shown match is being played (or is due to have kicked off),
 * that one match is fetched again every LIVE_MS and its score updated in place.
 *
 * The block is mirrored around the page centre. If either column would touch
 * the site title or the nav links (narrow windows), the next matches are
 * dropped on both sides, and if that is not enough both columns are hidden, so
 * the layout never becomes lopsided.
 */
(function () {
  "use strict";

  var API = "https://site.api.espn.com/apis/site/v2/sports/soccer/";
  var CACHE_KEY = "soccer-scores-v4";
  var CACHE_MS = 20 * 60 * 1000;
  var LIVE_MS = 30 * 1000;
  var RELOAD_MS = 2 * 60 * 1000;   // at least this long between full reloads at kick-off

  var UEFA = ["uefa.champions", "uefa.europa", "fifa.cwc"];
  var CLUBS = [
    { id: "86",  leagues: ["esp.1", "esp.copa_del_rey", "esp.super_cup"].concat(UEFA) },  // Real Madrid
    { id: "83",  leagues: ["esp.1", "esp.copa_del_rey", "esp.super_cup"].concat(UEFA) },  // Barcelona
    { id: "359", leagues: ["eng.1", "eng.fa", "eng.league_cup"].concat(UEFA) },           // Arsenal
    { id: "382", leagues: ["eng.1", "eng.fa", "eng.league_cup"].concat(UEFA) }            // Manchester City
  ];
  var FOLLOWED = {};
  CLUBS.forEach(function (c) { FOLLOWED[c.id] = true; });

  // ---------- data ----------

  function readCache() {
    try {
      var c = JSON.parse(localStorage.getItem(CACHE_KEY));
      if (!c || !c.rows) return null;
      return Date.now() - c.t > CACHE_MS ? null : c;
    } catch (e) { return null; }
  }

  // `t` is when the full set was loaded; live updates keep it, so the rest still expires.
  function writeCache(rows, t) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ t: t, rows: rows }));
    } catch (e) {}
  }

  function side(comp) {
    var t = comp.team || {};
    var s = comp.score || {};
    return {
      id: String(t.id),
      abbr: t.abbreviation || "",
      name: t.displayName || t.shortDisplayName || "",
      logo: (t.logos && t.logos[0] && t.logos[0].href) || t.logo || "",
      score: s.displayValue != null ? s.displayValue : (typeof comp.score === "string" ? comp.score : ""),
      so: s.shootoutScore != null ? s.shootoutScore : (comp.shootoutScore != null ? comp.shootoutScore : null)
    };
  }

  // Finished and live matches, or with `upcoming` only those not yet started.
  function parseEvent(ev, upcoming) {
    var c = ev.competitions && ev.competitions[0];
    if (!c || !c.status || !c.status.type) return null;
    var state = c.status.type.state;           // "pre" | "in" | "post"
    if ((state === "pre") !== !!upcoming) return null;
    if (state === "post" && !c.status.type.completed) return null;  // postponed etc.
    var home = null, away = null;
    (c.competitors || []).forEach(function (x) {
      if (x.homeAway === "home") home = side(x); else away = side(x);
    });
    if (!home || !away) return null;
    if (!upcoming && (home.score === "" || away.score === "")) return null;
    var link = "";
    (ev.links || []).some(function (l) {
      if (l.href && l.href.indexOf("https://www.espn.com/") === 0) { link = l.href; return true; }
      return false;
    });
    return {
      id: String(ev.id),
      date: ev.date,
      timeTBD: ev.timeValid === false,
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

  // Upcoming matches of one club, soonest first, plus any match being played:
  // ESPN keeps those in the fixture list, not among the results.
  function loadNext(club) {
    return fetchJSON(API + "all/teams/" + club.id + "/schedule?fixture=true").then(function (d) {
      var events = d.events || [];
      return {
        started: events.map(function (ev) { return parseEvent(ev); }).filter(Boolean),
        next: events.map(function (ev) { return parseEvent(ev, true); })
          .filter(function (g) { return g && (g.timeTBD || new Date(g.date) > Date.now() - 60 * 60 * 1000); })
          .sort(function (a, b) { return new Date(a.date) - new Date(b.date); })
      };
    });
  }

  // Finished and live matches of one club, newest first.
  function loadResults(club) {
    return Promise.all(club.leagues.map(function (lg) {
      return fetchJSON(API + lg + "/teams/" + club.id + "/schedule").catch(function () { return null; });
    })).then(function (results) {
      var byId = {};
      results.forEach(function (d) {
        ((d && d.events) || []).forEach(function (ev) {
          var g = parseEvent(ev);
          if (g) byId[g.id] = g;
        });
      });
      return Object.keys(byId).map(function (k) { return byId[k]; })
        .sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
    });
  }

  // One row per club; `used` keeps a match between two of them from appearing twice.
  function pickRows(lists) {
    var used = {};
    function take(games) {
      var g = games.filter(function (x) { return !used[x.id]; })[0] || null;
      if (g) used[g.id] = true;
      return g;
    }
    function time(r) { return r.game ? +new Date(r.game.date) : 0; }
    return lists.map(function (l) { return { game: take(l.results), next: take(l.next) }; })
      .filter(function (r) { return r.game || r.next; })
      .sort(function (a, b) { return time(b) - time(a); });
  }

  function load() {
    return Promise.all(CLUBS.map(function (club) {
      return Promise.all([
        loadResults(club).catch(function () { return []; }),
        loadNext(club).catch(function () { return { started: [], next: [] }; })
      ]).then(function (r) {
        var ids = {};
        var results = r[1].started.concat(r[0]).filter(function (g) {
          if (ids[g.id]) return false;
          return (ids[g.id] = true);
        }).sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
        return { results: results, next: r[1].next };
      });
    })).then(pickRows);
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

  var cards = {};   // match id -> its card on the page

  // Everything on a card that changes during a match.
  function updateCard(a, g) {
    a.className = "ss-card ss-" + outcome(g) + (g.live ? " ss-live" : "");
    a.title = tooltip(g);
    a.setAttribute("aria-label", tooltip(g).replace("\n", ", "));
    a.querySelector(".ss-score").textContent = g.home.score + "\u2013" + g.away.score;
  }

  function card(g) {
    var a = el(g.link ? "a" : "span");
    if (g.link) { a.href = g.link; a.target = "_blank"; a.rel = "noopener"; }
    a.appendChild(crest(g.home));
    a.appendChild(el("span", "ss-score"));
    a.appendChild(crest(g.away));
    updateCard(a, g);
    cards[g.id] = a;
    return a;
  }

  // "Today 3:00 PM" / "Sun 3:00 PM" within the coming week, "Jan 9" after that.
  function kickoff(g) {
    var d = new Date(g.date), now = new Date();
    var days = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) -
                           new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
    if (days > 6) return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    var day = days <= 0 ? "Today" : d.toLocaleDateString(undefined, { weekday: "short" });
    return day + " " + (g.timeTBD ? "TBD" : d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }));
  }

  function nextCard(g) {
    var a = el(g.link ? "a" : "span", "ss-card ss-next");
    if (g.link) { a.href = g.link; a.target = "_blank"; a.rel = "noopener"; }
    var when = new Date(g.date).toLocaleString(undefined, g.timeTBD
      ? { weekday: "short", month: "short", day: "numeric" }
      : { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
    var tip = "Next: " + g.home.name + " vs " + g.away.name + "\n" +
              [g.comp, when + (g.timeTBD ? " (time TBD)" : "")].filter(Boolean).join(" \u00b7 ");
    a.title = tip;
    a.setAttribute("aria-label", tip.replace("\n", ", "));
    a.appendChild(crest(g.home));
    a.appendChild(el("span", "ss-when", kickoff(g)));
    a.appendChild(crest(g.away));
    return a;
  }

  var root, left, right, nav;

  function render(rows) {
    cards = {};
    left.textContent = "";
    right.textContent = "";
    var half = Math.ceil(rows.length / 2);
    rows.forEach(function (r, i) {
      var row = el("div", "ss-row");             // the stylesheet mirrors the left side
      if (r.game) row.appendChild(card(r.game));
      if (r.next) row.appendChild(nextCard(r.next));
      (i < half ? left : right).appendChild(row);
    });
    root.classList.toggle("ss-empty", !rows.length);
    fit();
  }

  // ---------- live updates ----------

  var shown = [], loadedAt = 0, lastReload = 0, polling = false;

  function show(rows, t) {
    shown = rows;
    loadedAt = t;
    render(rows);
  }

  function reload() {
    lastReload = Date.now();
    return load().then(function (rows) {
      var t = Date.now();
      // keep it only if every club is there, so a failed request is retried on the next page
      var complete = rows.length === CLUBS.length && rows.every(function (r) { return r.game; });
      if (complete) writeCache(rows, t);
      if (complete || !shown.length) show(rows, t);
    });
  }

  function fetchMatch(id) {
    return fetchJSON(API + "all/scoreboard/" + id).catch(function () { return null; });
  }

  // Refresh the matches in progress; when a next match has kicked off, reload
  // everything so that it moves into the result column.
  function poll() {
    if (polling || document.hidden) return;
    var live = [], due = [];
    shown.forEach(function (r) {
      if (r.game && r.game.live) live.push(r.game);
      if (r.next && !r.next.timeTBD && new Date(r.next.date) <= Date.now()) due.push(r.next);
    });
    if (Date.now() - lastReload < RELOAD_MS) due = [];
    if (!live.length && !due.length) return;
    polling = true;

    Promise.all([
      Promise.all(live.map(function (g) {
        return fetchMatch(g.id).then(function (ev) {
          var now = ev && parseEvent(ev);
          if (!now) return;
          g.live = now.live;
          g.detail = now.detail;
          ["home", "away"].forEach(function (k) {
            g[k].score = now[k].score;
            g[k].so = now[k].so;
          });
          if (cards[g.id]) updateCard(cards[g.id], g);
        });
      })),
      Promise.all(due.map(function (g) {
        return fetchMatch(g.id).then(function (ev) { return !!(ev && parseEvent(ev)); });
      }))
    ]).then(function (r) {
      if (live.length) {
        if (shown.length === CLUBS.length && shown.every(function (x) { return x.game; })) writeCache(shown, loadedAt);
        fit();
      }
      if (r[1].some(Boolean)) return reload();
    }).catch(function () {}).then(function () { polling = false; });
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
    function clash() {
      return [left.getBoundingClientRect(), right.getBoundingClientRect()].some(function (c) {
        return c.width > 0 && blockers.some(function (b) { return overlaps(c, b, 12); });
      });
    }
    root.classList.remove("ss-no-next");
    if (clash()) root.classList.add("ss-no-next");
    root.classList.toggle("ss-hidden", clash());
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
    // Opening a dropdown can widen the links without resizing the window.
    var links = nav.querySelector("#main-navbar .navbar-nav");
    if (links && window.ResizeObserver) {
      new ResizeObserver(queueFit).observe(links);
    }
    // The navbar shrinks / expands via class changes; the column gap animates
    // with it, so re-check during and after the transition.
    new MutationObserver(function () {
      queueFit();
      setTimeout(fit, 550);
    }).observe(nav, { attributes: true, attributeFilter: ["class"] });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    window.addEventListener("load", fit);

    setInterval(poll, LIVE_MS);
    document.addEventListener("visibilitychange", poll);   // catch up when the tab is shown again

    var cached = readCache();
    if (cached) { show(cached.rows, cached.t); poll(); return; }
    reload().catch(function () { root.classList.add("ss-empty"); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
