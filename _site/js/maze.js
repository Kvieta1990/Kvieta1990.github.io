/* The maze under the mountain: layout, stone, lamps, rooms and the light map. */
const MZ = { N: 17, C: 4, X0: -34, Z0: -94, Y: -7, H: 3.1, T: .25 };
const ROOMS = {
  home: { n: 'Home Hall', w: 3, h: 3, y: 4.5, tint: '#fff0dc' }, garden: { n: 'Sky Garden', w: 3, h: 3, y: 5.4, tint: '#eef3dc' }, spring: { n: 'Warm Spring', w: 3, h: 2, y: 4.2, tint: '#d3ece6' },
  crystal: { n: 'Crystal Grotto', w: 2, h: 2, y: 4.4, tint: '#dccff2' }, glow: { n: 'Glowcap Hollow', w: 3, h: 2, y: 4.8, tint: '#cfe3d2' }, star: { n: 'Star Room', w: 3, h: 3, y: 5.2, tint: '#a9aede' }, library: { n: 'Quiet Library', w: 3, h: 2, y: 4.2, tint: '#f7dcc4' }
};
const stairY = z => z > -3 ? 6 : z < -24 ? MZ.Y : lerp(MZ.Y, 6, (z + 24) / 21);

function layoutMaze(seed) {
  const N = MZ.N;
  for (let tries = 0; ; tries++) {
    const r = rng(seed + tries * 7919), room = new Int8Array(N * N).fill(-1), rooms = [], id = (c, q) => q * N + c;
    const fits = (c, q, w, h) => { for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) { const C = c + i, Q = q + j; if (C < 0 || Q < 0 || C >= N || Q >= N) return false; if (room[id(C, Q)] >= 0) return false; if (Math.abs(C - 8) < 2 && Q > 14) return false; } return true; };
    let ok = true;
    for (const k of ['home', 'star', 'garden', 'library', 'spring', 'glow', 'crystal']) {
      let { w, h } = ROOMS[k], done = false; if (w !== h && r() < .5) [w, h] = [h, w];
      for (let t = 0; t < 120 && !done; t++) { const c = k === 'home' ? r.int(5, 9) : r.int(1, N - 1 - w), q = k === 'home' ? r.int(9, 11) : r.int(1, N - 1 - h); if (!fits(c, q, w, h)) continue; const R = { k, c, r: q, w, h, i: rooms.length, x: MZ.X0 + (c + w / 2) * 4, z: MZ.Z0 + (q + h / 2) * 4, y: ROOMS[k].y }; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) room[id(c + i, q + j)] = R.i; rooms.push(R); done = true; }
      if (!done) { ok = false; break; }
    }
    if (!ok) continue;
    const ev = new Uint8Array((N + 1) * N).fill(1), eh = new Uint8Array((N + 1) * N).fill(1); /* ev[q*(N+1)+c]: left edge of c; eh[q*N+c]: top edge of q */
    const edge = (c, q, d) => d === 0 ? [eh, q * N + c] : d === 1 ? [ev, q * (N + 1) + c + 1] : d === 2 ? [eh, (q + 1) * N + c] : [ev, q * (N + 1) + c];
    const D = [[0, -1], [1, 0], [0, 1], [-1, 0]], get = (c, q, d) => { const [a, i] = edge(c, q, d); return a[i]; }, set = (c, q, d, v) => { const [a, i] = edge(c, q, d); a[i] = v; };
    const inb = (c, q) => c >= 0 && q >= 0 && c < N && q < N;
    for (let q = 0; q < N; q++) for (let c = 0; c < N; c++) if (room[id(c, q)] >= 0) for (const d of [1, 2]) { const C = c + D[d][0], Q = q + D[d][1]; if (inb(C, Q) && room[id(C, Q)] === room[id(c, q)]) set(c, q, d, 0); }
    const seen = new Uint8Array(N * N), st = [[8, 16]]; seen[id(8, 16)] = 1; let cnt = 1;
    while (st.length) { const [c, q] = st[st.length - 1], o = []; for (let d = 0; d < 4; d++) { const C = c + D[d][0], Q = q + D[d][1]; if (inb(C, Q) && !seen[id(C, Q)] && room[id(C, Q)] < 0) o.push(d); } if (!o.length) { st.pop(); continue; } const d = r.pick(o), C = c + D[d][0], Q = q + D[d][1]; set(c, q, d, 0); seen[id(C, Q)] = 1; cnt++; st.push([C, Q]); }
    if (cnt !== room.filter(v => v < 0).length) continue;
    for (const R of rooms) {
      const o = []; for (let i = 0; i < R.w; i++) o.push([R.c + i, R.r, 0], [R.c + i, R.r + R.h - 1, 2]); for (let j = 0; j < R.h; j++) o.push([R.c, R.r + j, 3], [R.c + R.w - 1, R.r + j, 1]);
      const pick = []; for (const e of r.shuffle(o)) { const C = e[0] + D[e[2]][0], Q = e[1] + D[e[2]][1]; if (!inb(C, Q) || pick.some(p => p[2] === e[2])) continue; pick.push(e); if (pick.length === (R.k === 'home' ? 3 : 2)) break; }
      for (const [c, q, d] of pick) set(c, q, d, 2);
    }
    const open = (c, q) => { let n = 0; for (let d = 0; d < 4; d++) if (get(c, q, d) !== 1) n++; return n; };
    for (let q = 0; q < N; q++) for (let c = 0; c < N; c++) if (room[id(c, q)] < 0 && open(c, q) === 1 && !(c === 8 && q === 16) && r() < .62) { const o = []; for (let d = 0; d < 4; d++) { const C = c + D[d][0], Q = q + D[d][1]; if (inb(C, Q) && room[id(C, Q)] < 0 && get(c, q, d) === 1) o.push(d); } if (o.length) set(c, q, r.pick(o), r() < .4 ? 2 : 0); }
    set(8, 16, 2, 2);
    const Z = { N, room, rooms, ev, eh, get, set, D, inb, id, seed, open };
    Z.path = (a, b) => { const p = new Int16Array(N * N).fill(-1), qu = [a]; p[a] = a; for (let i = 0; i < qu.length; i++) { const k = qu[i]; if (k === b) break; const c = k % N, q = k / N | 0; for (let d = 0; d < 4; d++) { const C = c + D[d][0], Q = q + D[d][1]; if (!inb(C, Q) || get(c, q, d) === 1) continue; const m = id(C, Q); if (p[m] < 0) { p[m] = k; qu.push(m); } } } if (p[b] < 0) return null; const o = [b]; while (o[0] !== a) o.unshift(p[o[0]]); return o; };
    const L = Z.path(id(8, 16), id(rooms[0].c + 1, rooms[0].r + 1)); if (!L || L.length < 7 || L.length > 17) continue;
    Z.homePath = L; return Z;
  }
}

