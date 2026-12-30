/* All sound is made live in the browser: wind, water, birds, fire, footsteps and slow music. */
const Snd = {
  ctx: null, on: true, music: true, base: 196, day: [0, 2, 4, 7, 9], lv: {}, want: { wind: 0, water: 0, fire: 0, cave: 0 }, nextBird: 0, nextNote: 0, step: 0,
  start() {
    if (this.ctx) { this.ctx.state === 'suspended' && this.ctx.resume().catch(() => 0); return; }
    try {
      const A = this.ctx = new (window.AudioContext || window.webkitAudioContext)(), g = this.out = A.createGain(); g.gain.value = this.on ? .8 : 0; const c = A.createDynamicsCompressor(); g.connect(c); c.connect(A.destination);
      const n = this.noise = A.createBuffer(1, A.sampleRate * 3, A.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const ir = A.createBuffer(2, A.sampleRate * 3.2, A.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 2.6); }
      const rv = this.rev = A.createConvolver(); rv.buffer = ir; const rg = A.createGain(); rg.gain.value = .5; rv.connect(rg); rg.connect(g); this.mus = A.createGain(); this.mus.gain.value = .34; this.mus.connect(g); this.mus.connect(rv);
      const loop = (k, type, f, q) => { const s = A.createBufferSource(); s.buffer = n; s.loop = true; const b = A.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; const v = A.createGain(); v.gain.value = 0; s.connect(b); b.connect(v); v.connect(g); s.start(0, Math.random() * 2); this.lv[k] = v; return b; };
      this.windF = loop('wind', 'bandpass', 420, .6); loop('water', 'lowpass', 1500, .3); loop('fire', 'lowpass', 260, .6); loop('cave', 'lowpass', 150, .8);
    } catch (e) { this.ctx = null; }
  },
  tone(f, t, o = {}) { const A = this.ctx; if (!A) return; const s = A.createOscillator(), g = A.createGain(), at = A.currentTime + (o.at || 0); s.type = o.type || 'sine'; s.frequency.setValueAtTime(f, at); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, at + t); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(o.v ?? .2, at + (o.a ?? .005)); g.gain.exponentialRampToValueAtTime(.0006, at + t); s.connect(g); g.connect(o.bus || this.out); if (o.rev) g.connect(this.rev); s.start(at); s.stop(at + t + .05); },
  puff(f, t, o = {}) { const A = this.ctx; if (!A) return; const s = A.createBufferSource(), b = A.createBiquadFilter(), g = A.createGain(), at = A.currentTime + (o.at || 0); s.buffer = this.noise; b.type = o.type || 'bandpass'; b.frequency.setValueAtTime(f, at); if (o.to) b.frequency.exponentialRampToValueAtTime(o.to, at + t); b.Q.value = o.q ?? 1; g.gain.setValueAtTime(o.v ?? .2, at); g.gain.exponentialRampToValueAtTime(.0006, at + t); s.connect(b); b.connect(g); g.connect(this.out); if (o.rev) g.connect(this.rev); s.start(at, Math.random() * 2, t + .05); },
  foot(where) { if (!this.ctx) return; const r = .9 + Math.random() * .25; if (where === 'grass') this.puff(2400 * r, .11, { v: .05, q: .5 }); else if (where === 'snow') { this.puff(1500 * r, .12, { v: .075, to: 900, q: .5 }); this.puff(4300 * r, .05, { v: .03, at: .035 }); } else if (where === 'water') this.puff(900 * r, .22, { v: .13, to: 400 }); else if (where === 'wood') { this.tone(170 * r, .08, { v: .07, type: 'triangle' }); this.puff(700, .06, { v: .05 }); } else { this.puff(950 * r, .07, { v: .07, q: .9, rev: 1 }); this.tone(105 * r, .06, { v: .05 }); } },
  pop() { this.tone(520, .12, { v: .14, to: 880, type: 'triangle' }); this.tone(1040, .16, { v: .06, at: .05 }); },
  chop() { this.puff(1300, .09, { v: .35, to: 500 }); this.tone(150, .13, { v: .3, to: 80, type: 'triangle' }); },
  tick() { this.puff(2600, .05, { v: .22 }); this.tone(900, .05, { v: .07, type: 'square' }); },
  dig(soft) { const r = .88 + Math.random() * .24; this.puff(2100 * r, .17, { v: soft ? .13 : .2, to: 800, q: .5 }); this.puff(5200 * r, .06, { v: .06 }); this.puff(520 * r, .14, { v: soft ? .2 : .13, at: .05, type: 'lowpass' }); },
  pat() { this.puff(620 * (.9 + Math.random() * .2), .1, { v: .16, type: 'lowpass' }); this.puff(2600, .05, { v: .04, q: .5 }); },
  saw() { for (let i = 0; i < 4; i++) this.puff(i % 2 ? 3300 : 2500, .1, { v: .13, at: i * .1, to: i % 2 ? 2300 : 3500, q: 1.4 }); this.puff(420, .16, { v: .2, at: .42, type: 'lowpass' }); },
  pack() { this.puff(480, .16, { v: .3, type: 'lowpass' }); this.puff(2700, .1, { v: .07, at: .02, to: 1200, q: .5 }); },
  splash() { this.puff(700, .4, { v: .22, to: 2200 }); this.puff(1800, .3, { v: .12, at: .08, to: 700 }); },
  pour() { for (let i = 0; i < 7; i++) this.tone(300 + Math.random() * 300, .16, { v: .06, at: i * .09, to: 700 + i * 60 }); this.puff(1500, .8, { v: .1 }); },
  ignite() { this.puff(500, .7, { v: .3, to: 1800, q: .5 }); },
  gulp() { this.tone(170, .13, { v: .3, to: 340 }); this.tone(130, .11, { v: .22, at: .12, to: 75 }); },
  click() { this.tone(660, .06, { v: .06, type: 'triangle' }); },
  place() { this.tone(190, .14, { v: .25, to: 110, type: 'triangle' }); this.puff(800, .09, { v: .15 }); },
  chime(up = 0) { [0, 4, 7, 12].forEach((s, i) => this.tone(523.25 * 2 ** ((s + up) / 12), 1.1, { v: .1, at: i * .09, rev: 1 })); },
  whistle() { this.tone(1150, .16, { v: .1, to: 1750, rev: 1 }); this.tone(1300, .3, { v: .11, at: .2, to: 2150, rev: 1 }); },
  bell() { for (const [k, v, t] of [[1, .22, 4.5], [2.01, .12, 3.2], [2.76, .08, 2.2], [5.4, .03, 1.1]]) this.tone(294 * k, t, { v, a: .004, rev: 1 }); },
  boing() { this.tone(130, .3, { v: .2, to: 390, type: 'triangle' }); this.tone(200, .22, { v: .08, at: .05, to: 560 }); },
  piano() { const n = [0, 4, 7, 11, 12, 11, 7, 4, 2, 5, 9, 12, 14, 12, 9, 5]; n.forEach((s, i) => { this.tone(this.base * 2 ** (s / 12) * 1.5, 1.6, { v: .13, at: i * .26, rev: 1, type: 'triangle' }); if (i % 4 === 0) this.tone(this.base * 2 ** ((n[i] - 12) / 12) * 1.5, 2.2, { v: .1, at: i * .26, rev: 1 }); }); },
  bleat() { for (let i = 0; i < 5; i++) this.tone(420 - i * 12, .09, { v: .05, at: i * .075, to: 370, type: 'sawtooth' }); },
  yip() { this.tone(620, .1, { v: .11, to: 1050, type: 'triangle' }); this.tone(760, .13, { v: .09, at: .13, to: 1150, type: 'triangle' }); },
  bird() { const b = 2100 + Math.random() * 1500, n = 2 + Math.random() * 4 | 0; for (let i = 0; i < n; i++) this.tone(b * (1 + Math.random() * .2), .09 + Math.random() * .08, { v: .022, at: i * .13, to: b * (1.1 + Math.random() * .35), rev: 1 }); },
  update(t, o) {
    if (!this.ctx) return; const A = this.ctx, g = (k, v) => this.lv[k].gain.setTargetAtTime(v, A.currentTime, .35);
    g('wind', o.land * (1 - .85 * (o.cover || 0)) * (.035 + .02 * Math.sin(t * .23) + .012 * Math.sin(t * .61))); this.windF.frequency.setTargetAtTime(420 + 170 * Math.sin(t * .17), A.currentTime, .5); g('water', o.water * .24); g('fire', o.fire * .16); g('cave', (1 - o.land) * .05);
    if (o.fire > .05 && Math.random() < .16) this.puff(1500 + Math.random() * 2500, .025 + Math.random() * .03, { v: .14 * o.fire * Math.random(), q: 2 });
    if (t > this.nextBird) { this.nextBird = t + 1.2 + Math.random() * 4.5; if (o.land > .5) { if (o.night < .4) this.bird(); else for (let i = 0; i < 4; i++) this.tone(4100, .04, { v: .01, at: i * .07 }); } }
    if (this.music && t > this.nextNote) {
      const sc = o.night > .5 ? [0, 3, 5, 7, 10] : this.day, ch = [[0, 7, 16], [-3, 4, 12], [5, 12, 21], [-5, 2, 11]][(this.step >> 3) & 3], base = this.base, bus = this.mus;
      if (this.step % 8 === 0) ch.forEach((s, i) => this.tone(base * 2 ** ((s + (o.night > .5 && i === 2 ? -1 : 0)) / 12), 5.5, { v: .055, a: 1.1, at: i * .05, bus, type: 'triangle' }));
      if (Math.random() < .62) { const f = base * 2 * 2 ** ((this.n = clamp((this.n ?? 4) + (Math.random() * 5 | 0) - 2, 0, 9), sc[this.n % 5] + 12 * (this.n / 5 | 0)) / 12); this.tone(f, 1.9, { v: .1, bus }); this.tone(f * 3, .5, { v: .018, bus }); }
      this.step++; this.nextNote = t + (this.box > t ? .3 : .62);
    }
  },
  setOn(v) { this.on = v; if (this.out) this.out.gain.setTargetAtTime(v ? .8 : 0, this.ctx.currentTime, .1); }
};
