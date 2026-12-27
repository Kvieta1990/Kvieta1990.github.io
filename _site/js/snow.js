/* Deep snow, in worlds that have it (W.deep). Shovel it out, cut it into blocks, stack the blocks, live inside.

   The snow is a grid of distances to its surface, one every 12.5 cm: below 0 is snow, above 0 is air. Nothing is
   stored until you touch a place. Then that 2 metre square, a patch, gets a grid and a mesh of its own, and the plain ground
   there is no longer drawn (L.dug). Blocks are separate: they keep their shape, and can be turned, leaned and picked up again.
   S.snow = {p: patches, only what changed, b: blocks standing [kind, x, y, z, turn, lean], n: blocks you carry} */
const SNOWB = {
  block: { n: 'Snow block', d: [1, .5, .5] }, cube: { n: 'Snow cube', d: [.5, .5, .5] }, slab: { n: 'Roof slab', d: [.75, .25, 1.5] }, wedge: { n: 'Snow wedge', d: [1, .5, .5] }
};
const SNOWK = Object.keys(SNOWB), SNOWT = [['dig', 'Shovel'], ['pat', 'Smooth'], ['cut', 'Snow knife']];
const leanTo = (b, a, f) => { b.pre = new THREE.Matrix4().makeRotationZ(a); f(b); b.pre = null; };
SMALL.snow_dig = b => leanTo(b, 2.4, HELD.shovel); SMALL.snow_cut = b => leanTo(b, -.8, b => b.box(.1, .3, .07, '#d9593a', 0, -.24, 0, 0, 0, 0, .03).box(.15, .62, .02, '#c9d6de', .02, .22, 0, 0, 0, 0, .006));
SMALL.snow_pat = b => { b.box(1.3, .3, 1, '#e4eefa', 0, -.32, 0, 0, 0, 0, .14); b.at(.1, .05, 0, 0, 1.2); b.box(.34, .05, .42, '#e8743c', 0, 0, 0, .16, 0, 0, .02).cyl(.024, .024, .8, W1, 0, .3, -.44, -.75, 0, 0); b.at(0, 0, 0); };
for (const k of SNOWK) SMALL['snow_' + k] = b => b.add(snowShape(k), '#e8f1fc', 0, 0, 0, 0, k === 'slab' ? .5 : 0, 0);
/* a block with soft edges, or a wedge that rises towards the back */
function snowShape(k) {
  const [w, h, d] = SNOWB[k].d.map(v => v - .012); if (k !== 'wedge') return roundBox(w, h, d, .035); if (snowShape.w) return snowShape.w;
  const x = w / 2, y = h / 2, z = d / 2, P = [], q = (...v) => { for (const i of [0, 1, 2, 0, 2, 3].slice(0, v.length === 3 ? 3 : 6)) P.push(...v[i]); }, a = [-x, -y, z], b = [x, -y, z], c = [x, y, -z], e = [-x, y, -z], f = [-x, -y, -z], g = [x, -y, -z];
  q(a, b, c, e); q(f, e, c, g); q(a, f, g, b); q(b, g, c); q(a, e, f); const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.computeVertexNormals(); return snowShape.w = o;
}