function makeMaze(seed, land) {
  const Z = layoutMaze(seed), N = Z.N, R = rng(seed ^ 555), sc = Z.scene = new THREE.Scene(), S = makeStone(), Y = MZ.Y;
  Z.maze = new THREE.Group(); Z.shaft = new THREE.Group(); sc.add(Z.maze, Z.shaft);
  const cx = Z.cx = c => MZ.X0 + (c + .5) * 4, cz = Z.cz = q => MZ.Z0 + (q + .5) * 4;
  Z.cellAt = (x, z) => { const c = Math.floor((x - MZ.X0) / 4), q = Math.floor((z - MZ.Z0) / 4); return Z.inb(c, q) ? Z.id(c, q) : -1; };
  Z.center = k => [cx(k % N), cz(k / N | 0)];
  const ceilH = (c, q) => { if (!Z.inb(c, q)) return MZ.H; const r = Z.room[Z.id(c, q)]; return r < 0 ? MZ.H : Z.rooms[r].y; };
  const tintOf = (c, q) => { if (!Z.inb(c, q)) return '#ffffff'; const r = Z.room[Z.id(c, q)]; return r < 0 ? '#ffffff' : ROOMS[Z.rooms[r].k].tint; };
  Z.roomAt = (x, z) => { const k = Z.cellAt(x, z); return k < 0 || Z.room[k] < 0 ? null : Z.rooms[Z.room[k]]; };

  const mats = {}; for (const k of ['wall', 'floor', 'ceil']) { mats[k] = patchUnder(new THREE.MeshStandardMaterial({ map: S[k].map, normalMap: S[k].normalMap, roughness: k === 'floor' ? .78 : .92, vertexColors: true, normalScale: new THREE.Vector2(.9, .9) }), { key: 'stone' }); }

  /* quads with world-space texture coordinates */
  class Quads {
    constructor() { this.p = []; this.n = []; this.u = []; this.c = []; }
    q(a, b, c, d, n, ua, uc, sc, col = '#ffffff') { const f = v => [v[ua] * sc, v[uc] * sc], k = lin(col); for (const v of [a, b, c, a, c, d]) { this.p.push(...v); this.n.push(...n); this.u.push(...f(v)); this.c.push(k.r, k.g, k.b); } }
    box(x, y, z, w, h, d, sc, col) { const a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2, t = y + h;
      this.q([a, y, e], [b, y, e], [b, t, e], [a, t, e], [0, 0, 1], 0, 1, sc, col); this.q([b, y, c], [a, y, c], [a, t, c], [b, t, c], [0, 0, -1], 0, 1, sc, col); this.q([b, y, e], [b, y, c], [b, t, c], [b, t, e], [1, 0, 0], 2, 1, sc, col); this.q([a, y, c], [a, y, e], [a, t, e], [a, t, c], [-1, 0, 0], 2, 1, sc, col); this.q([a, t, e], [b, t, e], [b, t, c], [a, t, c], [0, 1, 0], 0, 2, sc, col); this.q([a, y, c], [b, y, c], [b, y, e], [a, y, e], [0, -1, 0], 0, 2, sc, col); }
    mesh(m) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); return new THREE.Mesh(g, m); }
  }
  const WS = 1 / 3, T = MZ.T;

  /* one wall face in local (along, up) space, turned into world space */
  const face = (Q, ex, ez, ax, az, nx, nz, h, arch, col) => {
    const P = (u, y) => [ex + ax * u + nx * T, Y + y, ez + az * u + nz * T], fl = ax * nz - az * nx > 0 ? 1 : -1, ua = ax ? 0 : 2;
    const q = (u0, y0, u1, y1, y2, y3) => { const a = P(u0, y0), b = P(u1, y1), c = P(u1, y2), d = P(u0, y3); fl > 0 ? Q.q(a, b, c, d, [nx, 0, nz], ua, 1, WS, col) : Q.q(b, a, d, c, [nx, 0, nz], ua, 1, WS, col); };
    if (!arch) return q(-2, 0, 2, 0, h, h);
    q(-2, 0, -1.1, 0, h, h); q(1.1, 0, 2, 0, h, h);
    for (let i = 0; i < 12; i++) { const a = Math.PI * (1 - i / 12), b = Math.PI * (1 - (i + 1) / 12); q(Math.cos(a) * 1.1, 1.45 + Math.sin(a) * 1.1, Math.cos(b) * 1.1, 1.45 + Math.sin(b) * 1.1, h, h); }
  };
  const eachEdge = f => { for (let q = 0; q < N; q++) for (let c = 0; c <= N; c++) f(Z.ev[q * (N + 1) + c], MZ.X0 + c * 4, cz(q), 0, 1, [c - 1, q], [c, q], 'v', c, q); for (let q = 0; q <= N; q++) for (let c = 0; c < N; c++) f(Z.eh[q * N + c], cx(c), MZ.Z0 + q * 4, 1, 0, [c, q - 1], [c, q], 'h', c, q); };
  let wallMesh, trimMesh;
  Z.buildWalls = () => {
    const Q = new Quads(), B = new Build(31), boxes = Z.boxes = Array.from({ length: N * N }, () => []), posts = new Map();
    const reg = b => { const c0 = Math.floor((b.x0 - .5 - MZ.X0) / 4), c1 = Math.floor((b.x1 + .5 - MZ.X0) / 4), q0 = Math.floor((b.z0 - .5 - MZ.Z0) / 4), q1 = Math.floor((b.z1 + .5 - MZ.Z0) / 4); for (let q = q0; q <= q1; q++) for (let c = c0; c <= c1; c++) if (Z.inb(c, q)) boxes[Z.id(c, q)].push(b); };
    const stone = rng(5);
    eachEdge((s, x, z, ax, az, A, Bc) => {
      if (!s) return; const hA = Z.inb(...A) ? ceilH(...A) : 0, hB = Z.inb(...Bc) ? ceilH(...Bc) : 0, ent = z > -26.1 && Math.abs(x) < .1 && ax;
      if (hA) face(Q, x, z, ax, az, -az, -ax, hA, s === 2, tintOf(...A)); if (hB || ent) face(Q, x, z, ax, az, az, ax, hB || MZ.H, s === 2, tintOf(...Bc));
      const ti = tintOf(...A) !== '#ffffff' ? tintOf(...A) : tintOf(...Bc), pt = (u, h) => { const X = x + ax * u, W = z + az * u, k = X.toFixed(1) + ',' + W.toFixed(1), o = posts.get(k); posts.set(k, [X, W, Math.max(h, o ? o[2] : 0), o && o[3] !== '#ffffff' ? o[3] : ti]); }; const mh = Math.max(hA, hB); pt(-2, mh); pt(2, mh);
      if (s === 1) reg({ x0: x - (ax ? 2 : T), x1: x + (ax ? 2 : T), z0: z - (az ? 2 : T), z1: z + (az ? 2 : T) });
      else {
        for (const g of [-1, 1]) reg({ x0: ax ? x + Math.min(g * 1.1, g * 2) : x - T, x1: ax ? x + Math.max(g * 1.1, g * 2) : x + T, z0: az ? z + Math.min(g * 1.1, g * 2) : z - T, z1: az ? z + Math.max(g * 1.1, g * 2) : z + T });
        /* the inside of the arch, then a ring of cut stones on both faces */
        const pts = [[-1.1, 0], [-1.1, 1.45]]; for (let i = 1; i <= 12; i++) { const a = Math.PI * (1 - i / 12); pts.push([Math.cos(a) * 1.1, 1.45 + Math.sin(a) * 1.1]); } pts.push([1.1, 0]);
        for (let i = 0; i < pts.length - 1; i++) { const [u0, y0] = pts[i], [u1, y1] = pts[i + 1], l = hyp(u1 - u0, y1 - y0), nu = (y1 - y0) / l, ny = -(u1 - u0) / l, W = (u, y, s) => [x + ax * u + az * s * T, Y + y, z + az * u + ax * s * T], n = [ax * nu, ny, az * nu], a = W(u0, y0, -1), b = W(u1, y1, -1), c = W(u1, y1, 1), d = W(u0, y0, 1); const v = V3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(V3(d[0] - a[0], d[1] - a[1], d[2] - a[2])); v.dot(V3(...n)) > 0 ? Q.q(a, b, c, d, n, ax ? 2 : 0, 1, WS, '#fff4e6') : Q.q(d, c, b, a, n, ax ? 2 : 0, 1, WS, '#fff4e6'); }
        const ry = ax ? 0 : Math.PI / 2; B.at(x, Y, z, ry); for (let i = 0; i < 9; i++) { const a = Math.PI * (i + .5) / 9; B.box(.36, .3, .62, stone() < .5 ? '#d9b896' : '#c7a283', Math.cos(a) * 1.26, 1.45 + Math.sin(a) * 1.26, 0, 0, 0, a, .05); } for (const g of [-1, 1]) for (let i = 0; i < 3; i++) B.box(i % 2 ? .28 : .36, .46, .62, stone() < .5 ? '#d9b896' : '#c7a283', g * 1.27, .24 + i * .475, 0, 0, 0, 0, .05);
      }
    });
    for (const [x, z, h, t] of posts.values()) { Q.box(x, Y, z, .66, h, .66, WS, t); Q.box(x, Y, z, .82, .24, .82, WS, t); Q.box(x, Y + h - .26, z, .84, .26, .84, WS, t); reg({ x0: x - .34, x1: x + .34, z0: z - .34, z1: z + .34 }); }
    B.at(0, 0, 0);
    for (const m of [wallMesh, trimMesh]) if (m) { Z.maze.remove(m); m.traverse(o => o.geometry && o.geometry.dispose()); }
    Z.maze.add(wallMesh = Q.mesh(mats.wall), trimMesh = B.mesh(true));
  };
  Z.buildWalls();

  /* floor and ceiling */
  {
    const F = new Quads(), C = new Quads();
    for (let q = 0; q < N; q++) for (let c = 0; c < N; c++) {
      const x = cx(c), z = cz(q), h = Y + ceilH(c, q), r = Z.room[Z.id(c, q)], k = r < 0 ? '' : Z.rooms[r].k, t = tintOf(c, q);
      F.q([x - 2, Y, z + 2], [x + 2, Y, z + 2], [x + 2, Y, z - 2], [x - 2, Y, z - 2], [0, 1, 0], 0, 2, 1 / 4.2, t);
      if (k !== 'star') C.q([x - 2, h, z - 2], [x + 2, h, z - 2], [x + 2, h, z + 2], [x - 2, h, z + 2], [0, -1, 0], 0, 2, 1 / 3.4, t);
    }
    Z.maze.add(F.mesh(mats.floor), C.mesh(mats.ceil));
  }
  /* the long stair up to the valley */
  {
    const W = new Quads(), F = new Quads(), C = new Quads(), zs = [1.21, 0, -3]; for (let i = 1; i <= 42; i++) zs.push(-3 - i * .5); zs.push(-26);
    for (let i = 0; i < zs.length - 1; i++) {
      const a = zs[i], b = zs[i + 1], ya = i < 2 ? 6 : i - 2 < 42 ? 6 - (i - 1) * 13 / 42 : Y, tread = i < 2 ? 6 : ya, prev = i < 3 ? 6 : 6 - (i - 2) * 13 / 42, ca = stairY(a) + 3.1, cb = stairY(b) + 3.1;
      F.q([-1.5, tread, a], [1.5, tread, a], [1.5, tread, b], [-1.5, tread, b], [0, 1, 0], 0, 2, 1 / 4.2, '#fff2e0');
      if (i >= 2 && tread < prev - .01) F.q([1.5, tread, a], [-1.5, tread, a], [-1.5, prev, a], [1.5, prev, a], [0, 0, -1], 0, 1, 1 / 4.2, '#fff2e0');
      W.q([-1.5, tread - .4, a], [-1.5, tread - .4, b], [-1.5, cb, b], [-1.5, ca, a], [1, 0, 0], 2, 1, WS); W.q([1.5, tread - .4, b], [1.5, tread - .4, a], [1.5, ca, a], [1.5, cb, b], [-1, 0, 0], 2, 1, WS);
      C.q([-1.5, cb, b], [1.5, cb, b], [1.5, ca, a], [-1.5, ca, a], [0, -1, 0], 0, 2, 1 / 3.4);
    }
    Z.shaft.add(W.mesh(mats.wall), F.mesh(mats.floor), C.mesh(mats.ceil));
    const b = new Build(8); for (let i = 0; i < 6; i++) { const z = -4.5 - i * 3.6, y = stairY(z); b.box(3.1, .22, .26, '#8a6047', 0, y + 2.9, z, .55); for (const s of [-1, 1]) b.box(.2, 3, .24, '#7c5540', s * 1.42, y + 1.4, z); }
    for (const s of [-1, 1]) b.cyl(.045, .045, 24.6, '#a9764f', s * 1.32, stairY(-13.5) + .95, -13.5, Math.PI / 2 - Math.atan2(13, 21), 0, 0, 8);
    Z.shaft.add(b.mesh(true));
  }

  /* lamps */
  const near = new Set(); for (const k of Z.homePath) near.add(k);
  Z.lamps = [];
  const wallSpots = (c, q) => { const o = []; for (let d = 0; d < 4; d++) if (Z.get(c, q, d) === 1) o.push({ x: cx(c) + Z.D[d][0] * (2 - T), z: cz(q) + Z.D[d][1] * (2 - T), nx: -Z.D[d][0], nz: -Z.D[d][1], c, q, d }); return o; };
  Z.wallSpots = wallSpots;
  const order = R.shuffle([...Array(N * N).keys()]).sort((a, b) => near.has(b) - near.has(a));
  for (const k of order) { const c = k % N, q = k / N | 0, rm = Z.room[k]; if (rm >= 0) continue; if (Z.lamps.some(l => hyp(l.c - c, l.q - q) < (near.has(k) && near.has(l.k) ? 1.9 : 2.2))) continue; const s = wallSpots(c, q); if (!s.length) continue; const w = R.pick(s); Z.lamps.push({ ...w, k, id: 'l' + k, y: Y + 2.05, lit: near.has(k) || R() < .12 }); }
  for (const r of Z.rooms) if (r.k === 'home' || r.k === 'library') { const o = []; for (let j = 0; j < r.h; j++) for (let i = 0; i < r.w; i++) o.push(...wallSpots(r.c + i, r.r + j)); R.shuffle(o); const p = []; for (const w of o) if (p.length < (r.k === 'home' ? 4 : 3) && !p.some(a => hyp(a.x - w.x, a.z - w.z) < 5)) p.push(w); for (const w of p) Z.lamps.push({ ...w, k: Z.id(w.c, w.q), id: 'r' + Z.id(w.c, w.q) + w.d, y: Y + 2.4, lit: true, room: r.k }); }
  for (const [z, s] of [[-6.6, -1], [-13.6, 1], [-20.6, -1]]) Z.lamps.push({ x: s * 1.5, z, nx: -s, nz: 0, y: stairY(z) + 1.95, id: 'st' + z, k: -1, lit: true, stair: true });
  {
    const b = new Build(17); b.box(.16, .34, .05, '#5b4038', 0, 0, .03).box(.05, .05, .24, '#6b4a3e', 0, .13, .14).cyl(.02, .02, .1, '#6b4a3e', 0, .08, .25).cone(.15, .11, '#5b4038', 0, .04, .25, 0, .4, 0, 6).cyl(.11, .08, .04, '#5b4038', 0, -.27, .25, 0, .4, 0, 6); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .4; b.cyl(.008, .008, .26, '#5b4038', Math.sin(a) * .105, -.13, .25 + Math.cos(a) * .105, 0, 0, 0, 4); }
    const g = new Build(18); g.jit = 0; g.cyl(.095, .075, .24, '#ffffff', 0, -.13, .25, 0, .4, 0, 6); const body = b.geos().solid, gl = g.geos().solid, n = Z.lamps.length;
    Z.lampBody = new THREE.InstancedMesh(body, M.under, n); Z.lampGlass = new THREE.InstancedMesh(gl, new THREE.MeshBasicMaterial({}), n); Z.lampBody.frustumCulled = Z.lampGlass.frustumCulled = false; const m = new THREE.Matrix4();
    const hp = new THREE.BufferGeometry(); hp.setAttribute('position', new THREE.Float32BufferAttribute(Z.lamps.flatMap(l => [l.x + l.nx * .26, l.y - .13, l.z + l.nz * .26]), 3)); hp.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    Z.lampHalo = new THREE.Points(hp, new THREE.PointsMaterial({ map: M.haloTex, size: 2.1, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); Z.lampHalo.frustumCulled = false;
    Z.lampLook = () => { Z.lamps.forEach((l, i) => { m.makeRotationY(Math.atan2(l.nx, l.nz)).setPosition(l.x, l.y, l.z); if (l.gone) m.makeScale(0, 0, 0); Z.lampBody.setMatrixAt(i, m); Z.lampGlass.setMatrixAt(i, m); Z.lampGlass.setColorAt(i, new THREE.Color().setRGB(...(l.lit ? [2.4, 1.5, .62] : [.32, .25, .3]))); hp.attributes.color.setXYZ(i, ...(l.lit && !l.gone ? [.62, .34, .12] : [.02, .015, .03])); }); Z.lampBody.instanceMatrix.needsUpdate = Z.lampGlass.instanceMatrix.needsUpdate = Z.lampGlass.instanceColor.needsUpdate = hp.attributes.color.needsUpdate = true; }; Z.lampLook();
    sc.add(Z.lampBody, Z.lampGlass, Z.lampHalo);
  }

  /* ---- decoration: beams, vines, nooks, rooms ---- */
  const B = new Build(77), src = Z.src = [], picks = Z.picks = [], solids = Z.solids = [];
  const glowcap = (x, z, s, hue) => { const [a, b] = hue ? ['#ff9fd0', '#ffd9ee'] : ['#5fe0c0', '#c8fff0']; B.at(x, Y, z, R() * 6, s); B.lathe([[.1, 0], [.07, .3], [.06, .62], [.09, .8]], '#f0e2d4', 0, 0, 0, 10); B.glow().add(new THREE.SphereGeometry(.34, 16, 8, 0, TAU, 0, Math.PI / 2), hue ? '#d8629f' : '#2fae98', 0, .74, 0, 0, 0, 0, 1, .8, 1, (v, c) => c.lerp(lin(b), clamp(1 - v.y / .34, 0, 1) * .55)); for (let i = 0; i < 6; i++) { const t = i * 1.1 + 1, f = .5 + (i % 3) * .3; B.sph(.035, b, Math.cos(t) * .34 * Math.sin(f), .74 + .272 * Math.cos(f), Math.sin(t) * .34 * Math.sin(f), 1, .6, 1, 0, 0, 0, 7); } B.glow(false).cyl(.33, .1, .05, '#e9d6cc', 0, .73, 0, 0, 0, 0, 14); B.at(0, 0, 0); };
  Z.vine = (b, x, y, z, l, r) => { for (let k = 0; k < l * 18; k++) b.leaf(.12, .15, r() < .5 ? '#7ba552' : '#a0c56a', x + r.range(-.06, .06), y - k * .055, z + r.range(-.06, .06), r() * .9, r() * 6, r.range(-1.3, 1.3)); };
  for (let q = 0; q < N; q++) for (let c = 0; c < N; c++) {
    const k = Z.id(c, q); if (Z.room[k] >= 0) continue; const x = cx(c), z = cz(q), o = [0, 1, 2, 3].map(d => Z.get(c, q, d) !== 1), n = o.filter(Boolean).length;
    if ((o[0] && o[2] && !o[1] && !o[3] || o[1] && o[3] && !o[0] && !o[2]) && R() < .8) { const v = o[0]; B.at(x, Y, z, v ? 0 : Math.PI / 2); B.box(3.6, .24, .3, '#8a6047', 0, MZ.H - .12, 0); for (const s of [-1, 1]) { B.box(.22, MZ.H - .2, .26, '#7c5540', s * 1.64, (MZ.H - .2) / 2, 0); B.box(.75, .14, .18, '#7c5540', s * 1.34, MZ.H - .48, 0, 0, 0, s * -.78); } B.at(0, 0, 0); }
    if (R() < .4) { const s = R.pick([-1, 1]), t = R.pick([-1, 1]); for (let i = 0; i < 3; i++) Z.vine(B, x + s * 1.66, Y + MZ.H, z + t * R.range(.4, 1.6), R.range(.3, 1.1), R); }
    const w = wallSpots(c, q);
    if (n === 1 && w.length) {
      const f = w.find(s => o[(s.d + 2) % 4]) || w[0], kind = R.pick(['bench', 'pots', 'glow', 'crystal']); B.at(f.x + f.nx * .45, Y, f.z + f.nz * .45, Math.atan2(f.nx, f.nz));
      if (kind === 'bench') { B.box(1.5, .1, .5, '#b07d54', 0, .46, 0); for (const s of [-1, 1]) B.box(.12, .42, .44, '#8a6047', s * .58, .21, 0); B.box(.42, .3, .14, '#e07a86', -.45, .66, -.1, -.25, 0, 0, .06).box(.42, .3, .14, '#f3c86a', .1, .66, -.1, -.25, .2, 0, .06); B.at(0, 0, 0); solids.push({ x: f.x + f.nx * .45, z: f.z + f.nz * .45, rad: .5 }); Z.seats = (Z.seats || []).concat({ x: f.x + f.nx * .5, z: f.z + f.nz * .5, yaw: Math.atan2(-f.nx, -f.nz), y: .46 }); }
      else if (kind === 'pots') { for (const [px, s, col] of [[-.7, 1, '#c97b58'], [0, .72, '#7ea3a0'], [.6, .9, '#d8a05c']]) { B.lathe([[0, 0], [.2 * s, 0], [.32 * s, .22 * s], [.28 * s, .46 * s], [.17 * s, .56 * s], [.21 * s, .64 * s], [.15 * s, .62 * s], [0, .5 * s]], col, px, 0, 0); } for (let i = 0; i < 9; i++) B.leaf(.13, .5, i % 2 ? '#6d9447' : '#8fb35a', -.7, .55, 0, .5, i * .7, 0); B.at(0, 0, 0); solids.push({ x: f.x + f.nx * .45, z: f.z + f.nz * .45, rad: .6 }); }
      else { B.at(0, 0, 0); for (let i = 0; i < 5; i++) { const a = (i - 2) * .42, X = f.x + f.nx * R.range(.3, .8) + f.nz * a * 1.6, W = f.z + f.nz * R.range(.3, .8) + f.nx * a * 1.6; if (kind === 'glow') { glowcap(X, W, R.range(.5, 1.05), R() < .3); } else crystals(B, X, Y, W, R.range(.35, .7), R); } src.push({ x: f.x + f.nx * .7, z: f.z + f.nz * .7, y: .8, r: 6, i: .55, c: kind === 'glow' ? '#7af0d0' : '#c3a2ff' }); picks.push({ id: 'g' + k, kind: kind === 'glow' ? 'glowcap' : 'crystal', x: f.x + f.nx * 1.15, y: Y, z: f.z + f.nz * 1.15, r: R() * 6, s: 1 }); }
    } else if (w.length && R() < .3) { const f = R.pick(w), u = R.pick([-1.1, 1.1]), X = f.x + f.nx * .3 + f.nz * u, W = f.z + f.nz * .3 + f.nx * u; if (R() < .55) { glowcap(X, W, R.range(.35, .6), R() < .35); glowcap(X + f.nz * .3, W + f.nx * .3, R.range(.25, .4), false); src.push({ x: X + f.nx * .3, z: W + f.nz * .3, y: .4, r: 4, i: .3, c: '#7af0d0' }); } else { B.at(X, Y, W, R() * 6).rock(.24, '#bfa794', 0, .1, 0).rock(.15, '#a9927f', .28, .06, .1).at(0, 0, 0); for (let i = 0; i < 6; i++) B.leaf(.12, .3, '#7fa24e', X + R.range(-.1, .1), Y, W + R.range(-.1, .1), .5, R() * 6, 0); } }
  }
  const roomBy = Z.roomBy = {}; for (const r of Z.rooms) roomBy[r.k] = r;
  const slots = r => { const o = []; for (let j = 0; j < r.h; j++) for (let i = 0; i < r.w; i++) o.push(...wallSpots(r.c + i, r.r + j)); return o; }; Z.slots = slots;
  const doorClear = (r, x, z, d = 2.1) => { for (let j = 0; j < r.h; j++) for (let i = 0; i < r.w; i++) for (let k = 0; k < 4; k++) if (Z.get(r.c + i, r.r + j, k) === 2) { if (hyp(cx(r.c + i) + Z.D[k][0] * 2 - x, cz(r.r + j) + Z.D[k][1] * 2 - z) < d) return false; } return true; }; Z.doorClear = doorClear;

  { /* Sky Garden: a round lawn and a blossom tree under an opening in the mountain */
    const r = roomBy.garden, { x, z } = r; B.at(x, Y, z); B.cyl(4.15, 4.3, .16, '#9a7454', 0, .08, 0, 0, 0, 0, 40); B.add(new THREE.SphereGeometry(4.1, 36, 6, 0, TAU, 0, Math.PI / 2), '#86b04d', 0, .15, 0, 0, 0, 0, 1, .075, 1, (v, c) => c.offsetHSL(0, 0, (R() - .5) * .05));
    for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; B.rock(.26, i % 2 ? '#cbb09a' : '#b69c88', Math.cos(a) * 4.25, .08, Math.sin(a) * 4.25, 1, .8, 1, a); }
    for (let i = 0; i < 620; i++) { const a = R() * TAU, d = Math.sqrt(R()) * 4; B.leaf(.05, R.range(.16, .36), R.pick(['#7fae48', '#97c25a', '#6c9c3f']), Math.cos(a) * d, .14 + .3 * (1 - (d / 4.1) ** 2), Math.sin(a) * d, R.range(-.3, .3), R() * 6, R.range(-.3, .3)); }
    for (let i = 0; i < 70; i++) { const a = R() * TAU, d = 1 + Math.sqrt(R()) * 2.8, X = Math.cos(a) * d, W = Math.sin(a) * d, h = .45 + .25 * (1 - d / 4), c = R.pick(['#ffd34d', '#ffffff', '#f28bb0', '#a98bf0']); B.cyl(.008, .008, .3, '#5f8f3c', X, h - .12, W, 0, 0, 0, 4); for (let k = 0; k < 5; k++) { const t = k / 5 * TAU; B.sph(.035, c, X + Math.cos(t) * .042, h + .03, W + Math.sin(t) * .042, 1, .5, 1, 0, 0, 0, 6); } B.sph(.025, '#f0a92c', X, h + .045, W, 1, 1, 1, 0, 0, 0, 6); }
    B.at(0, 0, 0);
    const lm = patchUnder(new THREE.MeshLambertMaterial({ map: land.matLeaf.map, alphaTest: .42, side: THREE.DoubleSide, vertexColors: true }), { key: 'leaf' }), tr = new Build(6); tr.cyl(.13, .24, 1.9, '#7a5148', 0, .95, 0, 0, 0, .06).cyl(.05, .1, 1.3, '#7a5148', .42, 2, .1, 0, 0, -.75).cyl(.05, .1, 1.3, '#7a5148', -.4, 2, -.15, .2, 0, .75).cyl(.05, .09, 1.1, '#7a5148', 0, 2.1, .4, .75, 0, 0);
    const t = tr.mesh(true); t.add(new THREE.Mesh(land.crown([[0, 3, 0, 1.15], [.95, 2.6, .2, .9], [-.95, 2.65, -.2, .9], [.1, 2.5, .95, .85], [-.1, 2.6, -.95, .8]], 30, .8, ['#ec8fb4', '#ffe9f1'], 4), lm)); t.position.set(x, Y + .3, z); Z.maze.add(t); solids.push({ x, z, rad: .35 });
    const sk = Z.skyDisc = new THREE.Mesh(new THREE.CircleGeometry(1.9, 32).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#fff' })); sk.position.set(x, Y + r.y - .03, z); Z.maze.add(sk); B.at(x, Y + r.y, z).tor(1.95, .2, '#c7a68c', 0, 0, 0, Math.PI / 2, 0, 0, TAU, 36); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; Z.vine(B, Math.cos(a) * 1.95, -.05, Math.sin(a) * 1.95, R.range(.4, 1.5), R); } B.at(0, 0, 0);
    const cone = Z.shaftLight = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 3.3, r.y - .2, 36, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uC: { value: new THREE.Color() }, uT: U.time }, vertexShader: 'varying vec2 vU;varying vec3 vN,vV;void main(){vU=uv;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-p.xyz;gl_Position=projectionMatrix*p;}', fragmentShader: `uniform vec3 uC;uniform float uT;varying vec2 vU;varying vec3 vN,vV;${GLSL_NOISE}void main(){float f=pow(abs(dot(normalize(vN),normalize(vV))),1.5);float s=.6+.4*vn(vec2(vU.x*26.+uT*.05,1.));gl_FragColor=vec4(uC*f*s*(.12+.55*vU.y*vU.y)*.5,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })); cone.position.set(x, Y + r.y / 2, z); cone.renderOrder = 4; Z.maze.add(cone); Z.maze.add(emitter({ n: 70, at: [x, Y + 2.4, z], spread: [2.4, 2.2, 2.4], vel: [.03, -.08, .02], life: 12, size: .035, color: '#fff1cf', alpha: .7, wobble: .3 })); Z.maze.add(emitter({ n: 26, at: [x, Y + 2.9, z], spread: [1.6, .3, 1.6], vel: [.12, -.42, .06], life: 6.5, size: .07, color: '#ffc1d8', alpha: .9, add: false, wobble: .35 }));
  }
  { /* Warm Spring */
    const r = roomBy.spring, { x, z } = r, L = r.w > r.h; Z.spring = { x, z, rad: 2.55 }; const sx = L ? 1.45 : 1, sz = L ? 1 : 1.45; B.at(x, Y, z);
    for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; B.rock(R.range(.36, .52), R.pick(['#a8b4ae', '#c0c4b8', '#93a39e']), Math.cos(a) * 2.35 * sx, .16, Math.sin(a) * 2.35 * sz, 1.05, .9, 1.05, a); if (i % 3 === 0) B.leaf(.2, .55, '#6fa06a', Math.cos(a) * 2.7 * sx, .1, Math.sin(a) * 2.7 * sz, .5, -a + 1.6, 0).leaf(.2, .45, '#8dbb74', Math.cos(a) * 2.75 * sx, .1, Math.sin(a) * 2.75 * sz, .7, -a + 2.4, 0); }
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .2, X = Math.cos(a) * 2.36 * sx, W = Math.sin(a) * 2.36 * sz; B.cyl(.05, .055, .16, '#fff0da', X, .62, W, 0, 0, 0, 10).glow().sph(.03, '#ffcf7a', X, .74, W, .8, 1.7, .8, 0, 0, 0, 7).glow(false); } B.at(0, 0, 0);
    Z.springMat = new THREE.ShaderMaterial({ transparent: true, uniforms: { uT: U.time }, vertexShader: 'varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}', fragmentShader: `uniform float uT;varying vec3 vP;${GLSL_NOISE}void main(){vec2 p=vP.xz*1.25;float a=vn(p+vec2(uT*.25,0.)+vn(p*1.7-uT*.2)),b=vn(p*1.3-vec2(0.,uT*.22)+vn(p*2.-uT*.15));float c=pow(1.-abs(a-b),9.);vec3 V=normalize(cameraPosition-vP);float f=pow(1.-V.y,3.);vec3 col=mix(vec3(.05,.42,.42),vec3(.22,.75,.68),a*.6)+vec3(1.,.95,.75)*c*.42;col=mix(col,vec3(1.,.74,.5),f*.4);gl_FragColor=vec4(col,.86);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` });
    const w = new THREE.Mesh(new THREE.CircleGeometry(2.35, 40).rotateX(-Math.PI / 2), Z.springMat); w.scale.set(sx, 1, sz); w.position.set(x, Y + .4, z); Z.maze.add(w, emitter({ n: 60, at: [x, Y + .5, z], spread: [2 * sx, .1, 2 * sz], vel: [.05, .42, .03], life: 5, size: .85, grow: 1.6, color: '#fff2ea', alpha: .1, add: false, wobble: .25 }));
    for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; solids.push({ x: x + Math.cos(a) * 2.3 * sx, z: z + Math.sin(a) * 2.3 * sz, rad: .5 }); } src.push({ x, z, y: .8, r: 9, i: 1.05, c: '#8fe6d4' }, { x: x + 1.6 * sx, z, y: 1, r: 7, i: .5, c: '#ffbf7a' }, { x: x - 1.6 * sx, z, y: 1, r: 7, i: .5, c: '#ffbf7a' });
  }
  { /* Crystal Grotto */
    const r = roomBy.crystal; for (const s of slots(r)) for (let i = -1; i <= 1; i++) { const X = s.x + s.nx * R.range(.2, .7) + s.nz * i * 1.3, W = s.z + s.nz * R.range(.2, .7) + s.nx * i * 1.3; if (!doorClear(r, X, W, 1.9)) continue; crystals(B, X, Y, W, R.range(.8, 1.75), R); solids.push({ x: X, z: W, rad: .45 }); }
    for (let i = 0; i < 5; i++) { const X = r.x + R.range(-2.6, 2.6), W = r.z + R.range(-2.6, 2.6); B.m.compose(V3(X, Y + r.y, W), new THREE.Quaternion().setFromAxisAngle(V3(1, 0, 0), Math.PI), V3(1, 1, 1)); const m = B.m.clone(); crystals(B, X, Y + r.y, W, R.range(.5, 1), R, m); } B.at(0, 0, 0);
    crystals(B, r.x, Y, r.z, 1.5, R); solids.push({ x: r.x, z: r.z, rad: .6 }); src.push({ x: r.x - 1.6, z: r.z - 1.6, y: 1.5, r: 8, i: .75, c: '#b79bff' }, { x: r.x + 1.6, z: r.z + 1.6, y: 1.5, r: 8, i: .7, c: '#8fdcff' }, { x: r.x + 1.8, z: r.z - 1.8, y: 1.5, r: 7, i: .5, c: '#ffa8d8' });
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; picks.push({ id: 'cr' + i, kind: 'crystal', x: r.x + Math.cos(a) * 1.7, y: Y, z: r.z + Math.sin(a) * 1.7, r: a, s: 1 }); } Z.maze.add(emitter({ n: 40, at: [r.x, Y + 1.8, r.z], spread: [3.4, 1.7, 3.4], vel: [0, .03, 0], life: 8, size: .05, color: '#dcd0ff', alpha: 1, twinkle: true, wobble: .2 }));
  }
  { /* Glowcap Hollow */
    const r = roomBy.glow, W = r.w * 2 - .9, D = r.h * 2 - .9; let n = 0; for (let i = 0; i < 90 && n < 26; i++) { const X = r.x + R.range(-W, W), Q = r.z + R.range(-D, D), e = Math.min(W - Math.abs(X - r.x), D - Math.abs(Q - r.z)); if (e > 1.1 && R() < .8 || !doorClear(r, X, Q)) continue; const s = R() < .3 ? R.range(1.9, 3.1) : R.range(.5, 1.4); if (solids.some(o => hyp(o.x - X, o.z - Q) < s * .42)) continue; glowcap(X, Q, s, R() < .3); solids.push({ x: X, z: Q, rad: .12 * s + .08 }); n++; }
    src.push({ x: r.x - W * .55, z: r.z - D * .3, y: 1.4, r: 9, i: .85, c: '#6ff0cc' }, { x: r.x + W * .55, z: r.z + D * .3, y: 1.4, r: 9, i: .75, c: '#7fe8e0' }, { x: r.x, z: r.z, y: 1.4, r: 8, i: .45, c: '#ff9fd0' }); for (let i = 0; i < 6; i++) picks.push({ id: 'gl' + i, kind: 'glowcap', x: r.x + R.range(-2.4, 2.4), y: Y, z: r.z + R.range(-1.6, 1.6), r: 0, s: 1 });
    Z.maze.add(emitter({ n: 110, at: [r.x, Y + 1.6, r.z], spread: [W, 1.6, D], vel: [.02, .1, .02], life: 9, size: .055, color: '#a8ffe6', alpha: .9, twinkle: true, wobble: .5 }));
  }
  { /* Star Room */
    const r = roomBy.star, m = new THREE.ShaderMaterial({ uniforms: { uT: U.time }, vertexShader: 'varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform float uT;varying vec2 vP;${GLSL_NOISE}void main(){float a=uT*.008;vec2 p=mat2(cos(a),sin(a),-sin(a),cos(a))*vP;float w=fb(p*.5+3.);vec3 c=mix(vec3(.012,.018,.07),vec3(.07,.06,.2),w);float mw=smoothstep(1.6,0.,abs(p.x*.8+p.y*.5+fb(p*.6)*1.6-.9));c+=vec3(.16,.13,.30)*mw*fb(p*1.6+1.);for(int k=0;k<3;k++){float s=2.6+float(k)*3.1;vec2 q=p*s+float(k)*13.;vec2 i=floor(q),f=fract(q)-.5;float h=h21(i);vec2 o=vec2(h21(i+3.),h21(i+9.))-.5;float d=length(f-o*.6);c+=mix(vec3(1.,.9,.7),vec3(.75,.86,1.),h21(i+5.))*smoothstep(.13,0.,d)*step(.68,h)*(.55+.45*sin(uT*1.4+h*80.))*(1.6-float(k)*.4);}gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` }), g = new THREE.PlaneGeometry(r.w * 4, r.h * 4).rotateX(Math.PI / 2), c = new THREE.Mesh(g, m); c.position.set(r.x, Y + r.y, r.z); Z.maze.add(c);
    B.at(r.x, Y, r.z); B.cyl(2.7, 2.7, .04, '#39366f', 0, .03, 0, 0, 0, 0, 44).cyl(2.35, 2.35, .05, '#4b4791', 0, .035, 0, 0, 0, 0, 44).cyl(1.5, 1.5, .055, '#6a63b5', 0, .04, 0, 0, 0, 0, 36); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; B.cone(.16, .5, '#f3cf7a', Math.cos(a) * 1.92, .062, Math.sin(a) * 1.92, Math.PI / 2, 0, -a - Math.PI / 2, 3); }
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; B.sph(.42, ['#e07a96', '#f3cf7a', '#7ea6e0', '#b79bff'][i % 4], Math.cos(a) * 1.25, .2, Math.sin(a) * 1.25, 1, .42, 1); } B.at(0, 0, 0);
    const p = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [r.x + a * (r.w * 2 - .5), r.z + b * (r.h * 2 - .5)]); for (let e = 0; e < 4; e++) { const a = p[e], b = p[(e + 1) % 4]; for (let i = 0; i <= 20; i++) { const t = i / 20, y = Y + 3.6 - Math.sin(t * Math.PI * 2 % Math.PI) * .55; B.glow().sph(.045, i % 3 ? '#ffe0a0' : '#ffb8cf', lerp(a[0], b[0], t), y, lerp(a[1], b[1], t), 1, 1, 1, 0, 0, 0, 7).glow(false); } }
    src.push({ x: r.x, z: r.z, y: 2, r: 9, i: .62, c: '#8f9dff' }, { x: r.x - 4, z: r.z - 4, y: 3, r: 6, i: .35, c: '#ffcf9a' }, { x: r.x + 4, z: r.z + 4, y: 3, r: 6, i: .35, c: '#ffcf9a' });
  }
  { /* Quiet Library */
    const r = roomBy.library, cols = ['#b2404f', '#d58c3f', '#3f7f86', '#6a5aa8', '#4f8a4c', '#e0c27a', '#9a4f7c', '#35558f'];
    for (const s of slots(r)) for (const u of [-1.02, 1.02]) { const X = s.x + s.nx * .22 + s.nz * u, W = s.z + s.nz * .22 + s.nx * u; if (!doorClear(r, X, W, 2) || Z.lamps.some(l => l.room && hyp(l.x - X, l.z - W) < 1.15)) continue; shelfModel(B.at(X, Y, W, Math.atan2(s.nx, s.nz)), R, cols, 3); B.at(0, 0, 0); solids.push({ x: X - s.nz * .5, z: W - s.nx * .5, rad: .42 }, { x: X + s.nz * .5, z: W + s.nx * .5, rad: .42 }); }
    B.at(r.x, Y, r.z, r.w > r.h ? 0 : Math.PI / 2); B.box(4.6, .03, 3, '#8c3f4d', 0, .02, 0, 0, 0, 0, .01).box(4.2, .035, 2.6, '#c96a64', 0, .022, 0, 0, 0, 0, .01).box(3.8, .04, 2.2, '#8c3f4d', 0, .024, 0, 0, 0, 0, .01); B.box(1.5, .08, .8, '#a8714b', 0, .74, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) B.cyl(.045, .035, .72, '#8a5a3f', a * .65, .36, b * .3); B.box(.5, .05, .36, '#f7ead2', -.2, .81, 0, 0, .2, 0, .015).box(.52, .02, .38, '#7a3f58', -.2, .785, 0, 0, .2, 0, .008); for (let i = 0; i < 3; i++) B.box(.34, .07, .26, cols[i * 2], .45, .815 + i * .072, .1, 0, i * .3, 0, .015); B.cyl(.05, .06, .2, '#fff0da', .1, .88, -.22).glow().sph(.032, '#ffcf7a', .1, 1.01, -.22, .8, 1.8, .8, 0, 0, 0, 7).glow(false); B.at(0, 0, 0);
    Z.desk = { x: r.x, z: r.z }; solids.push({ x: r.x, z: r.z, rad: .75 }); src.push({ x: r.x, z: r.z, y: 1.2, r: 8, i: .8, c: '#ffc27e' });
  }
  { const r = roomBy.home; B.at(r.x, Y, r.z); for (const o of [-3, 0, 3]) B.box(r.w * 4 - .5, .3, .34, '#8a6047', 0, r.y - .15, o); B.box(.34, .3, r.h * 4 - .5, '#7c5540', 0, r.y - .42, 0); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const a = [[-5, .1], [5, .1]][s > 0 ? 1 : 0]; Z.vine(B, a[0] + R.range(-.7, .7), r.y - .3, s * 5.4 + R.range(-.3, .1), R.range(.3, 1.3), R); } B.at(0, 0, 0); }
  Z.maze.add(B.mesh(true));

  sc.add(new THREE.HemisphereLight('#ffe6cf', '#7a5a58', .34)); sc.fog = new THREE.FogExp2('#5a3a36', .016);
  Z.pts = [0, 1, 2, 3].map(() => { const p = new THREE.PointLight('#ffb765', 0, 9, 1.7); sc.add(p); return p; });

  /* ---- light map ---- */
  const lx0 = MZ.X0 - 3, lz0 = MZ.Z0 - 3, W = 148, D = 200, rgb = new Float32Array(W * D * 3), out = new Uint16Array(W * D * 4), ao = new Float32Array(W * D).fill(1);
  const tex = new THREE.DataTexture(out, W, D, THREE.RGBAFormat, THREE.HalfFloatType); tex.minFilter = tex.magFilter = THREE.LinearFilter; U.lm.value = tex; U.lmRect.value.set(lx0, lz0, 1 / (W * .5), 1 / (D * .5));
  const vis = (x0, z0, x1, z1) => {
    const dx = x1 - x0, dz = z1 - z0; let v = 1;
    if (dx) { const a = (x0 - MZ.X0) / 4, b = (x1 - MZ.X0) / 4, s = Math.sign(dx); for (let k = s > 0 ? Math.floor(a) + 1 : Math.ceil(a) - 1; s > 0 ? k < b : k > b; k += s) { if (k < 0 || k > N) return 0; const z = z0 + dz * ((k - a) / (b - a)), q = (z - MZ.Z0) / 4, i = Math.floor(q); if (i < 0 || i >= N) return 0; const e = Z.ev[i * (N + 1) + k]; if (e === 1) return 0; if (e === 2) { v *= smooth(.3, .235, Math.abs(q - i - .5)); if (v < .01) return 0; } } }
    if (dz) { const a = (z0 - MZ.Z0) / 4, b = (z1 - MZ.Z0) / 4, s = Math.sign(dz); for (let k = s > 0 ? Math.floor(a) + 1 : Math.ceil(a) - 1; s > 0 ? k < b : k > b; k += s) { if (k < 0 || k > N) return 0; const x = x0 + dx * ((k - a) / (b - a)), c = (x - MZ.X0) / 4, i = Math.floor(c); if (i < 0 || i >= N) return 0; const e = Z.eh[k * N + i]; if (e === 1) return 0; if (e === 2) { v *= smooth(.3, .235, Math.abs(c - i - .5)); if (v < .01) return 0; } } }
    return v;
  };
  Z.bakeAO = () => { for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) { const x = lx0 + (i + .5) * .5, z = lz0 + (j + .5) * .5, k = Z.cellAt(x, z); let d = 9; if (k >= 0) for (const b of Z.boxes[k]) d = Math.min(d, hyp(Math.max(b.x0 - x, 0, x - b.x1), Math.max(b.z0 - z, 0, z - b.z1))); else if (z > -26) d = 1.5 - Math.abs(x); ao[j * W + i] = .58 + .42 * smooth(-.1, .85, d); } }; Z.bakeAO();
  Z.relight = extra => {
    rgb.fill(0); const all = src.concat(extra || []); Z.lamps.forEach(l => { if (l.lit && !l.gone) all.push({ x: l.x + l.nx * .35, z: l.z + l.nz * .35, r: l.room ? 10 : 8.5, i: l.room ? .62 : .95, c: '#ffc489', stair: l.stair }); });
    Z.active = all; const amb = new Float32Array(N * N * 3), cn = new Float32Array(N * N);
    for (const s of all) {
      const c = lin(s.c), r = s.r, i0 = Math.max(0, Math.floor((s.x - r - lx0) * 2)), i1 = Math.min(W - 1, Math.ceil((s.x + r - lx0) * 2)), j0 = Math.max(0, Math.floor((s.z - r - lz0) * 2)), j1 = Math.min(D - 1, Math.ceil((s.z + r - lz0) * 2));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const x = lx0 + (i + .5) * .5, z = lz0 + (j + .5) * .5, d2 = ((x - s.x) ** 2 + (z - s.z) ** 2) / (r * r); if (d2 >= 1) continue; let v;
        if (s.stair || z > -26) { if (!s.stair && !(s.z < -26 && z < -24) || Math.abs(x) > 1.9 && z > -26) continue; v = z < -27 ? .4 : 1; } else v = vis(s.x, s.z, x, z);
        if (v <= 0) continue; const f = v * s.i * (1 - d2) * (1 - d2) / (1 + d2 * 3.2), o = (j * W + i) * 3; rgb[o] += c.r * f; rgb[o + 1] += c.g * f; rgb[o + 2] += c.b * f;
      }
    }
    for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) { const k = Z.cellAt(lx0 + (i + .5) * .5, lz0 + (j + .5) * .5); if (k < 0) continue; const o = (j * W + i) * 3; amb[k * 3] += rgb[o]; amb[k * 3 + 1] += rgb[o + 1]; amb[k * 3 + 2] += rgb[o + 2]; cn[k]++; }
    for (let k = 0; k < N * N; k++) for (let e = 0; e < 3; e++) amb[k * 3 + e] /= cn[k] || 1;
    let a = amb; for (let it = 0; it < 3; it++) { const b = new Float32Array(a.length); for (let k = 0; k < N * N; k++) { const c = k % N, q = k / N | 0; for (let e = 0; e < 3; e++) { let s = 0; for (let d = 0; d < 4; d++) if (Z.get(c, q, d) !== 1) { const C = c + Z.D[d][0], Q = q + Z.D[d][1]; if (Z.inb(C, Q)) s += a[Z.id(C, Q) * 3 + e]; } b[k * 3 + e] = amb[k * 3 + e] + s * .19; } } a = b; }
    const H = THREE.DataUtils.toHalfFloat, cap = v => v < .6 ? v : .6 + (v - .6) / (1 + (v - .6) * 1.1);
    for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) {
      const o = (j * W + i) * 3; let r = 0, g = 0, b = 0, w = 0; for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { const I = i + x, J = j + y; if (I < 0 || J < 0 || I >= W || J >= D) continue; const p = (J * W + I) * 3, q = x && y ? .5 : x || y ? .75 : 1; r += rgb[p] * q; g += rgb[p + 1] * q; b += rgb[p + 2] * q; w += q; }
      const X = lx0 + (i + .5) * .5, Zz = lz0 + (j + .5) * .5, k = Z.cellAt(X, Zz); let ar = .5, ag = .36, ab = .25; if (k >= 0) { const c = k % N, q = k / N | 0, u = (X - cx(c)) / 4, v = (Zz - cz(q)) / 4, bl = (e) => { let s = a[k * 3 + e], t = 1; for (const [d, f] of [[1, Math.max(0, u)], [3, Math.max(0, -u)], [2, Math.max(0, v)], [0, Math.max(0, -v)]]) if (f > 0 && Z.get(c, q, d) !== 1 && Z.inb(c + Z.D[d][0], q + Z.D[d][1])) { s += a[Z.id(c + Z.D[d][0], q + Z.D[d][1]) * 3 + e] * f * 2 * .5; t += f; } return s / t; }; ar = bl(0); ag = bl(1); ab = bl(2); }
      const q = (j * W + i) * 4; out[q] = H(cap(r / w + ar * .36 + .15)); out[q + 1] = H(cap(g / w + ag * .36 + .115)); out[q + 2] = H(cap(b / w + ab * .36 + .125)); out[q + 3] = H(ao[j * W + i]);
    }
    tex.needsUpdate = true;
  };
  return Z;
}

