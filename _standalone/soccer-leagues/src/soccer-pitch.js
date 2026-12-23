/*
 * soccer-pitch.js — margin effect for the Soccer Leagues Table page.
 *
 * Right margin: a vertical football pitch where an 11-a-side match plays out.
 * Left margin: a "match centre" panel for that match.
 *
 * On every page load a recent real match is picked at random from the
 * Premier League, LaLiga or the Bundesliga (ESPN's public API) and
 * re-enacted: the real line-ups line up in their real formation, and the real
 * goals, shots, saves, cards and substitutions happen at the real minute by
 * the real players. The panel shows the real commentary, stats, line-ups,
 * form, head-to-head and table. Player movement in between is simulated (no
 * tracking data is public), and a goal or card that has not happened by its
 * minute holds the clock until it does.
 *
 * Until the real match has loaded, or if it cannot be loaded, a fictional
 * match is played instead, with made-up clubs, players and data.
 *
 * The content column is covered by a frosted white band so the tables stay
 * readable. Everything is laid out again on resize; when the right margin is
 * too narrow for a pitch the whole effect is switched off, and the panel is
 * hidden on its own when the left margin is too narrow for it.
 * It pauses when the tab is hidden and draws one still frame when the user
 * prefers reduced motion.
 */
(function () {
  "use strict";

  // ---------- settings ----------
  var PL = 105, PW = 68;              // pitch size, metres
  var GOAL_HALF = 3.66, BAR = 2.44;   // half goal width, crossbar height
  var MIN_PITCH = 120;                // px; narrowest pitch worth drawing
  var MIN_PANEL = 210;                // px; narrowest match-centre panel
  var MAX_PANEL = 440;
  var FADE_MAX = 56;                  // px; soft edge of the frosted band (max)
  var FADE = FADE_MAX;
  var BAND_ALPHA = 0.9;
  var SIM_SPEED = 0.8;                // match time vs real time
  var MATCH_SECONDS = 480;            // real seconds for 90 minutes
  var FRAME_MS = 1000 / 60;
  var PANEL_MS = 250;                 // panel refresh interval
  var FOUL_RATE = 0.5;                // per second of close pressing

  var API = "https://site.api.espn.com/apis/site/v2/sports/soccer/";
  var LEAGUES = [{ slug: "eng.1", name: "Premier League" },
                 { slug: "esp.1", name: "LaLiga" },
                 { slug: "ger.1", name: "Bundesliga" }];

  // ---------- made-up world (fallback) ----------
  var CLUBS = [
    { name: "Ravenmoor United",   code: "RAV", kit: "#b91c1c", trim: "#fee2e2", alt: "#f8fafc", altTrim: "#7f1d1d", gk: "#22c55e", ground: "Blackwater Park",    city: "Ravenmoor",     cap: 41200 },
    { name: "Port Calloway",      code: "PCA", kit: "#1d4ed8", trim: "#dbeafe", alt: "#fbbf24", altTrim: "#1e3a8a", gk: "#f97316", ground: "The Quayside",       city: "Port Calloway", cap: 33850 },
    { name: "Elmstead Wanderers", code: "ELM", kit: "#15803d", trim: "#dcfce7", alt: "#111827", altTrim: "#86efac", gk: "#e879f9", ground: "Elm Lane",           city: "Elmstead",      cap: 27400 },
    { name: "Bellhaven Albion",   code: "BEL", kit: "#7c3aed", trim: "#ede9fe", alt: "#f1f5f9", altTrim: "#5b21b6", gk: "#facc15", ground: "Albion Road",        city: "Bellhaven",     cap: 38900 },
    { name: "Stonebrook City",    code: "STC", kit: "#0ea5e9", trim: "#e0f2fe", alt: "#1f2937", altTrim: "#7dd3fc", gk: "#ef4444", ground: "Millstone Arena",    city: "Stonebrook",    cap: 52300 },
    { name: "Westerly Mariners",  code: "WMA", kit: "#0f172a", trim: "#e2e8f0", alt: "#f97316", altTrim: "#0f172a", gk: "#a3e635", ground: "Lighthouse Stadium", city: "Westerly",      cap: 30100 },
    { name: "Thornfield Rangers", code: "THR", kit: "#f97316", trim: "#ffedd5", alt: "#1e40af", altTrim: "#fed7aa", gk: "#06b6d4", ground: "Thorn Hill",         city: "Thornfield",    cap: 24750 },
    { name: "Copperhill Athletic",code: "COP", kit: "#b45309", trim: "#fef3c7", alt: "#e2e8f0", altTrim: "#92400e", gk: "#8b5cf6", ground: "The Foundry",        city: "Copperhill",    cap: 36600 },
    { name: "Kestrel Vale",       code: "KVA", kit: "#facc15", trim: "#1f2937", alt: "#1f2937", altTrim: "#facc15", gk: "#3b82f6", ground: "Vale Meadow",        city: "Kestrel Vale",  cap: 21900 },
    { name: "Northgate Borough",  code: "NGB", kit: "#e11d48", trim: "#ffffff", alt: "#0d9488", altTrim: "#ccfbf1", gk: "#1f2937", ground: "Borough Park",       city: "Northgate",     cap: 45800 }
  ];
  var FIRST = ["Aaron", "Mateo", "Kofi", "Luca", "Jonas", "Rafael", "Tomasz", "Idris", "Hugo", "Callum",
               "Yusuf", "Niklas", "Diego", "Emil", "Kenji", "Sami", "Oscar", "Bruno", "Theo", "Malik",
               "Felix", "Andres", "Joel", "Ruben", "Ivan", "Dario", "Marek", "Elias", "Nico", "Kwame",
               "Leon", "Arturo", "Finn", "Omar", "Sven", "Tiago", "Ilya", "Bastian", "Jamal", "Cian",
               "Rowan", "Matthijs", "Ade", "Pavel", "Jorge", "Lennart", "Kieran", "Anders", "Youssef", "Milo"];
  var LAST = ["Halloway", "Brennan", "Okafor", "Varga", "Lindqvist", "Moreau", "Castell", "Adeyemi", "Kowal", "Ferreira",
              "Strand", "Rourke", "Hartmann", "Delaunay", "Petrov", "Quinlan", "Sorensen", "Achterberg", "Mensah", "Ilic",
              "Duarte", "Takeda", "Rasmussen", "Coyle", "Bianchi", "Okoro", "Hale", "Marchetti", "Vasquez", "Lindgren",
              "Abara", "Novotny", "Ferrand", "Keane-Doyle", "Oyelaran", "Szabo", "Whitlock", "Aranda", "Bergkamp-Leigh", "Tanaka",
              "Mulder", "Esposito", "Carvalho", "Draper", "Nakamura", "Ekwueme", "Hollis", "Brandt", "Salas", "Fennimore",
              "Lowe", "Iwobi-Grant", "Petersen", "Cabrera", "Haddad", "Vukovic", "Ashdown", "Morrow", "Ndiaye", "Kirchner"];
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var WEATHER = ["Clear, 7\u00b0C", "Light rain, 9\u00b0C", "Overcast, 5\u00b0C", "Cold and breezy, 3\u00b0C",
                 "Mild under the lights, 11\u00b0C", "Drizzle, 6\u00b0C", "Frosty, 1\u00b0C"];
  var KICKOFF = ["Sat 15:00", "Sat 17:30", "Sat 12:30", "Sun 14:00", "Sun 16:30", "Mon 20:00", "Wed 19:45"];
  var GK_KITS = ["#facc15", "#22c55e", "#f97316", "#a855f7", "#06b6d4", "#111827", "#f5f5f4", "#ec4899"];

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- canvas ----------
  var canvas = document.createElement("canvas");
  canvas.id = "soccer-pitch-bg";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;" +
    "pointer-events:none;z-index:-1;";
  document.body.insertBefore(canvas, document.body.firstChild);
  var ctx = canvas.getContext("2d");
  if (!ctx) return;
  var field = document.createElement("canvas");   // pre-rendered grass + lines
  var fctx = field.getContext("2d");

  var W = 0, H = 0, dpr = 1;
  var ox = 0, oy = 0, sw = 1, sl = 1, sm = 1;      // pitch → screen mapping
  var pitchW = 0, pitchH = 0;
  var leftEdge = 0, rightEdge = 0, active = false, panelOn = false;
  var running = false, rafId = 0, lastT = 0, lastPanel = 0;

  // The pitch stands upright: its length runs down the screen.
  function px(y) { return ox + y * sw; }          // pitch y (width)  → screen x
  function py(x) { return oy + x * sl; }          // pitch x (length) → screen y
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function pick(arr, r) { return arr[Math.floor((r || Math.random)() * arr.length)]; }
  function personName(r) { return pick(FIRST, r) + " " + pick(LAST, r); }
  function short(name) {
    var i = name.indexOf(" ");
    return i < 0 ? name : name.charAt(0) + ". " + name.slice(i + 1);
  }
  function hexRgb(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function colorDist(a, b) {
    var p = hexRgb(a), q = hexRgb(b);
    return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  }
  function lum(h) { var c = hexRgb(h); return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255; }
  function fill(tpl, o) { return tpl.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function norm(s) {
    return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }
  function hex(c, fallback) { return /^[0-9a-f]{6}$/i.test(c || "") ? "#" + c.toLowerCase() : fallback; }

  // ---------- formations ----------
  // ESPN position codes: G, CD-L, CD-R, LB, RB, DM, LM, RM, AM-L, AM, F, ...
  function depthOf(code) {
    var a = String(code || "").toUpperCase();
    if (a === "G" || a === "GK") return 0;
    if (/WB/.test(a)) return 1.6;
    if (/^(RB|LB)$/.test(a)) return 1.1;
    if (/^(CD|CB|D|SW)/.test(a)) return 1;
    if (/^DM/.test(a)) return 2;
    if (/^(RM|LM)$/.test(a)) return 3.1;
    if (/^(CM|M)(-|$)/.test(a)) return 3;
    if (/^AM/.test(a)) return 4;
    if (/^(RW|LW)$/.test(a)) return 4.5;
    if (/^(F|CF|ST|S|RF|LF)/.test(a)) return 5;
    return 3;
  }
  // negative = right side (small y in the team frame), positive = left
  function latOf(code) {
    var a = String(code || "").toUpperCase();
    if (/^(RB|RWB|RM|RW)$/.test(a)) return -2;
    if (/^(LB|LWB|LM|LW)$/.test(a)) return 2;
    if (/-R$|^R/.test(a)) return -1;
    if (/-L$|^L/.test(a)) return 1;
    return 0;
  }
  var POS_LABEL = { G: "GK", "CD-L": "CB", "CD-R": "CB", CD: "CB", F: "ST", "CF-L": "ST", "CF-R": "ST",
                    "AM-L": "LW", "AM-R": "RW", "DM-L": "DM", "DM-R": "DM", "CM-L": "CM", "CM-R": "CM", SUB: "" };
  function posLabel(code) { return POS_LABEL.hasOwnProperty(code) ? POS_LABEL[code] : code; }

  function roleFor(li, L, n, j) {
    var end = n > 1 && (j === 0 || j === n - 1);
    if (L === 1) return "CM";
    if (li === 0) return n >= 4 && end ? "FB" : "CB";
    if (li === L - 1) return n >= 3 && end ? "WING" : "ST";
    var firstMid = li === 1;
    if (n >= 4) { if (end) return "WM"; return (L === 3 || firstMid) && j === 1 ? "DM" : "CM"; }
    if (n === 3) { if (L === 3 || firstMid) return end ? "CM" : "DM"; return end ? "WING" : "AM"; }
    if (n === 2) { if (firstMid) return j === 0 ? "DM" : "CM"; return "AM"; }
    return firstMid && L > 3 ? "DM" : "AM";
  }

  // starting XI records → 11 slots (GK first) with role and base spot (team frame)
  function buildShape(formation, recs) {
    var gk = recs.filter(function (r) { return depthOf(r.code) === 0; })[0] || recs[0];
    var out = recs.filter(function (r) { return r !== gk; });
    var lines = String(formation || "").split("-").map(Number).filter(function (n) { return n > 0; });
    var sum = lines.reduce(function (a, b) { return a + b; }, 0);
    if (sum !== out.length) lines = out.length === 10 ? [4, 4, 2] : [out.length];
    out = out.map(function (r, k) { return { r: r, k: k }; });
    out.sort(function (a, b) {
      return depthOf(a.r.code) - depthOf(b.r.code) || (+a.r.place || 0) - (+b.r.place || 0) || a.k - b.k;
    });
    var slots = [{ rec: gk, role: "GK", base: [5, 34] }];
    var L = lines.length, k = 0;
    lines.forEach(function (n, li) {
      var grp = out.slice(k, k + n); k += n;
      grp.sort(function (a, b) { return latOf(a.r.code) - latOf(b.r.code) || a.k - b.k; });
      var x = L === 1 ? 34 : 17 + li * (34 / (L - 1));
      var Wd = [0, 0, 16, 40, 50, 54, 58][n] || 58;
      grp.forEach(function (g, j) {
        var role = roleFor(li, L, n, j);
        var y = n === 1 ? 34 : 34 - Wd / 2 + j * Wd / (n - 1);
        slots.push({ rec: g.r, role: role, base: [x + (role === "FB" ? 2 : 0), y] });
      });
    });
    return slots;
  }

  // ---------- fictional squads (seeded, so a club keeps its players) ----------
  var SQUADS = {};
  function squad(ci) {
    if (SQUADS[ci]) return SQUADS[ci];
    var r = mulberry32(9001 + ci * 7919), used = {};
    function nm() { var n; do { n = personName(r); } while (used[n]); used[n] = 1; return n; }
    var XI = [["G", "GK"], ["RB", "DF"], ["CD-R", "DF"], ["CD-L", "DF"], ["LB", "DF"], ["RM", "MF"],
              ["CM-R", "MF"], ["CM-L", "MF"], ["LM", "MF"], ["CF-R", "FW"], ["CF-L", "FW"]];
    var NUM = [1, 2, 5, 4, 3, 7, 8, 6, 11, 9, 10], taken = {};
    NUM.forEach(function (n) { taken[n] = 1; });
    var xi = XI.map(function (s, i) { return { name: nm(), num: NUM[i], code: s[0], cat: s[1], place: i + 1 }; });
    var BEN = [["G", "GK"], ["CD", "DF"], ["RB", "DF"], ["CM", "MF"], ["LM", "MF"], ["F", "FW"], ["F", "FW"]];
    var bench = BEN.map(function (b) {
      var n; do { n = 12 + Math.floor(r() * 24); } while (taken[n]); taken[n] = 1;
      return { name: nm(), num: n, code: b[0], cat: b[1] };
    });
    bench.sort(function (a, b) { return a.num - b.num; });
    SQUADS[ci] = { xi: xi, bench: bench, cap: 1 + Math.floor(r() * 10), manager: nm() };
    return SQUADS[ci];
  }
  function rec(s) {
    return { name: s.name, short: s.short || short(s.name), num: s.num, code: s.code, pos: posLabel(s.code),
             cat: s.cat, place: s.place, goals: [], og: [], yellow: 0, yMin: "", red: 0, rMin: "", off: "", on: "" };
  }

  function poisson(r, mean) {
    var L = Math.exp(-mean), k = 0, p = 1;
    do { k++; p *= r(); } while (p > L);
    return k - 1;
  }

  function headToHead(a, b) {
    var lo = Math.min(a, b), hi = Math.max(a, b);
    var r = mulberry32(777 + lo * 101 + hi * 13);
    var list = [], year = 2026, month = 11;
    for (var i = 0; i < 6; i++) {
      month -= 2 + Math.floor(r() * 5);
      while (month < 0) { month += 12; year--; }
      var loHome = r() < 0.5, cr = r();
      list.push({ date: (1 + Math.floor(r() * 28)) + " " + MON[month] + " " + year,
                  comp: cr < 0.72 ? "League" : cr < 0.88 ? "Cup" : "League Cup",
                  home: loHome ? lo : hi, away: loHome ? hi : lo,
                  hg: poisson(r, 1.45), ag: poisson(r, 1.15) });
    }
    var played = 28 + Math.floor(r() * 40);
    var d = Math.round(played * (0.2 + r() * 0.12));
    var wl = Math.round((played - d) * (0.35 + r() * 0.3));
    var wins = {}; wins[lo] = wl; wins[hi] = played - d - wl;
    var goals = {};
    goals[lo] = Math.round(wl * 2.1 + d * 1.1 + (played - d - wl) * 0.8);
    goals[hi] = Math.round((played - d - wl) * 2.1 + d * 1.1 + wl * 0.8);
    return { list: list, played: played, wins: wins, draws: d, goals: goals };
  }

  // ---------- match state ----------
  var TEAMS = [{ dir: 1 }, { dir: -1 }];
  var M = null;                          // the current match
  var REAL = null;                       // parsed real match waiting to be played
  var matchday = 14 + Math.floor(Math.random() * 6);
  var players = [], live = [];
  var ball = { x: 52.5, y: 34, z: 0, vx: 0, vy: 0, vz: 0, owner: null, last: 0, kick: 0,
               target: null, restart: -1, trail: [], kind: null, from: null, shooter: null, assist: null,
               save: false, scripted: false, noBlock: false, forceBlock: false, setp: null };
  var score = [0, 0], clock = 0, period = 1, simTime = 0;
  var HALF_END = [45, 90];
  var offLine = [PL / 2, PL / 2];     // offside line of each attacking side, team frame
  var phase = "play", phaseT = 0, scorer = null, goalSide = "R", breakLabel = "";
  var particles = [];
  var st, feed = [], goalsList = [], redsList = [];
  var feedDirty = true, lineDirty = true, waitingNext = false;
  var D = { queue: [], instant: [], cur: null };          // replay director

  for (var ti = 0; ti < 2; ti++) {
    for (var fi = 0; fi < 11; fi++) {
      players.push({ team: ti, i: fi, gk: fi === 0, x: 0, y: 0, vx: 0, vy: 0, cool: 0, hold: 0,
                     decide: 0, tried: -1, wig: rand(-1, 1), info: null, sent: false, recv: null,
                     bold: Math.random(), runT: 0, runY: 0, role: "CM", base: [34, 34], side: 0, rk: 0 });
    }
  }
  function rebuildLive() { live = players.filter(function (p) { return !p.sent; }); }

  function minuteLabel() {
    if (phase === "break") return breakLabel;
    var base = period === 1 ? 45 : 90, m = Math.floor(clock) + 1;
    return m > base ? base + "+" + (m - base) + "'" : m + "'";
  }
  function dispLabel(d) {                // ESPN "45'+3'" → "45+3'"
    var m = /^(\d+)'?(?:\+(\d+))?/.exec(String(d || "").replace(/\s/g, ""));
    return m ? (m[2] ? m[1] + "+" + m[2] + "'" : m[1] + "'") : minuteLabel();
  }

  // shared by fictional and real matches: slots → players
  function applyShapes() {
    var counts = [{}, {}];
    players.forEach(function (p) {
      var s = M.shape[p.team][p.i];
      p.role = s.role; p.base = s.base; p.gk = s.role === "GK";
      p.side = s.base[1] < 33.5 ? -1 : s.base[1] > 34.5 ? 1 : 0;
      var c = counts[p.team];
      p.rk = c[p.role] = (c[p.role] || 0); c[p.role]++;
      p.info = M.lineup[p.team][p.i];
      p.sent = false; p.recv = null; p.runT = 0;
    });
    M.roleCount = counts;
  }

  function pickKits(kits) {
    // kits: [{kit, trim, alt?}, {kit, trim, alt?}] → fills TEAMS colours without clashes
    var home = kits[0], away = kits[1];
    var a = { kit: away.kit, trim: away.trim };
    if (colorDist(home.kit, a.kit) < 140) {
      if (away.alt && colorDist(home.kit, away.alt) >= 140) a = { kit: away.alt, trim: away.altTrim || away.kit };
      else a = colorDist(home.kit, "#f8fafc") > colorDist(home.kit, "#111827")
        ? { kit: "#f8fafc", trim: "#111827" } : { kit: "#111827", trim: "#f8fafc" };
    }
    var out = [{ kit: home.kit, trim: home.trim }, a];
    out.forEach(function (k) {
      if (!k.trim || colorDist(k.kit, k.trim) < 90) k.trim = lum(k.kit) > 0.6 ? "#111827" : "#ffffff";
    });
    var used = [out[0].kit, out[1].kit];
    out.forEach(function (k, t) {
      var want = kits[t].gk;
      var ok = function (c) { return used.every(function (u) { return colorDist(c, u) >= 120; }); };
      k.gk = want && ok(want) ? want : (GK_KITS.filter(ok)[0] || "#f5f5f4");
      used.push(k.gk);
    });
    out.forEach(function (k, t) {
      var T = TEAMS[t];
      T.kit = k.kit; T.trim = k.trim; T.gk = k.gk;
      T.ui = lum(T.kit) < 0.22 ? T.trim : T.kit;   // a colour that reads on the dark panel
    });
    if (colorDist(TEAMS[0].ui, TEAMS[1].ui) < 90) TEAMS[1].ui = "#e2e8f0";
  }

  function setupFixture() {
    var h = Math.floor(Math.random() * CLUBS.length), a;
    do { a = Math.floor(Math.random() * CLUBS.length); } while (a === h);
    var ch = CLUBS[h], ca = CLUBS[a];
    pickKits([{ kit: ch.kit, trim: ch.trim, gk: ch.gk },
              { kit: ca.kit, trim: ca.trim, alt: ca.alt, altTrim: ca.altTrim, gk: ca.gk }]);
    [ch, ca].forEach(function (c, t) {
      TEAMS[t].club = c; TEAMS[t].name = c.name; TEAMS[t].code = c.code; TEAMS[t].logo = null;
    });
    var sq = [squad(h), squad(a)];
    var r = Math.random;
    var posA = 1 + Math.floor(r() * 20), posB;
    do { posB = 1 + Math.floor(r() * 20); } while (posB === posA);
    var playedG = matchday - 1;
    function tableRow(pos) {
      var pts = Math.round(playedG * (2.3 - pos * 0.085) + rand(-2, 2));
      var w = Math.max(0, Math.round((pts - playedG * 0.25) / 2.75));
      var d = Math.max(0, Math.min(playedG - w, pts - w * 3));
      return { pos: pos, p: playedG, w: w, d: d, l: Math.max(0, playedG - w - d), pts: w * 3 + d,
               gd: Math.round((10.5 - pos) * 1.6 + rand(-3, 3)) };
    }
    function form() {
      var f = [];
      for (var i = 0; i < 5; i++) { var q = r(); f.push(q < 0.42 ? "W" : q < 0.68 ? "D" : "L"); }
      return f;
    }
    var tA = tableRow(posA), tB = tableRow(posB);
    var edge = (tB.pos - tA.pos) * 0.012 + 0.08;
    var pH = clamp(0.4 + edge, 0.12, 0.78), pD = 0.26, pA = Math.max(0.06, 1 - pH - pD);
    var xi = [sq[0].xi.map(rec), sq[1].xi.map(rec)];
    var shape = xi.map(function (l) { return buildShape("4-4-2", l); });
    M = {
      real: false, home: h, away: a,
      shape: shape,
      lineup: shape.map(function (s) { return s.map(function (q) { return q.rec; }); }),
      bench: [sq[0].bench.map(rec), sq[1].bench.map(rec)],
      formation: ["4-4-2", "4-4-2"],
      cap: [sq[0].cap, sq[1].cap],
      manager: [sq[0].manager, sq[1].manager],
      ref: personName(), ar1: personName(), ar2: personName(), fourth: personName(), varRef: personName(),
      attendance: Math.round(ch.cap * (0.82 + r() * 0.17)),
      weather: pick(WEATHER), kickoff: pick(KICKOFF), matchday: matchday,
      h2h: headToHead(h, a), form: [form(), form()], table: [tA, tB],
      prob: [pH, pD, pA],
      subs: [0, 0], subPlan: [subPlan(), subPlan()]
    };
    HALF_END = [45 + 1 + Math.floor(r() * 3), 90 + 2 + Math.floor(r() * 4)];
  }

  function setupReal(R) {
    pickKits(R.kits);
    R.teams.forEach(function (t, k) {
      TEAMS[k].club = null; TEAMS[k].name = t.name; TEAMS[k].code = t.abbr; TEAMS[k].logo = t.logo;
    });
    var shape = R.xi.map(function (l, t) { return buildShape(R.formation[t], l.map(rec)); });
    M = {
      real: true, R: R, shape: shape,
      lineup: shape.map(function (s) { return s.map(function (q) { return q.rec; }); }),
      bench: R.bench.map(function (b) { return b.map(rec); }),
      formation: R.formation, cap: [-1, -1], subs: [0, 0], subPlan: [[], []]
    };
    HALF_END = R.halfEnd.slice();
    D.queue = R.intents.map(function (e) { return Object.assign({}, e); });
    D.instant = R.subs.map(function (e) { return Object.assign({}, e); });
    D.cur = null;
  }

  function subPlan() {
    var mins = [], left = 5;
    [[56, 64], [66, 75], [77, 86]].forEach(function (w) {
      if (Math.random() < 0.15) return;
      var m = Math.floor(rand(w[0], w[1])), n = Math.random() < 0.35 ? 2 : 1;
      for (var k = 0; k < n && left > 0; k++, left--) mins.push(m);
    });
    return mins;
  }

  // team frame (attacking towards x = PL) ↔ pitch
  function toPitch(team, fx, fy) {
    return team === 0 ? { x: fx, y: fy } : { x: PL - fx, y: PW - fy };
  }
  function goalX(team) { return team === 0 ? PL : 0; }        // goal a team attacks
  function ownGoalX(team) { return team === 0 ? 0 : PL; }

  function kickoff(team) {
    live.forEach(function (p) {
      var fx = p.gk ? 3 : Math.min(p.base[0] * 0.92, 47), fy = p.base[1];
      var q = toPitch(p.team, fx, fy);
      p.x = q.x; p.y = q.y; p.vx = p.vy = 0; p.cool = 0; p.hold = 0; p.recv = null; p.runT = 0;
    });
    // the two most advanced players of the kicking side stand over the ball
    var mine = live.filter(function (p) { return p.team === team && !p.gk; })
                   .sort(function (a, b) { return b.base[0] - a.base[0]; });
    var spots = [[51.6, 34], [50, 41]];
    mine.slice(0, 2).forEach(function (p, k) {
      var q = toPitch(team, spots[k][0], spots[k][1]); p.x = q.x; p.y = q.y;
    });
    ball.x = 52.5; ball.y = 34; ball.z = ball.vx = ball.vy = ball.vz = 0;
    ball.trail.length = 0; ball.restart = -1; ball.target = null; ball.kind = null; ball.setp = null;
    var taker = mine[0];
    ball.owner = taker; ball.last = team; taker.hold = 0.6; taker.decide = 0.6;
    phase = "play";
  }

  function newMatch() {
    if (REAL) { setupReal(REAL); REAL = null; } else setupFixture();
    score = [0, 0]; clock = 0; period = 1; scorer = null; phase = "play"; phaseT = 0; waitingNext = false;
    st = { poss: [0, 0], shots: [0, 0], on: [0, 0], xg: [0, 0], passA: [0, 0], passC: [0, 0],
           corners: [0, 0], fouls: [0, 0], yel: [0, 0], red: [0, 0], saves: [0, 0] };
    feed = []; goalsList = []; redsList = []; particles = [];
    if (!M.real) { D.queue = []; D.instant = []; D.cur = null; }
    applyShapes();
    rebuildLive();
    kickoff(0);
    if (!M.real) {
      say("ko", "Kick-off at " + TEAMS[0].club.ground + "! Referee " + M.ref + " gets " +
          TEAMS[0].name + " v " + TEAMS[1].name + " under way.", -1, true);
    }
    lineDirty = true; feedDirty = true;
    if (panel) renderPanel(true);
  }

  // ---------- commentary (fictional matches) ----------
  var T_GOAL = ["GOAL! {s} finds the net for {t}!", "GOAL! {s} smashes it home!",
                "GOAL! What a finish from {s}!", "GOAL! {s} slots it past the keeper."];
  var T_SAVE = ["Great save! {k} keeps out {s}.", "{k} gets down well to deny {s}.",
                "{s} tests {k}, who holds on.", "Fingertip stop from {k} after a {s} strike."];
  var T_WIDE = ["{s} fires wide from distance.", "Off target: {s} drags it past the post.",
                "{s} goes for goal but it flies wide."];
  var T_BLOCK = ["{s}'s shot is blocked by {b}.", "Brave block from {b} to stop {s}."];
  var T_CORNER = ["Corner to {t}.", "{t} win a corner."];
  var T_FOUL = ["Foul by {o} on {v}.", "{o} brings down {v}. Free kick to {t}.", "{v} is clipped by {o}."];
  var T_YEL = ["Yellow card: {o} ({t}) for a late challenge on {v}.", "{o} is booked for a cynical foul on {v}.",
               "Into the book goes {o} ({t})."];

  function say(icon, text, team, key) {
    if (M && M.real) return;               // real matches show the real commentary
    feed.unshift({ m: minuteLabel(), icon: icon, text: text, team: team, key: !!key });
    if (feed.length > 60) feed.pop();
    feedDirty = true;
  }
  function nameOf(p) { return p && p.info ? p.info.name : "?"; }

  // ---------- replay director ----------
  var LEAD = { goal: 1.2, shot: 1.1, card: 0.8 };   // match minutes of build-up
  function evReached(e) { return period > e.half || (period === e.half && clock >= e.t); }
  function evDue(e) { return period > e.half || (period === e.half && clock >= e.t - LEAD[e.kind]); }

  function findPlayer(team, name) {
    var n = norm(name);
    for (var i = 0; i < live.length; i++) {
      var p = live[i];
      if ((team < 0 || p.team === team) && p.info && norm(p.info.name) === n) return p;
    }
    return null;
  }
  function findRec(name, team) {
    var n = norm(name), lists = [];
    [0, 1].forEach(function (t) {
      if (team >= 0 && t !== team) return;
      lists.push(M.lineup[t], M.bench[t]);
    });
    for (var i = 0; i < lists.length; i++) {
      for (var j = 0; j < lists[i].length; j++) if (norm(lists[i][j].name) === n) return lists[i][j];
    }
    return null;
  }

  function applySub(e) {
    var label = dispLabel(e.disp);
    var inRec = findRec(e.inName, e.team);
    var out = findPlayer(e.team, e.outName);
    if (!inRec || inRec.on) return;
    if (out) { out.info.off = label; out.info = inRec; }
    else { var outRec = findRec(e.outName, e.team); if (outRec) outRec.off = label; }
    inRec.on = label;
    if (e.team >= 0) M.subs[e.team]++;
    lineDirty = true;
  }

  function applyCard(I, p) {
    var label = dispLabel(I.disp);
    var r = p ? p.info : findRec(I.name, I.team);
    if (!r) return;
    if (I.color === "yellow") { r.yellow = 1; r.yMin = label; }
    else {
      if (I.second) r.yellow = 2;
      if (p) sendOff(p, label);
      else if (!r.red) { r.red = 1; r.rMin = label; redsList.push({ team: I.team, name: r.name, m: label }); }
    }
    lineDirty = true;
  }

  function creditGoal(I, team) {
    var label = dispLabel(I.disp);
    var r = findRec(I.name, -1);
    if (r) (I.og ? r.og : r.goals).push(label);
    goalsList.push({ team: team, name: I.name, m: label, og: I.og, pen: I.hint === "penalty" });
    lineDirty = true;
  }

  // a goal or card that cannot be shown any more is still put on the record
  function settle(I) {
    if (I.kind === "goal") { score[I.team]++; creditGoal(I, I.team); }
    else if (I.kind === "card") applyCard(I, findPlayer(I.team, I.name));
  }
  function flushHalf(h) {
    if (!M || !M.real) return;
    if (D.cur && D.cur.half <= h) { settle(D.cur); D.cur = null; }
    while (D.instant.length && D.instant[0].half <= h) applySub(D.instant.shift());
    while (D.queue.length && D.queue[0].half <= h) settle(D.queue.shift());
  }

  function startIntent(I) {
    I.age = 0; I.frozen = 0; I.stage = 0;
    var p = findPlayer(I.team, I.name);
    if (!p) {
      // the player may be coming on at about this minute
      for (var k = 0; k < D.instant.length; k++) {
        if (norm(D.instant[k].inName) === norm(I.name)) { applySub(D.instant.splice(k, 1)[0]); break; }
      }
      p = findPlayer(I.team, I.name);
    }
    if (I.kind === "card") {
      if (!p || p.gk) { applyCard(I, p); return; }   // off the pitch, or a keeper: just book him
      I.p = p; D.cur = I; return;
    }
    if (I.og || !p || p.gk) {
      // own goal, or the shooter is not on the pitch: the team's most advanced player shoots
      var cands = live.filter(function (q) { return q.team === I.team && !q.gk; })
                      .sort(function (a, b) { return b.base[0] - a.base[0]; });
      p = cands[0] || null;
    }
    if (!p) { if (I.kind === "goal") settle(I); return; }
    I.p = p; D.cur = I;
    if (I.hint === "penalty") setPiece(I, PL - 11, 34, true);
  }

  function setPiece(I, fx, fy, pen) {
    var q = toPitch(I.team, fx, fy);
    restart(q.x, q.y, I.team);
    ball.setp = { team: I.team, taker: I.p, pen: !!pen };
  }

  function directorStep(dt) {
    if (!M.real || phase !== "play") return;
    while (D.instant.length && evReached(D.instant[0])) applySub(D.instant.shift());
    var nx = D.queue[0];
    if (nx && evDue(nx) && (!D.cur || (D.cur.kind === "shot" && nx.kind !== "shot"))) {
      D.cur = null; startIntent(D.queue.shift());
    }
    var I = D.cur;
    if (!I) return;
    I.age += dt;
    if (I.p && I.p.sent) { if (I.kind !== "shot") settle(I); D.cur = null; return; }
    if (I.kind === "shot") {
      if (period > I.half || clock > I.t + 1.6) D.cur = null;          // the moment has passed
      return;
    }
    if (I.kind === "card" && (I.age > 2 || evReached(I))) {
      // a challenge on anyone close by will do
      for (var k = 0; k < live.length; k++) {
        var o = live[k];
        if (o.team !== I.team && !o.gk && dist(o, I.p) < 1.6) { foul(I.p, o, true); return; }
      }
    }
    if (!evReached(I)) return;
    I.frozen += dt;
    if (I.kind === "card" && I.frozen > 8) {
      // nobody to foul in time: blow up for a foul where he stands
      var v = null, bd = 1e9;
      live.forEach(function (q) { if (q.team !== I.team) { var d = dist(q, I.p); if (d < bd) { bd = d; v = q; } } });
      if (v) foul(I.p, v, true); else { applyCard(I, I.p); D.cur = null; }
    } else if (I.kind === "goal") {
      if (I.stage === 0 && I.frozen > 14) { I.stage = 1; setPiece(I, PL - 21, 34 + rand(-6, 6), false); }
      else if (I.frozen > 30) {
        // last resort: it goes in
        var right = goalX(I.team) === PL;
        ball.owner = null; ball.x = right ? PL + 0.5 : -0.5; ball.y = 34; ball.z = 0; ball.vx = ball.vy = 0;
        goal(I.team, right);
      }
    }
  }
  function freezeAt() {
    var I = D.cur;
    return I && I.kind !== "shot" && I.half === period ? I.t : null;
  }
  function shotIntent(p) {
    var I = D.cur;
    return I && I.kind !== "card" && I.p === p ? I : null;
  }
  function canShoot(I, p) {
    if (ball.setp && ball.setp.taker === p) return true;
    var d = Math.hypot(goalX(p.team) - p.x, 34 - p.y);
    if (I.age > 9 && d < 32) return true;
    if (I.kind === "shot" && I.age > 2.5 && d < 30) return true;
    if (I.hint === "six") return d < 9 || (I.age > 3 && d < 18);
    if (I.hint === "outside") return (d > 15 && d < 30) || (I.age > 3 && d < 30);
    return d < 17 || (I.age > 4 && d < 24);
  }
  function shooterSpot(I) {
    var s = I.side === "R" ? -1 : I.side === "L" ? 1 : 0;
    if (I.hint === "six") return [96.5, 34 + s * 2];
    if (I.hint === "outside") return [80, 34 + s * 7];
    return [90.5, 34 + s * 6];
  }

  // ---------- actions ----------
  function kick(p, tx, ty, speed, loft) {
    var dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy) || 1;
    ball.owner = null;
    ball.vx = dx / d * speed; ball.vy = dy / d * speed;
    ball.vz = loft; ball.z = loft > 0 ? 0.05 : 0;
    ball.last = p.team; ball.kick++; ball.target = null; ball.from = p;
    ball.scripted = false; ball.noBlock = false; ball.forceBlock = false; ball.save = false; ball.setp = null;
    p.cool = 0.35; p.tried = ball.kick;
  }

  function pass(p, m, cross) {
    var tx = m.x + m.vx * 0.7, ty = m.y + m.vy * 0.7;
    var d = Math.hypot(tx - p.x, ty - p.y);
    if (cross) kick(p, tx, ty, d / 1.05, 5.2);         // whipped cross: ~1 s in the air
    else if (d > 24) kick(p, tx, ty, d / 1.55, 6.4);  // lofted: ~1.3 s in the air
    else kick(p, tx, ty, Math.min(26, 4 + d * 1.25), 0);
    ball.target = m; ball.kind = "pass";
    st.passA[p.team]++;
  }

  function shoot(p) {
    var gx = goalX(p.team);
    var d = Math.hypot(gx - p.x, 34 - p.y);
    var I = shotIntent(p);
    var assist = p.recv && p.recv.from.team === p.team && clock - p.recv.t < 1.2 ? p.recv.from : null;
    var off, loft = Math.random() < 0.4 ? rand(1.2, 3) : 0.4, out = I ? I.outcome : null;
    if (out === "goal") off = rand(-1, 1) * (GOAL_HALF - 0.9);
    else if (out === "saved") off = rand(-1, 1) * (GOAL_HALF - 0.6);
    else if (out === "missed") off = (Math.random() < 0.5 ? -1 : 1) * rand(GOAL_HALF + 0.7, GOAL_HALF + 4);
    else if (out === "blocked") off = (Math.random() < 0.5 ? -1 : 1) * (GOAL_HALF + 1.2);
    else off = rand(-1, 1) * (GOAL_HALF + 2 + d * 0.12);        // further out, less accurate
    var onTarget = Math.abs(off) < GOAL_HALF - 0.1;
    var xg = clamp(0.75 * Math.exp(-d / 8.5), 0.02, 0.75);
    st.shots[p.team]++;
    if (onTarget) st.on[p.team]++;
    st.xg[p.team] += xg;
    kick(p, gx, 34 + off, ball.setp && ball.setp.pen ? 22 : rand(22, 29), ball.setp && ball.setp.pen ? 0.3 : loft);
    ball.kind = "shot"; ball.shooter = p; ball.assist = assist;
    if (I) {
      ball.noBlock = out !== "blocked"; ball.forceBlock = out === "blocked";
      ball.save = out === "saved"; ball.scripted = out === "goal";
      if (I.kind === "shot") D.cur = null;
    } else if (M.real) {
      ball.save = onTarget;              // only the real goals go in
    } else {
      ball.save = onTarget && Math.random() < clamp(0.82 - xg * 0.55, 0.5, 0.85);
    }
  }

  // shortest distance from point c to segment a→b
  function segDist(a, b, c) {
    var dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy || 1;
    var t = clamp(((c.x - a.x) * dx + (c.y - a.y) * dy) / l2, 0, 1);
    return Math.hypot(a.x + t * dx - c.x, a.y + t * dy - c.y);
  }

  function nearestOpp(p) {
    var best = null, bd = 1e9;
    live.forEach(function (q) {
      if (q.team === p.team) return;
      var d = dist(p, q);
      if (d < bd) { bd = d; best = q; }
    });
    return { p: best, d: bd };
  }

  function decide(p, forcePass) {
    var gx = goalX(p.team), dir = TEAMS[p.team].dir;
    var dGoal = Math.hypot(gx - p.x, 34 - p.y);
    var press = nearestOpp(p).d;
    var me = toPitch(p.team, p.x, p.y);
    var I = D.cur && D.cur.kind !== "card" && D.cur.team === p.team ? D.cur : null;

    if (I && I.p === p) {                  // the scripted shooter
      if (canShoot(I, p)) { shoot(p); return; }
      p.decide = 0.2; return;              // keep driving at goal
    }
    if (I && I.p && !I.p.sent && Math.random() < (I.age > 1 ? 0.9 : 0.6)) {
      var sq = toPitch(p.team, I.p.x, I.p.y);
      pass(p, I.p, me.x > 80 && Math.abs(me.y - 34) > 12 && sq.x > 86);
      return;
    }
    // the side that must lose the ball for a scripted moment gives it away
    var J = D.cur;
    if (J && J.age > 1.2 && !p.gk && Math.random() < 0.6 &&
        ((J.kind !== "card" && J.team !== p.team) || (J.kind === "card" && J.team === p.team))) {
      var opp = nearestOpp(p).p;
      if (opp) { pass(p, opp); return; }
    }

    if (!forcePass && !p.gk && me.x > 82 && Math.abs(me.y - 34) > 14) {
      // wide in the final third: cross to someone attacking the box
      var tgt = null, ts = -1e9;
      live.forEach(function (m) {
        if (m.team !== p.team || m === p) return;
        var q = toPitch(p.team, m.x, m.y);
        if (q.x < 86 || Math.abs(q.y - 34) > 11) return;
        var open = 99;
        live.forEach(function (o) { if (o.team !== p.team) open = Math.min(open, dist(m, o)); });
        var sc = open + rand(0, 3) - Math.abs(q.y - 34) * 0.15;
        if (sc > ts) { ts = sc; tgt = m; }
      });
      if (tgt && (Math.random() < 0.75 || me.x > 95)) { pass(p, tgt, true); return; }
    }
    var shootNow = M.real ? dGoal < 12 && Math.random() < 0.25
                          : dGoal < 25 && (dGoal < 13 || Math.random() < 0.4);
    if (!forcePass && !p.gk && Math.abs(me.y - 34) < 22 && shootNow) { shoot(p); return; }

    var best = null, bs = -1e9;
    live.forEach(function (m) {
      if (m.team !== p.team || m === p || m.gk) return;
      var d = dist(p, m);
      if (d < 6 || d > (p.gk ? 50 : 42)) return;
      var open = 99;
      live.forEach(function (o) {
        if (o.team === p.team) return;
        open = Math.min(open, segDist(p, m, o), dist(m, o) * 0.8);
      });
      var fwd = (m.x - p.x) * dir;
      var s = fwd * 0.55 + Math.min(open, 8) * 2.2 - d * 0.12 + rand(0, 7);
      if (Math.abs(m.x - gx) < 18 && Math.abs(m.y - 34) < 20) s += 6;   // in the box
      if (m.runT > 0) s += 5;                                           // making a run
      if (open < 1.6) s -= 30;
      if (s > bs) { bs = s; best = m; }
    });
    if (best && (forcePass || p.gk || press < 4.5 || Math.random() < 0.42)) pass(p, best);
    else p.decide = rand(0.35, 0.9);
  }

  function foul(off, vic, forced) {
    st.fouls[off.team]++;
    var t = vic.team, x = clamp(vic.x, 1, PL - 1), y = clamp(vic.y, 1, PW - 1);
    off.cool = 1.2; off.tried = ball.kick + 1;
    restart(x, y, t);
    if (M.real) {
      if (forced && D.cur && D.cur.kind === "card") { applyCard(D.cur, off); D.cur = null; }
      return;
    }
    var info = off.info, r = Math.random(), m = minuteLabel();
    var o = { o: info.name, v: nameOf(vic), t: TEAMS[t].name };
    var canRed = st.red[off.team] < 1;
    if (r < 0.006 && canRed) {
      sendOff(off, m);
      say("red", fill("Straight red! {o} is sent off for a dangerous tackle on {v}!", o), off.team, true);
    } else if (r < 0.15) {
      if (info.yellow) {
        if (!canRed) return;
        info.yellow = 2; st.yel[off.team]++; sendOff(off, m);
        say("red", fill("Second yellow! {o} is sent off!", o), off.team, true);
      } else {
        info.yellow = 1; info.yMin = m; st.yel[off.team]++; lineDirty = true;
        o.t = TEAMS[off.team].name;
        say("yellow", fill(pick(T_YEL), o), off.team, true);
      }
    } else if (Math.random() < 0.45) {
      say("foul", fill(pick(T_FOUL), o), off.team, false);
    }
  }

  function sendOff(p, m) {
    p.info.red = 1; p.info.rMin = m; st.red[p.team]++;
    redsList.push({ team: p.team, name: p.info.name, m: m });
    p.sent = true;
    if (ball.owner === p) ball.owner = null;
    if (ball.target === p) ball.target = null;
    if (ball.setp && ball.setp.taker === p) ball.setp = null;
    rebuildLive(); lineDirty = true;
  }

  function substitute(team) {
    var m = minuteLabel(), bench = M.bench[team];
    var outs = live.filter(function (p) { return p.team === team && !p.gk && !p.info.on; });
    if (!outs.length) return;
    var booked = outs.filter(function (p) { return p.info.yellow; });
    var out = booked.length && Math.random() < 0.5 ? pick(booked) : pick(outs);
    var ins = bench.filter(function (b) { return !b.on && b.cat !== "GK"; });
    if (!ins.length) return;
    var same = ins.filter(function (b) { return b.cat === out.info.cat; });
    var inn = same.length ? same[0] : ins[0];
    out.info.off = m; inn.on = m;
    say("sub", "Substitution, " + TEAMS[team].name + ": " + inn.name + " replaces " + out.info.name + ".", team, true);
    out.info = inn; M.subs[team]++; lineDirty = true;
  }

  // ---------- simulation ----------
  function possTeam() { return ball.owner ? ball.owner.team : ball.last; }

  // offside line for each attacking side: level with the second-last defender,
  // never behind the ball or inside the attackers' own half (team frame)
  function computeLines() {
    [0, 1].forEach(function (t) {
      var xs = [];
      live.forEach(function (q) { if (q.team !== t) xs.push(toPitch(t, q.x, q.y).x); });
      xs.sort(function (a, b) { return b - a; });
      offLine[t] = Math.max(xs[1] || PL / 2, PL / 2, toPitch(t, ball.x, ball.y).x);
    });
  }

  function isCorner() {
    return ball.restart >= 0 && !ball.owner && (ball.x < 1 || ball.x > PL - 1) && (ball.y < 1 || ball.y > PW - 1);
  }

  function slot(list, k, f) { var s = list[k] || list[0]; return s || f; }

  // where a player wants to be, worked out in the team frame (attacking to x = PL)
  function homeSpot(p) {
    var t = p.team, role = p.role, f = p.base, rk = p.rk;
    var att = possTeam() === t;
    var fb = toPitch(t, ball.x, ball.y);
    var side = p.side || (f[1] < 34 ? -1 : 1);     // the wing this player belongs to
    var bs = fb.y < 34 ? -1 : 1;                   // the wing the ball is on
    var drift = Math.sin(simTime * 0.4 + p.wig * 7);
    var nST = M.roleCount[t].ST || 0;
    var x, y, q;

    if (isCorner()) {
      if (ball.restart === t) {                    // our corner: the big men go up
        q = role === "CB" ? slot([[93, 34 + bs], [96, 34 - bs * 5], [91, 34 - bs]], rk)
          : role === "ST" ? slot([[98, 34 + bs * 3], [95.5, 34 - bs * 2], [94, 34 + bs * 6]], rk)
          : role === "FB" ? [62, 34 + side * 16]
          : role === "DM" ? slot([[74, 34], [70, 44]], rk)
          : role === "CM" ? slot([[88, 34 + bs * 6], [86, 34 - bs * 7], [84, 34]], rk)
          : role === "AM" ? slot([[86, 34], [89, 34 - bs * 8]], rk)
          : side === bs ? [97, 34 + bs * 15] : [88, 34 - bs * 10];
      } else {                                     // defending a corner: everyone back
        q = role === "FB" ? (side === bs ? [2, 34 + bs * 3.5] : [2, 34 - bs * 3.5])
          : role === "CB" ? slot([[5.5, 34 + bs], [6, 34 - bs * 4], [7, 34 + bs * 4]], rk)
          : role === "DM" ? slot([[11, 34], [9, 34 - bs * 6]], rk)
          : role === "CM" ? slot([[14, 34 + bs * 5], [10, 34 - bs * 2], [12, 34]], rk)
          : role === "AM" ? slot([[16, 34], [18, 34 + bs * 8]], rk)
          : role === "ST" ? (rk === nST - 1 ? [38, 34] : [12, 34 - bs * 5])
          : side === bs ? [7, 34 + bs * 7] : [8, 34 - bs * 7];
      }
      return toPitch(t, q[0] + drift * 0.6, q[1] + drift * 0.6);
    }

    var I = D.cur && D.cur.kind !== "card" && D.cur.p === p ? D.cur : null;
    if (I && att) {                                // scripted shooter heads for his spot
      q = shooterSpot(I);
      p.runT = Math.max(p.runT, 0.5);
      return toPitch(t, Math.min(q[0], offLine[t] - 0.4), q[1]);
    }

    if (att) {
      var prog = clamp((fb.x - 25) / 65, 0, 1);    // 0 = building up, 1 = deep in their third
      var defLine = clamp(fb.x - 34, 12, 56);
      if (role === "CB") {                         // centre-backs hold the high line
        x = defLine; y = 34 + (f[1] - 34) * 1.15 + (fb.y - 34) * 0.25;
      } else if (role === "FB") {                  // full-backs overlap down their wing
        var over = p.runT > 0 || (side === bs && prog > 0.3 && p.bold > 0.45);
        x = over ? clamp(fb.x + 5, defLine + 8, 93) : defLine + 8 + prog * 14;
        y = over ? 34 + side * 29 : 34 + side * 23;
      } else if (role === "DM") {                  // holding midfielder sits behind the ball
        x = clamp(fb.x - 14, 24, 70); y = 34 + (f[1] - 34) * 0.4 + (fb.y - 34) * 0.4;
      } else if (role === "CM") {                  // box-to-box: arrives at the edge of the box
        x = clamp(fb.x - 5 + prog * 14, 30, 89); y = 34 + (f[1] - 34) * 0.6 + (fb.y - 34) * 0.3;
        if (prog > 0.75 && Math.abs(fb.y - 34) > 14) { x = 91; y = 34 - bs * 2; }   // late run for the cross
      } else if (role === "AM") {                  // between the lines, then into the box
        x = clamp(fb.x + 3 + prog * 8, 36, 89); y = 34 + (f[1] - 34) * 0.7 + (fb.y - 34) * 0.3;
        if (prog > 0.75 && Math.abs(fb.y - 34) > 14) { x = 90; y = 34 + (f[1] - 34) * 0.4 + bs * 2; }
      } else if (role === "WM" || role === "WING") {
        var hi = role === "WING" ? 5 : 0;
        var fbOver = live.some(function (o) { return o.team === t && o.role === "FB" && o.side === side && o.runT > 0; });
        if (side === bs || prog < 0.45) {
          x = clamp(fb.x + 4 + hi, 32 + hi, 95);
          y = fbOver ? 34 + side * 15 : 34 + side * (role === "WING" ? 24 : 27);   // tuck in when the full-back overlaps
        } else {                                   // ball on the far wing: attack the back post
          x = clamp(fb.x + 10, 40, 96); y = 34 + side * 7;
        }
      } else {                                     // strikers
        if (prog > 0.62) {
          if (nST === 1) { x = 94.5; y = 34 + bs * 2; }
          else {
            var near = (f[1] < 34) === (bs < 0);
            x = near ? 96.5 : 92.5; y = near ? 34 + bs * 4 : 34 - bs * 4;
          }
        } else {
          x = clamp(fb.x + 13, 46, 97); y = 34 + (f[1] - 34) * 1.25 + (fb.y - 34) * 0.3;
        }
      }
      if (p.runT > 0 && role !== "CB") {           // a forward run in behind
        x = Math.max(x, Math.min(97, offLine[t] + 3));
        if (role === "CM" || role === "AM" || role === "ST") y = 34 + p.runY;
      }
      x = Math.min(x + drift * 1.5, offLine[t] - 0.4);      // stay onside
      y += drift * 1.5;
    } else {
      // out of possession: compact banks between the ball and goal
      var line = clamp(fb.x - 17, 6, 40), mid = line + 12, top = mid + 13;
      var shift = (fb.y - 34) * 0.45;
      if (role === "CB" || role === "FB") { x = Math.min(line, Math.max(fb.x - 3, 5)); y = 34 + (f[1] - 34) * 0.75 + shift; }
      else if (role === "DM" || role === "CM" || role === "WM") {
        x = Math.min(mid - (role === "DM" ? 3 : 0), fb.x + 5); y = 34 + (f[1] - 34) * 0.8 + shift;
      } else if (role === "AM" || role === "WING") { x = Math.min(mid + 3, fb.x + 7); y = 34 + (f[1] - 34) * 0.85 + shift; }
      else if (nST === 1 || rk > 0) { x = Math.max(top + 4, 48); y = 34 + (f[1] - 34) * 0.4 + shift * 0.4; }   // stays up for the counter
      else { x = top; y = 34 + (f[1] - 34) * 0.6 + shift * 0.6; }
      x += drift; y += drift;
      // defenders near goal pick up the nearest attacker, goal-side of him
      if ((role === "CB" || role === "FB" || role === "DM") && fb.x < 45) {
        var best = null, bd = 9;
        live.forEach(function (o) {
          if (o.team === t || o.gk || o === ball.owner) return;
          var oq = toPitch(t, o.x, o.y), d = Math.hypot(oq.x - x, oq.y - y);
          if (d < bd) { bd = d; best = oq; }
        });
        if (best) {
          var gxv = -best.x, gyv = 34 - best.y, gl = Math.hypot(gxv, gyv) || 1;
          x += (best.x + gxv / gl * 1.8 - x) * 0.7; y += (best.y + gyv / gl * 1.8 - y) * 0.7;
        }
      }
    }
    // a penalty: everyone but the taker and keepers stays out of the box
    if (ball.setp && ball.setp.pen) {
      if (t === ball.setp.team) x = Math.min(x, 85.5); else x = Math.max(x, 19.5);
    }
    x = clamp(x, 3, 100); y = clamp(y, 2, 66);
    return toPitch(t, x, y);
  }

  // attacking players now and then make a forward run
  var RUN_RATE = { FB: 0.05, CB: 0.006, DM: 0.02, CM: 0.12, WM: 0.08, WING: 0.1, AM: 0.12, ST: 0.16 };
  function updateRuns(p, att, dt) {
    if (!att || p.gk || isCorner()) { p.runT = 0; return; }
    if (p.runT > 0) { p.runT -= dt; return; }
    var fb = toPitch(p.team, ball.x, ball.y);
    var rate = (RUN_RATE[p.role] || 0.05) * (fb.x > 40 ? 1 : 0.3) * (p.role === "FB" ? 0.5 + p.bold : 1);
    if (Math.random() < dt * rate) { p.runT = rand(2.5, 4.5); p.runY = rand(-9, 9); }
  }

  function keeperSpot(p) {
    var gx = ownGoalX(p.team), dir = TEAMS[p.team].dir;
    var near = Math.abs(ball.x - gx) < 30;
    return { x: gx + dir * (near ? clamp(6 - Math.abs(ball.y - 34) * 0.12, 1.5, 5) : 2.5),
             y: 34 + clamp((ball.y - 34) * 0.28, -GOAL_HALF + 0.6, GOAL_HALF - 0.6) };
  }

  function moveTo(p, tx, ty, maxSp, dt) {
    var dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy);
    var sp = Math.min(maxSp, d * 1.8);
    var dvx = d > 0.01 ? dx / d * sp : 0, dvy = d > 0.01 ? dy / d * sp : 0;
    var a = Math.min(1, dt * 3.5);
    p.vx += (dvx - p.vx) * a; p.vy += (dvy - p.vy) * a;
    p.x += p.vx * dt; p.y += p.vy * dt;
  }

  function stepPlayers(dt) {
    var owner = ball.owner, pt = possTeam();
    var chaser = [null, null], press = [null, null], cover = [null, null];
    var I = D.cur;
    computeLines();

    if (!owner && phase === "play") {
      var bp = { x: ball.x + ball.vx * 0.45, y: ball.y + ball.vy * 0.45 };
      [0, 1].forEach(function (t) {
        if (ball.restart >= 0 && ball.restart !== t) return;
        var bd = 1e9;
        live.forEach(function (p) {
          if (p.team !== t) return;
          if (p.gk && Math.abs(ball.x - ownGoalX(t)) > 17) return;
          var d = Math.hypot(p.x - bp.x, p.y - bp.y);
          if (d < bd) { bd = d; chaser[t] = p; }
        });
      });
      if (ball.target && !ball.target.sent) chaser[ball.target.team] = ball.target;
      if (ball.setp) { chaser[ball.setp.team] = ball.setp.taker; chaser[1 - ball.setp.team] = null; }
    } else if (owner && phase === "play") {
      var dt2 = 1 - owner.team, ds = [];
      live.forEach(function (p) {
        if (p.team === dt2 && !p.gk) ds.push({ p: p, d: dist(p, owner) });
      });
      ds.sort(function (a, b) { return a.d - b.d; });
      press[dt2] = ds[0] && ds[0].p; cover[dt2] = ds[1] && ds[1].p;
      // a player about to be booked goes looking for a challenge
      if (I && I.kind === "card" && I.p && I.team === dt2) press[dt2] = I.p;
    }
    if (ball.setp) { press = [null, null]; cover = [null, null]; }   // nobody closes down a set-piece taker
    // the side with a scripted attack coming wins the ball back sooner
    var steal = I && I.kind !== "card" ? I.team : -1;

    live.forEach(function (p) {
      p.cool = Math.max(0, p.cool - dt);
      if (phase === "play") updateRuns(p, pt === p.team, dt);
      var t;
      if (phase === "goal") {
        // scoring side mobs the scorer, the others trudge back
        var s = scorer;
        if (s && p.team === s.team && p !== s && phaseT < 1.8) t = { x: s.x, y: s.y };
        else if (p === s && phaseT < 1.8) t = { x: clamp(s.x + TEAMS[s.team].dir * 3, 2, PL - 2), y: s.y < 34 ? 3 : PW - 3 };
        else t = toPitch(p.team, p.gk ? 3 : Math.min(p.base[0] * 0.92, 47), p.base[1]);
        moveTo(p, t.x, t.y, 5.5, dt);
        return;
      }
      if (p === ball.owner) {
        p.hold = Math.max(0, p.hold - dt);
        if (p.gk) { moveTo(p, p.x, p.y, 1, dt); }
        else {
          var me = toPitch(p.team, p.x, p.y), lane = p.base[1];
          var ty = lane + (34 + p.wig * 6 - lane) * clamp((me.x - 62) / 30, 0, 1);
          var tgt = toPitch(p.team, Math.min(me.x + 10, PL), ty);
          var opp = nearestOpp(p);
          if (opp.p && opp.d < 5) tgt.y += (p.y - opp.p.y) * 2.5;
          moveTo(p, tgt.x, tgt.y, 5.1, dt);
        }
        p.x = clamp(p.x, 0.6, PL - 0.6); p.y = clamp(p.y, 0.6, PW - 0.6);
        p.decide -= dt;
        if (p.decide <= 0 && p.hold <= 0) decide(p, p.gk || p.restartPass);
        return;
      }
      if (p === chaser[p.team]) {
        moveTo(p, ball.x + ball.vx * 0.3, ball.y + ball.vy * 0.3, 7.2, dt);
      } else if (p === press[p.team] && ball.owner === owner) {
        var booking = I && I.kind === "card" && I.p === p;
        moveTo(p, owner.x, owner.y, booking ? 7.6 : 6.8, dt);
        var dOwn = dist(p, owner);
        if (booking) {
          if (dOwn < 1.8 && !owner.gk) foul(p, owner, true);
          return;
        }
        var inBox = Math.abs(owner.x - ownGoalX(p.team)) < 17.5 && Math.abs(owner.y - 34) < 21.5;
        if (steal !== p.team && dOwn < 2 && !inBox && !owner.gk && owner.hold <= 0 && Math.random() < dt * FOUL_RATE) {
          foul(p, owner, false); return;
        }
        if (dOwn < 1.4 && owner.hold <= 0 && !owner.gk && Math.random() < dt * (steal === p.team ? 5 : 1.3)) {
          // clean tackle: ball squirts loose
          var a = rand(0, Math.PI * 2), sp = rand(3, 7);
          ball.owner = null; ball.vx = Math.cos(a) * sp; ball.vy = Math.sin(a) * sp;
          ball.last = p.team; ball.kick++; ball.target = null; ball.kind = null;
          owner.cool = 0.7; owner.tried = ball.kick;
        }
      } else if (p === cover[p.team] && owner) {
        var og = ownGoalX(p.team), dx = og - owner.x, dy = 34 - owner.y, d = Math.hypot(dx, dy) || 1;
        moveTo(p, owner.x + dx / d * 7, owner.y + dy / d * 7, 6, dt);
      } else if (p.gk) {
        var k = keeperSpot(p);
        moveTo(p, k.x, k.y, 5, dt);
      } else {
        var h = homeSpot(p);
        // at a restart the other side gives the taker room
        if (ball.restart >= 0 && ball.restart !== p.team && Math.hypot(h.x - ball.x, h.y - ball.y) < 9) {
          var ax = h.x - ball.x, ay = h.y - ball.y, al = Math.hypot(ax, ay) || 1;
          h = { x: ball.x + ax / al * 9, y: ball.y + ay / al * 9 };
        }
        moveTo(p, h.x, h.y, p.runT > 0 ? 7 : pt === p.team ? 6.2 : 5.8, dt);
      }
    });

    // keep players from stacking on top of each other
    for (var i = 0; i < live.length; i++) {
      for (var j = i + 1; j < live.length; j++) {
        var a2 = live[i], b2 = live[j];
        var ddx = b2.x - a2.x, ddy = b2.y - a2.y, dd = Math.hypot(ddx, ddy);
        if (dd > 0.01 && dd < 1.5) {
          var push = (1.5 - dd) * 0.5 / dd;
          a2.x -= ddx * push; a2.y -= ddy * push; b2.x += ddx * push; b2.y += ddy * push;
        }
      }
    }
  }

  function takeBall(p) {
    if (ball.kind === "pass" && ball.last === p.team) {
      st.passC[p.team]++;
      p.recv = { from: ball.from, t: clock };
    } else if (ball.kind === "shot" && ball.last !== p.team && ball.shooter) {
      var o = { s: nameOf(ball.shooter), k: nameOf(p), b: nameOf(p) };
      if (p.gk) { st.saves[p.team]++; say("save", fill(pick(T_SAVE), o), p.team, false); }
      else say("block", fill(pick(T_BLOCK), o), p.team, false);
      if (Math.random() < (p.gk ? 0.3 : 0.4)) {       // parried or deflected behind
        p.cool = 0.4; corner(ball.last, ball.y);
        return;
      }
    }
    var setTaker = ball.setp && ball.setp.taker === p;
    ball.kind = null;
    ball.owner = p; ball.target = null; ball.z = ball.vz = 0;
    ball.last = p.team;
    p.restartPass = ball.restart >= 0 && !setTaker;
    ball.restart = -1;
    p.hold = p.gk ? 1.1 : (p.restartPass ? 0.5 : 0.15);
    p.decide = p.gk ? 1.1 : rand(0.25, 0.8);
    var me = toPitch(p.team, p.x, p.y);
    if (!p.gk && !p.restartPass && me.x > 88 && Math.abs(me.y - 34) < 12) { p.hold = 0.05; p.decide = rand(0.05, 0.25); }
    if (setTaker) { p.hold = 1.3; p.decide = 1.3; }
    p.runT = 0;
  }

  function stepBall(dt) {
    var o = ball.owner;
    if (o) {
      var sp = Math.hypot(o.vx, o.vy), dir = TEAMS[o.team].dir;
      var fx = sp > 0.3 ? o.vx / sp : dir, fy = sp > 0.3 ? o.vy / sp : 0;
      ball.x = o.x + fx * 0.75; ball.y = o.y + fy * 0.75;
      ball.vx = o.vx; ball.vy = o.vy; ball.z = 0;
      return;
    }
    ball.x += ball.vx * dt; ball.y += ball.vy * dt;
    if (ball.z > 0 || ball.vz > 0) {
      ball.vz -= 9.8 * dt; ball.z += ball.vz * dt;
      var air = Math.exp(-0.08 * dt); ball.vx *= air; ball.vy *= air;
      if (ball.z <= 0) {
        ball.z = 0;
        if (ball.vz < -2) ball.vz = -ball.vz * 0.4; else ball.vz = 0;
        ball.vx *= 0.75; ball.vy *= 0.75;
      }
    } else {
      // a struck shot keeps its pace; a rolling pass slows down
      var f = Math.exp(-(ball.kind === "shot" ? 0.25 : 1.05) * dt); ball.vx *= f; ball.vy *= f;
    }
    if (phase !== "play") {
      // in the net: kill the ball against the netting
      if (ball.x < -1.8 || ball.x > PL + 1.8) { ball.x = clamp(ball.x, -1.8, PL + 1.8); ball.vx *= -0.2; }
      ball.y = clamp(ball.y, 34 - GOAL_HALF + 0.2, 34 + GOAL_HALF - 0.2);
      ball.z = Math.min(ball.z, BAR - 0.2);
      return;
    }

    // keeper dives for a shot he is going to save
    if (ball.kind === "shot" && ball.save) {
      var defT = 1 - ball.last, gxs = ownGoalX(defT);
      if (Math.abs(ball.x - gxs) < 2.5) {
        var keeper = null;
        live.forEach(function (q) { if (q.gk && q.team === defT) keeper = q; });
        ball.save = false;
        if (keeper) {
          keeper.x = gxs + TEAMS[defT].dir * 0.6; keeper.y = clamp(ball.y, 34 - GOAL_HALF - 0.5, 34 + GOAL_HALF + 0.5);
          keeper.cool = 0; takeBall(keeper);
          return;
        }
      }
    }

    // first touch / interception / blocks
    var speed = Math.hypot(ball.vx, ball.vy);
    for (var i = 0; i < live.length; i++) {
      var p = live[i];
      if (p.cool > 0 || p.tried === ball.kick) continue;
      if (ball.kind === "shot" && p.team === ball.last) continue;          // nobody blocks his own side's shot
      if (p.gk && ball.kind === "shot") continue;                          // keepers only touch shots by diving
      if (ball.noBlock && p.team !== ball.last) continue;
      if (ball.restart >= 0 && p.team !== ball.restart) continue;
      if (ball.setp && p !== ball.setp.taker) continue;
      if (ball.forceBlock && dist(p, ball) < 2.4 && ball.z < 2) { p.tried = ball.kick; takeBall(p); return; }
      var inBox = Math.abs(ball.x - ownGoalX(p.team)) < 16.5 && Math.abs(ball.y - 34) < 20;
      var reach = p.gk && inBox ? 1.9 : 1.1;
      var high = p.gk && inBox ? 2.7 : 1.5;
      if (dist(p, ball) > reach || ball.z > high) continue;
      p.tried = ball.kick;
      if (p.team !== ball.last && speed > 14) {
        var chance = p.gk ? 0.7 : 0.42;
        if (Math.random() > chance) continue;
      }
      takeBall(p);
      return;
    }

    // out of play
    if (ball.x < 0 || ball.x > PL) {
      var right = ball.x > PL, attacking = right ? 0 : 1;
      var inGoal = Math.abs(ball.y - 34) < GOAL_HALF && ball.z < BAR;
      if (inGoal && (!M.real || (ball.scripted && D.cur && D.cur.kind === "goal"))) { goal(attacking, right); return; }
      if (ball.kind === "shot" && ball.shooter) say("wide", fill(pick(T_WIDE), { s: nameOf(ball.shooter) }), ball.shooter.team, false);
      var defending = 1 - attacking;
      if (ball.last === defending && !inGoal) {      // corner
        corner(attacking, ball.y);
      } else {                                       // goal kick
        restart(right ? PL - 5.5 : 5.5, 34 + (ball.y < 34 ? -6 : 6), defending);
      }
    } else if (ball.y < 0 || ball.y > PW) {
      restart(clamp(ball.x, 1, PL - 1), ball.y < 0 ? 0.3 : PW - 0.3, 1 - ball.last);
    }
  }

  function corner(team, y) {
    var right = goalX(team) === PL;
    st.corners[team]++;
    say("corner", fill(pick(T_CORNER), { t: TEAMS[team].name }), team, false);
    restart(right ? PL - 0.3 : 0.3, y < 34 ? 0.3 : PW - 0.3, team);
  }

  function restart(x, y, team) {
    ball.owner = null;
    ball.x = x; ball.y = y; ball.z = ball.vx = ball.vy = ball.vz = 0;
    ball.restart = team; ball.kick++; ball.target = null; ball.trail.length = 0; ball.kind = null;
    ball.setp = null; ball.scripted = false; ball.noBlock = false; ball.forceBlock = false; ball.save = false;
  }

  function goal(team, right) {
    score[team]++;
    phase = "goal"; phaseT = 0; goalSide = right ? "R" : "L";
    if (M.real) {
      var I = D.cur; D.cur = null;
      if (I) creditGoal(I, team);
      scorer = I && I.p && I.p.team === team && !I.og ? I.p : null;
      ball.kind = null; ball.scripted = false;
      burst(px(34), py(right ? PL : 0), TEAMS[team]);
      return;
    }
    var m = minuteLabel(), own = ball.last !== team;
    var s = ball.kind === "shot" && ball.shooter && ball.shooter.team === team ? ball.shooter : null;
    if (!s) {
      // credit the nearest player: of the scoring side, or of the other side for an own goal
      var side = own ? 1 - team : team, bd = 1e9;
      live.forEach(function (p) {
        if (p.team !== side || (p.gk && !own)) return;
        var d = dist(p, ball);
        if (d < bd) { bd = d; s = p; }
      });
    }
    scorer = s && s.team === team ? s : null;
    if (s) {
      if (s.team === team) s.info.goals.push(m); else s.info.og.push(m);
      goalsList.push({ team: team, name: s.info.name, m: m, og: s.team !== team });
    }
    var txt = s && s.team !== team
      ? "OWN GOAL! " + s.info.name + " turns it into the wrong net."
      : fill(pick(T_GOAL), { s: nameOf(s), t: TEAMS[team].name });
    if (ball.assist && s && s.team === team && ball.assist !== s && !ball.assist.sent) txt += " Assisted by " + ball.assist.info.name + ".";
    say("goal", txt + " " + TEAMS[0].code + " " + score[0] + "\u2013" + score[1] + " " + TEAMS[1].code, team, true);
    ball.kind = null; lineDirty = true;
    burst(px(34), py(right ? PL : 0), TEAMS[team]);
  }

  function burst(x, y, team) {
    var cols = [team.kit, team.trim, "#ffffff", "#fde047"];
    for (var i = 0; i < 110; i++) {
      var a = rand(0, Math.PI * 2), s = rand(60, 320);
      particles.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 100,
                       life: rand(1.2, 2.4), age: 0, c: cols[i % cols.length], r: rand(2, 4),
                       spin: rand(0, 6) });
    }
  }

  function step(dt) {
    simTime += dt;
    if (phase === "play") {
      var adv = dt * 90 / MATCH_SECONDS / SIM_SPEED, hold = M.real ? freezeAt() : null;
      clock = hold != null && clock <= hold ? Math.min(clock + adv, hold) : clock + adv;
      st.poss[possTeam()] += dt;
      if (period === 1 && clock >= HALF_END[0]) {
        phase = "break"; phaseT = 0; breakLabel = "HT";
        flushHalf(1);
        say("whistle", "Half-time: " + TEAMS[0].name + " " + score[0] + "\u2013" + score[1] + " " + TEAMS[1].name + ".", -1, true);
      } else if (period === 2 && clock >= HALF_END[1]) {
        phase = "break"; phaseT = 0; breakLabel = "FT";
        flushHalf(2);
        if (M.real) { score = M.R.final.slice(); nextReal(); }
        var res = score[0] === score[1] ? "The points are shared." :
          (score[0] > score[1] ? TEAMS[0].name : TEAMS[1].name) + " take the win.";
        say("whistle", "Full-time: " + TEAMS[0].name + " " + score[0] + "\u2013" + score[1] + " " + TEAMS[1].name + ". " + res, -1, true);
      } else if (!M.real) {
        [0, 1].forEach(function (t) {
          var plan = M.subPlan[t];
          if (plan.length && clock >= plan[0] && (!ball.owner || ball.restart >= 0)) { plan.shift(); substitute(t); }
        });
      }
    }
    phaseT += dt;
    if (phase === "goal" && phaseT > 3.4) kickoff(scorer ? 1 - scorer.team : (goalSide === "R" ? 1 : 0));
    if (phase === "break") {
      if (breakLabel === "FT") {
        // the next match starts once it has loaded (or straight away for a fictional one)
        if (phaseT > 9 && !waitingNext) { matchday++; newMatch(); }
      } else if (phaseT > 3) {
        period = 2; clock = 45; kickoff(1);
        say("whistle", "The second half is under way.", -1, false);
      }
      return;
    }
    directorStep(dt);
    stepPlayers(dt);
    stepBall(dt);
    ball.trail.push({ x: ball.x, y: ball.y, z: ball.z });
    if (ball.trail.length > 9) ball.trail.shift();
  }

  function stepParticles(dt) {
    for (var i = particles.length - 1; i >= 0; i--) {
      var q = particles[i];
      q.age += dt;
      if (q.age > q.life) { particles.splice(i, 1); continue; }
      q.vy += 260 * dt; q.vx *= Math.exp(-1.2 * dt); q.vy *= Math.exp(-0.6 * dt);
      q.x += q.vx * dt; q.y += q.vy * dt; q.spin += dt * 8;
    }
  }

  // ---------- real match data (ESPN) ----------
  function getJSON(u) {
    return fetch(u).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }
  function ym(d) { return d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2); }

  // completed games of the league's most recent round (games within 4 days of the latest)
  function recentEvents(slug) {
    var now = new Date(), months = [0, 1, 2].map(function (k) {
      return ym(new Date(now.getFullYear(), now.getMonth() - k, 1));
    }), i = 0;
    function next() {
      if (i >= months.length) return Promise.resolve([]);
      return getJSON(API + slug + "/scoreboard?dates=" + months[i++]).then(function (d) {
        var done = (d.events || []).filter(function (e) {
          return e.status && e.status.type && e.status.type.completed;
        });
        return done.length ? done : next();
      });
    }
    return next().then(function (done) {
      done.sort(function (a, b) { return Date.parse(b.date) - Date.parse(a.date); });
      if (!done.length) return [];
      var latest = Date.parse(done[0].date);
      return done.filter(function (e) { return latest - Date.parse(e.date) < 4 * 864e5; });
    });
  }

  function loadReal(tried) {
    tried = tried || [];
    var pool = LEAGUES.filter(function (l) { return tried.indexOf(l.slug) < 0; });
    if (!pool.length) return Promise.reject(new Error("no match"));
    var lg = pick(pool); tried.push(lg.slug);
    return recentEvents(lg.slug).then(function (evs) {
      if (!evs.length) throw new Error("no games");
      var ev = pick(evs);
      return getJSON(API + lg.slug + "/summary?event=" + ev.id).then(function (s) { return parseSummary(s, lg, ev); });
    }).catch(function () { return loadReal(tried); });
  }

  // ESPN minute → sim clock (2nd-half minutes run on from 45)
  function parseMin(disp, value) {
    var m = /^(\d+)'?(?:\+(\d+))?/.exec(String(disp || "").replace(/\s/g, ""));
    if (m && m[2]) return +m[1] + (+m[2]) - 0.5;
    if (value > 0) return value / 60;
    return m ? Math.max(0, +m[1] - 0.5) : 0;
  }
  function addedOf(disp) {
    var m = /\+(\d+)/.exec(String(disp || ""));
    return m ? +m[1] : 0;
  }
  function hintOf(text, typ) {
    var t = String(text || "").toLowerCase(), ty = String(typ || "").toLowerCase();
    var h = /penalty/.test(ty) || /\bpenalty\b/.test(t) && !/penalty area/.test(t) ? "penalty"
      : /six yard box|very close range/.test(t) ? "six"
      : /outside the box|long range|direct free kick|more than 35 yards|from distance/.test(t) ? "outside"
      : /header/.test(t) || /header/.test(ty) ? "header" : "box";
    var side = /left side/.test(t) ? "L" : /right side/.test(t) ? "R" : "C";
    return { hint: h, side: side };
  }

  function parseSummary(s, lg, ev) {
    var comp = s.header.competitions[0];
    var cs = [comp.competitors.filter(function (c) { return c.homeAway === "home"; })[0],
              comp.competitors.filter(function (c) { return c.homeAway === "away"; })[0]];
    if (!cs[0] || !cs[1]) throw new Error("teams");
    var teams = cs.map(function (c) {
      var tm = c.team;
      return { id: String(tm.id), name: tm.displayName, abbr: tm.abbreviation || tm.displayName.slice(0, 3).toUpperCase(),
               color: tm.color, alt: tm.alternateColor,
               logo: (tm.logos && tm.logos[0] && tm.logos[0].href) || tm.logo ||
                     "https://a.espncdn.com/i/teamlogos/soccer/500/" + tm.id + ".png",
               score: +c.score || 0 };
    });
    function teamIdx(team) {
      if (!team) return -1;
      for (var k = 0; k < 2; k++) {
        if ((team.id && String(team.id) === teams[k].id) || norm(team.displayName) === norm(teams[k].name)) return k;
      }
      return -1;
    }
    // line-ups
    var xi = [[], []], bench = [[], []], formation = ["4-4-2", "4-4-2"], uni = [{}, {}];
    (s.rosters || []).forEach(function (r) {
      var k = r.homeAway === "home" ? 0 : r.homeAway === "away" ? 1 : teamIdx(r.team);
      if (k < 0) return;
      formation[k] = r.formation || formation[k];
      uni[k] = r.uniform || {};
      (r.roster || []).forEach(function (e) {
        var a = e.athlete || {};
        var q = { name: a.displayName || a.fullName || "?", short: a.shortName, num: e.jersey || "",
                  code: (e.position && e.position.abbreviation) || "", place: +e.formationPlace || 0 };
        (e.starter ? xi[k] : bench[k]).push(q);
      });
    });
    if (xi[0].length !== 11 || xi[1].length !== 11) throw new Error("line-ups");
    bench.forEach(function (b) { b.sort(function (x, y) { return (+x.num || 99) - (+y.num || 99); }); });

    // kits: the shirts worn in this match, else the club colours
    var kits = [0, 1].map(function (k) {
      var u = uni[k], tm = teams[k];
      var kit = hex(u.color, null) || hex(tm.color, k ? "#e11d48" : "#2563eb");
      return { kit: kit, trim: hex(u.alternateColor, null) || hex(tm.alt, null),
               alt: hex(tm.alt, null), altTrim: kit };
    });

    // scripted events: goals, cards and subs from the key events
    var intents = [], subs = [], halfEnd = [45 + 2, 90 + 4], run = [0, 0];
    var maxAdd = [0, 0];
    (s.keyEvents || []).forEach(function (e) {
      var typ = (e.type && e.type.text) || "", half = (e.period && e.period.number) || 1;
      if (half > 2) return;                                  // extra time / shoot-outs
      var disp = (e.clock && e.clock.displayValue) || "", t = parseMin(disp, e.clock && e.clock.value);
      var parts = (e.participants || []).map(function (q) { return q.athlete && q.athlete.displayName; });
      var team = teamIdx(e.team);
      maxAdd[half - 1] = Math.max(maxAdd[half - 1], addedOf(disp));
      if (typ === "Halftime") halfEnd[0] = 45 + Math.max(1, addedOf(disp));
      if (typ === "End Regular Time") halfEnd[1] = 90 + Math.max(1, addedOf(disp));
      if (e.scoringPlay) {
        // "Goal! Home 0, Away 1." — swap the names out first: some contain digits
        var tx = String(e.text || "").split(teams[0].name).join("#H#").split(teams[1].name).join("#A#");
        var sc = /#H#\s+(\d+),\s+#A#\s+(\d+)/.exec(tx);
        var scoring = team;
        if (sc) {
          var nh = +sc[1], na = +sc[2];
          scoring = nh > run[0] ? 0 : na > run[1] ? 1 : team;
          run = [nh, na];
        } else if (team >= 0) run[team]++;
        if (scoring < 0) return;
        var hs = hintOf(e.text, typ);
        intents.push({ kind: "goal", outcome: "goal", half: half, t: t, disp: disp, team: scoring,
                       name: parts[0] || "", og: /own goal/i.test(typ + " " + (e.text || "")),
                       hint: hs.hint, side: hs.side });
      } else if (typ === "Yellow Card" || typ === "Red Card") {
        if (team < 0 || !parts[0]) return;
        intents.push({ kind: "card", color: typ === "Red Card" ? "red" : "yellow", half: half, t: t, disp: disp,
                       team: team, name: parts[0], second: /second yellow/i.test(e.text || "") });
      } else if (typ === "Substitution") {
        if (team < 0 || !parts[0]) return;
        subs.push({ kind: "sub", half: half, t: t, disp: disp, team: team, inName: parts[0], outName: parts[1] || "" });
      }
    });

    // commentary: shots become scripted attempts; every line goes to the feed
    var comm = [], half = 1;
    var SHOT = { "Shot On Target": "saved", "Shot Off Target": "missed", "Shot Blocked": "blocked",
                 "Penalty - Saved": "saved", "Penalty - Missed": "missed" };
    (s.commentary || []).slice().sort(function (a, b) { return (a.sequence || 0) - (b.sequence || 0); }).forEach(function (c) {
      var pl = c.play || {}, typ = (pl.type && pl.type.text) || "";
      if (pl.period && pl.period.number) half = pl.period.number;
      if (half > 2) return;
      var tm = c.time || pl.clock || {}, disp = tm.displayValue || "";
      var t = disp ? parseMin(disp, tm.value) : (half === 1 ? 0 : 45);
      var team = teamIdx(pl.team);
      var parts = (pl.participants || []).map(function (q) { return q.athlete && q.athlete.displayName; });
      var kind = pl.scoringPlay || /^goal|penalty - scored|own goal/i.test(typ) ? "goal"
        : SHOT[typ] ? "shot_" + SHOT[typ]
        : /woodwork|post|bar/i.test(typ) ? "shot_missed"
        : typ === "Corner Awarded" ? "corner" : typ === "Foul" ? "foul" : typ === "Offside" ? "offside"
        : typ === "Yellow Card" ? "yellow" : typ === "Red Card" ? "red" : typ === "Substitution" ? "sub"
        : /kickoff|halftime|half ends|start 2nd half|end regular time/i.test(typ) ? "whistle"
        : /var/i.test(typ) ? "var" : "info";
      if (typ === "Halftime") half = 1;                      // the line itself belongs to the 1st half
      comm.push({ half: half, t: t, disp: disp, text: c.text || pl.text || "", kind: kind, team: team });
      if (typ === "Halftime") half = 2;
      if (kind.indexOf("shot_") === 0 && team >= 0 && parts[0]) {
        var hs = hintOf(c.text, typ);
        if (/penalty/i.test(typ)) hs.hint = "penalty";
        intents.push({ kind: "shot", outcome: kind.slice(5), half: half, t: t, disp: disp, team: team,
                       name: parts[0], hint: hs.hint, side: hs.side });
      }
    });
    halfEnd[0] = Math.max(halfEnd[0], 45 + maxAdd[0] + 0.5);
    halfEnd[1] = Math.max(halfEnd[1], 90 + maxAdd[1] + 0.5);
    function byTime(a, b) { return a.half - b.half || a.t - b.t; }
    intents.sort(byTime); subs.sort(byTime); comm.sort(byTime);

    // stats, form, head-to-head, table
    var poss = [null, null];
    ((s.boxscore && s.boxscore.teams) || []).forEach(function (bt) {
      var k = teamIdx(bt.team);
      if (k < 0) return;
      (bt.statistics || []).forEach(function (x) { if (x.name === "possessionPct") poss[k] = parseFloat(x.displayValue); });
    });
    var form = [[], []];
    (s.lastFiveGames || []).forEach(function (g) {
      var k = teamIdx(g.team);
      if (k < 0) return;
      form[k] = (g.events || []).slice().sort(function (a, b) { return Date.parse(a.gameDate) - Date.parse(b.gameDate); })
        .map(function (e) {
          return { res: e.gameResult || "", score: e.score || "", at: e.atVs || "vs",
                   opp: (e.opponent && (e.opponent.abbreviation || e.opponent.displayName)) || "" };
        });
    });
    var h2h = null, ss = (s.seasonseries || [])[0];
    if (ss) {
      h2h = { summary: ss.summary || "", games: (ss.events || []).map(function (e) {
        var c = e.competitors || [];
        var hm = c.filter(function (x) { return x.homeAway === "home"; })[0] || c[0] || {};
        var aw = c.filter(function (x) { return x.homeAway === "away"; })[0] || c[1] || {};
        return { date: e.date, home: (hm.team && hm.team.displayName) || "", away: (aw.team && aw.team.displayName) || "",
                 hs: hm.score, as: aw.score };
      }).sort(function (a, b) { return Date.parse(b.date) - Date.parse(a.date); }) };
    }
    var table = [null, null];
    var grp = s.standings && s.standings.groups && s.standings.groups[0];
    ((grp && grp.standings && grp.standings.entries) || []).forEach(function (e) {
      var k = teamIdx({ id: e.id, displayName: e.team });
      if (k < 0) return;
      var v = {};
      (e.stats || []).forEach(function (x) { v[x.abbreviation] = x.displayValue; });
      table[k] = { pos: +v.R || 0, p: v.GP, w: v.W, d: v.D, l: v.L, gd: v.GD, pts: v.P };
    });
    var gi = s.gameInfo || {}, venue = gi.venue || {};
    return {
      id: ev.id, league: lg.name, slug: lg.slug, date: comp.date,
      teams: teams, kits: kits, xi: xi, bench: bench, formation: formation,
      final: [teams[0].score, teams[1].score],
      intents: intents, subs: subs, comm: comm, halfEnd: halfEnd,
      poss: poss, form: form, h2h: h2h, table: table,
      venue: venue.fullName || "", city: (venue.address && venue.address.city) || "",
      country: (venue.address && venue.address.country) || "", attendance: gi.attendance || 0,
      officials: (gi.officials || []).map(function (o) {
        return { name: o.displayName || o.fullName, role: (o.position && (o.position.displayName || o.position.name)) || "" };
      })
    };
  }

  function nextReal() {
    waitingNext = true;
    loadReal().then(function (R) { REAL = R; }, function () { REAL = null; })
      .then(function () { waitingNext = false; });
  }

  // ---------- layout ----------
  function contentBounds() {
    var el = document.querySelector(".page_body") || document.querySelector("div.container-md") ||
             document.querySelector("[role=main]");
    if (!el) return null;
    var r = el.getBoundingClientRect();
    return { l: r.left - 12, r: r.right + 12 };
  }

  function navBottom() {
    var nav = document.querySelector(".navbar-custom");
    return nav ? nav.offsetHeight : 56;
  }

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    var b = contentBounds();
    leftEdge = b ? Math.max(0, b.l) : W / 2;
    rightEdge = b ? Math.min(W, b.r) : W / 2;
    FADE = clamp(Math.min(leftEdge, W - rightEdge) * 0.18, 14, FADE_MAX);

    // vertical pitch in the right margin
    var top = navBottom() + 16, padB = 16;
    var cw = document.documentElement.clientWidth || W;   // excludes the scrollbar
    var x0 = rightEdge + FADE * 0.6 + 8, x1 = cw - Math.max(12, W * 0.012);
    var net = 2.6 / PL;                              // goal nets stick out past each end
    var aw = x1 - x0, ah = (H - top - padB) / (1 + 2 * net);
    active = aw >= MIN_PITCH && ah >= MIN_PITCH * 1.3;
    canvas.style.display = active ? "block" : "none";
    placePanel(top, padB);
    if (!active) return;

    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    field.width = canvas.width; field.height = canvas.height;
    var pw = aw, ph = ah, ratio = ah / aw;           // keep a realistic shape
    if (ratio > 1.75) ph = aw * 1.75; else if (ratio < 1.3) pw = ah / 1.3;
    pitchW = pw; pitchH = ph;
    sw = pw / PW; sl = ph / PL; sm = Math.min(sw, sl);
    ox = x0 + (aw - pw) / 2;
    oy = top + (ah - ph) * (1 + 2 * net) / 2 + ph * net;
    drawField();
  }

  // ---------- drawing ----------
  function drawField() {
    var c = fctx;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    // grass with mowing stripes across the pitch, running on past it
    c.fillStyle = "#3f8d4f"; c.fillRect(0, 0, W, H);
    var sh = PL / 14 * sl, k0 = Math.ceil(oy / sh);
    for (var y = oy - k0 * sh, k = -k0; y < H; y += sh, k++) {
      if (((k % 2) + 2) % 2) { c.fillStyle = "#47975a"; c.fillRect(0, y, W, sh); }
    }
    var cx = ox + pitchW / 2, cy = oy + pitchH / 2;
    var g = c.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.75);
    g.addColorStop(0, "rgba(255,255,255,0.12)");
    g.addColorStop(0.45, "rgba(255,255,255,0)");
    g.addColorStop(1, "rgba(0,20,10,0.38)");
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    c.strokeStyle = "rgba(255,255,255,0.82)";
    c.lineWidth = Math.max(1.2, sm * 0.14);
    c.lineJoin = "round";
    function rect(x, y, lx, wy) { c.strokeRect(px(y), py(x), wy * sw, lx * sl); }
    function ell(x, y, r, a0, a1) {
      c.beginPath(); c.ellipse(px(y), py(x), r * sw, r * sl, 0, a0 || 0, a1 == null ? Math.PI * 2 : a1); c.stroke();
    }
    function spot(x, y) {
      c.beginPath(); c.arc(px(y), py(x), Math.max(1.6, sm * 0.25), 0, Math.PI * 2);
      c.fillStyle = "rgba(255,255,255,0.85)"; c.fill();
    }

    rect(0, 0, PL, PW);
    c.beginPath(); c.moveTo(px(0), py(PL / 2)); c.lineTo(px(PW), py(PL / 2)); c.stroke();
    ell(PL / 2, 34, 9.15); spot(PL / 2, 34);
    var ang = Math.acos(5.5 / 9.15);
    [0, 1].forEach(function (side) {
      var gx = side ? PL : 0, d = side ? -1 : 1;
      rect(side ? PL - 16.5 : 0, 34 - 20.16, 16.5, 40.32);
      rect(side ? PL - 5.5 : 0, 34 - 9.16, 5.5, 18.32);
      spot(gx + d * 11, 34);
      if (side) ell(PL - 11, 34, 9.15, -Math.PI / 2 - ang, -Math.PI / 2 + ang);
      else ell(11, 34, 9.15, Math.PI / 2 - ang, Math.PI / 2 + ang);
      // goal: posts, crossbar seen from above, and a net behind the line
      var gy0 = py(gx), gy1 = py(gx - d * 2.2), gx0 = px(34 - GOAL_HALF), gx1 = px(34 + GOAL_HALF);
      c.save();
      c.fillStyle = "rgba(255,255,255,0.10)";
      c.fillRect(gx0, Math.min(gy0, gy1), gx1 - gx0, Math.abs(gy1 - gy0));
      c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 1;
      for (var xx = gx0; xx <= gx1; xx += 4) { c.beginPath(); c.moveTo(xx, gy0); c.lineTo(xx, gy1); c.stroke(); }
      for (var i = 0; i <= 3; i++) { var yy = gy0 + (gy1 - gy0) * i / 3; c.beginPath(); c.moveTo(gx0, yy); c.lineTo(gx1, yy); c.stroke(); }
      c.strokeStyle = "#ffffff"; c.lineWidth = Math.max(2, sm * 0.22);
      c.beginPath(); c.moveTo(gx0, gy0); c.lineTo(gx0, gy1); c.lineTo(gx1, gy1); c.lineTo(gx1, gy0); c.stroke();
      c.restore();
    });
    [[0, 0, 0], [0, PW, Math.PI / 2], [PL, PW, Math.PI], [PL, 0, Math.PI * 1.5]].forEach(function (k) {
      ell(k[0], k[1], 1, k[2], k[2] + Math.PI / 2);
    });
  }

  function drawPlayers() {
    var r = clamp(sm * 1.0, 3.6, 9);
    var sorted = live.slice().sort(function (a, b) { return a.x - b.x; });
    sorted.forEach(function (p) {
      var t = TEAMS[p.team], x = px(p.y), y = py(p.x);
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.beginPath(); ctx.ellipse(x + r * 0.35, y + r * 0.45, r, r * 0.7, 0, 0, Math.PI * 2); ctx.fill();
      if (p === ball.owner) {
        ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(x, y, r + 3.5, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = p.gk ? t.gk : t.kit;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = Math.max(1.1, r * 0.22); ctx.strokeStyle = t.trim; ctx.stroke();
      if (p.info && p.info.yellow) {          // booked players carry a small yellow tag
        ctx.fillStyle = "#facc15"; ctx.fillRect(x + r * 0.55, y - r * 1.25, r * 0.55, r * 0.75);
      }
      var vx = p.vy * sw, vy = p.vx * sl, sp = Math.hypot(vx, vy);
      if (Math.hypot(p.vx, p.vy) > 0.6 && sp > 0) {
        ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = Math.max(1, r * 0.18);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + vx / sp * r * 0.85, y + vy / sp * r * 0.85); ctx.stroke();
      }
    });
  }

  function drawBall() {
    var r = clamp(sm * 0.55, 2.6, 5.5), lift = sm * 0.9;
    ball.trail.forEach(function (q, i) {
      var a = (i + 1) / ball.trail.length * 0.22;
      ctx.fillStyle = "rgba(255,255,255," + a + ")";
      ctx.beginPath(); ctx.arc(px(q.y), py(q.x) - q.z * lift, r * (0.5 + i / ball.trail.length * 0.4), 0, Math.PI * 2); ctx.fill();
    });
    var x = px(ball.y), y = py(ball.x);
    ctx.fillStyle = "rgba(0,0,0," + (0.3 - Math.min(ball.z, 6) * 0.03) + ")";
    ctx.beginPath(); ctx.ellipse(x + 1.5, y + 2, r * (1 + ball.z * 0.05), r * 0.7, 0, 0, Math.PI * 2); ctx.fill();
    var by = y - ball.z * lift, br = r * (1 + ball.z * 0.07);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(x, by, br, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = "#1f2937";
    ctx.beginPath(); ctx.arc(x, by, br * 0.38, 0, Math.PI * 2); ctx.fill();
  }

  function drawParticles() {
    particles.forEach(function (q) {
      ctx.globalAlpha = Math.max(0, 1 - q.age / q.life);
      ctx.fillStyle = q.c;
      ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.spin);
      ctx.fillRect(-q.r, -q.r * 0.5, q.r * 2, q.r);
      ctx.restore();
    });
    ctx.globalAlpha = 1;
  }

  function drawBand() {
    var a = "rgba(255,255,255," + BAND_ALPHA + ")";
    ctx.fillStyle = a; ctx.fillRect(leftEdge, 0, rightEdge - leftEdge, H);
    var gl = ctx.createLinearGradient(leftEdge - FADE, 0, leftEdge, 0);
    gl.addColorStop(0, "rgba(255,255,255,0)"); gl.addColorStop(1, a);
    ctx.fillStyle = gl; ctx.fillRect(leftEdge - FADE, 0, FADE, H);
    var gr = ctx.createLinearGradient(rightEdge, 0, rightEdge + FADE, 0);
    gr.addColorStop(0, a); gr.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gr; ctx.fillRect(rightEdge, 0, FADE, H);
  }

  function drawBanner() {
    var text = null, color = "#fff", t = phaseT;
    if (phase === "goal" && t < 3.2) { text = "GOAL!"; color = TEAMS[goalSide === "R" ? 0 : 1].kit; }
    else if (phase === "break") text = breakLabel === "HT" ? "HALF TIME" : "FULL TIME";
    if (!text) return;
    var cy = phase === "goal" ? py(goalSide === "R" ? PL * 0.7 : PL * 0.3) : py(PL / 2);
    var pop = Math.min(1, t / 0.25), wob = 1 + Math.sin(t * 6) * 0.04;
    var size = Math.min(64, pitchW * (text.length > 6 ? 0.13 : 0.22)) * (0.6 + 0.4 * pop) * wob;
    ctx.save();
    ctx.globalAlpha = phase === "goal" ? Math.min(1, (3.2 - t) * 2, pop) : pop;
    ctx.font = "900 " + Math.round(size) + "px system-ui, -apple-system, 'Segoe UI', sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.lineWidth = Math.max(3, size * 0.12); ctx.strokeStyle = "rgba(255,255,255,0.95)";
    ctx.strokeText(text, px(34), cy);
    ctx.fillStyle = color; ctx.fillText(text, px(34), cy);
    ctx.restore();
  }

  function draw() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(field, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawPlayers();
    drawBall();
    drawParticles();
    drawBand();
    drawBanner();
  }

  // ---------- match-centre panel ----------
  var CSS =
    "#mc-panel{position:fixed;z-index:5;display:none;flex-direction:column;color:#e2e8f0;" +
    "background:rgba(9,16,28,.88);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);" +
    "border:1px solid rgba(255,255,255,.09);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.35);" +
    "font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.4;overflow:hidden;" +
    "font-variant-numeric:tabular-nums;text-align:left}" +
    "#mc-panel *{box-sizing:border-box}" +
    "#mc-panel a{color:#93c5fd}" +
    "#mc-panel .mc-head{padding:.9em 1em .75em;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,0))}" +
    "#mc-panel .mc-comp{display:flex;justify-content:space-between;align-items:center;gap:.5em;font-size:.78em;" +
    "text-transform:uppercase;letter-spacing:.07em;color:#94a3b8;font-weight:600}" +
    "#mc-panel .mc-live{color:#f87171;font-weight:800;display:inline-flex;align-items:center;gap:.35em;white-space:nowrap}" +
    "#mc-panel .mc-live::before{content:'';width:.5em;height:.5em;border-radius:50%;background:#ef4444;animation:mcpulse 1.4s infinite}" +
    "#mc-panel .mc-live.off{color:#cbd5e1}#mc-panel .mc-live.off::before{background:#94a3b8;animation:none}" +
    "@keyframes mcpulse{50%{opacity:.25}}" +
    "#mc-panel .mc-sb{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:.5em;margin-top:.7em}" +
    "#mc-panel .mc-team{display:flex;flex-direction:column;align-items:center;text-align:center;gap:.3em;font-weight:650;font-size:.9em;line-height:1.15;color:#f8fafc}" +
    "#mc-panel .mc-team img{width:36px;height:36px;object-fit:contain}" +
    "#mc-panel .mc-res{text-align:center;font-size:2.05em;font-weight:800;color:#fff;letter-spacing:.02em;line-height:1.1}" +
    "#mc-panel .mc-clock{display:inline-block;margin-top:.25em;font-size:.4em;font-weight:700;color:#4ade80;" +
    "background:rgba(74,222,128,.13);border-radius:999px;padding:.15em .8em;letter-spacing:.04em}" +
    "#mc-panel .mc-scorers{display:grid;grid-template-columns:1fr 1fr;gap:.6em;margin-top:.55em;font-size:.8em;color:#cbd5e1}" +
    "#mc-panel .mc-scorers>div:last-child{text-align:right}" +
    "#mc-panel .mc-venue{margin-top:.5em;font-size:.76em;color:#94a3b8;text-align:center}" +
    "#mc-panel .mc-tabs{display:flex;border-top:1px solid rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.07)}" +
    "#mc-panel .mc-tabs button{flex:1;background:none;border:0;border-bottom:2px solid transparent;color:#94a3b8;" +
    "padding:.65em .2em;font:inherit;font-size:.82em;font-weight:650;cursor:pointer}" +
    "#mc-panel .mc-tabs button:hover{color:#e2e8f0}" +
    "#mc-panel .mc-tabs button.on{color:#fff;border-bottom-color:#4ade80}" +
    "#mc-panel .mc-body{flex:1;overflow-y:auto;padding:.4em 1em 1em;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.2) transparent}" +
    "#mc-panel .mc-sec{font-size:.74em;text-transform:uppercase;letter-spacing:.08em;color:#94a3b8;margin:1.1em 0 .55em;font-weight:700;display:flex;justify-content:space-between;gap:.5em}" +
    "#mc-panel .mc-stat{margin-bottom:.55em;font-size:.86em}" +
    "#mc-panel .mc-stat .l{display:flex;justify-content:space-between;color:#cbd5e1}" +
    "#mc-panel .mc-stat .l b{color:#fff;font-weight:700}" +
    "#mc-panel .mc-bar{display:flex;gap:3px;height:5px;margin-top:.25em}" +
    "#mc-panel .mc-bar i{display:block;height:100%;border-radius:3px;min-width:2px}" +
    "#mc-panel ul{list-style:none;margin:0;padding:0}" +
    "#mc-panel .mc-feed li{display:grid;grid-template-columns:2.9em 1.4em 1fr;gap:.35em;padding:.45em 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:.84em;color:#cbd5e1}" +
    "#mc-panel .mc-feed li.key{color:#f8fafc}" +
    "#mc-panel .mc-feed li.key .t{font-weight:600}" +
    "#mc-panel .mc-feed .m{color:#94a3b8;font-weight:700}" +
    "#mc-panel .mc-feed li.key .m{color:#4ade80}" +
    "#mc-panel .mc-feed .i{text-align:center}" +
    "#mc-panel .mc-yc,#mc-panel .mc-rc{display:inline-block;width:.62em;height:.85em;border-radius:2px;background:#facc15;vertical-align:-.1em}" +
    "#mc-panel .mc-rc{background:#ef4444}" +
    "#mc-panel .mc-in{color:#4ade80;font-weight:700}#mc-panel .mc-out{color:#f87171;font-weight:700}" +
    "#mc-panel .mc-xi li{display:grid;grid-template-columns:1.9em 1fr auto;gap:.45em;align-items:center;padding:.32em 0;border-bottom:1px solid rgba(255,255,255,.05);font-size:.86em}" +
    "#mc-panel .mc-xi .n{font-weight:800;text-align:center;border-radius:4px;padding:.05em 0;font-size:.9em}" +
    "#mc-panel .mc-xi .nm{color:#f1f5f9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    "#mc-panel .mc-xi .nm small{color:#94a3b8;margin-left:.35em;font-size:.82em}" +
    "#mc-panel .mc-xi li.gone .nm{color:#94a3b8;text-decoration:line-through}" +
    "#mc-panel .mc-xi .ic{font-size:.85em;color:#cbd5e1;white-space:nowrap;display:flex;gap:.4em;align-items:center}" +
    "#mc-panel .mc-mgr{margin-top:.5em;font-size:.8em;color:#94a3b8}" +
    "#mc-panel .mc-mgr b{color:#e2e8f0;font-weight:600}" +
    "#mc-panel .mc-rec{display:flex;justify-content:space-between;text-align:center;font-size:.8em;color:#94a3b8;margin-bottom:.35em}" +
    "#mc-panel .mc-rec b{display:block;font-size:1.55em;color:#fff;line-height:1.15}" +
    "#mc-panel .mc-h2h li{display:grid;grid-template-columns:1fr auto 1fr;gap:.5em;align-items:center;padding:.45em 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:.84em}" +
    "#mc-panel .mc-h2h .d{grid-column:1/4;font-size:.82em;color:#94a3b8;margin-bottom:-.2em}" +
    "#mc-panel .mc-h2h .a{text-align:right}#mc-panel .mc-h2h .w{color:#fff;font-weight:700}" +
    "#mc-panel .mc-h2h .s{font-weight:800;color:#fff;background:rgba(255,255,255,.08);border-radius:4px;padding:.05em .5em;white-space:nowrap}" +
    "#mc-panel .mc-form{display:flex;justify-content:space-between;align-items:center;margin:.35em 0;font-size:.85em}" +
    "#mc-panel .mc-f{display:inline-flex;align-items:center;justify-content:center;width:1.55em;height:1.55em;border-radius:50%;margin-left:.2em;font-size:.78em;font-weight:800;color:#fff;cursor:default}" +
    "#mc-panel .mc-f.W{background:#16a34a}#mc-panel .mc-f.D{background:#64748b}#mc-panel .mc-f.L{background:#dc2626}" +
    "#mc-panel table{width:100%;border-collapse:collapse;font-size:.82em;margin:0}" +
    "#mc-panel th,#mc-panel td{padding:.35em .25em;text-align:center;border:0;border-bottom:1px solid rgba(255,255,255,.06);background:none;color:#cbd5e1}" +
    "#mc-panel th{color:#94a3b8;font-weight:600;font-size:.9em}" +
    "#mc-panel td.c{text-align:left;color:#f1f5f9}" +
    "#mc-panel .mc-kv{display:grid;grid-template-columns:auto 1fr;gap:.4em .9em;font-size:.85em}" +
    "#mc-panel .mc-kv dt{color:#94a3b8;font-weight:500}#mc-panel .mc-kv dd{margin:0;color:#f1f5f9;text-align:right}" +
    "#mc-panel .mc-note{margin-top:1.1em;font-size:.75em;color:#64748b;font-style:italic}" +
    "#mc-panel .mc-dot{display:inline-block;width:.6em;height:.6em;border-radius:50%;margin-right:.4em;vertical-align:.05em}";

  var panel = null, panelTab = "live", P = {}, feedCount = -1;

  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }

  function buildPanel() {
    // the footer scrolls up over the panel, just as it covers the pitch
    var s = document.createElement("style");
    s.textContent = CSS + "footer{position:relative;z-index:6}";
    document.head.appendChild(s);
    panel = el("aside", null, document.body); panel.id = "mc-panel";
    panel.setAttribute("aria-label", "Match centre");
    P.head = el("div", "mc-head", panel);
    var tabs = el("div", "mc-tabs", panel);
    tabs.setAttribute("role", "tablist");
    P.tabs = {};
    [["live", "Live"], ["lineups", "Line-ups"], ["h2h", "H2H"], ["info", "Info"]].forEach(function (t) {
      var b = el("button", null, tabs); b.type = "button"; b.textContent = t[1];
      b.setAttribute("role", "tab");
      b.addEventListener("click", function () { panelTab = t[0]; renderPanel(true); });
      P.tabs[t[0]] = b;
    });
    P.body = el("div", "mc-body", panel);
  }

  function placePanel(top, padB) {
    if (!panel) return;
    var room = leftEdge - FADE * 0.5 - 20;
    panelOn = active && room >= MIN_PANEL;
    panel.style.display = panelOn ? "flex" : "none";
    if (!panelOn) return;
    var w = Math.min(room, MAX_PANEL);
    panel.style.left = Math.max(10, (room - w) / 2 + 10) + "px";
    panel.style.width = w + "px";
    panel.style.top = top + "px";
    panel.style.bottom = padB + "px";
    panel.style.fontSize = clamp(w / 28, 11.5, 14) + "px";
  }

  function crest(t, size) {
    if (t.logo) {
      return '<img src="' + esc(t.logo) + '" alt="" width="' + size + '" height="' + size + '" loading="lazy">';
    }
    return '<svg width="' + size + '" height="' + Math.round(size * 1.15) + '" viewBox="0 0 40 46" aria-hidden="true">' +
      '<path d="M20 2 L37 8 V22 C37 33 29 40 20 44 C11 40 3 33 3 22 V8 Z" fill="' + t.kit + '" stroke="' + t.trim + '" stroke-width="2.5"/>' +
      '<path d="M3 15 H37" stroke="' + t.trim + '" stroke-width="1.5" opacity=".6"/>' +
      '<text x="20" y="31" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui,sans-serif" fill="' + t.trim + '">' + esc(t.code) + '</text></svg>';
  }

  function icon(k) {
    switch (k) {
      case "goal": return "\u26bd";
      case "yellow": return '<span class="mc-yc"></span>';
      case "red": return '<span class="mc-rc"></span>';
      case "sub": return '<span class="mc-in">\u21c4</span>';
      case "save": case "shot_saved": return "\ud83e\udde4";
      case "corner": return "\u2691";
      case "offside": return "\ud83d\udea9";
      case "whistle": case "ko": return "\u23f1";
      case "wide": case "shot_missed": return "\u2197";
      case "block": case "shot_blocked": return "\u26d4";
      case "var": return "\ud83d\udcfa";
      default: return "\u2022";
    }
  }

  function fmtDate(iso, withTime) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    var s = d.toLocaleDateString("en-GB", { weekday: withTime ? "short" : undefined, day: "numeric", month: "short", year: "numeric" });
    return withTime ? s + ", " + d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : s;
  }

  function renderHead() {
    var m = minuteLabel();
    var isLive = !(phase === "break" && breakLabel === "FT");
    var lines = [[], []];
    goalsList.forEach(function (g) {
      lines[g.team].push(esc(short(g.name)) + " " + g.m + (g.og ? " (OG)" : g.pen ? " (pen)" : ""));
    });
    redsList.forEach(function (r) {
      lines[r.team].push('<span class="mc-rc"></span> ' + esc(short(r.name)) + " " + r.m);
    });
    var R = M.real ? M.R : null;
    var comp = R ? esc(R.league) + " \u00b7 " + fmtDate(R.date, false)
                 : "Fictional League \u00b7 Matchday " + M.matchday;
    var badge = !isLive ? "FT" : phase === "break" ? "HT" : R ? "REPLAY" : "LIVE";
    var venue = R ? [R.venue, R.city].filter(Boolean).join(", ") + (R.attendance ? " \u00b7 Att. " + (+R.attendance).toLocaleString("en-GB") : "")
                  : TEAMS[0].club.ground + ", " + TEAMS[0].club.city + " \u00b7 Att. " + M.attendance.toLocaleString("en-GB");
    P.head.innerHTML =
      '<div class="mc-comp"><span>' + comp + '</span>' +
      '<span class="mc-live' + (isLive ? "" : " off") + '">' + badge + '</span></div>' +
      '<div class="mc-sb">' +
        '<div class="mc-team">' + crest(TEAMS[0], 34) + '<span>' + esc(TEAMS[0].name) + '</span></div>' +
        '<div class="mc-res">' + score[0] + ' \u2013 ' + score[1] + '<br><span class="mc-clock">' + m + '</span></div>' +
        '<div class="mc-team">' + crest(TEAMS[1], 34) + '<span>' + esc(TEAMS[1].name) + '</span></div>' +
      '</div>' +
      (lines[0].length || lines[1].length
        ? '<div class="mc-scorers"><div>' + lines[0].join("<br>") + '</div><div>' + lines[1].join("<br>") + '</div></div>' : "") +
      '<div class="mc-venue">' + esc(venue) + '</div>';
  }

  function statRow(label, a, b, fmt) {
    var tot = a + b, pa = tot > 0 ? a / tot : 0.5;
    var f = fmt || function (v) { return v; };
    return '<div class="mc-stat"><div class="l"><b>' + f(a) + '</b><span>' + label + '</span><b>' + f(b) + '</b></div>' +
      '<div class="mc-bar"><i style="flex:' + Math.max(pa, 0.02) + ';background:' + TEAMS[0].ui + (a >= b ? '' : ';opacity:.55') + '"></i>' +
      '<i style="flex:' + Math.max(1 - pa, 0.02) + ';background:' + TEAMS[1].ui + (b >= a ? '' : ';opacity:.55') + '"></i></div></div>';
  }

  function reachedComm() {
    return M.R.comm.filter(function (c) {
      return (phase === "break" && breakLabel === "FT") || evReached(c);
    });
  }

  function renderStats() {
    var head = '<div class="mc-sec"><span>Match stats</span><span>' + esc(TEAMS[0].code) + ' v ' + esc(TEAMS[1].code) + '</span></div>';
    if (M.real) {
      // counted from the real commentary up to this minute
      var c = { shots: [0, 0], on: [0, 0], corners: [0, 0], fouls: [0, 0], offs: [0, 0], yel: [0, 0], red: [0, 0], saves: [0, 0] };
      reachedComm().forEach(function (e) {
        var t = e.team;
        if (t < 0) return;
        if (e.kind === "goal" || e.kind.indexOf("shot_") === 0) c.shots[t]++;
        if (e.kind === "goal" || e.kind === "shot_saved") c.on[t]++;
        if (e.kind === "shot_saved") c.saves[1 - t]++;
        if (e.kind === "corner") c.corners[t]++;
        if (e.kind === "foul") c.fouls[t]++;
        if (e.kind === "offside") c.offs[t]++;
        if (e.kind === "yellow") c.yel[t]++;
        if (e.kind === "red") c.red[t]++;
      });
      var R = M.R, pct = function (v) { return v + "%"; };
      P.stats.innerHTML = head +
        (R.poss[0] != null && R.poss[1] != null
          ? statRow("Possession (full match)", Math.round(R.poss[0]), Math.round(R.poss[1]), pct) : "") +
        statRow("Shots", c.shots[0], c.shots[1]) +
        statRow("Shots on target", c.on[0], c.on[1]) +
        statRow("Saves", c.saves[0], c.saves[1]) +
        statRow("Corners", c.corners[0], c.corners[1]) +
        statRow("Fouls", c.fouls[0], c.fouls[1]) +
        statRow("Offsides", c.offs[0], c.offs[1]) +
        statRow("Yellow cards", c.yel[0], c.yel[1]) +
        statRow("Red cards", c.red[0], c.red[1]);
      return;
    }
    var pt = st.poss[0] + st.poss[1];
    var pp0 = pt > 0 ? Math.round(st.poss[0] / pt * 100) : 50;
    var acc = function (t) { return st.passA[t] ? Math.round(st.passC[t] / st.passA[t] * 100) : 0; };
    var pc = function (v) { return v + "%"; };
    P.stats.innerHTML = head +
      statRow("Possession", pp0, 100 - pp0, pc) +
      statRow("Expected goals (xG)", +st.xg[0].toFixed(2), +st.xg[1].toFixed(2), function (v) { return v.toFixed(2); }) +
      statRow("Shots", st.shots[0], st.shots[1]) +
      statRow("Shots on target", st.on[0], st.on[1]) +
      statRow("Passes", st.passA[0], st.passA[1]) +
      statRow("Pass accuracy", acc(0), acc(1), pc) +
      statRow("Corners", st.corners[0], st.corners[1]) +
      statRow("Saves", st.saves[0], st.saves[1]) +
      statRow("Fouls", st.fouls[0], st.fouls[1]) +
      statRow("Yellow cards", st.yel[0], st.yel[1]) +
      statRow("Red cards", st.red[0], st.red[1]);
  }

  function feedRow(m, ic, text, team, key) {
    var dot = team >= 0 ? '<span class="mc-dot" style="background:' + TEAMS[team].ui + '"></span>' : "";
    return '<li class="' + (key ? "key" : "") + '"><span class="m">' + m + '</span><span class="i">' +
      icon(ic) + '</span><span class="t">' + dot + text + '</span></li>';
  }

  function renderFeed() {
    var rows;
    if (M.real) {
      var list = reachedComm();
      feedCount = list.length;
      rows = list.slice(-80).reverse().map(function (e) {
        var key = /goal|yellow|red|sub|whistle/.test(e.kind);
        return feedRow(e.disp ? dispLabel(e.disp) : "", e.kind, esc(e.text), e.team, key);
      }).join("");
      if (!rows) rows = '<li><span class="m"></span><span class="i"></span><span class="t">Waiting for kick-off\u2026</span></li>';
    } else {
      rows = feed.map(function (e) { return feedRow(e.m, e.icon, e.text, e.team, e.key); }).join("");
    }
    P.feed.innerHTML = '<div class="mc-sec"><span>Commentary</span>' + (M.real ? "<span>ESPN</span>" : "") +
      '</div><ul class="mc-feed">' + rows + '</ul>';
    feedDirty = false;
  }

  function playerIcons(r) {
    var out = [];
    r.goals.forEach(function (m) { out.push('<span title="Goal ' + m + '">\u26bd</span>'); });
    r.og.forEach(function (m) { out.push('<span title="Own goal ' + m + '">\u26bd<small>OG</small></span>'); });
    if (r.yellow) out.push('<span title="Booked ' + r.yMin + '"><span class="mc-yc"></span></span>');
    if (r.red) out.push('<span title="Sent off ' + r.rMin + '"><span class="mc-rc"></span> ' + r.rMin + "</span>");
    if (r.on) out.push('<span class="mc-in" title="Came on">\u25b2 ' + r.on + "</span>");
    if (r.off) out.push('<span class="mc-out" title="Went off">\u25bc ' + r.off + "</span>");
    return out.join("");
  }

  function teamSheet(t) {
    var T = TEAMS[t], numStyle = 'style="background:' + T.kit + ';color:' + T.trim + '"';
    function row(r, i, isXi) {
      var cap = isXi && i === M.cap[t] ? " (C)" : "";
      return '<li class="' + (r.red ? "gone" : "") + '"><span class="n" ' + numStyle + '>' + esc(r.num) + '</span>' +
        '<span class="nm">' + esc(r.name) + cap + (r.pos ? '<small>' + esc(r.pos) + '</small>' : "") + '</span><span class="ic">' + playerIcons(r) + '</span></li>';
    }
    return '<div class="mc-sec"><span>' + esc(T.name) + '</span><span>' + esc(M.formation[t]) + '</span></div>' +
      '<ul class="mc-xi">' + M.lineup[t].map(function (r, i) { return row(r, i, true); }).join("") + '</ul>' +
      '<div class="mc-sec" style="margin-top:.8em"><span>Substitutes</span><span>' + M.subs[t] + ' used</span></div>' +
      '<ul class="mc-xi">' + M.bench[t].map(function (r, i) { return row(r, i, false); }).join("") + '</ul>' +
      (M.manager ? '<div class="mc-mgr">Manager: <b>' + esc(M.manager[t]) + '</b></div>' : "");
  }

  function renderLineups() {
    P.body.innerHTML = teamSheet(0) + teamSheet(1);
    lineDirty = false;
  }

  function renderH2HReal() {
    var R = M.R, html = "";
    if (R.h2h && R.h2h.games.length) {
      html += '<div class="mc-sec"><span>Head-to-head</span><span>' + esc(R.h2h.summary) + '</span></div><ul class="mc-h2h">' +
        R.h2h.games.slice(0, 6).map(function (g) {
          var hs = +g.hs, as = +g.as;
          return '<li><span class="d">' + fmtDate(g.date, false) + '</span>' +
            '<span class="' + (hs > as ? "w" : "") + '">' + esc(g.home) + '</span><span class="s">' + esc(g.hs) + '\u2013' + esc(g.as) + '</span>' +
            '<span class="a ' + (as > hs ? "w" : "") + '">' + esc(g.away) + '</span></li>';
        }).join("") + '</ul>';
    }
    if (R.form[0].length || R.form[1].length) {
      html += '<div class="mc-sec"><span>Form (last 5)</span><span>oldest \u2192 latest</span></div>' + [0, 1].map(function (t) {
        return '<div class="mc-form"><span>' + esc(TEAMS[t].name) + '</span><span>' + R.form[t].map(function (f) {
          var res = /^[WDL]$/.test(f.res) ? f.res : "D";
          return '<span class="mc-f ' + res + '" title="' + esc(f.at + " " + f.opp + " " + f.score) + '">' + esc(f.res || "?") + '</span>';
        }).join("") + '</span></div>';
      }).join("");
    }
    var rows = [0, 1].filter(function (t) { return R.table[t]; })
      .sort(function (a, b) { return R.table[a].pos - R.table[b].pos; });
    if (rows.length) {
      html += '<div class="mc-sec"><span>' + esc(R.league) + ' table</span><span>now</span></div>' +
        '<table><thead><tr><th>#</th><th style="text-align:left">Club</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr></thead><tbody>' +
        rows.map(function (t) {
          var x = R.table[t];
          return '<tr><td>' + x.pos + '</td><td class="c">' + esc(TEAMS[t].code) + '</td><td>' + esc(x.p) + '</td><td>' + esc(x.w) +
            '</td><td>' + esc(x.d) + '</td><td>' + esc(x.l) + '</td><td>' + esc(x.gd) + '</td><td><b style="color:#fff">' + esc(x.pts) + '</b></td></tr>';
        }).join("") + '</tbody></table>';
    }
    P.body.innerHTML = html || '<p class="mc-note">No head-to-head data for this match.</p>';
  }

  function renderH2H() {
    if (M.real) { renderH2HReal(); return; }
    var h = M.h2h, a = M.home, b = M.away;
    var tot = h.played, wa = h.wins[a], wb = h.wins[b];
    var bar = '<div class="mc-bar" style="height:7px"><i style="flex:' + wa + ';background:' + TEAMS[0].ui + '"></i>' +
      '<i style="flex:' + h.draws + ';background:#64748b"></i><i style="flex:' + wb + ';background:' + TEAMS[1].ui + '"></i></div>';
    var list = h.list.map(function (g) {
      var hn = CLUBS[g.home].name, an = CLUBS[g.away].name;
      return '<li><span class="d">' + g.date + ' \u00b7 ' + g.comp + '</span>' +
        '<span class="' + (g.hg > g.ag ? "w" : "") + '">' + hn + '</span><span class="s">' + g.hg + '\u2013' + g.ag + '</span>' +
        '<span class="a ' + (g.ag > g.hg ? "w" : "") + '">' + an + '</span></li>';
    }).join("");
    function form(t) {
      return '<div class="mc-form"><span>' + TEAMS[t].name + '</span><span>' +
        M.form[t].map(function (f) { return '<span class="mc-f ' + f + '">' + f + '</span>'; }).join("") + '</span></div>';
    }
    var rows = [[0, M.table[0]], [1, M.table[1]]].sort(function (x, y) { return x[1].pos - y[1].pos; });
    var table = '<table><thead><tr><th>#</th><th style="text-align:left">Club</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr></thead><tbody>' +
      rows.map(function (r) {
        var x = r[1];
        return '<tr><td>' + x.pos + '</td><td class="c">' + TEAMS[r[0]].code + '</td><td>' + x.p + '</td><td>' + x.w + '</td><td>' + x.d +
          '</td><td>' + x.l + '</td><td>' + (x.gd > 0 ? "+" : "") + x.gd + '</td><td><b style="color:#fff">' + x.pts + '</b></td></tr>';
      }).join("") + '</tbody></table>';
    var pr = M.prob.map(function (p) { return Math.round(p * 100); });
    var prob = '<div class="mc-rec"><div><b>' + pr[0] + '%</b>' + TEAMS[0].code + '</div><div><b>' + pr[1] + '%</b>Draw</div><div><b>' + pr[2] + '%</b>' + TEAMS[1].code + '</div></div>' +
      '<div class="mc-bar" style="height:7px"><i style="flex:' + pr[0] + ';background:' + TEAMS[0].ui + '"></i><i style="flex:' + pr[1] +
      ';background:#64748b"></i><i style="flex:' + pr[2] + ';background:' + TEAMS[1].ui + '"></i></div>';
    P.body.innerHTML =
      '<div class="mc-sec"><span>All-time record</span><span>' + tot + ' meetings</span></div>' +
      '<div class="mc-rec"><div><b>' + wa + '</b>' + TEAMS[0].code + ' wins</div><div><b>' + h.draws + '</b>Draws</div><div><b>' + wb + '</b>' + TEAMS[1].code + ' wins</div></div>' +
      bar +
      '<div class="mc-rec" style="margin-top:.5em"><div>Goals ' + TEAMS[0].code + ': <b style="display:inline;font-size:1em">' + h.goals[a] + '</b></div>' +
      '<div>Goals ' + TEAMS[1].code + ': <b style="display:inline;font-size:1em">' + h.goals[b] + '</b></div></div>' +
      '<div class="mc-sec"><span>Last meetings</span></div><ul class="mc-h2h">' + list + '</ul>' +
      '<div class="mc-sec"><span>Form (last 5)</span><span>oldest \u2192 latest</span></div>' + form(0) + form(1) +
      '<div class="mc-sec"><span>League table</span><span>before kick-off</span></div>' + table +
      '<div class="mc-sec"><span>Pre-match prediction</span></div>' + prob;
  }

  function kv(k, v) { return '<dt>' + k + '</dt><dd>' + v + '</dd>'; }

  function renderInfo() {
    if (M.real) {
      var R = M.R;
      P.body.innerHTML =
        '<div class="mc-sec"><span>Match</span></div><dl class="mc-kv">' +
          kv("Competition", esc(R.league)) + kv("Kick-off", esc(fmtDate(R.date, true))) +
          kv("Final score", phase === "break" && breakLabel === "FT"
             ? esc(TEAMS[0].code + " " + R.final[0] + "\u2013" + R.final[1] + " " + TEAMS[1].code)
             : "<i>revealed at full time</i>") +
          kv("Formations", esc(M.formation[0] + " v " + M.formation[1])) +
          kv("Kits", '<span class="mc-dot" style="background:' + TEAMS[0].kit + '"></span>' + esc(TEAMS[0].code) +
             ' \u00a0<span class="mc-dot" style="background:' + TEAMS[1].kit + '"></span>' + esc(TEAMS[1].code)) +
        '</dl>' +
        '<div class="mc-sec"><span>Venue</span></div><dl class="mc-kv">' +
          kv("Stadium", esc(R.venue || "\u2013")) + kv("City", esc([R.city, R.country].filter(Boolean).join(", ") || "\u2013")) +
          kv("Attendance", R.attendance ? (+R.attendance).toLocaleString("en-GB") : "\u2013") +
        '</dl>' +
        (R.officials.length ? '<div class="mc-sec"><span>Officials</span></div><dl class="mc-kv">' +
          R.officials.map(function (o) { return kv(esc(o.role || "Official"), esc(o.name)); }).join("") + '</dl>' : "") +
        '<p class="mc-note">A re-enactment of a real match. Line-ups, formations, goals, shots, cards, substitutions, ' +
        'their timing, the commentary and the stats come from ESPN; the players\u2019 movement between those events is simulated. ' +
        '<a href="https://www.espn.com/soccer/match/_/gameId/' + esc(R.id) + '" target="_blank" rel="noopener">Match page on ESPN</a></p>';
      return;
    }
    var c = TEAMS[0].club;
    P.body.innerHTML =
      '<div class="mc-sec"><span>Match</span></div><dl class="mc-kv">' +
        kv("Competition", "Fictional League") + kv("Round", "Matchday " + M.matchday) +
        kv("Kick-off", M.kickoff) + kv("Home kit", '<span class="mc-dot" style="background:' + TEAMS[0].kit + '"></span>' + TEAMS[0].code) +
        kv("Away kit", '<span class="mc-dot" style="background:' + TEAMS[1].kit + '"></span>' + TEAMS[1].code) +
      '</dl>' +
      '<div class="mc-sec"><span>Venue</span></div><dl class="mc-kv">' +
        kv("Stadium", c.ground) + kv("City", c.city) + kv("Capacity", c.cap.toLocaleString("en-GB")) +
        kv("Attendance", M.attendance.toLocaleString("en-GB")) + kv("Pitch", "Hybrid grass, 105 \u00d7 68 m") +
        kv("Weather", M.weather) +
      '</dl>' +
      '<div class="mc-sec"><span>Officials</span></div><dl class="mc-kv">' +
        kv("Referee", M.ref) + kv("Assistants", M.ar1 + "<br>" + M.ar2) + kv("Fourth official", M.fourth) + kv("VAR", M.varRef) +
      '</dl>' +
      '<div class="mc-sec"><span>Managers</span></div><dl class="mc-kv">' +
        kv(TEAMS[0].code, M.manager[0]) + kv(TEAMS[1].code, M.manager[1]) +
      '</dl>' +
      '<p class="mc-note">A simulated match: every club, player, official, stadium and result here is made up. ' +
      '(Shown because a real match could not be loaded.)</p>';
  }

  function renderPanel(full) {
    if (!panel || !panelOn || !M) return;
    renderHead();
    if (full) {
      for (var k in P.tabs) {
        P.tabs[k].className = k === panelTab ? "on" : "";
        P.tabs[k].setAttribute("aria-selected", k === panelTab ? "true" : "false");
      }
      P.body.innerHTML = ""; P.body.scrollTop = 0;
      if (panelTab === "live") {
        P.stats = el("div", null, P.body); P.feed = el("div", null, P.body);
        renderStats(); renderFeed();
      } else if (panelTab === "lineups") renderLineups();
      else if (panelTab === "h2h") renderH2H();
      else renderInfo();
      return;
    }
    if (panelTab === "live") {
      renderStats();
      if (M.real ? reachedComm().length !== feedCount : feedDirty) renderFeed();
    } else if (panelTab === "lineups" && lineDirty) renderLineups();
  }

  // ---------- loop ----------
  function frame(now) {
    rafId = requestAnimationFrame(frame);
    if (now - lastT < FRAME_MS - 2) return;
    var dt = Math.min(0.05, (now - lastT) / 1000 || 0);
    lastT = now;
    var prev = M;
    step(dt * SIM_SPEED);
    stepParticles(dt);
    draw();
    if (M !== prev) renderPanel(true);               // a new match began
    else if (now - lastPanel > PANEL_MS) { lastPanel = now; renderPanel(false); }
  }

  function start() {
    if (running || reduceMotion || !active || document.hidden) return;
    running = true; lastT = performance.now();
    rafId = requestAnimationFrame(frame);
  }
  function stop() { running = false; cancelAnimationFrame(rafId); }

  function refresh() {
    layout();
    if (!active) { stop(); return; }
    draw();
    renderPanel(true);
    if (!reduceMotion) start();
  }

  var resizeTimer = 0;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(refresh, 120);
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });

  buildPanel();
  newMatch();                                        // fictional until the real one arrives
  if (window.fetch && window.Promise) {
    loadReal().then(function (R) {
      REAL = R; newMatch();
      if (reduceMotion && active) { draw(); }
    }, function () { /* keep the fictional match */ });
  }
  // let the page lay out first so the content column has its final width
  if (document.readyState === "complete") refresh();
  else window.addEventListener("load", refresh);
  refresh();
})();
