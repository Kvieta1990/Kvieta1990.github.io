// Snow coordinates are relative to the text column and the top of the footer.
(() => {
  "use strict";
  const footer = document.querySelector("body > footer");
  const header = document.querySelector(".navbar-custom");
  const column = document.querySelector(".page_body, article.blog-post") ||
    document.querySelector('[role="main"]');
  if (!footer || !column || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const SKY = 300; // flakes start this far above the snow surface, however deep it is
  const FAST_SWEEP = 800; // horizontal CSS pixels per second
  const canvas = document.createElement("canvas");
  canvas.id = "footer-snow";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;left:0;top:0;pointer-events:none;z-index:10";
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  document.body.appendChild(canvas);

  const flakes = [], balls = [], powder = [];
  const random = (lo, hi) => lo + Math.random() * (hi - lo);
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(x, hi));
  let width = 0, left = 0, depth = new Float32Array(0);
  let limit = 0; // deepest snow allowed: from the footer up to the page header
  let last = performance.now(), frame, pointer, visible = false;

  function measure() {
    const rect = column.getBoundingClientRect();
    const style = getComputedStyle(column);
    left = rect.left + parseFloat(style.paddingLeft);
    const w = Math.floor(rect.right - parseFloat(style.paddingRight) - left);
    if (w < 1 || w === width) return;
    // Resample the drift so resizing doesn't erase cleared paths.
    const next = new Float32Array(Math.ceil(w / 3));
    for (let i = 0; i < next.length; i++) {
      next[i] = depth[Math.floor(i * depth.length / next.length)] || 0;
    }
    depth = next;
    if (width) {
      for (const p of [...flakes, ...balls, ...powder]) p.x *= w / width;
    }
    width = w;
    flakes.length = Math.min(flakes.length, Math.ceil(width / 14));
    while (flakes.length < Math.ceil(width / 14)) {
      const x = random(0, width);
      flakes.push({ x, y: -surface(x) - random(0, SKY), r: random(1, 2.2),
        speed: random(44, 84), phase: random(0, 6.28) });
    }
    pointer = null;
  }

  function edgeFade(x) {
    const t = clamp(Math.min(x, width - x) / Math.min(90, width * .18), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // Height of the snow surface above the footer.
  function surface(x) {
    return (depth[Math.floor(x / 3)] || 0) * edgeFade(x);
  }

  function deposit(i) {
    // Spread the same amount of snow over a broad, gently rounded drift.
    const spread = 32;
    for (let j = Math.max(0, i - spread); j <= Math.min(depth.length - 1, i + spread); j++) {
      const weight = 1 + Math.cos((i - j) * Math.PI / spread);
      depth[j] = Math.min(limit, depth[j] + 4.4 * weight / spread);
    }
  }

  function clearSnow(fromX, toX, radius) {
    const from = Math.max(0, Math.floor((Math.min(fromX, toX) - radius) / 3));
    const to = Math.min(depth.length - 1, Math.floor((Math.max(fromX, toX) + radius) / 3));
    let area = 0;
    for (let i = from; i <= to; i++) {
      area += depth[i] * edgeFade(i * 3) * 1.8;
      depth[i] = 0;
    }
    return area;
  }

  function moveBall(ball, x) {
    const radius = ball.r;
    ball.area += clearSnow(ball.x, x, radius);
    ball.angle += (x - ball.x) / radius;
    ball.x = x;
    if (x <= 0 || x >= width) {
      ball.falling = true;
      ball.vx = (x <= 0 ? -1 : 1) * clamp(Math.abs(ball.vx) * 0.25, 55, 150);
      ball.y = -ball.r;
      ball.vy = -35;
    }
  }

  function roll(ball, x) {
    const dir = Math.sign(x - ball.x);
    if (!dir) return;
    // Find neighbours before moving so a long pointer step can't skip a ball.
    const ahead = balls.filter(b => !b.falling && b !== ball && dir * (b.x - ball.x) >= 0)
      .sort((a, b) => dir * (a.x - b.x));
    moveBall(ball, x);
    for (const next of ahead) {
      // Both circles rest on the same baseline, even when their radii differ.
      const spacing = 2 * Math.sqrt(ball.r * next.r);
      if (dir * (next.x - ball.x) > spacing) break;
      const speed = Math.abs(ball.vx);
      next.vx = dir * Math.max(dir * next.vx, speed * .9);
      ball.vx *= .35;
      // Rolling through fresh snow can enlarge the ball during contact.
      let gap = spacing;
      do {
        moveBall(next, ball.x + dir * gap);
        gap = 2 * Math.sqrt(ball.r * next.r);
      } while (!next.falling && gap - dir * (next.x - ball.x) > .1);
      ball = next;
    }
  }

  // A fast brush sends loose snow skimming toward the edge, then gravity
  // takes over. Vary the grains' speeds so the spray spreads as it travels.
  function scatter(x, dir, speed, area) {
    const count = Math.min(12, Math.ceil(area / 22), 1200 - powder.length);
    for (let i = 0; i < count; i++) {
      powder.push({
        x, y: -random(3, 13), r: random(1.2, 3.4),
        vx: dir * clamp(speed, 800, 1800) * random(.72, 1.15),
        vy: -random(60, 240)
      });
    }
  }

  function drawPowder(dt, bottom) {
    for (let i = powder.length - 1; i >= 0; i--) {
      const p = powder[i];
      p.x += p.vx * dt;
      if (!p.falling && (p.x <= 0 || p.x >= width)) {
        p.falling = true;
        p.vx *= .12;
      }
      p.vy += 980 * dt;
      p.y += p.vy * dt;
      if (!p.falling && p.y >= -p.r) {
        p.y = -p.r;
        p.vy = -random(55, 125);
      }
      if (p.y - p.r > bottom) {
        powder.splice(i, 1);
        continue;
      }
      ctx.fillStyle = p.r > 2 ? "rgba(210,229,246,.9)" : "rgba(162,197,229,.75)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 2 * Math.PI);
      ctx.fill();
    }
  }

  // Keep one ball for the whole stroke. A fast pass stays clear even as
  // the pointer slows down at the end or crosses freshly landed flakes.
  let stroke;
  window.addEventListener("pointermove", e => {
    if (!visible || !width) return;
    const x = e.clientX - left, y = e.clientY - footer.getBoundingClientRect().top;
    const prev = pointer;
    pointer = { x, y, time: e.timeStamp };
    if (!prev || e.timeStamp - prev.time > 200) {
      stroke = null;
      return;
    }
    const dx = x - prev.x;
    if (!dx) return;
    const dir = Math.sign(dx);
    const dt = Math.max(1, e.timeStamp - prev.time);
    const steps = Math.ceil(Math.abs(dx) / 6);
    for (let k = 1; k <= steps; k++) {
      const px = prev.x + dx * k / steps;
      const py = prev.y + (y - prev.y) * k / steps;
      const h = depth[Math.floor(px / 3)] || 0;
      const nearby = balls.find(b => !b.falling && Math.abs(px - b.x) < b.r + 18);
      const reach = Math.max(h + 18, nearby ? 2 * nearby.r + 12 : 0);
      if (px < 0 || px >= width || py > 12 || py < -reach) {
        stroke = null;
        continue;
      }
      if (!stroke) stroke = { travel: 0, distance: 0, time: 0, area: 0, fast: false };
      // Average over recent movement to avoid reacting to mouse sampling jitter.
      const decay = Math.exp(-dt / steps / 45);
      stroke.travel += Math.abs(dx) / steps;
      stroke.distance = stroke.distance * decay + Math.abs(dx) / steps;
      stroke.time = stroke.time * decay + dt / steps;
      const speed = 1000 * stroke.distance / stroke.time;
      if (stroke.travel >= 6 && speed > FAST_SWEEP) stroke.fast = true;
      if (stroke.fast) {
        scatter(px, dir, speed, stroke.area + clearSnow(px, px, 14));
        stroke.area = 0;
        // A fast pass can push an existing ball without destroying it.
        if (nearby && dir * (nearby.x - px) >= 0 && Math.abs(nearby.x - px) <= nearby.r + 4) {
          nearby.vx = dir * FAST_SWEEP;
          roll(nearby, px + dir * (nearby.r + 4));
        }
        continue;
      }
      if (stroke.ball?.falling) continue;
      if (!stroke.ball) {
        stroke.area += clearSnow(px, px, 5);
        if (!nearby && (stroke.travel < 6 || stroke.area < 70)) continue;
        stroke.ball = nearby || { x: px, area: 0, angle: 0,
          get r() { return Math.min(SKY / 2, Math.sqrt(this.area / Math.PI)); } };
        stroke.ball.area += stroke.area;
        stroke.area = 0;
        if (!nearby) balls.push(stroke.ball);
      }
      const ball = stroke.ball;
      const target = px + dir * (ball.r + 4);
      if (dir * (target - ball.x) > 0) {
        ball.vx = dir * Math.min(speed, FAST_SWEEP);
        roll(ball, target);
      }
    }
  }, { passive: true });

  function drawBall(ball) {
    const r = ball.r;
    ctx.save();
    ctx.translate(ball.x, ball.falling ? ball.y : -r);
    const shade = ctx.createRadialGradient(-r * .3, -r * .4, r * .2, 0, 0, r);
    shade.addColorStop(0, "#fff");
    shade.addColorStop(.7, "#f6faff");
    shade.addColorStop(1, "#d4e6f7");
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, 2 * Math.PI);
    ctx.fill();
    ctx.rotate(ball.angle);
    ctx.fillStyle = "rgba(124,169,211,.35)";
    for (let i = 1; i < r * 2; i++) {
      const d = Math.sqrt(i / (r * 2)) * r * .94;
      ctx.fillRect(d * Math.cos(i * 2.4), d * Math.sin(i * 2.4), 1, 1);
    }
    ctx.restore();
  }

  function animate(now) {
    frame = requestAnimationFrame(animate);
    const ground = footer.getBoundingClientRect().top;
    const elapsed = (now - last) / 1000;
    last = now;
    const dt = Math.min(.05, elapsed);
    const dpr = Math.min(devicePixelRatio, 2);
    const w = innerWidth, h = innerHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (!width) return;
    limit = Math.max(0, ground + scrollY - (header ? header.offsetHeight : 0));
    // Account for time spent reading above the snow without animating offscreen.
    if (elapsed > 1) {
      const count = Math.min(elapsed, 900) * flakes.length * 64 / SKY;
      for (let i = 0; i < count; i++) deposit(Math.floor(Math.random() * depth.length));
      for (const f of flakes) f.y = -surface(f.x) - random(0, SKY);
    }
    ctx.translate(left, ground);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, -limit, width, limit);
    ctx.clip();
    for (const f of flakes) {
      f.phase += dt * 1.6;
      f.x = (f.x + Math.sin(f.phase) * 18 * dt + width) % width;
      f.y += f.speed * dt;
      const above = -f.y - surface(f.x);
      if (above <= 0) deposit(Math.floor(f.x / 3));
      // Start again from the sky on landing, or when deep snow below was cleared.
      if (above <= 0 || above > 2 * SKY) {
        f.x = random(0, width);
        f.y = -surface(f.x) - SKY;
      }
      ctx.globalAlpha = edgeFade(f.x);
      ctx.fillStyle = "rgba(123,174,224,.65)";
      ctx.beginPath();
      ctx.ellipse(f.x, f.y, f.r * .7, f.r, Math.sin(f.phase) * .6, 0, 2 * Math.PI);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.globalAlpha = 1;
    ctx.moveTo(0, 0);
    for (let i = 0; i < depth.length; i++) {
      ctx.lineTo(i * 3, -depth[i] * edgeFade(i * 3));
    }
    ctx.lineTo(width, 0);
    const snow = ctx.createLinearGradient(0, 0, 0, -55);
    snow.addColorStop(0, "rgba(231,240,248,.82)");
    snow.addColorStop(.45, "rgba(246,250,253,.8)");
    snow.addColorStop(1, "rgba(234,243,250,.4)");
    ctx.fillStyle = snow;
    ctx.fill();
    // Clip the drift and flakes only. Rolling balls can overhang either edge.
    ctx.restore();

    const bottom = document.documentElement.scrollHeight - scrollY - ground;
    for (let i = balls.length - 1; i >= 0; i--) {
      const b = balls[i];
      if (b.falling) {
        b.vy += 980 * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.angle += b.vx * dt / b.r;
        if (elapsed > 2 || b.y - b.r > bottom) {
          balls.splice(i, 1);
          continue;
        }
      } else if (b.vx) {
        // Rolling resistance brings a released ball to a complete stop.
        const speed = Math.max(0, (Math.abs(b.vx) + 45) * Math.exp(-4 * dt) - 45);
        b.vx = Math.sign(b.vx) * speed;
        if (speed) roll(b, b.x + b.vx * dt);
      }
    }
    for (const b of balls) drawBall(b);
    if (elapsed > 3) powder.length = 0;
    drawPowder(dt, bottom);
  }

  function update() {
    cancelAnimationFrame(frame);
    pointer = null;
    canvas.hidden = !visible || document.hidden;
    if (!canvas.hidden) frame = requestAnimationFrame(animate);
  }

  new ResizeObserver(measure).observe(column);
  window.addEventListener("resize", measure);
  document.addEventListener("visibilitychange", update);
  // Run while any of the snow or the sky above it is on screen. Deep snow can
  // be in view long before the footer is.
  function checkVisible() {
    let top = 0;
    for (const d of depth) if (d > top) top = d;
    const now = footer.getBoundingClientRect().top - top - SKY < innerHeight;
    if (now === visible) return;
    visible = now;
    update();
  }
  window.addEventListener("scroll", checkVisible, { passive: true });
  window.addEventListener("resize", checkVisible);
  new ResizeObserver(checkVisible).observe(document.body);
  measure();
  checkVisible();
})();
