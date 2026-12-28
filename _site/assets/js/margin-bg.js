/*
 * margin-bg.js â€” subtle ambient animation in the left/right page margins.
 *
 * Theme: a small molecular dynamics simulation. Each margin is a 2D box of
 * atoms that starts as a square lattice with random velocities and then moves
 * under a Lennard-Jones force. Near neighbours are linked with hairline bonds,
 * and now and then an atom sends out a faint ring, like a scattering event.
 *
 *   Ensemble:   NVT. Number, area and temperature are fixed; a Langevin
 *               thermostat holds T (BAOAB integrator).
 *   Boundaries: periodic top<->bottom, reflecting walls left and right.
 *
 * At the bottom of each margin is the pair distribution function g(r) of its
 * atoms, with a small slider for the thermostat temperature above it (double-
 * click for the default) and buttons to pause and to restart from the lattice.
 *
 * Rules that keep it from pulling attention off the content:
 *   - It draws only in the space outside the main content column and fades
 *     out toward that column. When the margins are too narrow it stops.
 *   - It uses low alpha and the site's blue/teal colours, and caps at ~30 fps.
 *   - It pauses when the tab is hidden and draws one still frame when the
 *     user prefers reduced motion.
 */
(function () {
  "use strict";

  var MIN_MARGIN = 90;          // px; below this a margin is left blank
  var FADE = 110;               // px; fade width next to the content column
  var SPACING = 52;             // px; target spacing of the starting lattice
  var MIN_COLS = 3;             // narrow margins use a tighter lattice instead
  var MAX_ATOMS = 400;          // per margin
  var FRAME_MS = 1000 / 30;     // frame cap
  var PALETTE = [
    [0, 138, 255],   // link colour  #008AFF
    [0, 133, 161],   // hover colour #0085A1
    [94, 114, 228],  // soft indigo
    [64, 180, 200]   // light teal
  ];

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var canvas = document.createElement("canvas");
  canvas.id = "margin-bg";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;top:0;left:0;width:100vw;height:100vh;" +
    "pointer-events:none;z-index:-1;";
  document.body.insertBefore(canvas, document.body.firstChild);
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var W = 0, H = 0, dpr = 1;
  var leftEdge = 0, rightEdge = 0;   // x-range of the content column
  var zones = [];                    // [{x0, x1}] margin strips that are drawn
  var nodes = [];
  var rings = [];
  // energy: 0..1, rises with cursor speed inside a margin and decays when the
  // cursor is still. spin: +1/-1, which way the cursor's wake swirls.
  var mouse = { x: -1e4, y: -1e4, lt: 0, energy: 0, spin: 1 };
  var STIR_R2 = 175 * 175;      // pxÂ²; reach of the cursor's disturbance
  var BURST_RADIUS = 225;       // px
  var MAX_SPEED = 260;          // px/s

  // Molecular dynamics. Atoms have mass 1, so energies are in pxÂ²/sÂ².
  var EPS = 300;                // Lennard-Jones well depth
  var FRICTION = 0.5;           // 1/s; coupling to the thermostat
  var MAX_DT = 1 / 60;          // s; longest integration step
  // Pair distribution function.
  var GR_MAX = 240;             // px; largest r shown
  var GR_BIN = 4;               // px; histogram bin
  var GR_TAU = 150;             // frames (~5 s) in the running average
  var GR_HEIGHT = 130;          // px; height of the plot area

  // Slider position, 0 (cold) .. 1 (hot), per side. In Lennard-Jones units the
  // temperature kT/EPS runs from 0.1 (solid) through 0.5 to 2.5 (hot fluid).
  var T_DEFAULT = 0.5;
  var temp = { L: T_DEFAULT, R: T_DEFAULT };
  var paused = { L: false, R: false };
  function kT(side) { return EPS * 0.5 * Math.pow(5, 2 * temp[side] - 1); }

  var gr = {};                  // per side: "L" / "R"
  var running = false, lastT = 0, rafId = 0, t = 0;

  // Find the horizontal span of the main content column.
  function contentBounds() {
    var el =
      document.querySelector("div.container-md") ||
      document.querySelector(".page_body") ||
      document.querySelector("[role=main]");
    if (!el) return null;
    var r = el.getBoundingClientRect();
    // container-md has 15px padding; use the inner edge of the text.
    var cs = window.getComputedStyle(el);
    var pl = parseFloat(cs.paddingLeft) || 0;
    var pr = parseFloat(cs.paddingRight) || 0;
    return { l: r.left + pl * 0.5, r: r.right - pr * 0.5 };
  }

  function rand(a, b) { return a + Math.random() * (b - a); }

  // Normally distributed random number.
  function gauss() {
    return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
  }

  // Fill a margin with a square lattice and draw velocities from the
  // Maxwell-Boltzmann distribution at the current temperature.
  function fillLattice(z) {
    var w = z.x1 - z.x0, period = H + 20;
    var nx = Math.max(MIN_COLS, Math.round(w / SPACING));
    while (nx > 1 && nx * Math.round(period * nx / w) > MAX_ATOMS) nx--;
    var ny = Math.max(1, Math.round(period * nx / w));
    var ax = w / nx, ay = period / ny, v0 = Math.sqrt(kT(z.side));
    var mx = 0, my = 0;

    z.link = 1.5 * ax;                        // longest bond drawn
    z.sigma = ax / Math.pow(2, 1 / 6);        // potential minimum at the spacing
    z.t = 0;                                  // simulated time, s
    z.nodes = [];
    for (var i = 0; i < nx; i++) {
      for (var j = 0; j < ny; j++) {
        var n = {
          x: z.x0 + (i + 0.5) * ax,
          y: -10 + (j + 0.5) * ay,
          vx: v0 * gauss(), vy: v0 * gauss(),
          fx: 0, fy: 0,
          r: rand(1.1, 2.4),
          c: PALETTE[(Math.random() * PALETTE.length) | 0],
          phase: rand(0, Math.PI * 2),
          zone: z
        };
        mx += n.vx; my += n.vy;
        z.nodes.push(n);
      }
    }
    // No net drift at the start.
    z.nodes.forEach(function (n) { n.vx -= mx / (nx * ny); n.vy -= my / (nx * ny); });
    forces(z);
    gr[z.side] = { g: new Float64Array(Math.ceil(GR_MAX / GR_BIN)), n: 0, top: 0 };
    sampleGr(z);
  }

  function collectNodes() {
    nodes = [];
    zones.forEach(function (z) { nodes = nodes.concat(z.nodes); });
  }

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var b = contentBounds();
    leftEdge = b ? Math.max(0, b.l) : W / 2;
    rightEdge = b ? Math.min(W, b.r) : W / 2;

    var old = zones;
    zones = [];
    if (leftEdge >= MIN_MARGIN) zones.push({ x0: 0, x1: leftEdge, side: "L" });
    if (W - rightEdge >= MIN_MARGIN) zones.push({ x0: rightEdge, x1: W, side: "R" });

    // A strip that kept its size keeps running; otherwise it starts afresh.
    zones.forEach(function (z) {
      z.key = z.x0 + "," + z.x1 + "," + H;
      var same = old.filter(function (o) { return o.side === z.side && o.key === z.key; })[0];
      if (same) {
        z.nodes = same.nodes; z.link = same.link; z.sigma = same.sigma; z.t = same.t;
        z.nodes.forEach(function (n) { n.zone = z; });
      } else {
        fillLattice(z);
      }
    });
    collectNodes();
    rings = [];
  }

  // ---- Pair distribution function ---------------------------------------

  // Add the current atom positions of a margin to its running-average g(r).
  //   g(r) = pairs found in [r, r+dr] / pairs expected for random dots
  // Expected: N(N-1)/2 * 2*pi*r*dr / area * f(r). The strip wraps top<->bottom
  // but has hard sides, so only a fraction f(r) of each ring lies inside it
  // (averaged over the strip). With this, uncorrelated dots give g(r) = 1.
  function sampleGr(z) {
    var period = H + 20, half = period / 2;
    var acc = gr[z.side], bins = acc.g.length, width = z.x1 - z.x0;
    var hist = new Float64Array(bins);
    var ns = z.nodes, N = ns.length, i, j;
    for (i = 0; i < N; i++) {
      for (j = i + 1; j < N; j++) {
        var dx = ns[i].x - ns[j].x, dy = Math.abs(ns[i].y - ns[j].y);
        if (dy > half) dy = period - dy;
        var b = Math.floor(Math.sqrt(dx * dx + dy * dy) / GR_BIN);
        if (b < bins) hist[b]++;
      }
    }
    acc.n = Math.min(acc.n + 1, GR_TAU);
    for (i = 0; i < bins; i++) {
      var r = (i + 0.5) * GR_BIN;
      var th = r > width ? Math.acos(width / r) : 0;
      var f = 1 - (2 / Math.PI) * (th + (r / width) * (1 - Math.sin(th)));
      var want = N * (N - 1) / 2 * 2 * Math.PI * r * GR_BIN / (width * period) * f;
      acc.g[i] += ((want > 0 ? hist[i] / want : 0) - acc.g[i]) / acc.n;
    }
  }

  // Axis box: a little room at the window edge and next to the text column.
  function grBox(z) {
    var yb = H - 30, ht = Math.min(GR_HEIGHT, H * 0.22);
    return {
      xa: z.x0 + (z.side === "L" ? 24 : 34),
      xb: z.x1 - (z.side === "L" ? 34 : 24),
      ya: yb - ht, yb: yb, ht: ht
    };
  }

  function drawGr(z) {
    var acc = gr[z.side], g = acc.g, bins = g.length, i;
    var rMax = Math.min(GR_MAX, (H + 20) / 2);
    var box = grBox(z), xa = box.xa, xb = box.xb, ya = box.ya, yb = box.yb, ht = box.ht;
    if (xb - xa < 30) return;

    // 1-2-1 smoothing, for display only; more of it in a narrow strip, where
    // there are few dots to average over.
    var c = Array.from(g), peak = 0;
    for (var pass = xb - xa < 140 ? 6 : 2; pass > 0; pass--) {
      c = c.map(function (v, k, a) {
        return (a[Math.max(0, k - 1)] + 2 * v + a[Math.min(bins - 1, k + 1)]) / 4;
      });
    }
    for (i = 0; i < bins; i++) if (c[i] > peak) peak = c[i];
    // Ease the vertical scale so the axis doesn't jump about.
    var goal = Math.max(2, peak * 1.12);
    acc.top = acc.top ? acc.top + (goal - acc.top) * 0.05 : goal;

    function X(r) { return xa + (xb - xa) * r / rMax; }
    function Y(v) { return yb - ht * Math.min(v / acc.top, 1); }

    ctx.save();
    ctx.lineJoin = "round";

    // Curve and the soft fill below it.
    ctx.beginPath();
    ctx.moveTo(X(0), Y(0));
    for (i = 0; i < bins; i++) {
      var r = (i + 0.5) * GR_BIN;
      if (r > rMax) break;
      ctx.lineTo(X(r), Y(c[i]));
    }
    ctx.strokeStyle = "rgba(0,110,190,0.6)";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.lineTo(X(Math.min(rMax, (i - 0.5) * GR_BIN)), yb);
    ctx.closePath();
    var fill = ctx.createLinearGradient(0, ya, 0, yb);
    fill.addColorStop(0, "rgba(0,138,255,0.16)");
    fill.addColorStop(1, "rgba(0,138,255,0.03)");
    ctx.fillStyle = fill;
    ctx.fill();

    // Axes, and the g = 1 line of a structureless arrangement.
    ctx.strokeStyle = "rgba(90,105,120,0.4)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(xa, ya); ctx.lineTo(xa, yb); ctx.lineTo(xb, yb);
    ctx.stroke();
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(xa, Y(1)); ctx.lineTo(xb, Y(1));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "rgba(80,92,105,0.75)";
    ctx.font = "10px 'Open Sans', Helvetica, Arial, sans-serif";
    ctx.textBaseline = "middle";
    ctx.textAlign = "right";
    ctx.fillText("1", xa - 5, Y(1));
    ctx.fillText("0", xa - 5, yb);
    ctx.textBaseline = "top";
    ctx.textAlign = "center";
    var tick = xb - xa < 140 ? 100 : 50;
    for (var v = tick; v <= rMax; v += tick) {
      ctx.fillRect(X(v) - 0.5, yb, 1, 3);
      if (X(v) < xb - 34) ctx.fillText(String(v), X(v), yb + 5);
    }
    ctx.textAlign = "right";
    ctx.font = "italic 11px 'Open Sans', Helvetica, Arial, sans-serif";
    ctx.fillText("r (px)", xb, yb + 4);
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText("g(r)", xa - 4, ya - 4);
    ctx.restore();
  }

  // ---- Temperature sliders ----------------------------------------------

  var sliders = {};             // per side: {box, input}

  function makeButton() {
    var b = document.createElement("button");
    b.type = "button";
    return b;
  }

  function setButton(b, title, label, paths) {
    b.title = title;
    b.setAttribute("aria-label", label);
    b.innerHTML =
      '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" ' +
      'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      paths + '</svg>';
  }

  function makeSlider(side) {
    var box = document.createElement("div");
    box.className = "margin-temp";
    var name = document.createElement("span");
    name.textContent = "T";
    name.setAttribute("aria-hidden", "true");
    var input = document.createElement("input");
    input.type = "range";
    input.min = 0; input.max = 100; input.step = 1;
    input.value = T_DEFAULT * 100;
    input.autocomplete = "off";
    input.title = "Temperature (double-click for the default)";
    input.setAttribute("aria-label",
      "Temperature of the dots in the " + (side === "L" ? "left" : "right") + " margin");
    input.addEventListener("input", function () { temp[side] = input.value / 100; });
    input.addEventListener("dblclick", function () {
      input.value = T_DEFAULT * 100;
      temp[side] = T_DEFAULT;
    });
    var where = side === "L" ? "left" : "right";
    var pause = makeButton();
    function showPause() {
      var p = paused[side];
      setButton(pause, p ? "Resume" : "Pause",
        (p ? "Resume" : "Pause") + " the simulation in the " + where + " margin",
        p ? '<path d="M5 3l8 5-8 5z"/>' : '<path d="M5.5 3.5v9M10.5 3.5v9"/>');
    }
    pause.addEventListener("click", function () {
      paused[side] = !paused[side];
      showPause();
    });
    showPause();
    var reset = makeButton();
    setButton(reset, "Restart from a square lattice",
      "Restart the " + where + " margin from a square lattice",
      '<path d="M13.5 8a5.5 5.5 0 1 1-1.7-4"/><path d="M13.6 1.6v3h-3"/>');
    reset.addEventListener("click", function () {
      zones.forEach(function (z) { if (z.side === side) fillLattice(z); });
      collectNodes();
    });
    box.appendChild(name);
    box.appendChild(input);
    box.appendChild(pause);
    box.appendChild(reset);
    document.body.appendChild(box);
    return { box: box, input: input };
  }

  function placeSliders() {
    if (reduceMotion) return;   // a still frame has no temperature to control
    if (!document.getElementById("margin-temp-css")) {
      var css = document.createElement("style");
      css.id = "margin-temp-css";
      var track = "height:1px;background:linear-gradient(90deg,rgba(90,105,120,.4)," +
        "rgba(90,105,120,.4)) center/100% 1px no-repeat;border:0;";
      var thumb = "width:9px;height:9px;border:0;border-radius:50%;background:#5c9fd3;";
      css.textContent =
        ".margin-temp{position:fixed;z-index:1;display:flex;align-items:center;gap:7px;" +
        "height:18px;margin:0;opacity:.7;transition:opacity .25s;" +
        "font:italic 11px 'Open Sans',Helvetica,Arial,sans-serif;color:rgb(80,92,105)}" +
        ".margin-temp:hover,.margin-temp:focus-within{opacity:1}" +
        ".margin-temp.covered{opacity:0;visibility:hidden}" +
        // The short tick marks the default, in the middle of the track.
        ".margin-temp input{-webkit-appearance:none;appearance:none;flex:1;min-width:0;" +
        "width:100%;height:18px;margin:0;padding:0;border:0;cursor:pointer;" +
        "background:linear-gradient(rgba(90,105,120,.4),rgba(90,105,120,.4)) center/1px 7px no-repeat}" +
        ".margin-temp input:focus{outline:none}" +
        ".margin-temp input::-webkit-slider-runnable-track{" + track + "}" +
        ".margin-temp input::-moz-range-track{" + track + "}" +
        ".margin-temp input::-webkit-slider-thumb{-webkit-appearance:none;margin-top:-4px;" + thumb + "}" +
        ".margin-temp input::-moz-range-thumb{" + thumb + "}" +
        ".margin-temp input:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 3px rgba(0,138,255,.25)}" +
        ".margin-temp input:focus-visible::-moz-range-thumb{box-shadow:0 0 0 3px rgba(0,138,255,.25)}" +
        ".margin-temp button{flex:none;display:flex;margin:0;padding:3px;border:0;" +
        "background:none;color:inherit;cursor:pointer;border-radius:50%}" +
        ".margin-temp button+button{margin-left:-5px}" +
        ".margin-temp button:hover{color:#0085A1}" +
        ".margin-temp button:focus{outline:none}" +
        ".margin-temp button:focus-visible{box-shadow:0 0 0 2px rgba(0,138,255,.35)}" +
        "@media print{.margin-temp{display:none}}";
      document.head.appendChild(css);
    }
    ["L", "R"].forEach(function (side) {
      var z = zones.filter(function (q) { return q.side === side; })[0];
      var b = z && grBox(z), w = b ? Math.min(b.xb - b.xa + 4, 205) : 0;
      if (w < 85) {
        if (sliders[side]) sliders[side].box.style.display = "none";
        return;
      }
      var el = (sliders[side] = sliders[side] || makeSlider(side)).box;
      el.style.display = "";
      el.style.left = (b.xa - 4) + "px";
      el.style.top = (b.ya - 42) + "px";   // just above the "g(r)" label
      el.style.width = w + "px";
    });
    hideCovered();
  }

  // The plot lies behind the page, but the slider has to sit in front to be
  // clickable. Hide it while something opaque (e.g. the footer) is over the plot.
  function hideCovered() {
    Object.keys(sliders).forEach(function (side) {
      var el = sliders[side].box, r = el.getBoundingClientRect();
      if (!r.width) return;
      var covered = [r.left + 2, r.right - 2].some(function (x) {
        return document.elementsFromPoint(x, r.bottom).some(function (e) {
          if (el.contains(e) || e === document.body || e === document.documentElement) return false;
          if (/^(img|video|iframe|canvas)$/i.test(e.tagName)) return true;
          var cs = window.getComputedStyle(e);
          return cs.backgroundImage !== "none" ||
            !/^(transparent|rgba\(.*, 0\))$/.test(cs.backgroundColor);
        });
      });
      el.classList.toggle("covered", covered);
    });
  }

  // Opacity multiplier: 0 at the content edge, 1 once FADE px away.
  function edgeFade(x) {
    var d;
    if (x < leftEdge) d = leftEdge - x;
    else if (x > rightEdge) d = x - rightEdge;
    else return 0;
    if (d >= FADE) return 1;
    var k = d / FADE;
    return k * k * (3 - 2 * k);
  }

  // Lennard-Jones forces, U = 4 EPS ((s/r)^12 - (s/r)^6), cut off at 2.5 s and
  // shifted so the force goes smoothly to zero there.
  function ljOverR(r2, s2) {
    var q = s2 / r2, q3 = q * q * q;
    return 24 * EPS * (2 * q3 * q3 - q3) / r2;
  }

  function forces(z) {
    var ns = z.nodes, N = ns.length, period = H + 20, half = period / 2, i, j;
    var s2 = z.sigma * z.sigma, rc = Math.min(2.5 * z.sigma, half), rc2 = rc * rc;
    var fc = ljOverR(rc2, s2) * rc, min2 = 0.64 * s2;
    for (i = 0; i < N; i++) ns[i].fx = ns[i].fy = 0;
    for (i = 0; i < N; i++) {
      var a = ns[i];
      for (j = i + 1; j < N; j++) {
        var b = ns[j], dx = b.x - a.x, dy = b.y - a.y;
        if (dy > half) dy -= period; else if (dy < -half) dy += period;
        var d2 = dx * dx + dy * dy;
        if (d2 >= rc2) continue;
        // Floor on r: keeps a hard cursor kick from blowing up the numbers.
        if (d2 < min2) d2 = min2;
        var f = ljOverR(d2, s2) - fc / Math.sqrt(d2);
        a.fx -= f * dx; a.fy -= f * dy;
        b.fx += f * dx; b.fy += f * dy;
      }
    }
  }

  // One BAOAB Langevin step: half kick, half drift, thermostat, half drift,
  // half kick. Samples the NVT ensemble.
  function integrate(z, h) {
    var ns = z.nodes, period = H + 20, i, n;
    var c1 = Math.exp(-FRICTION * h), c2 = Math.sqrt(kT(z.side) * (1 - c1 * c1));
    for (i = 0; i < ns.length; i++) {
      n = ns[i];
      n.vx += n.fx * h / 2; n.vy += n.fy * h / 2;
      n.x += n.vx * h / 2; n.y += n.vy * h / 2;
      n.vx = c1 * n.vx + c2 * gauss(); n.vy = c1 * n.vy + c2 * gauss();
      n.x += n.vx * h / 2; n.y += n.vy * h / 2;
      if (n.y < -10) n.y += period;
      else if (n.y > H + 10) n.y -= period;
      if (n.x < z.x0) { n.x = 2 * z.x0 - n.x; n.vx = Math.abs(n.vx); }
      else if (n.x > z.x1) { n.x = 2 * z.x1 - n.x; n.vx = -Math.abs(n.vx); }
    }
    forces(z);
    for (i = 0; i < ns.length; i++) {
      n = ns[i];
      n.vx += n.fx * h / 2; n.vy += n.fy * h / 2;
    }
  }

  function limitSpeed(n) {
    var sp = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
    if (sp > MAX_SPEED) { n.vx *= MAX_SPEED / sp; n.vy *= MAX_SPEED / sp; }
  }

  // A click sends nearby dots outward in a single impulse.
  window.addEventListener("click", function (e) {
    if (!running || e.detail === 0 || (e.target.closest &&
        e.target.closest(".margin-temp, a, button, input, nav, footer"))) return;
    var x = e.clientX, y = e.clientY;
    zones.forEach(function (z) {
      if (paused[z.side] || x < z.x0 || x > z.x1) return;
      z.nodes.forEach(function (n) {
        var dx = n.x - x, dy = n.y - y, d = Math.sqrt(dx * dx + dy * dy);
        if (d >= BURST_RADIUS) return;
        var strength = 1 - d * d / (BURST_RADIUS * BURST_RADIUS);
        var angle = d ? Math.atan2(dy, dx) : n.phase;
        n.vx += Math.cos(angle) * strength * MAX_SPEED;
        n.vy += Math.sin(angle) * strength * MAX_SPEED;
        limitSpeed(n);
      });
    });
  });

  // A moving cursor pushes and swirls the lattice while a resting one stays gentle.
  function stir(dt) {
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i], dx = n.x - mouse.x, dy = n.y - mouse.y;
      if (paused[n.zone.side]) continue;
      var d2 = dx * dx + dy * dy;
      if (d2 >= STIR_R2) continue;
      var near = 1 - d2 / STIR_R2, d = Math.sqrt(d2) || 1;
      var power = near * mouse.energy, push = near * 40 + power * 650;
      n.vx += (dx / d) * push * dt;
      n.vy += (dy / d) * push * dt;
      if (mouse.energy > 0.01) {
        var kick = power * 1450, swirl = power * 500 * mouse.spin;
        n.vx += (Math.random() - 0.5) * kick * dt - (dy / d) * swirl * dt;
        n.vy += (Math.random() - 0.5) * kick * dt + (dx / d) * swirl * dt;
      }
      limitSpeed(n);
    }
  }

  function step(dt) {
    t += dt;
    var i, k, sub = Math.max(1, Math.ceil(dt / MAX_DT - 1e-6));
    stir(dt);
    for (k = 0; k < sub; k++) {
      for (i = 0; i < zones.length; i++) {
        if (!paused[zones[i].side]) integrate(zones[i], dt / sub);
      }
    }
    zones.forEach(function (z) { if (!paused[z.side]) z.t += dt; });

    mouse.energy *= Math.exp(-dt * 2.5);

    // Occasional "scattering" ring.
    if (nodes.length && rings.length < 3 && Math.random() < dt * 0.25) {
      var src = nodes[(Math.random() * nodes.length) | 0];
      if (!paused[src.zone.side]) rings.push({ x: src.x, y: src.y, r: 0, life: 1, c: src.c });
    }
    for (i = rings.length - 1; i >= 0; i--) {
      rings[i].r += dt * 26;
      rings[i].life -= dt * 0.28;
      if (rings[i].life <= 0) rings.splice(i, 1);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    if (!zones.length) return;

    // Clip to the margin strips so nothing ever reaches the content.
    ctx.save();
    ctx.beginPath();
    zones.forEach(function (z) { ctx.rect(z.x0, 0, z.x1 - z.x0, H); });
    ctx.clip();

    // Lowest layer: g(r); everything else goes on top.
    zones.forEach(drawGr);

    // Faint glow at the outer edges of the window.
    zones.forEach(function (z) {
      var outer = z.side === "L" ? z.x0 : z.x1;
      var inner = z.side === "L" ? z.x1 : z.x0;
      var g = ctx.createLinearGradient(outer, 0, inner, 0);
      var pulse = 0.035 + 0.015 * Math.sin(t * 0.25 + (z.side === "L" ? 0 : 2));
      g.addColorStop(0, "rgba(0,138,255," + pulse.toFixed(3) + ")");
      g.addColorStop(1, "rgba(0,138,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(z.x0, 0, z.x1 - z.x0, H);
    });

    // Bonds.
    ctx.lineWidth = 0.7;
    for (var i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      var fa = edgeFade(a.x);
      if (fa <= 0) continue;
      var L2 = a.zone.link * a.zone.link;
      for (var j = i + 1; j < nodes.length; j++) {
        var b = nodes[j];
        if (a.zone !== b.zone) continue;
        var dx = a.x - b.x, dy = a.y - b.y;
        var d2 = dx * dx + dy * dy;
        if (d2 > L2) continue;
        var alpha = (1 - d2 / L2) * 0.22 * Math.min(fa, edgeFade(b.x));
        if (alpha < 0.01) continue;
        ctx.strokeStyle = "rgba(" + a.c[0] + "," + a.c[1] + "," + a.c[2] + "," + alpha.toFixed(3) + ")";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    // Nodes, with a slow twinkle.
    for (var k = 0; k < nodes.length; k++) {
      var n = nodes[k];
      var f = edgeFade(n.x);
      if (f <= 0) continue;
      var tw = 0.55 + 0.45 * Math.sin(n.zone.t * 0.9 + n.phase);
      var al = (0.18 + 0.32 * tw) * f;
      ctx.fillStyle = "rgba(" + n.c[0] + "," + n.c[1] + "," + n.c[2] + "," + al.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rings.
    ctx.lineWidth = 1;
    rings.forEach(function (r) {
      var al = r.life * r.life * 0.28 * edgeFade(r.x);
      if (al < 0.005) return;
      ctx.strokeStyle = "rgba(" + r.c[0] + "," + r.c[1] + "," + r.c[2] + "," + al.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.restore();
  }

  function frame(now) {
    if (!running) return;
    rafId = requestAnimationFrame(frame);
    if (now - lastT < FRAME_MS) return;
    var dt = Math.min((now - lastT) / 1000, 0.1);
    lastT = now;
    step(dt);
    zones.forEach(function (z) { if (!paused[z.side]) sampleGr(z); });
    draw();
  }

  function start() {
    if (running || reduceMotion || !zones.length) return;
    running = true;
    lastT = performance.now();
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(rafId);
  }

  function refresh() {
    layout();
    placeSliders();
    if (!zones.length) { stop(); ctx.clearRect(0, 0, W, H); return; }
    if (reduceMotion) { draw(); return; }
    start();
  }

  var resizeTimer = 0;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(refresh, 150);
  });
  window.addEventListener("mousemove", function (e) {
    var now = performance.now();
    var x = e.clientX, y = e.clientY;
    var inMargin = zones.some(function (z) {
      return !paused[z.side] && x >= z.x0 && x <= z.x1;
    });
    if (!inMargin || (e.target.closest && e.target.closest(".margin-temp"))) {
      mouse.x = mouse.y = -1e4; mouse.lt = mouse.energy = 0;
      return;
    }
    if (mouse.lt) {
      var dtm = Math.max(now - mouse.lt, 8) / 1000;
      var mx = x - mouse.x, my = y - mouse.y;
      var v = Math.sqrt(mx * mx + my * my) / dtm;          // px/s
      mouse.energy = Math.min(1, Math.max(mouse.energy, v / 450));
      if (Math.random() < 0.05) mouse.spin = -mouse.spin;  // vary the swirl
    }
    mouse.x = x; mouse.y = y; mouse.lt = now;
  }, { passive: true });
  window.addEventListener("scroll", hideCovered, { passive: true });
  document.addEventListener("mouseleave", function () {
    mouse.x = mouse.y = -1e4;
    mouse.lt = mouse.energy = 0;
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });

  // Layout can shift after fonts/images load, so measure again then.
  window.addEventListener("load", refresh);
  refresh();
})();