function crystals(b, x, y, z, s, r, m) {
  const pal = r.pick([['#7a4fd6', '#d9c2ff'], ['#3f8fd6', '#c2efff'], ['#d65fa6', '#ffd0ec'], ['#4fb6c8', '#d8fff8']]), save = b.m.clone(); if (m) b.m.copy(m); else b.at(x, y, z, r() * 6);
  for (let i = 0; i < 6; i++) {
    const h = s * (i ? r.range(.35, .8) : 1.1), w = h * r.range(.13, .19), a = r() * TAU, t = i ? r.range(.25, .7) : .06, g = new THREE.CylinderGeometry(w * .12, w, h, 6, 4).toNonIndexed(), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) { const v = p.getY(k) / h + .5, q = v < .76 ? 1.05 : lerp(1.05, .1, (v - .76) / .24), l = hyp(p.getX(k), p.getZ(k)) || 1, R = w * q * (v > .99 ? .12 : 1); p.setX(k, p.getX(k) / l * R); p.setZ(k, p.getZ(k) / l * R); } g.computeVertexNormals();
    b.glow().add(g, pal[0], Math.cos(a) * Math.sin(t) * h * .5, Math.cos(t) * h * .46, Math.sin(a) * Math.sin(t) * h * .5, Math.sin(a) * t, 0, -Math.cos(a) * t, 1, 1, 1, (v, c) => { const q = v.y / h + .5, f = Math.atan2(v.z, v.x); c.lerp(lin(pal[1]), clamp(q * .6 + .28 * Math.sin(Math.floor(f / 1.0472) * 2.1), 0, 1) * .8).multiplyScalar(.42 + .4 * q); }).glow(false);
  }
  b.m.copy(save);
}
function shelfModel(b, r, cols, rows) {
  const h = rows * .58 + .2; b.box(1.9, h, .05, '#7d523b', 0, h / 2, -.17, 0, 0, 0, .01); for (const s of [-1, 1]) b.box(.07, h, .4, '#9a6a4a', s * .95, h / 2, 0, 0, 0, 0, .015); for (let i = 0; i <= rows; i++) b.box(1.9, .06, .4, '#a8744f', 0, .08 + i * .58, 0, 0, 0, 0, .012);
  for (let i = 0; i < rows; i++) { let x = -.86; while (x < .82) { const w = r.range(.05, .1), t = r.range(.3, .46); if (r() < .1) { x += .16; continue; } b.box(w * .94, t, .26, r.pick(cols), x + w / 2, .11 + i * .58 + t / 2, .02, 0, 0, r() < .12 ? .12 : 0, .012); x += w; } }
  b.box(2.02, .08, .46, '#a8744f', 0, h, 0, 0, 0, 0, .02); return b;
}