const Snow = (() => {
  const h = .125, N = 16, PS = 2, OX = -512, OZ = -224, GN = 512, QV = 423, FAR = .3, SP = N + 4, UP = 5;
  const grid = new Array(GN * GN), patches = new Set(), late = new Set(), blocks = [], bh = new Map(), undos = [], pops = [], I = { on: false, stock: {}, tool: 'dig', shape: 'block' };
  let op = null, edited = false, mossT = 0;
  const q8 = v => { v = Math.round(v * QV); return v < -127 ? -127 : v > 127 ? 127 : v; }, reset = () => { for (const k of SNOWK) I.stock[k] = 0; }; reset();
  const patchAt = (x, z) => { const i = Math.floor((x - OX) / PS), k = Math.floor((z - OZ) / PS); return i < 0 || k < 0 || i >= GN || k >= GN ? undefined : grid[k * GN + i]; };
  /* is the snow here different from the plain land? */
  I.at = (x, z) => I.on && !!patchAt(x, z);

  /* ---- patches ---- */
  function open(px, pz) {
    const id = pz * GN + px; if (grid[id]) return grid[id]; if (px < 1 || pz < 1 || px > GN - 2 || pz > GN - 2) return null;
    const hs = new Float32Array(SP * SP), gs = new Float32Array(SP * SP), x0 = OX + px * PS, z0 = OZ + pz * PS; let lo = 1e9, hi = -1e9;
    for (let k = 0; k < SP; k++) for (let i = 0; i < SP; i++) { const x = x0 + (i - 2) * h, z = z0 + (k - 2) * h, y = L.h(x, z), g = y - L.deep(x, z); hs[k * SP + i] = y; gs[k * SP + i] = g; if (g < lo) lo = g; if (y > hi) hi = y; }
    const j0 = Math.floor((lo - .8) / h), ny = Math.min(239, Math.ceil((hi + UP) / h) - j0), a = new Int8Array(ny * 256); for (let j = 0; j < ny; j++) for (let k = 0; k < 16; k++) for (let i = 0; i < 16; i++) a[(j * 16 + k) * 16 + i] = q8((j0 + j) * h - hs[(k + 2) * SP + i + 2]);
    const p = grid[id] = { id, px, pz, x0, z0, j0, ny, hs, gs, a, blk: null, mesh: null, enc: null }; patches.add(p); I.on = true; stale.add(p); for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) { const o = grid[id + b * GN + c]; if (o) stale.add(o); }
    for (let k = 0; k < PS; k++) for (let i = 0; i < PS; i++) { const t = (pz * PS + k) * 1024 + px * PS + i; if (L.dug[t] < 160) L.dug[t] = 160; } L.dugTex.needsUpdate = true; rootsOld = true; return p;
  }
  const stale = new Set(); let rootsOld = false, rev = 0; /* rev: goes up whenever the snow, or the skin on it, changes */
  /* one stored distance, in 1/423 m, at a whole grid point */
  const cell = (i, j, k) => { const p = grid[(k >> 4) * GN + (i >> 4)]; if (!p) return q8(j * h - L.h(OX + i * h, OZ + k * h)); j -= p.j0; return j < 0 ? -127 : j >= p.ny ? 127 : p.a[((j << 4) + (k & 15) << 4) + (i & 15)]; };
  function vox(x, y, z) {
    const p = patchAt(x, z); if (!p && !patchAt(x + h, z + h) && !patchAt(x - h, z - h)) return clamp(y - L.h(x, z), -FAR, FAR);
    const fx = (x - OX) / h, fy = y / h, fz = (z - OZ) / h, i = Math.floor(fx), j = Math.floor(fy), k = Math.floor(fz), u = fx - i, v = fy - j, w = fz - k, c = (a, b, d) => cell(i + a, j + b, k + d), l = (a, b, t) => a + (b - a) * t;
    return l(l(l(c(0, 0, 0), c(1, 0, 0), u), l(c(0, 1, 0), c(1, 1, 0), u), v), l(l(c(0, 0, 1), c(1, 0, 1), u), l(c(0, 1, 1), c(1, 1, 1), u), v), w) / QV;
  }

  /* ---- blocks: boxes with a turn and a lean ---- */
  const LEAN = Math.PI / 12, bkeyS = (i, k) => (i + 600) * 2000 + k + 600;
  const basis = (a, l) => { const c = Math.cos(a), s = Math.sin(a), C = Math.cos(l), S1 = Math.sin(l); return [[c, 0, -s], [s * S1, C, c * S1], [s * C, -S1, c * C]]; }; /* the block's own x, y and z, in the world */
  const toW = (R, v) => [0, 1, 2].map(i => R[0][i] * v[0] + R[1][i] * v[1] + R[2][i] * v[2]), toL = (R, v) => R.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
  function mkBlock(k, x, y, z, a, l, d = SNOWB[k].d) { const R = basis(a, l), H = d.map(v => v / 2), e = [0, 1, 2].map(i => Math.abs(R[0][i]) * H[0] + Math.abs(R[1][i]) * H[1] + Math.abs(R[2][i]) * H[2]); return { k, x, y, z, a, l, R, H, e }; }
  /* how far a point is from one block */
  function boxD(b, x, y, z) {
    const X = x - b.x, Y = y - b.y, Z1 = z - b.z, [r, s, t] = b.R, p = r[0] * X + r[1] * Y + r[2] * Z1, q = s[0] * X + s[1] * Y + s[2] * Z1, w = t[0] * X + t[1] * Y + t[2] * Z1, H = b.H, a = Math.abs(p) - H[0], c = Math.abs(q) - H[1], d = Math.abs(w) - H[2];
    const o = hyp(Math.max(a, 0), Math.max(c, 0), Math.max(d, 0)) + Math.min(Math.max(a, c, d), 0); return b.k === 'wedge' ? Math.max(o, (q * H[2] + w * H[1]) / hyp(H[1], H[2])) : o;
  }
  const near = (x, z) => bh.get(bkeyS(Math.floor(x / 2), Math.floor(z / 2))) || none;
  function D(x, y, z) { let d = vox(x, y, z); for (const b of near(x, z)) { if (Math.abs(b.y - y) > 1.4) continue; const e = boxD(b, x, y, z); if (e < d) d = e; } return d; }
  I.d = D;
  /* blocks shade the snow around them: the grid points they fill */
  function shade(b, s) {
    const m = .055; for (let k = Math.ceil((b.z - b.e[2] - m - OZ) / h); k <= Math.floor((b.z + b.e[2] + m - OZ) / h); k++) for (let i = Math.ceil((b.x - b.e[0] - m - OX) / h); i <= Math.floor((b.x + b.e[0] + m - OX) / h); i++) { const p = s > 0 ? open(i >> 4, k >> 4) : grid[(k >> 4) * GN + (i >> 4)]; if (!p) continue; p.blk ||= new Uint8Array(p.ny * 256); for (let j = Math.ceil((b.y - b.e[1] - m) / h); j <= Math.floor((b.y + b.e[1] + m) / h); j++) { const J = j - p.j0; if (J >= 0 && J < p.ny && boxD(b, OX + i * h, j * h, OZ + k * h) < m) p.blk[((J << 4) + (k & 15) << 4) + (i & 15)] += s; } }
    for (let k = Math.floor((b.z - 3.4 - OZ) / PS); k <= Math.floor((b.z + 3.4 - OZ) / PS); k++) for (let i = Math.floor((b.x - 3.4 - OX) / PS); i <= Math.floor((b.x + 3.4 - OX) / PS); i++) { const p = grid[k * GN + i]; if (p) late.add(p); } for (const o of blocks) if (hyp(o.x - b.x, o.z - b.z) < 3.4) o.old = true; crowd = true;
  }
  function cells(b, on) { for (let i = Math.floor((b.x - b.e[0] - .5) / 2); i <= Math.floor((b.x + b.e[0] + .5) / 2); i++) for (let k = Math.floor((b.z - b.e[2] - .5) / 2); k <= Math.floor((b.z + b.e[2] + .5) / 2); k++) { const q = bkeyS(i, k), l = bh.get(q); if (on) l ? l.push(b) : bh.set(q, [b]); else l.splice(l.indexOf(b), 1); } }
  function addB(b) { blocks.push(b); cells(b, true); shade(b, 1); b.old = true; if (b.y - b.e[1] < L.h(b.x, b.z) + .2) trample(b.x, b.z, 1); }
  function cutB(b) { blocks.splice(blocks.indexOf(b), 1); cells(b, false); shade(b, -1); }

  /* ---- light: how much sky a point can see ---- */
  const DIRS = [[0, 1, 0, 1]]; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, b = a + .52; DIRS.push([Math.cos(a) * .64, .77, Math.sin(a) * .64, .8], [Math.cos(b) * .96, .28, Math.sin(b) * .96, .4]); }
  const MARCH = [.12, .4, .7, 1.05, 1.5, 2.1, 2.8, 3.7];
  const full = (x, y, z) => { const i = Math.round((x - OX) / h), k = Math.round((z - OZ) / h), p = grid[(k >> 4) * GN + (i >> 4)]; if (!p) return y < L.h(x, z); const j = Math.round(y / h) - p.j0; if (j < 0) return true; if (j >= p.ny) return false; const q = ((j << 4) + (k & 15) << 4) + (i & 15); return p.a[q] < 0 || p.blk && p.blk[q] > 0; };
  function sky(x, y, z, nx, ny, nz, off = .17) {
    let s = 0, t = 0; x += nx * off; y += ny * off; z += nz * off; for (const [a, b, c, w0] of DIRS) { const w = w0 * Math.max(0, a * nx + b * ny + c * nz + .3); if (!w) continue; t += w; let f = 1; for (const m of MARCH) if (full(x + a * m, y + b * m, z + c * m)) { f = .34 * smooth(.3, 4.2, m); break; } s += w * f; } return t ? s / t : .12;
  }

  /* ---- square cuts are remembered, newest last, so that their faces and edges are drawn straight and not only as well as the grid can ---- */
  const cuts = new Map(); let seq = 0;
  function keep(c, on) { for (let i = Math.floor((c.x - c.e[0] - .5) / 2); i <= Math.floor((c.x + c.e[0] + .5) / 2); i++) for (let k = Math.floor((c.z - c.e[2] - .5) / 2); k <= Math.floor((c.z + c.e[2] + .5) / 2); k++) { const q = bkeyS(i, k), l = cuts.get(q); if (on) l ? l.push(c) : cuts.set(q, [c]); else if (l && l.includes(c)) l.splice(l.indexOf(c), 1); } }
  function note(b, snow) { const c = { x: b.x, y: b.y, z: b.z, a: b.a, R: b.R, H: b.H, e: b.e, snow, g: girth(b.a), n: ++seq, use: new Set() }; keep(c, true); if (op) (op.bx ||= []).push(c); return c; }
  const allCuts = b => { const s = new Set(); if (!b) for (const l of cuts.values()) for (const c of l) s.add(c); else for (let i = Math.floor((b.x - b.e[0] - .5) / 2); i <= Math.floor((b.x + b.e[0] + .5) / 2); i++) for (let k = Math.floor((b.z - b.e[2] - .5) / 2); k <= Math.floor((b.z + b.e[2] + .5) / 2); k++) for (const c of cuts.get(bkeyS(i, k)) || none) if (Math.abs(c.x - b.x) < c.e[0] + b.e[0] + .5 && Math.abs(c.y - b.y) < c.e[1] + b.e[1] + .5 && Math.abs(c.z - b.z) < c.e[2] + b.e[2] + .5) s.add(c); return [...s].sort((a, b) => a.n - b.n); }, cutsBy = (x, z) => { const s = new Set(); for (let i = Math.floor((x - .4) / 2); i <= Math.floor((x + 2.4) / 2); i++) for (let k = Math.floor((z - .4) / 2); k <= Math.floor((z + 2.4) / 2); k++) for (const c of cuts.get(bkeyS(i, k)) || none) if (c.x + c.e[0] > x - .4 && c.x - c.e[0] < x + 2.4 && c.z + c.e[2] > z - .4 && c.z - c.e[2] < z + 2.4) s.add(c); return [...s].sort((a, b) => a.n - b.n); };
  /* a point changed by anything round (a ball, smoothing): there the grid is right, not the list of cuts */
  const isSoft = (i, j, k) => { const p = grid[(k >> 4) * GN + (i >> 4)]; if (!p || !p.soft) return false; j -= p.j0; return j >= 0 && j < p.ny && p.soft[((j << 4) + (k & 15) << 4) + (i & 15)] > 0; };
  /* snow left thinner than the grid can hold falls in: a roof between a cut and the open surface, or a wall between two cuts that are turned. ROOF is how thick a roof must be; a wall must be a little thicker the more it is turned */
  const ROOF = .13, girth = a => { const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)); return Math.min(c, s) < .01 ? 0 : h * (c + s) + .006; }, inBox = (c, x, y, z) => { const X = x - c.x, Z1 = z - c.z, E = 1e-4; return Math.abs(y - c.y) <= c.H[1] + E && Math.abs(c.R[0][0] * X + c.R[0][2] * Z1) <= c.H[0] + E && Math.abs(c.R[2][0] * X + c.R[2][2] * Z1) <= c.H[2] + E; };
  /* what the last cut or heap up to number n made of this point: 1 snow, 0 air, -1 neither touched it */
  const madeOf = (l, x, y, z, n) => { for (let q = l.length - 1; q >= 0; q--) if (l[q].n <= n && inBox(l[q], x, y, z)) return l[q].snow ? 1 : 0; return -1; };
  function thin(l, x, y, z, H) {
    for (const c of l) {
      if (c.snow) continue; const X = x - c.x, Y = y - c.y, Z1 = z - c.z, o = [c.R[0][0] * X + c.R[0][2] * Z1, Y, c.R[2][0] * X + c.R[2][2] * Z1], up = Y - c.H[1]; if (up >= .13 || Y < -c.H[1] || Math.abs(o[0]) > c.H[0] + .19 || Math.abs(o[2]) > c.H[2] + .19) continue;
      const a = Math.abs(o[0]) <= c.H[0] + 1e-4, b = Math.abs(o[2]) <= c.H[2] + 1e-4; if (up > 0) { if (a && b && H - c.y - c.H[1] < ROOF && madeOf(l, x, H + .02, z, c.n) !== 1) return true; continue; }
      for (const q of [0, 2]) { if (!(q ? a : b)) continue; const d1 = Math.abs(o[q]) - c.H[q]; if (d1 <= 0 || d1 > .19) continue; const g = Math.sign(o[q]), nx = c.R[q][0] * g, nz = c.R[q][2] * g;
        for (const k of l) { if (k === c || k.snow || !(c.g || k.g) || Math.abs(y - k.y) > k.H[1]) continue; const T = Math.max(c.g, k.g), A = x - k.x, B = z - k.z; let t0 = -1e9, t1 = 1e9, f = 0; for (const r of [0, 2]) { const R = k.R[r], u = R[0] * A + R[2] * B, d = R[0] * nx + R[2] * nz, E = k.H[r]; if (Math.abs(d) < 1e-7) { if (Math.abs(u) > E) t1 = -1e9; continue; } const p = (-Math.sign(d) * E - u) / d, w = (Math.sign(d) * E - u) / d; if (p > t0) { t0 = p; f = Math.abs(d); } if (w < t1) t1 = w; } if (t0 > t1 || t0 < 0 || f < .8 || t0 + d1 >= T) continue; const N1 = Math.max(c.n, k.n); if (madeOf(l, x - nx * (d1 + .02), y, z - nz * (d1 + .02), N1) !== 1 && madeOf(l, x + nx * (t0 + .02), y, z + nz * (t0 + .02), N1) !== 1) return true; } }
    } return false;
  }
  /* where exactly the edge of the snow crosses one line of the grid: from a (value va) one step along axis ax. Tells how far along, which way the face looks, and a number for that direction */
  function crossing(list, p, i, j, k, ax, va, vb) {
    const { hs, gs } = p, x = p.x0 + (i - 2) * h, y = (p.j0 + j) * h, z = p.z0 + (k - 2) * h, c0 = k * SP + i, c1 = ax === 0 ? c0 + 1 : ax === 2 ? c0 + SP : c0, y1 = ax === 1 ? y + h : y, sA = q8(y - hs[c0]) / QV, sB = q8(y1 - hs[c1]) / QV, gA = q8(y - gs[c0]) / QV, gB = q8(y1 - gs[c1]) / QV, tf = va / (va - vb), l = [];
    for (const c of list) if (Math.abs(x - c.x) < c.e[0] + .33 && Math.abs(y - c.y) < c.e[1] + .28 && Math.abs(z - c.z) < c.e[2] + .33) l.push(c); const X = t => ax === 0 ? x + t * h : x, Y = t => ax === 1 ? y + t * h : y, Z1 = t => ax === 2 ? z + t * h : z;
    const full = t => { if (gA + (gB - gA) * t < 0) return true; const u = X(t), v = Y(t), w = Z1(t), m = madeOf(l, u, v, w, 1e9); if (m >= 0) return m > 0; return sA + (sB - sA) * t < 0 && !(l.length && thin(l, u, v, w, hs[c0] + (hs[c1] - hs[c0]) * t)); }, was = va < 0, I0 = (p.px << 4) + i - 2, J0 = p.j0 + j, K0 = (p.pz << 4) + k - 2, qa = isSoft(I0, J0, K0), qb = isSoft(I0 + (ax === 0), J0 + (ax === 1), K0 + (ax === 2)); if (qa && qb) return null;
    let best = null, m = !qa && !qb && full(0) === was && full(1) === vb < 0 ? 1.1 : .48; const say = (t, c, n, id) => { if (!(t > -.02 && t < 1.02)) return; const d = Math.abs(t - tf); if (d >= m || full(t - .004) !== was || full(t + .004) === was) return; if (qa || qb) { const e = qa ? 1 : 0; if (!c || !inBox(c, X(e), Y(e), Z1(e))) return; } m = d; best = { t: clamp(t, 0, 1), n, id, c }; };
    const nat = n => n || L.nAt(x, z); if (sA < 0 !== sB < 0) say(sA / (sA - sB), null, null, 0); if (gA < 0 !== gB < 0) say(gA / (gA - gB), null, null, 27);
    for (const c of l) {
      for (let q = 0; q < 3; q++) { const r = c.R[q], d = r[ax] * h; if (Math.abs(d) < 1e-7) continue; const a = r[0] * (x - c.x) + r[1] * (y - c.y) + r[2] * (z - c.z); for (const s of [1, -1]) say((s * (c.H[q] + 1e-4) - a) / d, c, r, q === 1 ? 25 : 1); }
      if (c.snow || ax === 1) continue; const t0 = hs[c0] - c.y - c.H[1], t1 = hs[c1] - c.y - c.H[1]; if (t0 < ROOF !== t1 < ROOF) { const n = L.nAt(x, z), e = hyp(n[0], n[2]); if (e > 1e-4) say((ROOF - t0) / (t1 - t0), c, [n[0] / e, 0, n[2] / e], 28); }
      for (const k of l) { if (k === c || k.snow || !(c.g || k.g)) continue; const T = Math.max(c.g, k.g); for (const q of [0, 2]) for (const s of [1, -1]) { const nx = c.R[q][0] * s, nz = c.R[q][2] * s; for (const r of [0, 2]) { const D1 = k.R[r][0] * nx + k.R[r][2] * nz; if (Math.abs(D1) < .8 || Math.abs(D1) > .9999) continue; const e = -Math.sign(D1), Nx = k.R[r][0] * e, Nz = k.R[r][2] * e, dot = nx * Nx + nz * Nz, th = (u, w) => (u - c.x) * nx + (w - c.z) * nz - c.H[q] + (k.H[r] - (u - k.x) * Nx - (w - k.z) * Nz) / dot, a = th(x, z), b = th(X(1), Z1(1)); if (a < T === b < T) continue; const Gx = nx - Nx / dot, Gz = nz - Nz / dot, E = hyp(Gx, Gz); say((T - a) / (b - a), c, [Gx / E, 0, Gz / E], 2); } } }
    }
    if (!best) return null; let { n, id } = best; n = nat(n); if (id && id !== 27 && n[ax] > 0 !== was) n = n.map(v => -v); /* looks out of the snow */ if (id === 25 && n[1] < 0) id = 26; if (id === 1 || id === 2) id = 40 + (Math.round(Math.atan2(n[0], n[2]) * 180 / Math.PI) + 360) % 360; return { t: best.t, n, id, c: best.c };
  }
  /* the point of a cell that lies on every face passing through it: on an edge or in a corner if there is one */
  function meet(l) {
    let mx = 0, my = 0, mz = 0; for (const e of l) { mx += e.x; my += e.y; mz += e.z; } const N1 = l.length; mx /= N1; my /= N1; mz /= N1; let a = .01, b = 0, c = 0, d = .01, e1 = 0, f = .01, u = 0, v = 0, w = 0; for (const e of l) { const [x, y, z] = e.n, q = x * (e.x - mx) + y * (e.y - my) + z * (e.z - mz); a += x * x; b += x * y; c += x * z; d += y * y; e1 += y * z; f += z * z; u += x * q; v += y * q; w += z * q; }
    const A = d * f - e1 * e1, B = c * e1 - b * f, C = b * e1 - c * d, D1 = a * A + b * B + c * C; return [mx + (A * u + B * v + C * w) / D1, my + (B * u + (a * f - c * c) * v + (b * c - a * e1) * w) / D1, mz + (C * u + (b * c - a * e1) * v + (a * d - b * b) * w) / D1].map(v => clamp(v, -.01, 1.01));
  }

  /* ---- a smooth skin over the grid: one point in every cell the surface passes through ---- */
  const S2 = SP - 1, pad = new Int8Array(SP * SP * 240), ids = new Int32Array(S2 * S2 * 240), CR = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], ED = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  function skin(p) {
    const { j0, ny, x0, z0, hs, gs } = p, LY = SP * SP; let lo = 1e9, hi = -1, any = false;
    for (let k = 0; k < SP; k++) for (let i = 0; i < SP; i++) {
      const gi = (p.px << 4) + i - 2, gk = (p.pz << 4) + k - 2, o = grid[(gk >> 4) * GN + (gi >> 4)], c = k * SP + i; let first = ny, last = -1;
      if (o) { const sh = j0 - o.j0, q = ((gk & 15) << 4) + (gi & 15); for (let j = 0; j < ny; j++) { const J = j + sh, v = J < 0 ? -127 : J >= o.ny ? 127 : o.a[(J << 8) + q]; pad[j * LY + c] = v; if (v >= 0) { if (first === ny) first = j; } else last = j; } }
      else { const y = hs[c]; for (let j = 0; j < ny; j++) { const v = q8((j0 + j) * h - y); pad[j * LY + c] = v; if (v >= 0) { if (first === ny) first = j; } else last = j; } }
      if (first < lo) lo = first; if (last > hi) hi = last;
    }
    const list = cutsBy(x0, z0), xs = new Map(), multi = [], twin = new Map(); for (const c of list) c.use.delete(p.id);
    const cross = (i, j, k, ax) => { const o = (j * SP + k) * SP + i, key = o * 3 + ax; let e = xs.get(key); if (e === undefined) { xs.set(key, e = crossing(list, p, i, j, k, ax, pad[o], pad[o + (ax === 0 ? 1 : ax === 1 ? LY : SP)])); if (e && e.c) e.c.use.add(p.id); } return e; };
    const sharp = (i, j, k, m) => { const l = []; let cube = false; for (let q = 0; q < 12; q++) { const [a, b] = ED[q]; if ((m >> a & 1) === (m >> b & 1)) continue; const [A, B, C] = CR[a], ax = q >> 2, e = cross(i + A, j + B, k + C, ax); if (!e) return null; if (e.c) cube = true; l.push({ x: A + (ax === 0 ? e.t : 0), y: B + (ax === 1 ? e.t : 0), z: C + (ax === 2 ? e.t : 0), n: e.n, id: e.id }); } return cube ? { p: meet(l), n: l.every(e => e.id === l[0].id) ? l[0].n : null } : null; };
    lo = Math.max(0, lo - 1); hi = Math.min(ny - 2, hi); const P0 = [], Nn = [], Dg = [], Ix = [], CS = S2 * S2; ids.fill(-1, lo * CS, (hi + 1) * CS); const v = new Float32Array(8); let above = false; for (let b = -1; b <= 1 && !above; b++) for (let c = -1; c <= 1; c++) { const o = grid[p.id + b * GN + c]; if (o && (o.blk || o.high)) above = true; }
    for (let j = lo; j <= hi; j++) for (let k = 0; k < S2; k++) for (let i = 0; i < S2; i++) {
      const o = (j * SP + k) * SP + i; let m = 0; for (let c = 0; c < 8; c++) { const [a, b, d] = CR[c]; if ((v[c] = pad[o + b * LY + d * SP + a]) < 0) m |= 1 << c; } if (m === 0 || m === 255) continue;
      let x = 0, y = 0, z = 0, n = 0; for (const [a, b] of ED) if ((m >> a & 1) !== (m >> b & 1)) { const t = v[a] / (v[a] - v[b]), A = CR[a], B = CR[b]; x += A[0] + (B[0] - A[0]) * t; y += A[1] + (B[1] - A[1]) * t; z += A[2] + (B[2] - A[2]) * t; n++; }
      const ex = list.length ? sharp(i, j, k, m) : null; if (ex) { [x, y, z] = ex.p; n = 1; } x = x0 + (i - 2 + x / n) * h; y = (j0 + j + y / n) * h; z = z0 + (k - 2 + z / n) * h;
      let nx = v[1] - v[0] + v[3] - v[2] + v[5] - v[4] + v[7] - v[6], nY = v[2] - v[0] + v[3] - v[1] + v[6] - v[4] + v[7] - v[5], nz = v[4] - v[0] + v[5] - v[1] + v[6] - v[2] + v[7] - v[3], l = hyp(nx, nY, nz) || 1; nx /= l; nY /= l; nz /= l;
      const H = L.h(x, z), off = Math.abs(y - H), cut = ex ? 1 : smooth(.02, .09, off); if (ex && ex.n) [nx, nY, nz] = ex.n; if (cut < 1) { const g = L.nAt(x, z); nx = lerp(g[0], nx, cut); nY = lerp(g[1], nY, cut); nz = lerp(g[2], nz, cut); l = hyp(nx, nY, nz) || 1; nx /= l; nY /= l; nz /= l; }
      const G0 = gs[clamp(k, 0, SP - 1) * SP + clamp(i, 0, SP - 1)], deep = hs[k * SP + i] - G0, earth = deep > .1 ? smooth(.13, .04, y - G0) : 0; ids[(j * S2 + k) * S2 + i] = P0.length / 3; P0.push(x, y, z); Nn.push(nx, nY, nz); multi.push(ex && !ex.n); any = true; if (ex && !ex.n) { Dg.push(1, 1, Math.max(0, H - y), earth); continue; }
      const ao = cut > .02 || above ? sky(x, y, z, nx, nY, nz) : 1; Dg.push(cut, cut > .5 ? ao : lerp(1, ao, above ? 1 : cut), Math.max(0, H - y), earth * cut);
    }
    const on = (a, b) => { const i = a < 0 ? -1 : a >= N ? 1 : 0, k = b < 0 ? -1 : b >= N ? 1 : 0; return !i && !k || !grid[p.id + k * GN + i]; }, /* on an edge every face has a point of its own, so the light breaks there */
      own = (v, e) => { if (!multi[v]) return v; const key = v * 512 + e.id; let w = twin.get(key); if (w != null) return w; const x = P0[v * 3], y = P0[v * 3 + 1], z = P0[v * 3 + 2], top = e.id === 0, n = top ? L.nAt(x, z) : e.n; twin.set(key, w = P0.length / 3); multi.push(false); P0.push(x, y, z); Nn.push(n[0], n[1], n[2]); const s = top && !above ? 1 : sky(x, y, z, n[0], n[1], n[2]); Dg.push(top ? 0 : 1, s, top ? 0 : Dg[v * 4 + 2], top ? 0 : Dg[v * 4 + 3]); return w; },
      quad = (a, b, c, d, flip, i, j, k, ax) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (list.length && (multi[a] || multi[b] || multi[c] || multi[d])) { const e = cross(i, j, k, ax); if (e) { a = own(a, e); b = own(b, e); c = own(c, e); d = own(d, e); } } if (flip) { const t = b; b = d; d = t; } const e = (s, t) => (P0[s * 3] - P0[t * 3]) ** 2 + (P0[s * 3 + 1] - P0[t * 3 + 1]) ** 2 + (P0[s * 3 + 2] - P0[t * 3 + 2]) ** 2; if (e(a, c) <= e(b, d)) Ix.push(a, b, c, a, c, d); else Ix.push(a, b, d, b, c, d); };
    const id = (i, j, k) => j < lo || j > hi ? -1 : ids[(j * S2 + k) * S2 + i];
    for (let k = 1; k < SP - 1; k++) for (let i = 1; i < SP - 1; i++) { if (i > N + 2 || k > N + 2 || !on(i - 2, k - 2)) continue; for (let j = lo; j <= hi; j++) {
      const o = (j * SP + k) * SP + i, a = pad[o] < 0; if (a !== pad[o + LY] < 0) quad(id(i - 1, j, k - 1), id(i - 1, j, k), id(i, j, k), id(i, j, k - 1), !a, i, j, k, 1); if (j > lo) { if (a !== pad[o + 1] < 0) quad(id(i, j - 1, k - 1), id(i, j, k - 1), id(i, j, k), id(i, j - 1, k), !a, i, j, k, 0); if (a !== pad[o + SP] < 0) quad(id(i - 1, j - 1, k), id(i, j - 1, k), id(i, j, k), id(i - 1, j, k), !a, i, j, k, 2); }
    } }
    for (const c of list) if (!c.use.size && c.n < seq - 60) keep(c, false); /* long gone, and too old to undo */
    if (!p.mesh) { p.mesh = new THREE.Mesh(new THREE.BufferGeometry(), L.snowMat); p.mesh.castShadow = p.mesh.receiveShadow = true; L.scene.add(p.mesh); } else { p.mesh.geometry.dispose(); p.mesh.geometry = new THREE.BufferGeometry(); }
    const g = p.mesh.geometry; g.setAttribute('position', new THREE.Float32BufferAttribute(P0, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('dg', new THREE.Float32BufferAttribute(Dg, 4)); g.setIndex(Ix); rev++; p.mesh.visible = any; if (any) g.computeBoundingSphere();
  }

  /* ---- drawing blocks ---- */
  const sets = {}; let crowd = false, blockMat; const mat4 = b => new THREE.Matrix4().set(b.R[0][0], b.R[1][0], b.R[2][0], b.x, b.R[0][1], b.R[1][1], b.R[2][1], b.y, b.R[0][2], b.R[1][2], b.R[2][2], b.z, 0, 0, 0, 1);
  const skin2 = () => blockMat ||= (() => {
    const m = new THREE.MeshLambertMaterial(); m.onBeforeCompile = s => {
      s.uniforms.uAmb = U.amb; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 lp,ln;varying vec3 vWP,vNW,vLP;varying vec2 vS;').replace('#include <begin_vertex>', `#include <begin_vertex>
        vLP=position;vS=vec2(1.,.5);vWP=position;vNW=normal;
        #ifdef USE_INSTANCING
        vec3 n2=normal*normal;vS=vec2(dot(n2,mix(ln,lp,step(vec3(0.),normal)))/dot(n2,vec3(1.)),fract(sin(dot(instanceMatrix[3].xyz,vec3(12.9,78.2,37.7)))*43758.5));vWP=(instanceMatrix*vec4(position,1.)).xyz;vNW=mat3(instanceMatrix)*normal;
        #endif`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP,vNW,vLP;varying vec2 vS;uniform float uAmb;${GLSL_NOISE}${GLSL_SNOW}`)
        .replace('#include <normal_fragment_maps>', `vec3 n0=normalize(vNW);vec3 q=vLP+vS.y*31.;diffuseColor.rgb=snowCol(q,vec3(0.,1.,0.),.8+vS.y*1.6)*(.94+.12*vn(vec2(q.y*26.+q.x*1.5,q.z*2.)));normal=normalize((viewMatrix*vec4(snowBump(q,n0,.12),0.)).xyz);`)
        .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse=snowGlow(reflectedLight.indirectDiffuse,diffuseColor.rgb,vS.x,.6,abs(dot(normal,normalize(vViewPosition))),vNW.y,uAmb);');
    }; m.customProgramCacheKey = () => 'snowblock'; return m;
  })();
  function drawBlocks() {
    for (const b of blocks) if (b.old) { b.old = false; b.m = mat4(b); b.s = []; for (let i = 0; i < 3; i++) for (const s of [1, -1]) { const n = b.R[i], v = b.H[i] * s; b.s.push(sky(b.x + n[0] * v, b.y + n[1] * v, b.z + n[2] * v, n[0] * s, n[1] * s, n[2] * s, .3)); } }
    for (const k of SNOWK) { const l = blocks.filter(b => b.k === k); let q = sets[k]; if (l.length > (q ? q.cap : 0)) { if (q) { L.scene.remove(q); q.geometry.dispose(); q.dispose(); } const cap = Math.max(32, l.length * 1.6 | 0), src = snowShape(k), g = new THREE.BufferGeometry(); for (const a of ['position', 'normal']) g.setAttribute(a, src.attributes[a].clone()); if (src.index) g.setIndex(src.index.clone()); for (const a of ['lp', 'ln']) g.setAttribute(a, new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3)); q = sets[k] = new THREE.InstancedMesh(g, skin2(), cap); q.cap = cap; q.frustumCulled = false; q.castShadow = q.receiveShadow = true; L.scene.add(q); }
      if (!q) continue; q.count = l.length; q.visible = l.length > 0; const lp = q.geometry.attributes.lp, ln = q.geometry.attributes.ln; l.forEach((b, i) => { q.setMatrixAt(i, b.m); const s = b.s; lp.setXYZ(i, s[0], s[2], s[4]); ln.setXYZ(i, s[1], s[3], s[5]); }); q.instanceMatrix.needsUpdate = lp.needsUpdate = ln.needsUpdate = true; }
  }

  /* trunks and boulders go down through the snow to the ground */
  let trunkM, bouldM; function roots() {
    rootsOld = false; const l = L.trees.filter(t => patchAt(t.x, t.z)), r = (L.boulders || []).filter(o => o.up && patchAt(o.x, o.z)), up = V3(0, 1, 0), q = new THREE.Quaternion(), mk = (old, n, fn, mt) => { if (old && old.cap >= n) return old; if (old) { L.scene.remove(old); old.dispose(); } const b = new Build(4); fn(b); const m = new THREE.InstancedMesh(b.geos().solid, mt, Math.max(16, n * 1.5 | 0)); m.cap = Math.max(16, n * 1.5 | 0); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; L.scene.add(m); return m; };
    if (l.length) { trunkM = mk(trunkM, l.length, b => b.cyl(.8, 1, 1, '#ffffff', 0, -.5, 0, 0, 0, 0, 10), M.land); l.forEach((t, i) => { const r = t.up ? t.rad * .92 : .37; trunkM.setMatrixAt(i, new THREE.Matrix4().compose(V3(t.x, t.up ? t.y + .35 : t.sy, t.z), q.setFromAxisAngle(up, t.r), V3(r, W.deep + 1.2, r))); trunkM.setColorAt(i, new THREE.Color(!t.up ? '#7a5846' : t.k === 'frostbirch' ? '#dcdde2' : '#8f7a70')); }); trunkM.instanceColor.needsUpdate = true; } if (trunkM) { trunkM.count = l.length; trunkM.instanceMatrix.needsUpdate = true; }
    if (r.length) { bouldM = mk(bouldM, r.length, b => b.rock(1, rgbHex(W.pal.rB), 0, 0, 0), M.land); r.forEach((o, i) => bouldM.setMatrixAt(i, new THREE.Matrix4().compose(V3(o.x, o.y - W.deep / 2 + .3 * o.s, o.z), q.setFromAxisAngle(up, o.s * 9), V3(o.s * 1.12, W.deep / 2 + .75 * o.s, o.s * 1.04)))); } if (bouldM) { bouldM.count = r.length; bouldM.instanceMatrix.needsUpdate = true; }
  }
  /* no grass where the surface is gone */
  function trample(x, z, r) { const c = v => Math.floor(v + h / 2); let ch = false; for (let k = c(z - r - OZ); k <= c(z + r - OZ); k++) for (let i = c(x - r - OX); i <= c(x + r - OX); i++) { const t = k * 1024 + i; if (L.dug[t] >= 160 && L.dug[t] < 255) { L.dug[t] = 255; ch = true; } } if (ch) L.dugTex.needsUpdate = true; }

  /* ---- changing the snow: fn(distance now, x, y, z) gives the new distance ---- */
  function edit(x0, y0, z0, x1, y1, z1, fn, bx) {
    let gone = 0, more = 0, less = 0; const i0 = Math.ceil((x0 - OX) / h), i1 = Math.floor((x1 - OX) / h), k0 = Math.ceil((z0 - OZ) / h), k1 = Math.floor((z1 - OZ) / h), jj0 = Math.ceil(y0 / h), jj1 = Math.floor(y1 / h);
    for (let pk = k0 >> 4; pk <= k1 >> 4; pk++) for (let pi = i0 >> 4; pi <= i1 >> 4; pi++) { const p = open(pi, pk); if (!p) continue; let hit = false;
      for (let k = Math.max(k0, pk << 4); k <= Math.min(k1, (pk << 4) + 15); k++) for (let i = Math.max(i0, pi << 4); i <= Math.min(i1, (pi << 4) + 15); i++) { const c = ((k & 15) + 2) * SP + (i & 15) + 2, G0 = p.gs[c], H0 = p.hs[c]; if (H0 - G0 < .1) continue; let top = false;
        for (let j = Math.max(jj0, p.j0 + 1); j <= Math.min(jj1, p.j0 + p.ny - 2); j++) { const q = ((j - p.j0 << 4) + (k & 15) << 4) + (i & 15), y = j * h, a = p.a[q], n = q8(Math.min(fn(a / QV, OX + i * h, y, OZ + k * h), y - G0)); const s0 = p.soft ? p.soft[q] : 0, s1 = bx ? s0 && boxD(bx, OX + i * h, y, OZ + k * h) > 0 ? 1 : 0 : Math.abs(n - a) > 3 ? 1 : s0; if (n === a && s0 === s1) continue; old(p, q); if (s0 !== s1) { p.soft ||= new Uint8Array(p.a.length); p.soft[q] = s1; } p.a[q] = n; hit = true; if (a < 0 && n >= 0) gone++; if (a > -60 && n > a + 2) less++; if (a >= 0 && n < 0) { more++; if (y > H0) p.high = true; } if (Math.abs(y - H0) < .3) top = true; }
        if (top) trample(OX + i * h, OZ + k * h, 0); }
      if (hit) touch(p, i0, i1, k0, k1); }
    if (gone || more || less) { edited = true; tidy(i0, i1, jj0, jj1, k0, k1); settle((x0 + x1) / 2, (z0 + z1) / 2, Math.max(x1 - x0, z1 - z0) / 2 + .2); for (const o of blocks) if (hyp(o.x - (x0 + x1) / 2, o.z - (z0 + z1) / 2) < 3) { o.old = true; crowd = true; } } return [gone, more];
  }
  /* for undo: what a point was, with 1000 added if it was a soft one */
  const old = (p, q) => { if (!op) return; let m = op.v.get(p); if (!m) op.v.set(p, m = new Map()); if (!m.has(q)) m.set(q, p.a[q] + (p.soft && p.soft[q] ? 1000 : 0)); };
  /* where two cuts meet, both kept a short distance to a face that is no longer there, and you would bump into it: measure again, from the points beside the surface outwards */
  let far = new Float32Array(1), sg = new Int8Array(1);
  function tidy(i0, i1, j0, j1, k0, k1) {
    const X = i1 - i0 + 3, Z1 = k1 - k0 + 3, Y = j1 - j0 + 3, XZ = X * Z1, n = XZ * Y; if (far.length < n) { far = new Float32Array(n); sg = new Int8Array(n); } const F0 = 127 / QV; for (let j = 0, o = 0; j < Y; j++) for (let k = 0; k < Z1; k++) for (let i = 0; i < X; i++, o++) sg[o] = cell(i0 + i - 1, j0 + j - 1, k0 + k - 1);
    const each = fn => { for (let j = 1; j < Y - 1; j++) for (let k = 1; k < Z1 - 1; k++) for (let i = 1; i < X - 1; i++) fn((j * Z1 + k) * X + i, i, j, k); }; for (let o = 0; o < n; o++) far[o] = Math.abs(sg[o]) / QV; each(o => { const s = sg[o] < 0; if (sg[o - 1] < 0 === s && sg[o + 1] < 0 === s && sg[o - X] < 0 === s && sg[o + X] < 0 === s && sg[o - XZ] < 0 === s && sg[o + XZ] < 0 === s) far[o] = F0; });
    const go = [], back = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) { const o = (a * Z1 + b) * X + c; if (o) (o < 0 ? go : back).push([o, h * hyp(a, b, c)]); } const pass = (o, l) => { let d = far[o]; for (let q = 0; q < 13; q++) { const e = far[o + l[q][0]] + l[q][1]; if (e < d) d = e; } far[o] = d; }; each(o => pass(o, go)); for (let j = Y - 2; j > 0; j--) for (let k = Z1 - 2; k > 0; k--) for (let i = X - 2; i > 0; i--) pass((j * Z1 + k) * X + i, back);
    each((o, i, j, k) => { const v = Math.round(far[o] * QV) * (sg[o] < 0 ? -1 : 1); if (Math.abs(v - sg[o]) < 13 || !v) return; const I1 = i0 + i - 1, K = k0 + k - 1, p = grid[(K >> 4) * GN + (I1 >> 4)]; if (!p) return; const J = j0 + j - 1 - p.j0; if (J < 1 || J > p.ny - 2) return; const q = ((J << 4) + (K & 15) << 4) + (I1 & 15); old(p, q); p.a[q] = clamp(v, -127, 127); });
  }
  /* this patch, and any neighbour whose edge looks at it, needs a new skin; patches a little further off only new light */
  function touch(p, i0, i1, k0, k1) { p.enc = null; stale.add(p); rev++; for (let b = -2; b <= 2; b++) for (let c = -2; c <= 2; c++) { const o = grid[p.id + b * GN + c]; if (!o || o === p) continue; const a0 = p.px + c << 4, b0 = p.pz + b << 4; if (i1 >= a0 - 3 && i0 <= a0 + 18 && k1 >= b0 - 3 && k0 <= b0 + 18) stale.add(o); else late.add(o); } }
  /* what stood on the snow comes down with it, and is lifted if you pack some under it */
  function settle(x, z, r) {
    for (const o of [...bAround(x, z, r, false)]) { const T = THINGS[o.k]; if (T.s || T.hang || T.ceil || T.water || hyp(o.x - x, o.z - z) > r + .5 || P.ride && P.ride.o === o) continue; if (builtBelow(o)) continue; const y = I.floor(o.x, o.z, o.y); if (Math.abs(y - o.y) > .04 && y < o.y + .8) { unstand(o); o.y = y; stand(o); } }
    for (const p of L.picksNear(x, z)) if (p.m && p.kind !== 'apple' && p.kind !== 'honey' && hyp(p.x - x, p.z - z) < r + .3) sink(p);
    if (prints) for (let i = 0; i < prints.count; i++) { const o = prints.l[i]; if (o && hyp(o[0] - x, o[1] - z) < r + .1) { prints.l[i] = null; prints.setMatrixAt(i, ZERO); prints.instanceMatrix.needsUpdate = true; } }
  }
  const builtBelow = o => bAt(o.x, o.z, false).some(q => q !== o && THINGS[q.k].s && q.walk && Math.abs(o.x - q.x) <= q.half[0] && Math.abs(o.z - q.z) <= q.half[1] && Math.abs(q.walk(o.x, o.z) - o.y) < .3);
  function sink(p) { const y = I.floor(p.x, p.z, p.y); if (Math.abs(y - p.y) > .03) { p.y = y; p.m.setPosition(p.x, y, p.z); sees.d = true; } }

  /* ---- standing, bumping and crawling ---- */
  /* the floor you would stand on here, coming from height py: a gap at your feet first, or else the top of the snow */
  I.floor = (x, z, py) => {
    let y = null; for (const s of [.02, .2, .45, .7]) if (D(x, py + s, z) > 0 && (s > .6 || D(x, py + s + .35, z) > 0)) { y = py + s; break; }
    if (y == null) { y = py + .7; for (let i = 0; i < 90; i++) { const d = D(x, y, z); if (d > 0) break; y += Math.max(.05, -d * .9); } }
    let a = y; for (let i = 0; i < 160; i++) { const d = D(x, y, z); if (d <= 0) break; a = y; y -= Math.max(.04, d * .9); if (y < -60) return L.h(x, z); } for (let i = 0; i < 7; i++) { const m = (a + y) / 2; D(x, m, z) > 0 ? a = m : y = m; } return y;
  };
  /* the snow overhead, or y + max */
  I.ceil = (x, z, y, max = 3) => { let t = 0, a = 0; while (t < max) { const d = D(x, y + t, z); if (d <= 0) { for (let i = 0; i < 6; i++) { const m = (a + t) / 2; D(x, y + m, z) > 0 ? a = m : t = m; } return y + a; } a = t; t += Math.max(.05, d * .9); } return y + max; };
  /* the lowest snow over a body whose feet are at y: over its middle and all round, for a head is not a point. Looked for from the feet up, so that it is never missed by starting inside it */
  const CROWN = [[0, 0], [.18, 0], [-.18, 0], [0, .18], [0, -.18], [.13, .13], [-.13, .13], [.13, -.13], [-.13, -.13]];
  I.over = (x, z, y, max = 3.2) => { let c = y + max; for (const [a, b] of CROWN) for (const s of [.1, .25, .4, .55, .7]) if (D(x + a, y + s, z + b) > 0) { c = Math.min(c, I.ceil(x + a, z + b, y + s, max - s)); break; } return c; };
  I.step = (o, x, z, y0, y) => { if (y - y0 > .58) return false; if (o === P && P.y > y + .1 && P.y - I.floor(P.x, P.z, P.y) > .12) { /* in the air: there must be room where you are, not only down on the floor */ for (let t = .1; t <= .84; t += .12) if (D(x, P.y + t, z) < .02) return false; return true; } const need = o === P ? .84 : .5, free = b => { for (let t = .3; t <= need; t += .18) if (D(x, b + t, z) < .02) return false; return true; }; return free(y) || y < y0 && free(y0); }; /* going down a ledge, the ledge itself is not in the way */
  /* keep a round body out of the walls */
  I.shove = (o, y, r) => { const d = D(o.x, y, o.z); if (d >= r) return; const e = .09, gx = D(o.x + e, y, o.z) - D(o.x - e, y, o.z), gz = D(o.x, y, o.z + e) - D(o.x, y, o.z - e), l = hyp(gx, gz); if (l < e * .7) return; const m = Math.min(.1, r - d) / l; o.x += gx * m; o.z += gz * m; };
  I.body = dt => {
    let t = 1.8, slip = false; if (I.at(P.x, P.z) || I.at(P.x + .5, P.z) || I.at(P.x - .5, P.z) || I.at(P.x, P.z + .5) || I.at(P.x, P.z - .5)) {
      const y = P.y; for (const [a, b] of [[0, 0], [.18, 0], [-.18, 0], [0, .18], [0, -.18]]) t = Math.min(t, I.ceil(P.x + a, P.z + b, y + .5, 1.6) - y - .08);
      if (P.speed > .3) for (const d of [.32, .55]) { const x = P.x + (P.dx || 0) * d, z = P.z + (P.dz || 0) * d, f = I.floor(x, z, y); if (f - y > .58 || f < y - 1) continue; if (f < y - .18 && I.ceil(x, z, y + .1, 1) - y < .92 && I.ceil(x, z, f + .3, 1) - f > .92) { slip = true; break; } /* a low way in, one step down: go in feet first */ const c = I.ceil(x, z, Math.max(f, y) + .3, 1.8) - Math.max(f, y) - .08; if (c > .84) t = Math.min(t, c); } t = slip ? .5 : clamp(t, .84, 1.8); /* duck before you reach a low doorway */
      if (!slip) for (let i = 0; i < 3; i++) for (const k of [.66, 1, 1.34, 1.7]) if (k < t - .03 || k === .66) I.shove(P, P.y + Math.min(k, t - .1), t < 1.3 ? .22 : .27);
    } P.tall = damp(P.tall ?? 1.8, t, t < (P.tall ?? 1.8) ? 14 : 6, dt); return t;
  };
  /* is there a wall of snow or a drop between here and there? */
  I.wall = (o, x, z, drop = 9) => I.at(x, z) && (f => f - o.y > .75 || o.y - f > drop)(I.floor(x, z, o.y));

  /* ---- are you inside something? ---- */
  const RING = [...Array(8).keys()].map(i => [Math.cos(i / 8 * TAU), Math.sin(i / 8 * TAU)]);
  function roof() {
    if (P.zone !== 'land') return 0; const y = P.y + 1.1, on = I.at(P.x, P.z), c = ceilingAt(P.x, P.z, P.y, false); if (!on) return c != null ? .75 : 0; const hit = (dx, dy, dz, m) => { for (let t = .3; t < m; t += .22) if (D(P.x + dx * t, y + dy * t, P.z + dz * t) < 0) return true; return false; };
    let top = 0; for (const [a, b] of [[0, 0], [.25, 0], [-.25, 0], [0, .25], [0, -.25]]) if (hit(a, 1, b, 4.5)) top++; if (top < 4) return c != null ? .75 : 0; let n = 0; for (const [a, b] of RING) { if (hit(a, 0, b, 6)) n++; if (hit(a * .75, .66, b * .75, 6)) n++; } return n / 16;
  }

  /* ---- where you are aiming ---- */
  /* the first snow on a line, exactly as it is drawn: the skin of the dug places, triangle by triangle, and the plain ground elsewhere. The grid alone is up to a cell out at the edge of a square cut, so a line could slip past a corner you see and dig behind it */
  const SEE = 6.5; let seen = null;
  function castSnow(e, d, max) {
    const k = [e.x, e.y, e.z, d.x, d.y, d.z]; if (!seen || seen.rev !== rev || k.some((v, i) => v !== seen.k[i])) seen = { rev, k, q: castNow(e, d) }; return seen.q && seen.q.t < max ? seen.q : null;
  }
  function castNow(e, d) {
    const at = t => V3(e.x + d.x * t, e.y + d.y * t, e.z + d.z * t), drawn = p => p && p.mesh && !stale.has(p); let best = SEE, n = null;
    if (vox(e.x, e.y, e.z) < -.03) { const p = at(.05); return { t: .05, p, n: grad(p) }; } /* your eyes are in the snow */
    const cx = v => Math.floor((v - OX) / PS), cz = v => Math.floor((v - OZ) / PS), x1 = e.x + d.x * SEE, z1 = e.z + d.z * SEE;
    for (let c = cz(Math.min(e.z, z1) - .3); c <= cz(Math.max(e.z, z1) + .3); c++) for (let b = cx(Math.min(e.x, x1) - .3); b <= cx(Math.max(e.x, x1) + .3); b++) {
      const p = grid[c * GN + b]; if (!drawn(p) || !p.mesh.visible) continue; const g = p.mesh.geometry, o = g.boundingSphere, vx = o.center.x - e.x, vy = o.center.y - e.y, vz = o.center.z - e.z, m = vx * d.x + vy * d.y + vz * d.z; if (m - o.radius > best || vx * vx + vy * vy + vz * vz - m * m > o.radius * o.radius) continue;
      const A = g.attributes.position.array, B = g.attributes.normal.array, I0 = g.index.array;
      for (let i = 0; i < I0.length; i += 3) {
        const q = I0[i] * 3, r = I0[i + 1] * 3, s = I0[i + 2] * 3, ax = A[q], ay = A[q + 1], az = A[q + 2], bx = A[r] - ax, by = A[r + 1] - ay, bz = A[r + 2] - az, ux = A[s] - ax, uy = A[s + 1] - ay, uz = A[s + 2] - az, px = d.y * uz - d.z * uy, py = d.z * ux - d.x * uz, pz = d.x * uy - d.y * ux, D1 = bx * px + by * py + bz * pz; if (D1 < 1e-12) continue; /* seen from behind */
        const tx = e.x - ax, ty = e.y - ay, tz = e.z - az, u = (tx * px + ty * py + tz * pz) / D1; if (u < -1e-5 || u > 1.00001) continue; const qx = ty * bz - tz * by, qy = tz * bx - tx * bz, qz = tx * by - ty * bx, v = (d.x * qx + d.y * qy + d.z * qz) / D1; if (v < -1e-5 || u + v > 1.00001) continue; const t = (ux * qx + uy * qy + uz * qz) / D1; if (t < .08 || t >= best) continue; /* nearer than that is not drawn */
        best = t; const w = 1 - u - v, f = V3(by * uz - bz * uy, bz * ux - bx * uz, bx * uy - by * ux).normalize(); n = V3(B[q] * w + B[r] * u + B[s] * v, B[q + 1] * w + B[r + 1] * u + B[s + 1] * v, B[q + 2] * w + B[r + 2] * u + B[s + 2] * v).normalize(); if (!(n.dot(f) > .7)) n = f;
      }
    }
    /* where there is no skin, or it is about to change */
    const gap = t => { const x = e.x + d.x * t, y = e.y + d.y * t, z = e.z + d.z * t; return drawn(patchAt(x, z)) ? 1 : vox(x, y, z); }; let a = 0;
    for (let t = .05; t < best;) { const v = gap(t); if (v <= 0) { for (let j = 0; j < 9; j++) { const m = (a + t) / 2; gap(m) > 0 ? a = m : t = m; } best = t; n = grad(at(t)); break; } a = t; t += v === 1 ? .04 : Math.max(.03, v * .6); }
    return n && { t: best, p: at(best), n };
  }
  const grad = q => { const e = .13; return V3(vox(q.x + e, q.y, q.z) - vox(q.x - e, q.y, q.z), vox(q.x, q.y + e, q.z) - vox(q.x, q.y - e, q.z), vox(q.x, q.y, q.z + e) - vox(q.x, q.y, q.z - e)).normalize(); };
  function castBlock(e, d, max) {
    let best = null; for (const b of blocks) { if (hyp(b.x - e.x, b.z - e.z) > max + 1) continue; const o = toL(b.R, [e.x - b.x, e.y - b.y, e.z - b.z]), v = toL(b.R, [d.x, d.y, d.z]), pl = []; for (let i = 0; i < 3; i++) for (const s of [1, -1]) { const n = [0, 0, 0]; n[i] = s; pl.push([n, b.H[i]]); } if (b.k === 'wedge') { const l = hyp(b.H[1], b.H[2]); pl.push([[0, b.H[2] / l, b.H[1] / l], 0]); }
      let t0 = -1e9, t1 = 1e9, f = null; for (const [n, c] of pl) { const a = n[0] * v[0] + n[1] * v[1] + n[2] * v[2], r = c - n[0] * o[0] - n[1] * o[1] - n[2] * o[2]; if (Math.abs(a) < 1e-7) { if (r < 0) { t0 = 1; t1 = 0; break; } continue; } const t = r / a; if (a < 0) { if (t > t0) { t0 = t; f = n; } } else if (t < t1) t1 = t; }
      if (t0 <= t1 && t0 > 0 && t0 < max && (!best || t0 < best.t)) best = { t: t0, b, f, l: [0, 1, 2].map(i => o[i] + v[i] * t0), p: V3(e.x + d.x * t0, e.y + d.y * t0, e.z + d.z * t0) }; } return best;
  }
  const look = max => { const [e, d] = aim(), s = castSnow(e, d, max), b = castBlock(e, d, max); return b && (!s || b.t < s.t + .02) ? b : s; };
  /* a level spot in snow you are looking at, for a lamp or a bed; and a snow wall, for a torch */
  I.spot = max => { if (!I.on) return null; const q = look(max); if (!q || !I.at(q.p.x, q.p.z)) return null; if (q.b ? q.b.R[1][1] * (q.f[1] || 0) < .7 : q.n.y < .7) return null; return { x: q.p.x, z: q.p.z, y: I.floor(q.p.x, q.p.z, q.p.y - .3) }; };
  I.side = max => { for (const y of [0, -.45, -.8]) { const a = side(max, y); if (a) return a; } return null; };
  const side = (max, up) => { if (!I.on) return null; const [e, d] = aim(), f = V3(d.x, 0, d.z).normalize(); e.y += up; const q = castSnow(e, f, max), b = castBlock(e, f, max), a = b && (!q || b.t < q.t) ? { p: b.p, n: V3(...toW(b.R, b.f)) } : q; if (!a || !I.at(a.p.x, a.p.z) || Math.abs(a.n.y) > .6) return null; const l = hyp(a.n.x, a.n.z); return { x: a.p.x, z: a.p.z, nx: a.n.x / l, nz: a.n.z / l, free: true, t: a === q ? q.t : b.t }; };

  /* how far you could walk straight on before meeting snow */
  I.clear = (fx, fz, m) => { if (!I.on) return m; for (let t = .2; t < m; t += .1) for (const y of [.35, .8]) if (D(P.x + fx * t, P.y + y, P.z + fz * t) < 0) return t - .1; return m; };

  /* ---- the tools ---- */
  const LOW = .3, BIG = 2.4, can = k => S.free || I.stock[k] > 0, FARTHEST = 4, tip = {}, Q15 = Math.PI / 12; let ring, box, back, fill, ghosts = {}, tint;
  /* the shovel cuts a round or a square hole, as wide as you like, to 5 cm */
  Object.assign(I, { form: 'sphere', size: 1.1, spin: 0, reach: 1.8 }); /* reach: from your eyes to the near side of the cube */
  I.start = tool => { if (!W.deep) return; closePanel(); const was = G.snow; stopModes(); if (P.zone !== 'land') return toast(`The deep snow is up in ${W.land}.`); if (P.ride) return toast('Step down first.'); if (P.sit) standUp(); if (tool && SNOWB[tool]) { I.shape = tool; tool = 'put'; } G.snow = was || { turn: 0, lean: 0, next: 0 }; G.snow.tool = I.tool = tool || I.tool; G.hold = 0; drawBar(); Snd.click(); };
  I.stop = () => { G.snow = null; G.hold = 0; for (const o of [ring, box, back, fill, ...Object.values(ghosts)]) if (o) o.visible = false; endStroke(); };
  const endStroke = () => { if (op && (op.v.size || op.add || op.cut)) { undos.push(op); if (undos.length > 40) undos.shift(); } op = null; if (edited) { edited = false; save(); } };
  const begin = () => op ||= { v: new Map(), n: { ...I.stock } };
  I.undo = () => { endStroke(); const o = undos.pop(); if (!o) return toast('Nothing more to undo.'); for (const [p, m] of o.v) { for (const [q, a] of m) { const s = a > 500 ? 1 : 0; p.a[q] = a - s * 1000; if (p.soft) p.soft[q] = s; } p.enc = null; touch(p, (p.px << 4) - 1, (p.px << 4) + 17, (p.pz << 4) - 1, (p.pz << 4) + 17); } for (const c of o.bx || none) keep(c, false); if (o.add && blocks.includes(o.add)) cutB(o.add); if (o.cut) addB(o.cut); for (const b of [o.add, o.cut]) if (b) settle(b.x, b.z, .8); I.stock = o.n; for (const [p] of o.v) settle(p.x0 + 1, p.z0 + 1, 1.6); freeMe(); Snd.pop(); drawBar(); save(); };
  /* snow put back where you stand lifts you out */
  const freeMe = () => { if (P.zone === 'land' && D(P.x, P.y + .5, P.z) < 0) P.y = I.floor(P.x, P.z, P.y); };
  const meIn = (f, top = 1.8) => { for (const y of [.15, .6, 1.1, 1.5]) if (y < Math.min(top, P.tall || 1.8) && f(P.x, P.y + y, P.z) < .3) return true; return false; };
  const puffs = (p, n, s = 1) => { burst(p, '#f6faff', n, 2.2 * s); if (n > 5) burst(p, '#c9dcf2', n >> 1, 1.5 * s); };

  function scoop(q, first) {
    const r = I.size / 2, [, d] = aim(); let gone; begin(); if (I.form === 'cube') { if (!carve(cubeAt())) { if (first) { G.held = 'shovel'; G.swing = 1; Snd.puff(420, .08, { v: .12 }); } return false; } } else {
    const c = q.p.clone().addScaledVector(d, r * .38), b = r + FAR + .01, back = Math.min(.45, r * .8), lo = v => Math.min(c[v], c[v] - d[v] * back) - b, hi = v => Math.max(c[v], c[v] - d[v] * back) + b; /* a round scoop, drawn back a little along the stroke, so tunnels come out wide enough to crawl */
    [gone] = edit(lo('x'), lo('y'), lo('z'), hi('x'), hi('y'), hi('z'), (a, x, y, z) => { x -= c.x; y -= c.y; z -= c.z; const t = clamp(-(x * d.x + y * d.y + z * d.z), 0, back); return Math.max(a, r - hyp(x + d.x * t, y + d.y * t, z + d.z * t)); });
    if (!gone) { G.held = 'shovel'; G.swing = 1; Snd.puff(420, .08, { v: .12 }); Snd.tone(180, .07, { v: .08, to: 120, type: 'triangle' }); return false; } }
    G.held = 'shovel'; G.swing = 1; Snd.dig(); if (q) puffs(q.p, 7 + r * 8); S.tot.snow = (S.tot.snow || 0) + 1; did('dig'); return true;
  }
  /* the square cut hangs free in front of you, wherever you point it, in snow or out of it. It is level and moves in steps of 5 cm, like its size, so cuts line up; near a floor that was cut square it keeps to that floor. Its near side stays in front of the snow you look at, or it would hollow out a wall from within */
  let last = null; const P5 = v => Math.round(v * 20) / 20;
  function cubeAt() {
    const s = I.size, r = s / 2, a = I.spin * Q15, R = basis(a, 0), [e, d] = aim(), near = look(I.reach + s), t = Math.max(0, Math.min(I.reach, near ? near.t - .06 : 9)) + r, was = last && last.s === s && last.a === a ? last.l : null, l = toL(R, [e.x + d.x * t, e.y + d.y * t, e.z + d.z * t]).map((v, i) => was && Math.abs(v - r - was[i]) < .034 ? was[i] : P5(v - r)); last = { s, a, l };
    const f = P5(P.y), c = l.map((v, i) => i === 1 && Math.abs(P.y - f) < .012 && Math.abs(v - f) < .09 ? f : v);
    if (near && near.t < I.reach + r) toL(R, [near.p.x + d.x * .02, near.p.y + d.y * .02, near.p.z + d.z * .02]).forEach((v, i) => { while (c[i] > v - .01) c[i] = P5(c[i] - .05); while (c[i] + s < v + .01) c[i] = P5(c[i] + .05); }); /* the spot under the crosshair is always inside */
    return mkBlock('cube', ...toW(R, c.map(v => v + r)), a, 0, [s, s, s]);
  }
  /* every grid point near a box: does fn say yes to one? */
  const some = (b, m, fn) => { const lo = (v, i, o) => Math.ceil((v - b.e[i] - m - o) / h), hi = (v, i, o) => Math.floor((v + b.e[i] + m - o) / h); for (let k = lo(b.z, 2, OZ); k <= hi(b.z, 2, OZ); k++) for (let i = lo(b.x, 0, OX); i <= hi(b.x, 0, OX); i++) { const x = OX + i * h, z = OZ + k * h, dp = L.deep(x, z), G0 = L.h(x, z) - dp; if (dp < .1) continue; for (let j = Math.max(lo(b.y, 1, 0), Math.ceil(G0 / h)); j <= hi(b.y, 1, 0); j++) { const y = j * h; if (fn(cell(i, j, k) / QV, boxD(b, x, y, z), y - G0)) return true; } } return false; };
  /* is there any snow in this cube? Looked up in the list of cuts, and in the grid where something round has been */
  function holds(b) {
    const l = allCuts(b), n = b.H.map(v => Math.ceil((v * 2 - .02) / .1)), at = (q, i) => (b.H[q] - .01) * (2 * i / n[q] - 1);
    for (let i = 0; i <= n[0]; i++) for (let k = 0; k <= n[2]; k++) { const u = at(0, i), w = at(2, k), x = b.x + b.R[0][0] * u + b.R[2][0] * w, z = b.z + b.R[0][2] * u + b.R[2][2] * w, H = L.h(x, z), dp = L.deep(x, z), I0 = Math.floor((x - OX) / h), K0 = Math.floor((z - OZ) / h), p = patchAt(x, z), top = p && p.high ? 1e9 : H; if (dp < .1) continue;
      for (let j = 0; j <= n[1]; j++) { const y = b.y + at(1, j); if (y > top) break; if (y < H - dp + .02) continue; const v = vox(x, y, z); if (v > .045) continue; let soft = false; if (p && p.soft) for (const [e, f, g] of CR) if (isSoft(I0 + e, Math.floor(y / h) + f, K0 + g)) { soft = true; break; } if (soft) { if (v < -.02) return true; continue; } const m = madeOf(l, x, y, z, 1e9); if (m > 0 || m < 0 && y < H - .004 && !thin(l, x, y, z, H)) return true; } }
    return false;
  }
  /* take away what is inside the cube, and nothing else. False if there was no snow in it */
  function carve(b) {
    if (!holds(b)) return false; const m = FAR + .01; note(b, false); const l = allCuts(b); edit(b.x - b.e[0] - m, b.y - b.e[1] - m, b.z - b.e[2] - m, b.x + b.e[0] + m, b.y + b.e[1] + m, b.z + b.e[2] + m, (a, x, y, z) => { const d = boxD(b, x, y, z), n = Math.max(a, -d); return n < 0 && d < .2 && y < L.h(x, z) && madeOf(l, x, y, z, 1e9) < 0 && thin(l, x, y, z, L.h(x, z)) ? .04 : n; }, b); return true;
  }
  function heap(q) {
    if (I.form === 'cube') { const b = cubeAt(), m = FAR + .01; if (meIn((x, y, z) => boxD(b, x, y, z))) return tell('Step back a little to pack snow there'); if (!L.deep(b.x, b.z)) return tell('Snow will not stay here'); if (!some(b, h, (a, d) => d < .07 && a < .02) && !near(b.x, b.z).some(o => boxD(b, o.x, o.y, o.z) < .3)) return tell('Move it until it touches some snow'); begin(); edit(b.x - b.e[0] - m, b.y - b.e[1] - m, b.z - b.e[2] - m, b.x + b.e[0] + m, b.y + b.e[1] + m, b.z + b.e[2] + m, (a, x, y, z) => Math.min(a, boxD(b, x, y, z)), b); note(b, true); G.held = 'shovel'; G.swing = .8; Snd.dig(1); puffs(V3(b.x, b.y + b.H[1], b.z), 6, .5); return; }
    const r = I.size / 2, c = q.p.clone().addScaledVector(q.n || V3(...toW(q.b.R, q.f)), r * .2), b = r + FAR + .01; if (meIn((x, y, z) => hyp(x - c.x, y - c.y, z - c.z) - r)) return tell('Step back a little to pack snow there'); if (!L.deep(c.x, c.z)) return tell('Snow will not stay here');
    begin(); edit(c.x - b, c.y - b, c.z - b, c.x + b, c.y + b, c.z + b, (a, x, y, z) => Math.min(a, hyp(x - c.x, y - c.y, z - c.z) - r)); G.held = 'shovel'; G.swing = .8; Snd.dig(1); puffs(c, 6, .5);
  }
  /* rub the surface smooth: every point moves towards the middle of its neighbours */
  function rub(q) {
    const r = I.size / 2 + .3, c = q.p, b = r + .1; begin(); for (let n = 0; n < 2; n++) { const old = new Map(), g = (i, j, k) => { const key = `${i},${j},${k}`; let v = old.get(key); if (v == null) old.set(key, v = cell(i, j, k) / QV); return v; }; for (let k = Math.ceil((c.z - b - OZ) / h); k <= (c.z + b - OZ) / h; k++) for (let i = Math.ceil((c.x - b - OX) / h); i <= (c.x + b - OX) / h; i++) for (let j = Math.ceil((c.y - b) / h); j <= (c.y + b) / h; j++) { g(i, j, k); for (const s of [-2, 2]) { g(i + s, j, k); g(i, j + s, k); g(i, j, k + s); } }
    edit(c.x - b, c.y - b, c.z - b, c.x + b, c.y + b, c.z + b, (a, x, y, z) => { const w = .85 * smooth(r, r * .4, hyp(x - c.x, y - c.y, z - c.z)); if (!w) return a; const i = Math.round((x - OX) / h), j = Math.round(y / h), k = Math.round((z - OZ) / h); return lerp(a, (g(i + 2, j, k) + g(i - 2, j, k) + g(i, j + 2, k) + g(i, j - 2, k) + g(i, j, k + 2) + g(i, j, k - 2)) / 6, w); }); } G.held = 'shovel'; G.swing = .45; Snd.pat();
  }
  let told = 0; const tell = t => { if (G.t > told) { told = G.t + 2.5; toast(t); } G.hold = 0; };

  /* the block the knife would take: level, square to you, and lined up with the last cuts. The spot you look at is always in it, and its near face is never behind that spot; if too little snow is in it there, it moves over a little, but never off the spot */
  function cutBox(q) {
    const g = G.snow, d = SNOWB[I.shape].d, n = q.n, top = Math.abs(n.y) > .6, a = (top ? Math.round(P.yaw / QT) * QT : Math.round(Math.atan2(n.x, n.z) / Q15) * Q15) + g.turn * Q15, R = basis(a, 0), H = d.map(v => v / 2), v = aim()[1], l = toL(R, [q.p.x + v.x * .02, q.p.y + v.y * .02, q.p.z + v.z * .02]), o = toL(R, [n.x, n.y, n.z]), out = [0, 1, 2].reduce((m, i) => Math.abs(o[i]) > Math.abs(o[m]) ? i : m, 0);
    /* the places it can stand along each side, best first: in steps of a grid cell, between grid points, so cuts come out flat */
    const at = i => { const w = [], lo = l[i] - H[i] + .01, hi = l[i] + H[i] - .01, s = Math.sign(o[i]), want = i === out ? l[i] - s * (H[i] - .03) : l[i]; for (let c = Math.ceil((lo - H[i] - h / 2) / h) * h + h / 2 + H[i]; c <= hi; c += h) w.push([c, Math.abs(c - want) + (i === out && (c - want) * s < -.031 ? 1 : 0) + (i !== out && Math.abs((c - H[i] - h / 2) / .25 - Math.round((c - H[i] - h / 2) / .25)) > .01 ? .07 : 0)]); return w.sort((x, y) => x[1] - y[1]); };
    const [U1, V1, W1] = [at(0), at(1), at(2)], k = I.shape === 'wedge' ? 'block' : I.shape, tries = []; for (const x of U1) for (const y of V1) for (const z of W1) tries.push([x[0], y[0], z[0], x[1] + y[1] + z[1]]); tries.sort((x, y) => x[3] - y[3]); let first = null;
    for (const t of tries) { const c = toW(R, t), b = mkBlock(k, ...c, a, 0); b.why = whyNot(b); first ||= b; if (!b.why) return b; } return first;
  }
  function whyNot(b) {
    const { R, H } = b, c = [b.x, b.y, b.z]; let on = 0, all = 0; if (L.near(c[0], c[2]).some(t => t.up !== false && hyp(t.x - c[0], t.z - c[2]) < (t.rad || .3) + .3)) return 'Something is in the way';
    for (const i of [-.8, -.27, .27, .8]) for (const j of [-.75, 0, .75]) for (const k of [-.7, 0, .7]) { const p = toW(R, [H[0] * i, H[1] * j, H[2] * k]), x = c[0] + p[0], y = c[1] + p[1], z = c[2] + p[2]; all++; if (vox(x, y, z) < 0) on++; else if (all - on > 14) return 'Not enough snow here for a whole block'; if (y < L.h(x, z) - L.deep(x, z) + .05) return 'Only snow can be cut, and this is frozen ground'; }
    return on / all < .6 ? 'Not enough snow here for a whole block' : null;
  }
  function cutOut(b) {
    if (b.why) return tell(b.why); const H = b.H, up = vox(b.x, b.y + H[1] + .3, b.z) > 0 ? .35 : 0; begin(); op.cut = null; carve(mkBlock('cube', b.x, b.y + up / 2, b.z, b.a, 0, [H[0] * 2, H[1] * 2 + up, H[2] * 2])); /* anything loose on top goes too */
    I.stock[I.shape] += I.shape === 'wedge' ? 2 : 1; endStroke(); G.held = 'snowsaw'; G.swing = 1; Snd.saw(); puffs(V3(b.x, b.y + H[1], b.z), 10, .6); fly(b); did('dig'); did('block'); drawBar();
  }
  /* the block hops up into your arms */
  function fly(b) { const m = new THREE.Mesh(snowShape(b.k), skin2()); m.matrixAutoUpdate = false; m.castShadow = true; L.scene.add(m); pops.push({ m, b, t: 0 }); }
  function lift(b) { begin(); op.cut = b; op.n = { ...I.stock }; cutB(b); settle(b.x, b.z, .8); I.stock[b.k]++; endStroke(); edited = true; G.swing = .7; Snd.pat(); puffs(V3(b.x, b.y, b.z), 5, .5); fly(b); drawBar(); save(); }

  /* where a block would go. On a block: against the face you look at. On snow: on the floor, on a rim, or across a gap */
  function fit(q) {
    const g = G.snow, k = I.shape, H = SNOWB[k].d.map(v => v / 2), slab = k === 'slab', yaw = Math.round(P.yaw / QT) * QT; let a, l = g.lean * LEAN, c, R; const face = Math.abs(P.yaw - yaw) < .27 ? yaw : Math.round(P.yaw * 36 / Math.PI) * Math.PI / 36, T = g.turn * Q15, sn = v => Math.round(v / .25) * .25, wrap = v => Math.round(v / Q15) * Q15;
    if (slab && !g.lean && P.pitch > .3) { const c = cap(yaw + T, H); if (c) return c; } if (!q) return null;
    if (q.b) {
      const b = q.b, f = q.f.map(Math.round), slope = b.k === 'wedge' && !f[0] && f[1] && f[2], rim = slab && !f[1] && b.H[1] - q.l[1] < .3 && !b.l;
      if (rim) { const n = toW(b.R, f); return over(V3(q.p.x, b.y + b.H[1], q.p.z), n[0], n[2], H, T, l, g); }
      if (f[1] > 0 && !slope && !slab && b.k !== 'slab' && !T) { const j = bond(b, sn(q.l[0])); if (j) { R = basis(j.a, b.l + l); const v = toW(R, [0, H[1], 0]); return mkBlock(k, j.p[0] + v[0], j.p[1] + v[1], j.p[2] + v[2], j.a, b.l + l); } }
      if (f[1] && !slope) { const s = f[1]; a = b.a + T; if (slab && b.k !== 'slab') a = wrap(yaw) + T; R = basis(a, b.l + l); const lim = (v, m) => clamp(v, -m, m), at = toW(b.R, [lim(b.k === k ? sn(q.l[0]) : sn(q.l[0] * 2) / 2, b.H[0]), b.H[1] * s, slab || b.k === 'slab' ? lim(sn(q.l[2]), b.H[2]) : 0]), up = toW(R, [0, H[1] * s, 0]); c = [b.x + at[0] + up[0], b.y + at[1] + up[1] + (l ? H[2] * Math.abs(Math.sin(l)) * .35 : 0), b.z + at[2] + up[2]]; l += b.l; }
      else { const i = f[0] ? 0 : 2, s = Math.sign(f[i] || 1); a = b.a + T; R = basis(a, b.l + l); const side = [0, -b.H[1], 0], me = [0, H[1], 0]; side[i] = b.H[i] * s; me[i] = H[i] * s; if (i === 2) side[0] = clamp(sn(q.l[0]), -b.H[0], b.H[0]); const at = toW(b.R, side), mv = toW(R, me); c = [b.x + at[0] + mv[0], b.y + at[1] + mv[1], b.z + at[2] + mv[2]]; l += b.l; }
      return mkBlock(k, ...c, a, l);
    }
    const n = q.n, p = q.p; if (n.y > .55) { a = (slab ? yaw : face) + T; R = basis(a, l); const y = foot(p.x, p.z, p.y, H, a); if (slab && g.lean) return over(V3(p.x, y, p.z), Math.sin(yaw), Math.cos(yaw), H, T, l, g); const v = toW(R, [0, H[1], 0]), s = toL(basis(a, 0), [p.x, 0, p.z]), e = [Math.round(s[0] / .125) * .125, 0, Math.round(s[2] / .125) * .125], w = toW(basis(a, 0), e); if (slab) span(w, y, a, H); else if (!T) { const j = joinOn(p, y, a, H); if (j) { const u = toW(basis(j.a, l), [0, H[1], 0]); return mkBlock(k, j.x + u[0], foot(j.x, j.z, y, H, j.a) + u[1] - .02 + H[2] * Math.abs(Math.sin(l)) * .5, j.z + u[2], j.a, l); } } return mkBlock(k, w[0] + v[0], y + v[1] - .02 + H[2] * Math.abs(Math.sin(l)) * .5, w[2] + v[2], a, l); }
    if (n.y < -.5) return null; const m = hyp(n.x, n.z) || 1, nx = n.x / m, nz = n.z / m, ix = p.x - nx * .2, iz = p.z - nz * .2; let top = null; for (let t = 0; t < .95; t += .06) if (D(ix, p.y + t, iz) > 0) { top = I.floor(ix, iz, p.y + t - .05); break; }
    if (top != null) { if (slab) return over(V3(p.x, top, p.z), nx, nz, H, T, l, g); a = wrap(Math.atan2(nx, nz)) + T; R = basis(a, l); const v = toW(R, [0, H[1], 0]); return mkBlock(k, p.x - nx * H[2] + v[0], top + v[1] - .02, p.z - nz * H[2] + v[2], a, l); }
    a = wrap(Math.atan2(nx, nz)) + T; const x = p.x + nx * (H[2] + .02), z = p.z + nz * (H[2] + .02), y = I.floor(x, z, p.y); R = basis(a, l); const v = toW(R, [0, H[1], 0]); return mkBlock(k, x + v[0], y + v[1] - .02, z + v[2], a, l);
  }
  /* the two ends of a block, along its length, at height v of its own */
  const ends = (b, v) => [1, -1].map(s => { const p = toW(b.R, [b.H[0] * s, b.H[1] * v, 0]); return [b.x + p[0], b.y + p[1], b.z + p[2]]; }), apart = (a, b) => hyp(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  /* set over the joint between this block and the next one in its row, turned half way between them: that is how a round wall goes up */
  function bond(b, x) {
    if (Math.abs(x) < .24) return null; const e = ends(b, 1)[x > 0 ? 0 : 1]; let best = null, m = .42; for (const o of near(e[0], e[2])) if (o !== b && o.k !== 'slab' && Math.abs(o.l - b.l) < .02) for (const f of ends(o, 1)) { const d = apart(e, f); if (d < m) { m = d; best = [o, f]; } } if (!best) return null;
    let t = angDiff(b.a, best[0].a); if (Math.abs(t) > QT) t -= Math.sign(t) * Math.PI; return Math.abs(t) < .02 && Math.abs(x) < .49 ? null : { a: b.a + t / 2, p: e.map((v, i) => (v + best[1][i]) / 2) };
  }
  /* on the ground beside another block: it starts at that one's end and points where you aim, so a row runs straight or bends as you look along it */
  function joinOn(p, y, a, H) {
    let m = H[0] + .42, best = null; for (const o of near(p.x, p.z)) if (o.k !== 'slab' && !o.l) ends(o, -1).forEach((f, i) => { const d = hyp(p.x - f[0], p.z - f[2]); if (Math.abs(f[1] - y) < .3 && d < m && d > .12) { m = d; best = [o, f, i]; } }); if (!best) return null;
    const [o, f, i] = best, s = i ? -1 : 1, ux = o.R[0][0] * s, uz = o.R[0][2] * s, b0 = Math.atan2(-uz, ux); let t = angDiff(b0, Math.atan2(f[2] - p.z, p.x - f[0])); if (Math.abs(t) > 1.75) return null; t = Math.abs(t) < .2 ? 0 : Math.round(t * 36 / Math.PI) * Math.PI / 36; const b = b0 + t; return { x: f[0] + Math.cos(b) * H[0], z: f[2] - Math.sin(b) * H[0], a: Math.cos(b - a) < 0 ? b + Math.PI : b };
  }
  /* a slab near a gap slides along until both its ends rest on something */
  function span(w, y, a, H) { const s = Math.sin(a), c = Math.cos(a), f = [], on = i => f[i + 14] > y - .2, r = Math.round((H[2] - .12) / .125); for (let i = -14; i <= 14; i++) f.push(I.floor(w[0] + s * i * .125, w[2] + c * i * .125, y - .1)); const gap = t => { for (let i = t - r; i <= t + r; i++) if (f[i + 14] < y - .4) return true; }; if (!gap(0)) return; for (let i = 0; i <= 14 - r; i++) for (const t of [i, -i]) if (on(t - r) && on(t + r) && gap(t)) { w[0] += s * t * .125; w[2] += c * t * .125; return true; } }
  /* from inside, looking up at the open sky: a slab over the hole, resting on whatever is round it */
  function cap(a, H) {
    const [e, d] = aim(); if (d.y < .3) return null; let y = null, x, z; for (let t = .3; t < 4; t += .06) { const u = e.x + d.x * t, v = e.y + d.y * t, w = e.z + d.z * t; let n = 0; for (const [i, k] of RING) if ([.35, .7, 1.05].some(r => D(u + i * r, v, w + k * r) < 0)) n++; if (n > 1) { y = v; x = u; z = w; } else if (y != null) break; } if (y == null) return null;
    for (const b of [a, a + QT]) { const w = [x, y, z]; if (span(w, y, b, H)) { const s = Math.sin(b), c = Math.cos(b), m = H[2] - .12; return mkBlock('slab', w[0], Math.max(I.floor(w[0] + s * m, w[2] + c * m, y - .1), I.floor(w[0] - s * m, w[2] - c * m, y - .1)) + H[1] - .02, w[2], b, 0); } } return null;
  }
  /* a slab with one end on a rim, reaching out over the gap; leaned, its far end rises */
  function over(p, nx, nz, H, T, l, g) { const a = Math.round(Math.atan2(nx, nz) / Q15) * Q15 + T, R = basis(a, -l), v = toW(R, [0, H[1], H[2] - (l ? .06 : .25)]); return mkBlock('slab', p.x + v[0], p.y + v[1] - .01, p.z + v[2], a, -l); }
  /* the highest snow under a block's feet */
  function foot(x, z, y, H, a) { const R = basis(a, 0); let m = -99; for (const i of [-.8, 0, .8]) for (const k of [-.8, 0, .8]) { const p = toW(R, [H[0] * i, 0, H[2] * k]), f = I.floor(x + p[0], z + p[2], y - .3); if (f < y + .4) m = Math.max(m, f); } return m < -90 ? y : m; }
  const noFit = b => !b ? 'Look at the snow, or at another block' : hyp(b.x - P.x, b.z - P.z) > 5.4 ? 'That is too far away' : meIn((x, y, z) => boxD(b, x, y, z) + .04, b.y > P.y + 1.35 ? 1.2 : 1.8) ? /* you can duck under a roof */ 'Step back a little' : near(b.x, b.z).some(o => hyp(o.x - b.x, o.y - b.y, o.z - b.z) < .16) ? 'There is a block here already' : b.z < 5 || landD(b.x, b.z) > LAND.R - 3 ? 'Too close to the edge' : L.waterY(b.x, b.z) > b.y ? 'Too wet here' : L.near(b.x, b.z).some(t => t.up !== false && (t.top == null || t.top > b.y) && boxD(b, t.x, b.y, t.z) < t.rad * .6) ? 'Something is in the way' : null;
  function setDown(b) { if (b.why) return tell(b.why); if (!can(b.k)) return tell('Cut some more with the snow knife first'); begin(); op.n = { ...I.stock }; if (!S.free || I.stock[b.k] > 0) I.stock[b.k]--; const o = mkBlock(b.k, b.x, b.y, b.z, b.a, b.l); addB(o); op.add = o; endStroke(); edited = true; settleOn(o); G.swing = .5; Snd.pack(); puffs(V3(o.x, o.y - o.H[1], o.z), 6, .4); did('stack'); drawBar(); save(); }
  const settleOn = b => settle(b.x, b.z, .6);

  /* left button or E is 1, right button or F is 2 */
  I.act = n => {
    const g = G.snow; if (!g || G.busy) return; const q = look(4.6), t = g.tool; if (t === 'dig' || t === 'pat') { G.hold = g.once = n; g.next = 0; return; }
    if (q && q.b && (n === 2 || t === 'cut')) return lift(q.b); if (t === 'cut') { if (n === 1 && q) cutOut(cutBox(q)); else if (n === 2) I.start(I.shape); } else if (n === 1) { const b = fit(q), why = noFit(b); if (why) return tell(why); setDown(b); }
  };
  const digs = () => G.snow.tool === 'dig' || G.snow.tool === 'pat', metres = () => I.size.toFixed(2) + ' m';
  I.resize = v => { v = clamp(Math.round(v * 20) / 20, LOW, BIG); if (v === I.size) return; I.size = v; const r = $('snowSize'); if (r) { r.value = v; r.previousElementSibling.textContent = `Size ${metres()}`; } };
  I.away = v => { v = clamp(P5(v), 0, FARTHEST); if (v === I.reach) return; I.reach = v; const r = $('snowAway'); if (r) { r.value = v; r.previousElementSibling.textContent = `Reach ${v.toFixed(2)} m`; } }; I.push = d => { if (G.snow && G.snow.tool === 'dig' && I.form === 'cube') { I.away(I.reach + d * .05); Snd.click(); } };
  /* one notch of a mouse wheel is one step, two if you spin it; a touchpad adds up small moves */
  let roll = 0, rolled = 0; I.scroll = e => { const d = (e.deltaY || e.deltaX) * (e.deltaMode ? 30 : 1), far = e.shiftKey && digs() && I.form === 'cube' && G.snow.tool === 'dig'; let n = Math.sign(d); const notch = Math.abs(d) >= 40; if (!notch) { roll += d; if (Math.abs(roll) < 24) return; n = Math.sign(roll); } roll = 0; const m = notch && digs() && G.t - rolled < .06 ? n * 2 : n; if (n) far ? I.push(-m) : I.wheel(m); rolled = G.t; };
  I.wheel = d => { const g = G.snow; if (digs()) I.resize(I.size - d * .05); else g.turn = (g.turn + d + 24) % 24; Snd.click(); };
  I.turn = () => { const g = G.snow; if (digs()) I.spin = (I.spin + 1) % 6; else g.turn = (g.turn + 6) % 24; Snd.click(); };
  I.lean = () => { const g = G.snow; if (g.tool === 'dig') { I.form = I.form === 'cube' ? 'sphere' : 'cube'; drawBar(); } else if (g.tool === 'put') g.lean = (g.lean + 1) % 7; else if (g.tool === 'cut') { I.shape = SNOWK[(SNOWK.indexOf(I.shape) + 1) % 4]; drawBar(); } Snd.click(); };
  const KEYS = [...SNOWT.map(t => t[0]), ...SNOWK]; I.pick = i => { if (KEYS[i]) I.start(KEYS[i]); };
  I.bar = b => { const g = G.snow; b.hidden = false; b.classList.add('on'); b.replaceChildren(...KEYS.map((k, i) => { const T = SNOWB[k], e = el('button', (T ? g.tool === 'put' && I.shape === k : g.tool === k) ? 'sel' : ''); e.type = 'button'; e.title = T ? T.n : SNOWT[i][1]; e.setAttribute('aria-label', e.title); e.append(pic('snow_' + k), el('kbd', '', String(i + 1))); if (T) e.append(el('em', '', S.free && !I.stock[k] ? '∞' : String(I.stock[k]))); e.addEventListener('click', () => I.pick(i)); return e; }));
    if (digs()) { const cube = I.form === 'cube' && g.tool === 'dig', bar = (cl, id, lo, hi, v, say, text, fn) => { const l = el('label', cl), r = el('input'); r.type = 'range'; r.id = id; r.min = lo; r.max = hi; r.step = .05; r.value = v; r.setAttribute('aria-label', say); r.addEventListener('input', () => fn(+r.value)); r.addEventListener('change', () => r.blur()); l.append(el('b', '', text), r); b.append(l); }; bar('size', 'snowSize', LOW, BIG, I.size, 'Size of the cut in metres', `Size ${metres()}`, I.resize); if (cube) bar('size away', 'snowAway', 0, FARTHEST, I.reach, 'How far out you hold the cube, in metres', `Reach ${I.reach.toFixed(2)} m`, I.away); } };

  const show = (o, p) => { if (!o.parent) L.scene.add(o); o.visible = true; if (p) o.position.copy(p); }, FLAT = V3(0, 0, 1);
  I.update = dt => {
    const g = G.snow, t = g.tool; if (P.zone !== 'land' || P.ride) return stopModes(); const q = look(4.6), press = G.press && G.t - G.press > .28 ? 1 : 0, hold = G.hold || g.once || press; if (!ring) { ring = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 44), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .75, depthTest: false, side: THREE.DoubleSide, fog: false })); ring.renderOrder = 9; box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: '#fff', transparent: true, depthTest: false, fog: false })); box.renderOrder = 9; box.matrixAutoUpdate = false; /* the cube: its lines, fainter where they are in the snow, and a tint on the snow it would take */ back = new THREE.LineSegments(box.geometry, new THREE.LineBasicMaterial({ color: '#fff', transparent: true, opacity: .45, depthFunc: THREE.GreaterDepth, depthWrite: false, fog: false })); fill = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: '#3f86f0', transparent: true, opacity: .2, depthFunc: THREE.GreaterDepth, depthWrite: false, side: THREE.BackSide, fog: false })); for (const o of [back, fill]) { o.renderOrder = 8; o.matrixAutoUpdate = false; } tint = new THREE.MeshLambertMaterial({ transparent: true, opacity: .72, depthWrite: false, emissive: '#223344' }); }
    ring.visible = box.visible = back.visible = fill.visible = false; box.material.depthTest = false; for (const k in ghosts) ghosts[k].visible = false; const undo = undos.length ? [['Z', 'Undo', I.undo]] : [], off = G.touch ? [] : [['Q', 'Put away', () => { stopModes(); chips([]); drawBar(); }]]; /* on a phone the Snow tools button does it */
    if (t === 'dig' || t === 'pat') {
      const snow = q && !q.b, cube = t === 'dig' && I.form === 'cube'; if (cube) { const b = cubeAt(); box.material.depthTest = true; for (const o of [box, back, fill]) { o.matrix.copy(mat4(b)).scale(V3(...b.H.map(v => v * 2 - (o === fill ? .03 : 0)))); show(o); } } if (snow && !cube) { const r = I.size / 2 + (t === 'pat' ? .1 : 0); show(ring, q.p.clone().addScaledVector(q.n, .03)); ring.quaternion.setFromUnitVectors(FLAT, q.n); ring.scale.setScalar(r); } const thin = snow && !L.deep(q.p.x, q.p.z), earth = snow && !thin && q.p.y < L.h(q.p.x, q.p.z) - L.deep(q.p.x, q.p.z) + .09; ring.material.color.set(thin || earth ? '#ff9a9a' : '#ffffff'); if (cube) { box.material.color.set(P.cover > .5 ? '#bfe0ff' : '#2f6fd0'); back.material.color.copy(box.material.color); }
      if (hold && cube) { if (G.t > g.next && !G.busy) { if (hold === 1 && q && q.b && boxD(cubeAt(), q.p.x, q.p.y, q.p.z) < .01) { g.next = G.t + .1; if (g.once) tell('That is a block. The snow knife lifts it out whole'); } /* or it would dig behind the block */ else { const cut = hold === 2 ? (heap(q), true) : scoop(q, g.once); g.next = G.t + (cut ? .5 : .1); } } } else if (hold && !(snow || q && hold === 2)) { if (q && q.b) tell('That is a block. The snow knife lifts it out whole'); } else if (hold && G.t > g.next && !G.busy) { g.next = G.t + (t === 'pat' ? .13 : hold === 2 ? .24 : .27); if (t === 'pat') rub(q); else hold === 2 ? heap(q) : scoop(q); } g.once = 0; if (!hold && op) endStroke();
      const why = cube ? null : !q ? 'Look at the snow' : q.b ? 'A snow block' : thin ? 'Too little snow here' : earth ? 'Frozen ground, as deep as it goes' : null;
      chips([['Click', why || (t === 'dig' ? 'Dig (hold)' : 'Smooth the snow (hold)'), () => { I.act(1); G.hold = 0; }], ...(t === 'dig' ? [['F', 'Pack snow on (hold)', () => { I.act(2); G.hold = 0; }]] : []), ...(t === 'dig' ? [['C', `Shape: ${I.form}`, I.lean]] : []), ...(cube ? [['R', I.spin ? `Turn: ${I.spin * 15}°` : 'Turn', I.turn]] : []), ...(G.touch ? [] : [['Wheel', `Size: ${metres()}`, () => I.wheel(-1)], ...(cube ? [['Shift + wheel', `Reach: ${I.reach.toFixed(2)} m`, () => I.push(1)]] : [])]), ...undo, ...off]);
    } else if (t === 'cut') {
      if (q && q.b) { box.matrix.copy(mat4(q.b)).scale(V3(...q.b.H.map(v => v * 2 + .02))); box.material.color.set('#ffe08a'); show(box); chips([['Click', `Pick up this ${SNOWB[q.b.k].n.toLowerCase()}`, () => I.act(1)], ...undo, ...off]); }
      else { const b = q && cutBox(q); if (b) { box.matrix.copy(mat4(b)).scale(V3(...b.H.map(v => v * 2))); box.material.color.set(b.why ? '#ff8a8a' : '#2f6fd0'); show(box); } chips([['Click', !b ? 'Look at the snow' : b.why || `Cut a ${SNOWB[I.shape].n.toLowerCase()}`, () => I.act(1)], ['C', 'Another shape', I.lean], ['R', 'Turn', I.turn], ['F', 'Place blocks', () => I.act(2)], ...undo, ...off]); }
    } else {
      const b = fit(q), why = noFit(b) || (can(I.shape) ? null : 'Cut some with the snow knife first'); if (b) { const m = ghosts[I.shape] ||= (() => { const m = new THREE.Mesh(snowShape(I.shape), tint); m.matrixAutoUpdate = false; m.renderOrder = 8; return m; })(); m.matrix.copy(mat4(b)); tint.color.set(why ? '#ff9a9a' : '#cfeaff'); show(m); box.matrix.copy(m.matrix).scale(V3(...b.H.map(v => v * 2))); box.material.color.set(why ? '#ff8a8a' : '#2f6fd0'); show(box); }
      chips([['Click', why || `Place the ${SNOWB[I.shape].n.toLowerCase()}`, () => I.act(1)], ['R', 'Turn', I.turn], ['C', g.lean ? `Lean: ${g.lean * 15}°` : 'Lean it', I.lean], ...(q && q.b ? [['F', 'Pick this one up', () => I.act(2)]] : []), ...undo, ...off]);
    }
  };

  /* ---- every frame ---- */
  I.frame = dt => {
    if (!W.deep) return; if (stale.size) { const t = performance.now(); for (const p of stale) { skin(p); stale.delete(p); late.delete(p); if (dt && performance.now() - t > 9) break; } /* the rest next frame, so a slow computer does not stutter */ } else if (late.size) { const p = late.values().next().value; late.delete(p); skin(p); } if (crowd) { crowd = false; drawBlocks(); } if (rootsOld) roots();
    for (let i = pops.length - 1; i >= 0; i--) { const o = pops[i]; o.t += dt * 2.6; const k = Math.min(1, o.t), e = k * k * (3 - 2 * k), s = 1 - .75 * e, c = Math.cos(P.yaw), n = Math.sin(P.yaw), tx = P.x + c * .3 - n * .5, tz = P.z - n * .3 - c * .5; const m = mat4(o.b).scale(V3(s, s, s)); m.setPosition(lerp(o.b.x, tx, e), lerp(o.b.y, P.y + (P.eye || 1.6) - .4, e) + Math.sin(k * Math.PI) * .5, lerp(o.b.z, tz, e)); o.m.matrix.copy(m); if (k >= 1) { L.scene.remove(o.m); pops.splice(i, 1); } }
    if (G.t > mossT) { mossT = G.t + .4; P.roof = roof(); const snug = P.roof > .68 && I.at(P.x, P.z); if (snug && !P.snug) { if (!S.done.includes('shelter')) did('shelter'); else if (G.t > (tip.in || 0)) { toast('Out of the wind. It is quiet in here.'); tip.in = G.t + 120; } } P.snug = snug; if (P.zone === 'land' && !tip.v && !G.snow && !G.panel && !S.done.includes('dig') && hyp(P.x, P.z) > 13 && L.deep(P.x, P.z) > 3) { tip.v = 1; toast(G.touch ? 'The snow here is far deeper than you are tall. Tap Snow tools to dig in.' : 'The snow here is far deeper than you are tall. Press V to dig in.', 'snow_dig', true); } }
    P.cover = damp(P.cover || 0, P.roof || 0, 2.2, dt);
  };

  /* ---- footprints ---- */
  let prints, ZERO = new THREE.Matrix4().makeScale(0, 0, 0); I.print = (x, z, y, yaw, s = 1) => {
    if (!W.deep || y > L.h(x, z) + .04 && !I.at(x, z)) return; if (!prints) { prints = new THREE.InstancedMesh(M.blobGeo, new THREE.MeshBasicMaterial({ map: M.blob.map, color: '#2f5590', transparent: true, opacity: .42, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 260); prints.count = 0; prints.n = 0; prints.l = []; prints.frustumCulled = false; prints.renderOrder = 1; L.scene.add(prints); }
    const n = Math.abs(y - L.h(x, z)) < .06 ? V3(...L.nAt(x, z)) : V3(0, 1, 0), q = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), n).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), yaw)), i = prints.n++ % 260; prints.count = Math.max(prints.count, i + 1); prints.l[i] = [x, z]; prints.setMatrixAt(i, new THREE.Matrix4().compose(V3(x + n.x * .012, y + .012, z + n.z * .012), q, V3(.22 * s, 1, .46 * s))); prints.instanceMatrix.needsUpdate = true;
  };

  /* ---- saving: only grid points that changed, as runs of [value, how many], and -128 for untouched ---- */
  const b64 = a => { let s = ''; for (let i = 0; i < a.length; i += 8000) s += String.fromCharCode(...a.slice(i, i + 8000)); return btoa(s); };
  const runs = (n, get, no) => { const o = []; let any = false; for (let i = 0; i < n;) { const v = get(i); let c = 1; while (i + c < n && c < 32767 && get(i + c) === v) c++; if (v !== no) any = true; i += c; o.push(v & 255); if (c < 128) o.push(c); else o.push(128 | c >> 8, c & 255); } return any ? b64(o) : ''; };
  function pack1(p) { if (p.enc != null) return p.enc; const base = i => { const j = i >> 8, c = ((i >> 4 & 15) + 2) * SP + (i & 15) + 2; return q8((p.j0 + j) * h - p.hs[c]); }, s = p.soft && cutsBy(p.x0, p.z0).length ? runs(p.a.length, i => p.soft[i], 0) : ''; return p.enc = [runs(p.a.length, i => p.a[i] === base(i) ? -128 : p.a[i], -128), s]; }
  I.pack = () => { const p = {}, s = {}; for (const o of patches) { const [e, f] = pack1(o), key = `${o.px},${o.pz},${o.j0},${o.ny}`; if (e) p[key] = e; if (e && f) s[key] = f; } const r = v => Math.round(v * 1000) / 1000; return { p, s, c: allCuts().map(c => [r(c.x), r(c.y), r(c.z), Math.round(c.a / Q15), ...c.H.map(r), +c.snow]), b: blocks.map(b => [SNOWK.indexOf(b.k), r(b.x), r(b.y), r(b.z), r(b.a), r(b.l)]), n: { ...I.stock }, t: [I.form, I.size, I.spin, I.reach] }; };
  I.load = d => {
    reset(); if (!W.deep || !d || typeof d !== 'object') return; for (const k of SNOWK) if (d.n && Number.isFinite(d.n[k])) I.stock[k] = clamp(d.n[k] | 0, 0, 9999);
    if (Array.isArray(d.t)) { const [f, s, t, w] = d.t; if (f === 'cube' || f === 'sphere') I.form = f; if (Number.isFinite(s)) I.size = clamp(Math.round(s * 20) / 20, LOW, BIG); if (Number.isInteger(t)) I.spin = clamp(t, 0, 5); if (Number.isFinite(w)) I.reach = clamp(P5(w), 0, FARTHEST); }
    const each = (o, fn) => { for (const [key, e] of Object.entries(o && typeof o === 'object' ? o : {})) try { const [px, pz, j0, ny] = key.split(',').map(Number), s = atob(e); if (![px, pz, j0, ny].every(Number.isInteger)) continue; const p = open(px, pz); if (!p) continue; let q = 0; for (let i = 0; i + 1 < s.length && q < ny * 256;) { let v = s.charCodeAt(i++), c = s.charCodeAt(i++); if (c > 127) c = (c & 127) << 8 | s.charCodeAt(i++); for (let n = q; n < q + c; n++) { const J = (n >> 8) + j0 - p.j0; if (J >= 0 && J < p.ny) fn(p, (J << 8) + (n & 255), v > 127 ? v - 256 : v, n, J); } q += c; } } catch (x) { } };
    each(d.p, (p, t, v, n, J) => { if (v === -128) return; p.a[t] = v; const x = p.x0 + (n & 15) * h, z = p.z0 + (n >> 4 & 15) * h, y = (J + p.j0) * h, H0 = p.hs[((n >> 4 & 15) + 2) * SP + (n & 15) + 2]; if (Math.abs(y - H0) < .3) trample(x, z, 0); if (y > H0 && v < 0) p.high = true; }); each(d.s, (p, t, v) => { if (v) (p.soft ||= new Uint8Array(p.a.length))[t] = 1; });
    for (const c of Array.isArray(d.c) ? d.c.slice(-9000) : []) if (Array.isArray(c) && c.length === 8 && c.every(Number.isFinite) && c.slice(4, 7).every(v => v > .05 && v < 2)) note(mkBlock('cube', c[0], c[1], c[2], c[3] * Q15, 0, [c[4] * 2, c[5] * 2, c[6] * 2]), !!c[7]);
    for (const b of Array.isArray(d.b) ? d.b.slice(0, 6000) : []) if (Array.isArray(b) && b.length === 6 && b.every(Number.isFinite) && SNOWK[b[0]]) addB(mkBlock(SNOWK[b[0]], ...b.slice(1))); I.frame(0); while (late.size) { const p = late.values().next().value; late.delete(p); skin(p); }
  };
  /* once the things to gather are in place, those on dug ground come down to it */
  I.picks = () => { if (I.on) for (const p of L.picks) if (p.m && p.kind !== 'apple' && p.kind !== 'honey' && patchAt(p.x, p.z)) sink(p); };
  I.cubeNow = cubeAt; I.carve = (x, y, z, s, turn = 0) => carve(mkBlock('cube', x, y, z, turn * Q15, 0, [s, s, s])); I.stats = () => ({ patches: patches.size, blocks: blocks.length }); I.blocks = blocks; I.look = look; I.fit = fit; I.skinAll = () => { for (const p of patches) stale.add(p); }; I.edit = edit; I.roots = () => { rootsOld = true; };
  return I;
})();
