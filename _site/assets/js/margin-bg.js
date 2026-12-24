/*
 * margin-bg.js — subtle ambient animation in the left/right page margins.
 *
 * Theme: "drifting lattice". Small nodes (atoms) drift slowly along a smooth
 * flow field, link to near neighbours with hairline bonds (a plexus), and now
 * and then one node sends out a faint expanding ring, like a scattering event.
 *
 * Beneath the dots, at the bottom of each margin, is the pair distribution
 * function g(r) of the dots in that margin.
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
  var DENSITY = 1 / 7500;       // nodes per px² of margin area
  var LINK_DIST = 115;          // px; max length of a bond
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
  var STIR_R2 = 140 * 140;      // px²; reach of the cursor's disturbance
  var MIN_DIST = 40;            // px; dots never get closer than this
  var MAX_SPEED = 90;           // px/s
  // Bending penalty: a dot whose two nearest bonded neighbours open an angle
  // wider than 120° (i.e. the three sit close to a straight line) is
  // bent back, so dots form a triangulated web rather than chains.
  var ANGLE_COS = Math.cos(120 * Math.PI / 180);  // -0.5
  var ANGLE_K = 600;            // strength of the bending penalty

  // Pair distribution function.
  var GR_MAX = 240;             // px; largest r shown
  var GR_BIN = 4;               // px; histogram bin
  var GR_TAU = 150;             // frames (~5 s) in the running average
  var GR_HEIGHT = 130;          // px; height of the plot area
  var GR_WARMUP = 90;           // unseen steps that settle the dots at start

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

  function makeNode(zone) {
    var c = PALETTE[(Math.random() * PALETTE.length) | 0];
    return {
      x: rand(zone.x0, zone.x1),
      y: rand(0, H),
      vx: 0, vy: 0,
      r: rand(1.1, 2.4),
      c: c,
      phase: rand(0, Math.PI * 2),
      zone: zone
    };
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

    zones = [];
    if (leftEdge >= MIN_MARGIN) zones.push({ x0: 0, x1: leftEdge, side: "L" });
    if (W - rightEdge >= MIN_MARGIN) zones.push({ x0: rightEdge, x1: W, side: "R" });

    // Keep existing nodes where possible so a resize doesn't flash.
    var next = [];
    zones.forEach(function (z) {
      var want = Math.round((z.x1 - z.x0) * H * DENSITY);
      want = Math.max(10, Math.min(want, 168));
      var have = nodes.filter(function (n) { return n.zone.side === z.side; });
      for (var i = 0; i < want; i++) {
        var n = have[i] || makeNode(z);
        n.zone = z;
        if (n.x < z.x0 || n.x > z.x1) n.x = rand(z.x0, z.x1);
        if (n.y > H) n.y = rand(0, H);
        next.push(n);
      }
    });
    nodes = next;
    rings = [];

    // Restart a side's g(r) only if its strip changed size.
    var oldGr = gr, fresh = false;
    gr = {};
    zones.forEach(function (z) {
      var key = z.x0 + "," + z.x1 + "," + H;
      if (oldGr[z.side] && oldGr[z.side].key === key) {
        gr[z.side] = oldGr[z.side];
      } else {
        gr[z.side] = { key: key, g: new Float64Array(Math.ceil(GR_MAX / GR_BIN)), n: 0, top: 0 };
        fresh = true;
      }
    });
    if (fresh) {
      // Let the random start relax out of sight so g(r) opens on a real curve.
      for (var w = 0; w < GR_WARMUP; w++) {
        step(1 / 30);
        if (w > GR_WARMUP / 3) sampleGr();
      }
      rings = [];
    }
  }

  // ---- Pair distribution function ---------------------------------------

  // Add the current dot positions to each margin's running-average g(r).
  //   g(r) = pairs found in [r, r+dr] / pairs expected for random dots
  // Expected: N(N-1)/2 * 2*pi*r*dr / area * f(r). The strip wraps top<->bottom
  // but has hard sides, so only a fraction f(r) of each ring lies inside it
  // (averaged over the strip). With this, uncorrelated dots give g(r) = 1.
  function sampleGr() {
    var period = H + 20, half = period / 2;
    zones.forEach(function (z) {
      var acc = gr[z.side], bins = acc.g.length, width = z.x1 - z.x0;
      var hist = new Float64Array(bins);
      var ns = nodes.filter(function (n) { return n.zone === z; });
      var N = ns.length, i, j;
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
    });
  }

  function drawGr(z) {
    var acc = gr[z.side], g = acc.g, bins = g.length, i;
    var rMax = Math.min(GR_MAX, (H + 20) / 2);
    // Axis box: a little room at the window edge and next to the text column.
    var xa = z.x0 + (z.side === "L" ? 24 : 34), xb = z.x1 - (z.side === "L" ? 34 : 24);
    var yb = H - 30, ht = Math.min(GR_HEIGHT, H * 0.22), ya = yb - ht;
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

  // Smooth, slowly changing flow field built from a few sine waves.
  function flow(x, y, time) {
    var s = 0.0042;
    var a =
      Math.sin(x * s + time * 0.13) +
      Math.cos(y * s * 1.3 - time * 0.11) +
      Math.sin((x + y) * s * 0.6 + time * 0.07);
    return a * Math.PI * 0.66;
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

  // Three-body bending potential. For dot i with nearest bonded neighbours
  // j and k, let c = cos(angle j-i-k). Energy E = K * (ANGLE_COS - c)^2 when
  // c < ANGLE_COS (angle wider than the limit), else 0. Forces are -dE/dr,
  // applied as velocity changes, and they sum to zero over the three dots.
  function bend(dt) {
    if (dt <= 0) return;
    var period = H + 20, half = period / 2, L2 = LINK_DIST * LINK_DIST;
    for (var i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      // Two nearest neighbours within bond range (y measured across the wrap).
      var j1 = null, j2 = null, d1 = L2, d2 = L2, u1x = 0, u1y = 0, u2x = 0, u2y = 0;
      for (var j = 0; j < nodes.length; j++) {
        if (j === i) continue;
        var b = nodes[j];
        if (b.zone !== a.zone) continue;
        var dx = b.x - a.x, dy = b.y - a.y;
        if (dy > half) dy -= period; else if (dy < -half) dy += period;
        var dd = dx * dx + dy * dy;
        if (dd >= d2) continue;
        if (dd < d1) {
          j2 = j1; d2 = d1; u2x = u1x; u2y = u1y;
          j1 = b; d1 = dd; u1x = dx; u1y = dy;
        } else {
          j2 = b; d2 = dd; u2x = dx; u2y = dy;
        }
      }
      if (!j1 || !j2) continue;

      var lu = Math.sqrt(d1), lv = Math.sqrt(d2);
      var ux = u1x / lu, uy = u1y / lu, vx = u2x / lv, vy = u2y / lv;
      var c = ux * vx + uy * vy;
      if (c >= ANGLE_COS) continue;

      // At an exactly straight line the gradient vanishes; nudge sideways.
      if (c < -0.995) {
        var side = Math.random() < 0.5 ? -1 : 1;
        a.vx += -uy * side * 4; a.vy += ux * side * 4;
      }

      // dc/dr_j and dc/dr_k; dc/dr_i is minus their sum.
      var gjx = (vx - c * ux) / lu, gjy = (vy - c * uy) / lu;
      var gkx = (ux - c * vx) / lv, gky = (uy - c * vy) / lv;
      var s = 2 * ANGLE_K * (ANGLE_COS - c) * dt;   // -dE/dc * dt
      j1.vx += s * gjx; j1.vy += s * gjy;
      j2.vx += s * gkx; j2.vy += s * gky;
      a.vx -= s * (gjx + gkx); a.vy -= s * (gjy + gky);
    }
  }

  function step(dt) {
    t += dt;
    var i, n;
    bend(dt);
    for (i = 0; i < nodes.length; i++) {
      n = nodes[i];
      var ang = flow(n.x, n.y, t);
      var speed = 7; // px/s, deliberately slow
      n.vx += (Math.cos(ang) * speed - n.vx) * 0.04;
      n.vy += (Math.sin(ang) * speed - n.vy) * 0.04;

      // Cursor: gentle push away, plus random kicks and a slight swirl that
      // grow with how fast the cursor is moving through the margin.
      var dx = n.x - mouse.x, dy = n.y - mouse.y;
      var d2 = dx * dx + dy * dy;
      if (d2 < STIR_R2) {
        var near = 1 - d2 / STIR_R2;
        var d = Math.sqrt(d2) || 1;
        var push = near * 40;
        n.vx += (dx / d) * push * dt;
        n.vy += (dy / d) * push * dt;
        if (mouse.energy > 0.01) {
          var kick = near * mouse.energy * 1800;
          n.vx += (Math.random() - 0.5) * kick * dt;
          n.vy += (Math.random() - 0.5) * kick * dt;
          var swirl = near * mouse.energy * 160 * mouse.spin;
          n.vx += (-dy / d) * swirl * dt;
          n.vy += (dx / d) * swirl * dt;
        }
      }

      // Speed cap so a fast swipe can't fling dots across the strip.
      var sp2 = n.vx * n.vx + n.vy * n.vy;
      if (sp2 > MAX_SPEED * MAX_SPEED) {
        var s = MAX_SPEED / Math.sqrt(sp2);
        n.vx *= s; n.vy *= s;
      }

      n.x += n.vx * dt;
      n.y += n.vy * dt;
    }

    // Keep dots at least MIN_DIST apart: soft repulsion inside the threshold
    // plus a positional correction so they never overlap even under kicks.
    // Dots wrap top<->bottom, so measure y across that seam too; a few passes
    // settle chains of neighbours pushing on each other.
    var period = H + 20, half = period / 2;
    for (var pass = 0; pass < 3; pass++)
    for (i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      for (var j = i + 1; j < nodes.length; j++) {
        var b = nodes[j];
        if (a.zone !== b.zone) continue;
        var ex = b.x - a.x, ey = b.y - a.y;
        if (ey > half) ey -= period; else if (ey < -half) ey += period;
        if (ex > MIN_DIST || ex < -MIN_DIST || ey > MIN_DIST || ey < -MIN_DIST) continue;
        var e2 = ex * ex + ey * ey;
        if (e2 >= MIN_DIST * MIN_DIST) continue;
        var e = Math.sqrt(e2);
        if (e < 0.01) { ex = Math.random() - 0.5; ey = Math.random() - 0.5; e = Math.hypot(ex, ey); }
        var ux = ex / e, uy = ey / e;
        var overlap = MIN_DIST - e;
        a.x -= ux * overlap * 0.5; a.y -= uy * overlap * 0.5;
        b.x += ux * overlap * 0.5; b.y += uy * overlap * 0.5;
        var rep = (overlap / MIN_DIST) * 30;
        a.vx -= ux * rep; a.vy -= uy * rep;
        b.vx += ux * rep; b.vy += uy * rep;
      }
    }

    for (i = 0; i < nodes.length; i++) {
      n = nodes[i];

      // Wrap vertically, bounce softly off the strip's side edges.
      var z = n.zone;
      if (n.y < -10) n.y += period;
      else if (n.y > H + 10) n.y -= period;
      if (n.x < z.x0) { n.x = z.x0; n.vx = Math.abs(n.vx); }
      else if (n.x > z.x1) { n.x = z.x1; n.vx = -Math.abs(n.vx); }
    }

    // Cursor energy fades out once the mouse stops; while it's moving fast in
    // a margin it leaves small ripples behind.
    mouse.energy *= Math.exp(-dt * 2.5);
    if (mouse.energy > 0.25 && rings.length < 8 && Math.random() < dt * 6 * mouse.energy) {
      var rc = PALETTE[(Math.random() * PALETTE.length) | 0];
      rings.push({
        x: mouse.x + (Math.random() - 0.5) * 30,
        y: mouse.y + (Math.random() - 0.5) * 30,
        r: 0, life: 0.7, c: rc
      });
    }

    // Occasional "scattering" ring.
    if (nodes.length && rings.length < 3 && Math.random() < dt * 0.25) {
      var src = nodes[(Math.random() * nodes.length) | 0];
      rings.push({ x: src.x, y: src.y, r: 0, life: 1, c: src.c });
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
    var L2 = LINK_DIST * LINK_DIST;
    for (var i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      var fa = edgeFade(a.x);
      if (fa <= 0) continue;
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
      var tw = 0.55 + 0.45 * Math.sin(t * 0.9 + n.phase);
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
    sampleGr();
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
    if (!zones.length) { stop(); ctx.clearRect(0, 0, W, H); return; }
    if (reduceMotion) { step(0); draw(); return; }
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
    var inMargin = zones.some(function (z) { return x >= z.x0 && x <= z.x1; });
    if (inMargin && mouse.lt) {
      var dtm = Math.max(now - mouse.lt, 8) / 1000;
      var mx = x - mouse.x, my = y - mouse.y;
      var v = Math.sqrt(mx * mx + my * my) / dtm;          // px/s
      mouse.energy = Math.min(1, Math.max(mouse.energy, v / 900));
      if (Math.random() < 0.05) mouse.spin = -mouse.spin;  // vary the swirl
    }
    mouse.x = x; mouse.y = y; mouse.lt = now;
  }, { passive: true });
  document.addEventListener("mouseleave", function () {
    mouse.x = mouse.y = -1e4;
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });

  // Layout can shift after fonts/images load, so measure again then.
  window.addEventListener("load", refresh);
  refresh();
})();
