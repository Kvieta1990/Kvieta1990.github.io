/* The maze under the mountain: layout, stone, lamps, rooms and the light map. */
const MZ = { N: 29, C: 4, X0: -58, Z0: -142, Y: -7, H: 3.1, T: .25, M: 14 };
const ROOMS = {
  home: { n: 'Home Hall', w: 4, h: 4, y: 4.8, tint: '#fff0dc' }, garden: { n: 'Sky Garden', w: 3, h: 3, y: 5.4, tint: '#eef3dc' }, spring: { n: 'Warm Spring', w: 3, h: 2, y: 4.2, tint: '#d3ece6' },
  crystal: { n: 'Crystal Grotto', w: 2, h: 2, y: 4.4, tint: '#dccff2' }, glow: { n: 'Glowcap Hollow', w: 3, h: 3, y: 5, tint: '#cfe3d2' }, star: { n: 'Star Room', w: 3, h: 3, y: 5.2, tint: '#a9aede' }, library: { n: 'Quiet Library', w: 3, h: 2, y: 4.2, tint: '#f7dcc4' },
  doors: { n: 'Hall of Doors', w: 3, h: 3, y: 5, tint: '#e6dff2' }, cavern: { n: 'The Deep Cavern', w: 6, h: 5, y: 9, tint: '#cdd6da' }, hall: { n: 'The Great Hall', w: 5, h: 5, y: 7.8, tint: '#fbe8d2' }, quarry: { n: 'The Old Quarry', w: 4, h: 3, y: 5.4, tint: '#e2d8cc' }, farm: { n: 'Mushroom Cellar', w: 4, h: 3, y: 3.9, tint: '#e6dac2' }
};
/* the look of the halls; each world changes some of it */
const INN = { wall: '#ffffff', floor: '#ffffff', ceil: '#ffffff', arch: ['#d9b896', '#c7a283'], beam: ['#8a6047', '#7c5540'], lamp: '#ffc489', glass: [2.4, 1.5, .62], fog: '#5a3a36', hemi: ['#ffe6cf', '#7a5a58', .34], amb: [1, 1, 1], caps: [['#5fe0c0', '#c8fff0', '#2fae98'], ['#ff9fd0', '#ffd9ee', '#d8629f']], vine: ['#7ba552', '#a0c56a'], extra: '' };
const stairY = z => z > -3 ? 6 : z < -24 ? MZ.Y : lerp(MZ.Y, 6, (z + 24) / 21);

function layoutMaze(seed) {
  const N = MZ.N, MID = MZ.M;
  for (let tries = 0; ; tries++) {
    const r = rng(seed + tries * 7919), room = new Int8Array(N * N).fill(-1), rooms = [], id = (c, q) => q * N + c;
    const fits = (c, q, w, h) => { for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) { const C = c + i, Q = q + j; if (C < 0 || Q < 0 || C >= N || Q >= N) return false; if (room[id(C, Q)] >= 0) return false; if (Math.abs(C - MID) < 2 && Q > N - 3) return false; } return true; };
    let ok = true;
    for (const k of ['home', 'cavern', 'hall', 'star', 'garden', 'doors', 'glow', 'quarry', 'farm', 'library', 'spring', 'crystal']) {
      let { w, h } = ROOMS[k], done = false; if (w !== h && r() < .5) [w, h] = [h, w];
      for (let t = 0; t < 200 && !done; t++) { const near = k === 'home' || k === 'doors', c = near ? r.int(MID - 7, MID + 4) : r.int(1, N - 1 - w), q = k === 'home' ? r.int(N - 10, N - 7) : near ? r.int(N - 16, N - 6) : r.int(1, N - 1 - h); if (!fits(c, q, w, h)) continue; const R = { k, c, r: q, w, h, i: rooms.length, x: MZ.X0 + (c + w / 2) * 4, z: MZ.Z0 + (q + h / 2) * 4, y: ROOMS[k].y }; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) room[id(c + i, q + j)] = R.i; rooms.push(R); done = true; }
      if (!done) { ok = false; break; }
    }
    if (!ok) continue;
    const ev = new Uint8Array((N + 1) * N).fill(1), eh = new Uint8Array((N + 1) * N).fill(1); /* ev[q*(N+1)+c]: left edge of c; eh[q*N+c]: top edge of q */
    const edge = (c, q, d) => d === 0 ? [eh, q * N + c] : d === 1 ? [ev, q * (N + 1) + c + 1] : d === 2 ? [eh, (q + 1) * N + c] : [ev, q * (N + 1) + c];
    const D = [[0, -1], [1, 0], [0, 1], [-1, 0]], get = (c, q, d) => { const [a, i] = edge(c, q, d); return a[i]; }, set = (c, q, d, v) => { const [a, i] = edge(c, q, d); a[i] = v; };
    const inb = (c, q) => c >= 0 && q >= 0 && c < N && q < N;
    for (let q = 0; q < N; q++) for (let c = 0; c < N; c++) if (room[id(c, q)] >= 0) for (const d of [1, 2]) { const C = c + D[d][0], Q = q + D[d][1]; if (inb(C, Q) && room[id(C, Q)] === room[id(c, q)]) set(c, q, d, 0); }
    const seen = new Uint8Array(N * N), st = [[MID, N - 1]]; seen[id(MID, N - 1)] = 1; let cnt = 1;
    while (st.length) { const [c, q] = st[st.length - 1], o = []; for (let d = 0; d < 4; d++) { const C = c + D[d][0], Q = q + D[d][1]; if (inb(C, Q) && !seen[id(C, Q)] && room[id(C, Q)] < 0) o.push(d); } if (!o.length) { st.pop(); continue; } const d = r.pick(o), C = c + D[d][0], Q = q + D[d][1]; set(c, q, d, 0); seen[id(C, Q)] = 1; cnt++; st.push([C, Q]); }
    if (cnt !== room.filter(v => v < 0).length) continue;
    for (const R of rooms) {
      const o = []; for (let i = 0; i < R.w; i++) o.push([R.c + i, R.r, 0], [R.c + i, R.r + R.h - 1, 2]); for (let j = 0; j < R.h; j++) o.push([R.c, R.r + j, 3], [R.c + R.w - 1, R.r + j, 1]);
      const pick = []; for (const e of r.shuffle(o)) { const C = e[0] + D[e[2]][0], Q = e[1] + D[e[2]][1]; if (!inb(C, Q) || pick.some(p => p[2] === e[2])) continue; pick.push(e); if (pick.length === (R.k === 'home' ? 3 : R.w * R.h > 11 ? 4 : 2)) break; }
      for (const [c, q, d] of pick) set(c, q, d, R.k === 'cavern' || R.k === 'hall' && r() < .5 ? 0 : 2);
    }
    /* open it up: small squares where four ways meet, and plenty of walls left out */
    const plazas = [], plaza = new Uint8Array(N * N); for (let t = 0; t < 400 && plazas.length < 11; t++) { const c = r.int(1, N - 3), q = r.int(1, N - 3), cs = [[c, q], [c + 1, q], [c, q + 1], [c + 1, q + 1]]; if (Math.abs(c - MID) < 3 && q > N - 5 || cs.some(([a, b]) => room[id(a, b)] >= 0) || plazas.some(p => hyp(p[0] - c, p[1] - q) < 3.2)) continue; plazas.push([c, q]); for (const [a, b] of cs) plaza[id(a, b)] = 1; set(c, q, 1, 0); set(c, q, 2, 0); set(c + 1, q + 1, 0, 0); set(c + 1, q + 1, 3, 0); }
    for (let q = 0; q < N; q++) for (let c = 0; c < N; c++) if (room[id(c, q)] < 0) for (const d of [1, 2]) { const C = c + D[d][0], Q = q + D[d][1]; if (inb(C, Q) && room[id(C, Q)] < 0 && get(c, q, d) === 1 && r() < .2) set(c, q, d, r() < .4 ? 2 : 0); }
    const open = (c, q) => { let n = 0; for (let d = 0; d < 4; d++) if (get(c, q, d) !== 1) n++; return n; };
    for (let q = 0; q < N; q++) for (let c = 0; c < N; c++) if (room[id(c, q)] < 0 && open(c, q) === 1 && !(c === MID && q === N - 1) && r() < .5) { const o = []; for (let d = 0; d < 4; d++) { const C = c + D[d][0], Q = q + D[d][1]; if (inb(C, Q) && room[id(C, Q)] < 0 && get(c, q, d) === 1) o.push(d); } if (o.length) set(c, q, r.pick(o), r() < .4 ? 2 : 0); }
    set(MID, N - 1, 2, 2);
    const Z = { N, room, rooms, ev, eh, get, set, D, inb, id, seed, open, plaza, plazas, tall: new Set(), start: id(MID, N - 1) };
    Z.path = (a, b) => { const p = new Int16Array(N * N).fill(-1), qu = [a]; p[a] = a; for (let i = 0; i < qu.length; i++) { const k = qu[i]; if (k === b) break; const c = k % N, q = k / N | 0; for (let d = 0; d < 4; d++) { const C = c + D[d][0], Q = q + D[d][1]; if (!inb(C, Q) || get(c, q, d) === 1) continue; const m = id(C, Q); if (p[m] < 0) { p[m] = k; qu.push(m); } } } if (p[b] < 0) return null; const o = [b]; while (o[0] !== a) o.unshift(p[o[0]]); return o; };
    const L = Z.path(Z.start, id(rooms[0].c + 1, rooms[0].r + 1)); if (!L || L.length < 5 || L.length > 20) continue;
    if (!rooms.every(R => Z.path(Z.start, id(R.c, R.r)))) continue;
    Z.homePath = L; return Z;
  }
}

function makeMaze(seed, land) {
  const Z = layoutMaze(seed), N = Z.N, I = { ...INN, ...innOf() }, BM = I.beam, R = rng(seed ^ 555), sc = Z.scene = new THREE.Scene(), S = makeStone(I.stone), Y = MZ.Y;
  Z.maze = new THREE.Group(); Z.shaft = new THREE.Group(); sc.add(Z.maze, Z.shaft);
  const cx = Z.cx = c => MZ.X0 + (c + .5) * 4, cz = Z.cz = q => MZ.Z0 + (q + .5) * 4;
  Z.cellAt = (x, z) => { const c = Math.floor((x - MZ.X0) / 4), q = Math.floor((z - MZ.Z0) / 4); return Z.inb(c, q) ? Z.id(c, q) : -1; };
  Z.center = k => [cx(k % N), cz(k / N | 0)];
  const ceilH = (c, q) => { if (!Z.inb(c, q)) return MZ.H; const k = Z.id(c, q), r = Z.room[k]; return r >= 0 ? Z.rooms[r].y : Z.tall.has(k) ? 5.6 : Z.plaza[k] ? 4.5 : MZ.H; }; Z.ceil = (x, z) => ceilH(Math.floor((x - MZ.X0) / 4), Math.floor((z - MZ.Z0) / 4));
  const tintOf = (c, q) => { if (!Z.inb(c, q)) return '#ffffff'; const r = Z.room[Z.id(c, q)]; return r < 0 ? '#ffffff' : ROOMS[Z.rooms[r].k].tint; };
  Z.roomAt = (x, z) => { const k = Z.cellAt(x, z); return k < 0 || Z.room[k] < 0 ? null : Z.rooms[Z.room[k]]; };

  const mats = {}; for (const k of ['wall', 'floor', 'ceil']) { mats[k] = patchUnder(new THREE.MeshStandardMaterial({ map: S[k].map, normalMap: S[k].normalMap, roughness: k === 'floor' ? .78 : .92, vertexColors: true, color: I.stone ? lin('#ffffff').multiplyScalar(I.bright || 1.1) : '#ffffff', normalScale: new THREE.Vector2(.9, .9) }), { key: 'stone' }); }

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
  const face = (Q, ex, ez, ax, az, nx, nz, h, arch, col, lo = 0, off = T) => {
    const P = (u, y) => [ex + ax * u + nx * off, Y + y, ez + az * u + nz * off], fl = ax * nz - az * nx > 0 ? 1 : -1, ua = ax ? 0 : 2;
    const q = (u0, y0, u1, y1, y2, y3) => { const a = P(u0, y0), b = P(u1, y1), c = P(u1, y2), d = P(u0, y3); fl > 0 ? Q.q(a, b, c, d, [nx, 0, nz], ua, 1, WS, col) : Q.q(b, a, d, c, [nx, 0, nz], ua, 1, WS, col); };
    if (!arch) return q(-2, lo, 2, lo, h, h);
    q(-2, 0, -1.1, 0, h, h); q(1.1, 0, 2, 0, h, h);
    for (let i = 0; i < 12; i++) { const a = Math.PI * (1 - i / 12), b = Math.PI * (1 - (i + 1) / 12); q(Math.cos(a) * 1.1, 1.45 + Math.sin(a) * 1.1, Math.cos(b) * 1.1, 1.45 + Math.sin(b) * 1.1, h, h); }
  };
  const eachEdge = f => { for (let q = 0; q < N; q++) for (let c = 0; c <= N; c++) f(Z.ev[q * (N + 1) + c], MZ.X0 + c * 4, cz(q), 0, 1, [c - 1, q], [c, q], 'v', c, q); for (let q = 0; q <= N; q++) for (let c = 0; c < N; c++) f(Z.eh[q * N + c], cx(c), MZ.Z0 + q * 4, 1, 0, [c, q - 1], [c, q], 'h', c, q); };
  let wallMesh, ceilMesh, archMesh, trim;
  /* the ring of cut stones around an archway, drawn many times */
  { const B = new Build(31), stone = rng(5), pick = () => stone() < .5 ? I.arch[0] : I.arch[1]; for (let i = 0; i < 9; i++) { const a = Math.PI * (i + .5) / 9; B.box(.36, .3, .62, pick(), Math.cos(a) * 1.26, 1.45 + Math.sin(a) * 1.26, 0, 0, 0, a, .05); } for (const g of [-1, 1]) for (let i = 0; i < 3; i++) B.box(i % 2 ? .28 : .36, .46, .62, pick(), g * 1.27, .24 + i * .475, 0, 0, 0, 0, .05); trim = B.geos().solid; }
  Z.buildWalls = () => {
    const Q = new Quads(), C = new Quads(), arches = [], boxes = Z.boxes = Array.from({ length: N * N }, () => []), posts = new Map();
    const reg = b => { const c0 = Math.floor((b.x0 - .5 - MZ.X0) / 4), c1 = Math.floor((b.x1 + .5 - MZ.X0) / 4), q0 = Math.floor((b.z0 - .5 - MZ.Z0) / 4), q1 = Math.floor((b.z1 + .5 - MZ.Z0) / 4); for (let q = q0; q <= q1; q++) for (let c = c0; c <= c1; c++) if (Z.inb(c, q)) boxes[Z.id(c, q)].push(b); };
    eachEdge((s, x, z, ax, az, A, Bc) => {
      const hA = Z.inb(...A) ? ceilH(...A) : 0, hB = Z.inb(...Bc) ? ceilH(...Bc) : 0; if (!s) { if (hA < hB) face(Q, x, z, ax, az, az, ax, hB, false, tintOf(...Bc), hA, 0); else if (hB < hA) face(Q, x, z, ax, az, -az, -ax, hA, false, tintOf(...A), hB, 0); return; } const ent = z > -26.1 && Math.abs(x) < .1 && ax;
      if (hA) face(Q, x, z, ax, az, -az, -ax, hA, s === 2, tintOf(...A)); if (hB || ent) face(Q, x, z, ax, az, az, ax, hB || MZ.H, s === 2, tintOf(...Bc));
      const ti = tintOf(...A) !== '#ffffff' ? tintOf(...A) : tintOf(...Bc), pt = (u, h) => { const X = x + ax * u, W = z + az * u, k = X.toFixed(1) + ',' + W.toFixed(1), o = posts.get(k); posts.set(k, [X, W, Math.max(h, o ? o[2] : 0), o && o[3] !== '#ffffff' ? o[3] : ti]); }; const mh = Math.max(hA, hB); pt(-2, mh); pt(2, mh);
      if (s === 1) reg({ x0: x - (ax ? 2 : T), x1: x + (ax ? 2 : T), z0: z - (az ? 2 : T), z1: z + (az ? 2 : T) });
      else {
        for (const g of [-1, 1]) reg({ x0: ax ? x + Math.min(g * 1.1, g * 2) : x - T, x1: ax ? x + Math.max(g * 1.1, g * 2) : x + T, z0: az ? z + Math.min(g * 1.1, g * 2) : z - T, z1: az ? z + Math.max(g * 1.1, g * 2) : z + T });
        /* the inside of the arch, then a ring of cut stones on both faces */
        const pts = [[-1.1, 0], [-1.1, 1.45]]; for (let i = 1; i <= 12; i++) { const a = Math.PI * (1 - i / 12); pts.push([Math.cos(a) * 1.1, 1.45 + Math.sin(a) * 1.1]); } pts.push([1.1, 0]);
        for (let i = 0; i < pts.length - 1; i++) { const [u0, y0] = pts[i], [u1, y1] = pts[i + 1], l = hyp(u1 - u0, y1 - y0), nu = (y1 - y0) / l, ny = -(u1 - u0) / l, W = (u, y, s) => [x + ax * u + az * s * T, Y + y, z + az * u + ax * s * T], n = [ax * nu, ny, az * nu], a = W(u0, y0, -1), b = W(u1, y1, -1), c = W(u1, y1, 1), d = W(u0, y0, 1); const v = V3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(V3(d[0] - a[0], d[1] - a[1], d[2] - a[2])); v.dot(V3(...n)) > 0 ? Q.q(a, b, c, d, n, ax ? 2 : 0, 1, WS, '#fff4e6') : Q.q(d, c, b, a, n, ax ? 2 : 0, 1, WS, '#fff4e6'); }
        arches.push(new THREE.Matrix4().makeRotationY(ax ? 0 : Math.PI / 2).setPosition(x, Y, z));
      }
    });
    for (const [x, z, h, t] of posts.values()) { Q.box(x, Y, z, .66, h, .66, WS, t); Q.box(x, Y, z, .82, .24, .82, WS, t); Q.box(x, Y + h - .26, z, .84, .26, .84, WS, t); reg({ x0: x - .34, x1: x + .34, z0: z - .34, z1: z + .34 }); }
    for (let q = 0; q < N; q++) for (let c = 0; c < N; c++) { const x = cx(c), z = cz(q), h = Y + ceilH(c, q), r = Z.room[Z.id(c, q)]; if (r < 0 || Z.rooms[r].k !== 'star') C.q([x - 2, h, z - 2], [x + 2, h, z - 2], [x + 2, h, z + 2], [x - 2, h, z + 2], [0, -1, 0], 0, 2, 1 / 3.4, tintOf(c, q)); }
    for (const m of [wallMesh, ceilMesh]) if (m) { Z.maze.remove(m); m.geometry.dispose(); } if (archMesh) { Z.maze.remove(archMesh); archMesh.dispose(); }
    archMesh = new THREE.InstancedMesh(trim, M.under, arches.length); arches.forEach((m, i) => archMesh.setMatrixAt(i, m)); archMesh.frustumCulled = false;
    Z.maze.add(wallMesh = Q.mesh(mats.wall), ceilMesh = C.mesh(mats.ceil), archMesh);
  };
  Z.buildWalls();

  /* floor and ceiling */
  {
    const F = new Quads();
    for (let q = 0; q < N; q++) for (let c = 0; c < N; c++) {
      const x = cx(c), z = cz(q), t = tintOf(c, q);
      F.q([x - 2, Y, z + 2], [x + 2, Y, z + 2], [x + 2, Y, z - 2], [x - 2, Y, z - 2], [0, 1, 0], 0, 2, 1 / 4.2, t);
    }
    Z.maze.add(F.mesh(mats.floor));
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
    const b = new Build(8); for (let i = 0; i < 6; i++) { const z = -4.5 - i * 3.6, y = stairY(z); b.box(3.1, .22, .26, BM[0], 0, y + 2.9, z, .55); for (const s of [-1, 1]) b.box(.2, 3, .24, BM[1], s * 1.42, y + 1.4, z); }
    for (const s of [-1, 1]) b.cyl(.045, .045, 24.6, '#a9764f', s * 1.32, stairY(-13.5) + .95, -13.5, Math.PI / 2 - Math.atan2(13, 21), 0, 0, 8);
    Z.shaft.add(b.mesh(true));
  }

  /* lamps */
  const near = new Set(); for (const k of Z.homePath) near.add(k);
  Z.lamps = [];
  const wallSpots = (c, q) => { const o = []; for (let d = 0; d < 4; d++) if (Z.get(c, q, d) === 1) o.push({ x: cx(c) + Z.D[d][0] * (2 - T), z: cz(q) + Z.D[d][1] * (2 - T), nx: -Z.D[d][0], nz: -Z.D[d][1], c, q, d }); return o; };
  Z.wallSpots = wallSpots;
  const order = R.shuffle([...Array(N * N).keys()]).sort((a, b) => near.has(b) - near.has(a));
  for (const k of order) { const c = k % N, q = k / N | 0, rm = Z.room[k]; if (rm >= 0) continue; if (Z.lamps.some(l => hyp(l.c - c, l.q - q) < (near.has(k) && near.has(l.k) ? 1.9 : 2.2))) continue; const s = wallSpots(c, q); if (!s.length) continue; const w = R.pick(s); Z.lamps.push({ ...w, k, id: 'l' + k, y: Y + 2.05, lit: near.has(k) || R() < .2 }); }
  for (const r of Z.rooms) if (['home', 'library', 'hall', 'quarry', 'farm', 'doors'].includes(r.k)) { const o = []; for (let j = 0; j < r.h; j++) for (let i = 0; i < r.w; i++) o.push(...wallSpots(r.c + i, r.r + j)); R.shuffle(o); const p = []; for (const w of o) if (p.length < (r.k === 'home' || r.k === 'hall' ? 6 : r.k === 'doors' ? 2 : 3) && !p.some(a => hyp(a.x - w.x, a.z - w.z) < 5)) p.push(w); for (const w of p) Z.lamps.push({ ...w, k: Z.id(w.c, w.q), id: 'r' + Z.id(w.c, w.q) + w.d, y: Y + 2.4, lit: true, room: r.k }); }
  for (const [z, s] of [[-6.6, -1], [-13.6, 1], [-20.6, -1]]) Z.lamps.push({ x: s * 1.5, z, nx: -s, nz: 0, y: stairY(z) + 1.95, id: 'st' + z, k: -1, lit: true, stair: true });
  {
    const HA = lin(I.lamp).multiplyScalar(.55).toArray(), b = new Build(17); b.box(.16, .34, .05, '#5b4038', 0, 0, .03).box(.05, .05, .24, '#6b4a3e', 0, .13, .14).cyl(.02, .02, .1, '#6b4a3e', 0, .08, .25).cone(.15, .11, '#5b4038', 0, .04, .25, 0, .4, 0, 6).cyl(.11, .08, .04, '#5b4038', 0, -.27, .25, 0, .4, 0, 6); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .4; b.cyl(.008, .008, .26, '#5b4038', Math.sin(a) * .105, -.13, .25 + Math.cos(a) * .105, 0, 0, 0, 4); }
    const g = new Build(18); g.jit = 0; g.cyl(.095, .075, .24, '#ffffff', 0, -.13, .25, 0, .4, 0, 6); const body = b.geos().solid, gl = g.geos().solid, n = Z.lamps.length;
    Z.lampBody = new THREE.InstancedMesh(body, M.under, n); Z.lampGlass = new THREE.InstancedMesh(gl, new THREE.MeshBasicMaterial({}), n); Z.lampBody.frustumCulled = Z.lampGlass.frustumCulled = false; const m = new THREE.Matrix4();
    const hp = new THREE.BufferGeometry(); hp.setAttribute('position', new THREE.Float32BufferAttribute(Z.lamps.flatMap(l => [l.x + l.nx * .26, l.y - .13, l.z + l.nz * .26]), 3)); hp.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    Z.lampHalo = new THREE.Points(hp, new THREE.PointsMaterial({ map: M.haloTex, size: 2.1, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); Z.lampHalo.frustumCulled = false;
    Z.lampLook = () => { Z.lamps.forEach((l, i) => { m.makeRotationY(Math.atan2(l.nx, l.nz)).setPosition(l.x, l.y, l.z); if (l.gone) m.makeScale(0, 0, 0); Z.lampBody.setMatrixAt(i, m); Z.lampGlass.setMatrixAt(i, m); Z.lampGlass.setColorAt(i, new THREE.Color().setRGB(...(l.lit ? I.glass : [.32, .25, .3]))); hp.attributes.color.setXYZ(i, ...(l.lit && !l.gone ? HA : [.02, .015, .03])); }); Z.lampBody.instanceMatrix.needsUpdate = Z.lampGlass.instanceMatrix.needsUpdate = Z.lampGlass.instanceColor.needsUpdate = hp.attributes.color.needsUpdate = true; }; Z.lampLook();
    sc.add(Z.lampBody, Z.lampGlass, Z.lampHalo);
  }

  /* ---- decoration: beams, vines, nooks, rooms ---- */
  const B = new Build(77), src = Z.src = [], picks = Z.picks = [], solids = Z.solids = []; Z.chests = []; Z.basins = [];
  const glowcap = (x, z, s, hue) => { const [, b, dk] = I.caps[hue ? 1 : 0]; B.at(x, Y, z, R() * 6, s); B.lathe([[.1, 0], [.07, .3], [.06, .62], [.09, .8]], '#f0e2d4', 0, 0, 0, 10); B.glow().add(new THREE.SphereGeometry(.34, 16, 8, 0, TAU, 0, Math.PI / 2), dk, 0, .74, 0, 0, 0, 0, 1, .8, 1, (v, c) => c.lerp(lin(b), clamp(1 - v.y / .34, 0, 1) * .55)); for (let i = 0; i < 6; i++) { const t = i * 1.1 + 1, f = .5 + (i % 3) * .3; B.sph(.035, b, Math.cos(t) * .34 * Math.sin(f), .74 + .272 * Math.cos(f), Math.sin(t) * .34 * Math.sin(f), 1, .6, 1, 0, 0, 0, 7); } B.glow(false).cyl(.33, .1, .05, '#e9d6cc', 0, .73, 0, 0, 0, 0, 14); B.at(0, 0, 0); };
  Z.vine = (b, x, y, z, l, r) => { for (let k = 0; k < l * 18; k++) b.leaf(.12, .15, r() < .5 ? I.vine[0] : I.vine[1], x + r.range(-.06, .06), y - k * .055, z + r.range(-.06, .06), r() * .9, r() * 6, r.range(-1.3, 1.3)); };
  for (let q = 0; q < N; q++) for (let c = 0; c < N; c++) {
    const k = Z.id(c, q); if (Z.room[k] >= 0) continue; const x = cx(c), z = cz(q), o = [0, 1, 2, 3].map(d => Z.get(c, q, d) !== 1), n = o.filter(Boolean).length;
    if ((o[0] && o[2] && !o[1] && !o[3] || o[1] && o[3] && !o[0] && !o[2]) && R() < .8) { const v = o[0]; B.at(x, Y, z, v ? 0 : Math.PI / 2); B.box(3.6, .24, .3, BM[0], 0, MZ.H - .12, 0); for (const s of [-1, 1]) { B.box(.22, MZ.H - .2, .26, BM[1], s * 1.64, (MZ.H - .2) / 2, 0); B.box(.75, .14, .18, BM[1], s * 1.34, MZ.H - .48, 0, 0, 0, s * -.78); } B.at(0, 0, 0); }
    if (R() < .4) { const s = R.pick([-1, 1]), t = R.pick([-1, 1]); for (let i = 0; i < 3; i++) Z.vine(B, x + s * 1.66, Y + MZ.H, z + t * R.range(.4, 1.6), R.range(.3, 1.1), R); }
    const w = wallSpots(c, q); if (I.extra && R() < .5) worldTrim(I.extra, B, x, z, w, R, src);
    if (n === 1 && w.length) {
      const f = w.find(s => o[(s.d + 2) % 4]) || w[0], kind = Z.chests.length < 9 && k !== Z.start && !near.has(k) && R() < .4 ? 'chest' : R.pick(['bench', 'pots', 'glow', 'crystal']); B.at(f.x + f.nx * .45, Y, f.z + f.nz * .45, Math.atan2(f.nx, f.nz));
      if (kind === 'chest') { B.at(0, 0, 0); const X = f.x + f.nx * .55, Q = f.z + f.nz * .55; Z.chests.push({ id: 'c' + k, x: X, y: Y, z: Q, r: Math.atan2(f.nx, f.nz) }); solids.push({ x: X, z: Q, rad: .5 }); for (const u of [-.95, .95]) { B.at(X + f.nz * u, Y, Q + f.nx * u, R() * 6); B.lathe([[0, 0], [.17, 0], [.27, .19], [.24, .4], [.15, .48], [.18, .55], [0, .45]], u > 0 ? '#c97b58' : '#7ea3a0', 0, 0, 0); } B.at(0, 0, 0); src.push({ x: X + f.nx * .5, z: Q + f.nz * .5, y: .9, r: 5, i: .4, c: '#ffd98a' }); }
      else if (kind === 'bench') { B.box(1.5, .1, .5, '#b07d54', 0, .46, 0); for (const s of [-1, 1]) B.box(.12, .42, .44, BM[0], s * .58, .21, 0); B.box(.42, .3, .14, '#e07a86', -.45, .66, -.1, -.25, 0, 0, .06).box(.42, .3, .14, '#f3c86a', .1, .66, -.1, -.25, .2, 0, .06); B.at(0, 0, 0); solids.push({ x: f.x + f.nx * .45, z: f.z + f.nz * .45, rad: .5 }); Z.seats = (Z.seats || []).concat({ x: f.x + f.nx * .5, z: f.z + f.nz * .5, yaw: Math.atan2(-f.nx, -f.nz), y: .46 }); }
      else if (kind === 'pots') { for (const [px, s, col] of [[-.7, 1, '#c97b58'], [0, .72, '#7ea3a0'], [.6, .9, '#d8a05c']]) { B.lathe([[0, 0], [.2 * s, 0], [.32 * s, .22 * s], [.28 * s, .46 * s], [.17 * s, .56 * s], [.21 * s, .64 * s], [.15 * s, .62 * s], [0, .5 * s]], col, px, 0, 0); } for (let i = 0; i < 9; i++) B.leaf(.13, .5, i % 2 ? '#6d9447' : '#8fb35a', -.7, .55, 0, .5, i * .7, 0); B.at(0, 0, 0); solids.push({ x: f.x + f.nx * .45, z: f.z + f.nz * .45, rad: .6 }); }
      else { B.at(0, 0, 0); for (let i = 0; i < 5; i++) { const a = (i - 2) * .42, X = f.x + f.nx * R.range(.3, .8) + f.nz * a * 1.6, W = f.z + f.nz * R.range(.3, .8) + f.nx * a * 1.6; if (kind === 'glow') { glowcap(X, W, R.range(.5, 1.05), R() < .3); } else crystals(B, X, Y, W, R.range(.35, .7), R); } src.push({ x: f.x + f.nx * .7, z: f.z + f.nz * .7, y: .8, r: 6, i: .55, c: kind === 'glow' ? I.caps[0][0] : '#c3a2ff' }); picks.push({ id: 'g' + k, kind: kind === 'glow' ? 'glowcap' : 'crystal', x: f.x + f.nx * 1.15, y: Y, z: f.z + f.nz * 1.15, r: R() * 6, s: 1 }); }
    } else if (w.length && R() < .3) { const f = R.pick(w), u = R.pick([-1.1, 1.1]), X = f.x + f.nx * .3 + f.nz * u, W = f.z + f.nz * .3 + f.nx * u; if (R() < .55) { glowcap(X, W, R.range(.35, .6), R() < .35); glowcap(X + f.nz * .3, W + f.nx * .3, R.range(.25, .4), false); src.push({ x: X + f.nx * .3, z: W + f.nz * .3, y: .4, r: 4, i: .3, c: I.caps[0][0] }); } else { B.at(X, Y, W, R() * 6).rock(.24, '#bfa794', 0, .1, 0).rock(.15, '#a9927f', .28, .06, .1).at(0, 0, 0); for (let i = 0; i < 6; i++) B.leaf(.12, .3, '#7fa24e', X + R.range(-.1, .1), Y, W + R.range(-.1, .1), .5, R() * 6, 0); } }
  }
  /* never fewer than six treasure chests, wherever the dead ends fell */
  for (const k of R.shuffle([...Array(N * N).keys()])) { if (Z.chests.length >= 6) break; if (Z.room[k] >= 0 || near.has(k) || Z.plaza[k]) continue; const w = wallSpots(k % N, k / N | 0).filter(f => !solids.some(s => hyp(s.x - f.x, s.z - f.z) < 1.6) && !Z.lamps.some(l => hyp(l.x - f.x, l.z - f.z) < .3)); if (!w.length || Z.chests.some(c => hyp(c.x - w[0].x, c.z - w[0].z) < 14)) continue; const f = w[0], X = f.x + f.nx * .5, Q = f.z + f.nz * .5; Z.chests.push({ id: 'c' + k, x: X, y: Y, z: Q, r: Math.atan2(f.nx, f.nz) }); solids.push({ x: X, z: Q, rad: .5 }); src.push({ x: X + f.nx * .5, z: Q + f.nz * .5, y: .9, r: 5, i: .4, c: '#ffd98a' }); }
  const roomBy = Z.roomBy = {}; for (const r of Z.rooms) roomBy[r.k] = r;
  const slots = r => { const o = []; for (let j = 0; j < r.h; j++) for (let i = 0; i < r.w; i++) o.push(...wallSpots(r.c + i, r.r + j)); return o; }; Z.slots = slots;
  const doorClear = (r, x, z, d = 2.1) => { for (let j = 0; j < r.h; j++) for (let i = 0; i < r.w; i++) for (let k = 0; k < 4; k++) if (Z.get(r.c + i, r.r + j, k) !== 1 && Z.room[Z.id(r.c + i + Z.D[k][0], r.r + j + Z.D[k][1])] !== r.i) { if (hyp(cx(r.c + i) + Z.D[k][0] * 2 - x, cz(r.r + j) + Z.D[k][1] * 2 - z) < d) return false; } return true; }; Z.doorClear = doorClear;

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
    src.push({ x: r.x - W * .55, z: r.z - D * .3, y: 1.4, r: 9, i: .85, c: I.caps[0][0] }, { x: r.x + W * .55, z: r.z + D * .3, y: 1.4, r: 9, i: .75, c: I.caps[0][0] }, { x: r.x, z: r.z, y: 1.4, r: 8, i: .45, c: I.caps[1][0] }); for (let i = 0; i < 6; i++) picks.push({ id: 'gl' + i, kind: 'glowcap', x: r.x + R.range(-2.4, 2.4), y: Y, z: r.z + R.range(-1.6, 1.6), r: 0, s: 1 });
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
  { const r = roomBy.home; B.at(r.x, Y, r.z); for (const o of [-5.4, -1.8, 1.8, 5.4]) B.box(r.w * 4 - .5, .3, .34, BM[0], 0, r.y - .15, o); B.box(.34, .3, r.h * 4 - .5, BM[1], 0, r.y - .42, 0); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { Z.vine(B, s * (r.w * 2 - 1) + R.range(-.7, .7), r.y - .3, s * (r.h * 2 - .6) + R.range(-.3, .1), R.range(.3, 1.3), R); } B.at(0, 0, 0); }
  newRooms(Z, B, R, { I, Y, BM, T, src, picks, solids, slots, doorClear, glowcap, cx, cz });
  /* everything above is one long list of triangles; cut into blocks so that only what is near is drawn */
  Z.chunks = []; for (const [t, mt] of [[B.s, M.under], [B.g, M.under.glow]]) { const by = new Map(); for (let i = 0; i < t[0].length; i += 9) { const k = Math.floor(t[0][i] / 20) + ',' + Math.floor(t[0][i + 2] / 20); let o = by.get(k); if (!o) by.set(k, o = [[], [], []]); for (let e = 0; e < 3; e++) for (let j = 0; j < 9; j++) o[e].push(t[e][i + j]); } for (const o of by.values()) { const m = new THREE.Mesh(Build.geo(o), mt); Z.maze.add(m); Z.chunks.push(m); } }
  Z.cull = (x, z) => { for (const m of Z.chunks) { const s = m.geometry.boundingSphere; m.visible = hyp(s.center.x - x, s.center.z - z) - s.radius < 46; } };

  sc.add(new THREE.HemisphereLight(...I.hemi)); sc.fog = new THREE.FogExp2(I.fog, .015);
  Z.pts = [0, 1, 2, 3].map(() => { const p = new THREE.PointLight(I.lamp, 0, 9, 1.7); sc.add(p); return p; });

  /* ---- light map ---- */
  const lx0 = MZ.X0 - 3, lz0 = MZ.Z0 - 3, W = (N * 4 + 6) * 2, D = (N * 4 + 32) * 2, rgb = new Float32Array(W * D * 3), out = new Uint16Array(W * D * 4), ao = new Float32Array(W * D).fill(1);
  const tex = new THREE.DataTexture(out, W, D, THREE.RGBAFormat, THREE.HalfFloatType); tex.minFilter = tex.magFilter = THREE.LinearFilter; U.lm.value = tex; U.lmRect.value.set(lx0, lz0, 1 / (W * .5), 1 / (D * .5));
  const vis = (x0, z0, x1, z1) => {
    const dx = x1 - x0, dz = z1 - z0; let v = 1;
    if (dx) { const a = (x0 - MZ.X0) / 4, b = (x1 - MZ.X0) / 4, s = Math.sign(dx); for (let k = s > 0 ? Math.floor(a) + 1 : Math.ceil(a) - 1; s > 0 ? k < b : k > b; k += s) { if (k < 0 || k > N) return 0; const z = z0 + dz * ((k - a) / (b - a)), q = (z - MZ.Z0) / 4, i = Math.floor(q); if (i < 0 || i >= N) return 0; const e = Z.ev[i * (N + 1) + k]; if (e === 1) return 0; if (e === 2) { v *= smooth(.3, .235, Math.abs(q - i - .5)); if (v < .01) return 0; } } }
    if (dz) { const a = (z0 - MZ.Z0) / 4, b = (z1 - MZ.Z0) / 4, s = Math.sign(dz); for (let k = s > 0 ? Math.floor(a) + 1 : Math.ceil(a) - 1; s > 0 ? k < b : k > b; k += s) { if (k < 0 || k > N) return 0; const x = x0 + dx * ((k - a) / (b - a)), c = (x - MZ.X0) / 4, i = Math.floor(c); if (i < 0 || i >= N) return 0; const e = Z.eh[k * N + i]; if (e === 1) return 0; if (e === 2) { v *= smooth(.3, .235, Math.abs(c - i - .5)); if (v < .01) return 0; } } }
    return v;
  };
  Z.bakeAO = () => { for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) { const x = lx0 + (i + .5) * .5, z = lz0 + (j + .5) * .5, k = Z.cellAt(x, z); let d = 9; if (k >= 0) for (const b of Z.boxes[k]) d = Math.min(d, hyp(Math.max(b.x0 - x, 0, x - b.x1), Math.max(b.z0 - z, 0, z - b.z1))); else if (z > -26) d = 1.5 - Math.abs(x); ao[j * W + i] = .58 + .42 * smooth(-.1, .85, d); } }; Z.bakeAO();
  Z.relight = extra => {
    rgb.fill(0); const all = src.concat(extra || []); Z.lamps.forEach(l => { if (l.lit && !l.gone) all.push({ x: l.x + l.nx * .35, z: l.z + l.nz * .35, r: l.room ? 10 : 8.5, i: l.room ? .62 : .95, c: I.lamp, stair: l.stair }); });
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
    const H = THREE.DataUtils.toHalfFloat, cap = v => v < .6 ? v : .6 + (v - .6) / (1 + (v - .6) * 1.1), A3 = [.15 * I.amb[0], .115 * I.amb[1], .125 * I.amb[2]], pass = new Uint8Array(N * N * 4), st = [-N * 3, 3, N * 3, -3], s3 = [0, 0, 0];
    for (let k = 0; k < N * N; k++) for (let d = 0; d < 4; d++) { const C = k % N + Z.D[d][0], Q = (k / N | 0) + Z.D[d][1]; pass[k * 4 + d] = Z.inb(C, Q) && Z.get(k % N, k / N | 0, d) !== 1 ? 1 : 0; }
    for (let j = 0; j < D; j++) { const Zz = lz0 + (j + .5) * .5; for (let i = 0; i < W; i++) {
      const X = lx0 + (i + .5) * .5, q = (j * W + i) * 4; if (Zz > -25 && Math.abs(X) > 3) continue; const o = (j * W + i) * 3; let r = 0, g = 0, b = 0, w = 0;
      for (let y = -1; y <= 1; y++) { const J = j + y; if (J < 0 || J >= D) continue; for (let x = -1; x <= 1; x++) { const I = i + x; if (I < 0 || I >= W) continue; const p = o + (y * W + x) * 3, f = x && y ? .5 : x || y ? .75 : 1; r += rgb[p] * f; g += rgb[p + 1] * f; b += rgb[p + 2] * f; w += f; } }
      const c = Math.floor((X - MZ.X0) / 4), qq = Math.floor((Zz - MZ.Z0) / 4); s3[0] = .5; s3[1] = .36; s3[2] = .25;
      if (c >= 0 && qq >= 0 && c < N && qq < N) { const k = qq * N + c, u = (X - cx(c)) / 4, v = (Zz - cz(qq)) / 4; let t = 1; s3[0] = a[k * 3]; s3[1] = a[k * 3 + 1]; s3[2] = a[k * 3 + 2]; for (let e = 0; e < 2; e++) { const f = e ? v : u, d = e ? (f > 0 ? 2 : 0) : (f > 0 ? 1 : 3), m = Math.abs(f); if (m > 0 && pass[k * 4 + d]) { const p = k * 3 + st[d]; s3[0] += a[p] * m; s3[1] += a[p + 1] * m; s3[2] += a[p + 2] * m; t += m; } } s3[0] /= t; s3[1] /= t; s3[2] /= t; }
      out[q] = H(cap(r / w + s3[0] * .36 + A3[0])); out[q + 1] = H(cap(g / w + s3[1] * .36 + A3[1])); out[q + 2] = H(cap(b / w + s3[2] * .36 + A3[2])); out[q + 3] = H(ao[j * W + i]);
    } }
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

/* ---- the big rooms: doors to other worlds, a cavern with a lake, a hall to build in, a quarry and a cellar ---- */
function waterMat(a, b) {
  return new THREE.ShaderMaterial({ transparent: true, uniforms: { uT: U.time, uA: { value: lin(a) }, uB: { value: lin(b) } }, vertexShader: 'varying vec3 vP;varying vec2 vQ;void main(){vQ=position.xz;vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}', fragmentShader: `uniform float uT;uniform vec3 uA,uB;varying vec3 vP;varying vec2 vQ;${GLSL_NOISE}void main(){vec2 p=vP.xz*.8;float a=vn(p+vec2(uT*.2,0.)+vn(p*1.7-uT*.16)),b=vn(p*1.3-vec2(0.,uT*.18)+vn(p*2.-uT*.12));float c=pow(1.-abs(a-b),10.);vec3 V=normalize(cameraPosition-vP);float f=pow(1.-V.y,3.),d=length(vQ);vec3 col=mix(uA,uB,smoothstep(.35,1.,d)*.7+a*.25)+uB*c*.55;col=mix(col,uB*1.3,f*.35);gl_FragColor=vec4(col,.93);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }` });
}
function newRooms(Z, B, R, { I, Y, BM, T, src, picks, solids, slots, doorClear, glowcap, cx, cz }) {
  const by = Z.roomBy, light = (x, z, y, r, i, c) => src.push({ x, z, y, r, i, c }), stoneC = I.arch, scale = (h, k) => '#' + lin(h).multiplyScalar(k).getHexString();
  { /* Hall of Doors: one gate for every world */
    const r = by.doors; Z.gates = []; let best = 0, off = 0; for (let t = 0; t < 12; t++) { const o = t / 12 * TAU / 6; let m = 9; for (let i = 0; i < 6; i++) { const a = o + i / 6 * TAU; if (!doorClear(r, r.x + Math.cos(a) * 5, r.z + Math.sin(a) * 5, 2.6)) m--; } if (m > best) { best = m; off = o; } }
    B.at(r.x, Y, r.z); B.cyl(2.5, 2.5, .04, BM[1], 0, .03, 0, 0, 0, 0, 44).cyl(2.2, 2.2, .05, stoneC[0], 0, .032, 0, 0, 0, 0, 44); WORLD_IDS.forEach((id, i) => { const a = off + i / 6 * TAU; B.cone(.3, 1.4, WORLD_COLOR[id], Math.cos(a) * 1.4, .066, Math.sin(a) * 1.4, Math.PI / 2, 0, -a - Math.PI / 2, 3); }); B.glow().sph(.26, '#fff0d0', 0, .16, 0, 1, .5, 1).glow(false); B.at(0, 0, 0);
    WORLD_IDS.forEach((id, i) => { const a = off + i / 6 * TAU, x = r.x + Math.cos(a) * 4.1, z = r.z + Math.sin(a) * 4.1, g = gateMesh(true, WORLD_COLOR[id], .92); g.position.set(x, Y, z); g.rotation.y = Math.atan2(r.x - x, r.z - z); Z.maze.add(g); const t = labelSprite(WORLDS[id].n, .3); t.position.set(x + Math.cos(a) * -.35, Y + 3.35, z + Math.sin(a) * -.35); Z.maze.add(t); Z.gates.push({ id, x, z, y: Y + 1.4 }); for (const s of [-1, 0, 1]) solids.push({ x: x - Math.sin(a) * s * 1.2, z: z + Math.cos(a) * s * 1.2, rad: s ? .5 : .35 }); light(x + Math.cos(a) * -.9, z + Math.sin(a) * -.9, 1.6, 5.5, .5, WORLD_COLOR[id]); });
    light(r.x, r.z, 2, 9, .5, '#ffe0b8');
  }
  { /* the cavern: a lake in the dark, stone teeth, and room enough for a village */
    const r = by.cavern, L = r.w > r.h, rx = L ? 6.8 : 5, rz = L ? 5 : 6.8; Z.pond = { x: r.x, z: r.z, rx, rz };
    const w = new THREE.Mesh(new THREE.CircleGeometry(1, 56).rotateX(-Math.PI / 2), waterMat({ frost: '#0b3a66', dunes: '#0a4a4c', isles: '#06505a', ember: '#5a2410', moon: '#241a66' }[W.id] || '#0a3c44', { frost: '#7fd0ff', dunes: '#5fd8c0', isles: '#6ff0dc', ember: '#ff9a4c', moon: '#b48cff' }[W.id] || '#5fd0c0')); w.scale.set(rx, 1, rz); w.position.set(r.x, Y + .07, r.z); Z.maze.add(w);
    for (let i = 0; i < 46; i++) { const a = i / 46 * TAU, q = R.range(.98, 1.07); B.at(0, 0, 0).rock(R.range(.3, .62), i % 3 ? stoneC[0] : stoneC[1], r.x + Math.cos(a) * rx * q, Y + .06, r.z + Math.sin(a) * rz * q, 1.2, R.range(.5, .9), 1.1, a); }
    const W2 = r.w * 2 - .7, D2 = r.h * 2 - .7; let n = 0; for (let i = 0; i < 260 && n < 42; i++) { const x = r.x + R.range(-W2, W2), z = r.z + R.range(-D2, D2), e = Math.min(W2 - Math.abs(x - r.x), D2 - Math.abs(z - r.z)); if (e > 1.2 && R() < .93 || !doorClear(r, x, z, 2.8) || hyp((x - r.x) / rx, (z - r.z) / rz) < 1.2) continue; const h = R.range(.8, 3.6) * (e < .9 ? 1 : .5); B.at(x, Y, z, R() * 6); B.cone(.22 + h * .13, h, R() < .5 ? stoneC[0] : stoneC[1], 0, h / 2 - .05, 0, R.range(-.06, .06), 0, R.range(-.06, .06), 9).cone(.16 + h * .08, h * .6, stoneC[1], .28, h * .28, .12, .08, 0, -.1, 8); solids.push({ x, z, rad: .25 + h * .1 }); n++; }
    for (let i = 0; i < 80; i++) { const h = R.range(.7, 4) * R.range(.5, 1); B.at(r.x + R.range(-W2, W2), Y + r.y, r.z + R.range(-D2, D2)); B.cone(.14 + h * .1, h, R() < .5 ? stoneC[0] : stoneC[1], 0, -h / 2 + .04, 0, Math.PI, 0, 0, 8); if (h > 2.6) B.cone(.12 + h * .05, h * .5, stoneC[1], .3, -h * .24, .1, Math.PI, 0, 0, 7); }
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + R.range(-.1, .1), x = r.x + Math.cos(a) * (rx + 1.1), z = r.z + Math.sin(a) * (rz + 1.1); if (i % 4 === 0) { glowcap(x, z, R.range(1.6, 2.6), i % 8 === 0); solids.push({ x, z, rad: .35 }); light(x, z, 1.8, 9, .8, I.caps[i % 8 ? 0 : 1][0]); } else { glowcap(x, z, R.range(.5, 1), i % 3 === 0); if (i % 2) picks.push({ id: 'cv' + i, kind: 'glowcap', x: r.x + Math.cos(a) * (rx + 2), y: Y, z: r.z + Math.sin(a) * (rz + 2), r: a, s: 1 }); } }
    /* a short jetty to fish from */ const s = L ? 1 : 0, jx = r.x + (s ? -rx : 0), jz = r.z + (s ? 0 : -rz); Z.pond.jetty = s ? { x0: jx - .8, x1: jx + 3.2, z0: r.z - .75, z1: r.z + .75 } : { x0: r.x - .75, x1: r.x + .75, z0: jz - .8, z1: jz + 3.2 };
    B.at(jx, Y, jz, s ? Math.PI / 2 : 0); for (let i = 0; i < 9; i++) B.box(1.5, .07, .4, i % 2 ? BM[0] : BM[1], 0, .1, -.6 + i * .44, 0, R.range(-.03, .03), 0, .02); for (const a of [-1, 1]) for (const b of [.4, 3]) B.cyl(.07, .08, 1.1, BM[1], a * .74, .3, b, 0, 0, 0, 8); B.glow().sph(.13, '#ffd98a', .74, .98, 3).glow(false); B.at(0, 0, 0);
    light(r.x, r.z, 2.4, 13, .75, { frost: '#8fd8ff', dunes: '#ffdca0', isles: '#8ff4e4', ember: '#ffa860', moon: '#c0a0ff' }[W.id] || '#9fe8dc'); for (const [a, b] of [[-1, -1], [1, 1], [-1, 1], [1, -1]]) light(r.x + a * (W2 - 3), r.z + b * (D2 - 3), 3, 9, .55, I.lamp);
    Z.maze.add(emitter({ n: 160, at: [r.x, Y + 3, r.z], spread: [W2, 3, D2], vel: [.02, .06, .02], life: 11, size: .06, color: I.caps[0][1], alpha: .9, twinkle: true, wobble: .6 }));
  }
  { /* the great hall: an empty floor under hanging lights, for anything you like */
    const r = by.hall, w = r.w * 2, d = r.h * 2; B.at(r.x, Y, r.z); for (let k = 0; k < 2; k++) for (const s of [-1, 1]) { B.box(w * 2 - 2.4 - k * .8, .02, .16, BM[1], 0, .012, s * (d - 1.2 - k * .4), 0, 0, 0, .004).box(.16, .02, d * 2 - 2.4 - k * .8, BM[1], s * (w - 1.2 - k * .4), .012, 0, 0, 0, 0, .004); }
    for (const x of [-6, -2, 2, 6]) { B.box(.42, .5, d * 2 - .5, BM[0], x, r.y - .25, 0); for (const s of [-1, 1]) B.box(.34, .3, 2, BM[1], x, r.y - 1.05, s * (d - .95), s * .85, 0, 0); } B.box(w * 2 - .5, .36, .36, BM[1], 0, r.y - .62, 0);
    for (const x of [-4, 4]) for (const z of [-4, 4]) { B.cyl(.025, .025, 1.5, '#5b4038', x, r.y - 1.2, z, 0, 0, 0, 6).tor(.95, .06, BM[1], x, r.y - 2, z, Math.PI / 2, 0, 0, TAU, 28).cyl(.03, .03, 1.86, BM[1], x, r.y - 2, z, 0, 0, Math.PI / 2, 6).cyl(.03, .03, 1.86, BM[1], x, r.y - 2, z, Math.PI / 2, 0, 0, 6); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; B.cyl(.045, .05, .22, '#fff0da', x + Math.cos(a) * .95, r.y - 1.86, z + Math.sin(a) * .95, 0, 0, 0, 8).glow().sph(.055, I.lamp, x + Math.cos(a) * .95, r.y - 1.68, z + Math.sin(a) * .95, .8, 1.6, .8, 0, 0, 0, 7).glow(false); } light(r.x + x, r.z + z, 4, 11, .72, I.lamp); }
    B.at(0, 0, 0); const cloth = Object.values(WORLD_COLOR); slots(r).forEach((s, i) => { if (!doorClear(r, s.x, s.z, 2.2) || Z.lamps.some(l => hyp(l.x - s.x, l.z - s.z) < .9)) return; B.at(s.x + s.nx * .1, Y, s.z + s.nz * .1, Math.atan2(s.nx, s.nz)); const c = scale(cloth[i % 6], .8); B.cyl(.04, .04, 1.7, '#e6bf62', 0, 6.3, .05, 0, 0, Math.PI / 2, 8).box(1.4, 3, .05, c, 0, 4.78, .05, 0, 0, 0, .02).cone(.7, .7, c, 0, 2.95, .05, Math.PI, Math.PI / 4, 0, 4).box(1.1, .12, .02, '#f6e6c4', 0, 5.9, .09).box(1.1, .12, .02, '#f6e6c4', 0, 3.6, .09); B.tor(.3, .05, '#f6e6c4', 0, 4.8, .09, 0, 0, 0, TAU, 18); B.at(0, 0, 0); });
  }
  { /* the quarry: stone, clay and crystal that comes back */
    const r = by.quarry, W2 = r.w * 2 - .6, D2 = r.h * 2 - .6; for (const s of slots(r)) for (const u of [-1.2, 0, 1.2]) { const x = s.x + s.nz * u, z = s.z + s.nx * u; if (!doorClear(r, x, z, 2.3)) continue; const h = 1 + Math.floor(R() * 4); for (let j = 0; j < h; j++) { const g = R.range(.7, 1.05); B.at(x + s.nx * (.35 + R() * .15), Y + j * .52, z + s.nz * (.35 + R() * .15), Math.atan2(s.nx, s.nz) + R.range(-.08, .08)); B.box(g + .25, .52, g, R() < .5 ? stoneC[0] : stoneC[1], 0, .26, 0, 0, 0, 0, .07); } solids.push({ x: x + s.nx * .4, z: z + s.nz * .4, rad: .6 }); }
    B.at(r.x, Y, r.z, r.w > r.h ? 0 : Math.PI / 2); for (const s of [-1, 1]) B.box(10, .07, .08, '#8b949c', 0, .1, s * .45, 0, 0, 0, .02); for (let i = 0; i < 14; i++) B.box(.2, .06, 1.3, BM[1], -4.7 + i * .72, .04, 0, 0, R.range(-.05, .05), 0, .02); B.box(1.5, .7, 1, BM[0], 1.4, .72, 0, 0, 0, 0, .05).box(1.6, .1, 1.1, '#7d6a68', 1.4, 1.06, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) B.cyl(.2, .2, .08, '#6b5a5c', 1.4 + a * .45, .28, b * .45, Math.PI / 2, 0, 0, 14); for (let i = 0; i < 7; i++) B.rock(.26, i % 2 ? stoneC[0] : stoneC[1], 1.4 + R.range(-.5, .5), 1.14, R.range(-.3, .3)); B.at(0, 0, 0); solids.push({ x: r.x + (r.w > r.h ? 1.4 : 0), z: r.z - (r.w > r.h ? 0 : 1.4), rad: .75 });
    let n = 0; for (let i = 0; i < 200 && n < 19; i++) { const x = r.x + R.range(-W2 + 1.6, W2 - 1.6), z = r.z + R.range(-D2 + 1.6, D2 - 1.6); if (solids.some(s => hyp(s.x - x, s.z - z) < s.rad + .4) || picks.some(p => hyp(p.x - x, p.z - z) < 1.1)) continue; picks.push({ id: 'qu' + n, kind: n < 11 ? 'stone' : n < 15 ? 'clay' : 'crystal', x, y: Y, z, r: R() * 6, s: 1.15 }); n++; }
    light(r.x - W2 / 2, r.z, 2, 9, .7, I.lamp); light(r.x + W2 / 2, r.z, 2, 9, .7, I.lamp);
  }
  { /* the cellar: beds of soft earth where things grow without the sun */
    const r = by.farm, L = r.w > r.h, kinds = ['mushroom', 'potato', 'carrot', 'herb', 'mushroom', 'glowcap']; let n = 0; for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const u = (i - 1) * 4.1, v = s * 2.3, x = r.x + (L ? u : v), z = r.z + (L ? v : u); if (!doorClear(r, x, z, 1.6)) continue; B.at(x, Y, z, L ? 0 : Math.PI / 2); B.box(3, .34, 1.7, '#6b4a36', 0, .15, 0, 0, 0, 0, .06); for (const q of [-1, 1]) B.box(3.16, .4, .12, BM[0], 0, .2, q * .88).box(.12, .4, 1.8, BM[0], q * 1.55, .2, 0); for (let e = 0; e < 26; e++) B.sph(.09, e % 2 ? '#7a5640' : '#5b4030', R.range(-1.4, 1.4), .32, R.range(-.75, .75), 1.3, .5, 1.1, 0, 0, 0, 6);
      for (const [a, b] of [[-1, 0], [0, 0], [1, 0]]) picks.push({ id: 'fa' + n++, kind: kinds[(i * 2 + (s > 0 ? 1 : 0)) % 6], x: x + (L ? a : b), y: Y + .3, z: z + (L ? b : a), r: R() * 6, s: 1.1 }); for (const q of [-1, 0, 1]) solids.push({ x: x + (L ? q : 0), z: z + (L ? 0 : q), rad: .82 });
      B.cyl(.015, .015, 1, '#5b4038', 0, r.y - .5, 0, 0, 0, 0, 5).cone(.34, .22, '#5b4038', 0, r.y - 1.05, 0, 0, 0, 0, 14).glow().sph(.15, '#ffe0b0', 0, r.y - 1.2, 0).glow(false); B.at(0, 0, 0); light(x, z, 1.6, 6, .62, '#ffd2a0'); }
    slots(r).forEach((s, i) => { if (i % 2 || !doorClear(r, s.x, s.z, 2)) return; const x = s.x + s.nx * .5, z = s.z + s.nz * .5; B.at(x, Y, z, R() * 6); B.lathe([[0, 0], [.32, 0], [.4, .3], [.41, .5], [.38, .75], [.33, .95], [0, .95]], BM[0], 0, 0, 0, 18).tor(.385, .02, '#7d6a68', 0, .2, 0, Math.PI / 2).tor(.395, .02, '#7d6a68', 0, .72, 0, Math.PI / 2); B.at(0, 0, 0); solids.push({ x, z, rad: .42 }); });
  }
  /* the small squares: a fountain, a tree in a pot, a fire bowl or a stone fox */
  Z.plazas.forEach(([c, q], i) => {
    const x = cx(c) + 2, z = cz(q) + 2, h = 4.5; B.at(x, Y, z); solids.push({ x, z, rad: [1.05, .75, .7, .6][i % 4] });
    if (i % 4 === 0) { B.cyl(1.05, 1.15, .5, stoneC[0], 0, .25, 0, 0, 0, 0, 20).cyl(.92, .92, .04, '#69c6d8', 0, .5, 0, 0, 0, 0, 20).cyl(.14, .2, 1, stoneC[1], 0, .8, 0, 0, 0, 0, 12).cyl(.45, .16, .16, stoneC[0], 0, 1.3, 0, 0, 0, 0, 16).cyl(.38, .38, .03, '#8fdcea', 0, 1.39, 0, 0, 0, 0, 16).sph(.12, stoneC[0], 0, 1.46, 0); Z.basins.push({ x, z }); Z.maze.add(emitter({ n: 34, at: [x, Y + 1.5, z], spread: [.12, .04, .12], vel: [0, -.5, 0], life: 1.6, size: .05, color: '#d8f6ff', alpha: .9, wobble: .22 })); light(x, z, 1.4, 7, .5, '#a8e8f4'); }
    else if (i % 4 === 1) { B.lathe([[0, 0], [.55, 0], [.75, .5], [.68, .56], [.6, .5], [0, .48]], '#c97b58', 0, 0, 0, 20).cyl(.07, .12, 1.7, '#7a5148', 0, 1.2, 0, 0, 0, .05); for (let k = 0; k < 420; k++) { const a = R() * TAU, u = R() * 2 - 1, d = .55 + .4 * Math.sqrt(R()), s = Math.sqrt(1 - u * u); B.leaf(.2, .26, k % 2 ? I.vine[0] : I.vine[1], Math.cos(a) * s * d * 1.2, 2.3 + u * d * .85, Math.sin(a) * s * d * 1.2, R() * 3, R() * 6, R() * 3); } B.glow(); for (let k = 0; k < 9; k++) { const a = k * 2.4; B.sph(.06, I.lamp, Math.cos(a) * .95, 1.95 + (k % 4) * .24, Math.sin(a) * .95, 1, 1.2, 1, 0, 0, 0, 7); } B.glow(false); light(x, z, 2, 8, .6, I.lamp); }
    else if (i % 4 === 2) { B.cyl(.2, .34, .8, stoneC[1], 0, .4, 0, 0, 0, 0, 10).lathe([[0, .75], [.3, .78], [.62, 1.1], [.56, 1.14], [.3, .95], [0, .92]], stoneC[0], 0, 0, 0, 18); for (const [a, b, s] of [[0, 0, 1], [-.18, .06, .7], [.18, -.05, .75]]) { const f = flame(.7 * s, .9 * s); f.position.set(x + a, Y + .98, z + b); Z.maze.add(f); } light(x, z, 1.6, 10, 1, '#ffa35e'); }
    else { const s = stoneC[0]; B.cyl(.55, .62, .5, stoneC[1], 0, .25, 0, 0, 0, 0, 12).sph(.27, s, 0, .82, -.08, .9, 1.25, 1).sph(.2, s, 0, 1.24, .08, 1.05, .9, 1).sph(.1, s, 0, 1.18, .28, .8, .7, 1.4).sph(.2, s, .22, .66, -.32, .8, .7, 1.8, 0, -.7, 0); for (const e of [-1, 1]) B.cone(.08, .22, s, e * .12, 1.46, .05, -.1, 0, e * -.2, 9).cyl(.055, .06, .4, s, e * .11, .68, .16, 0, 0, 0, 9); B.glow().sph(.05, I.lamp, 0, .98, .22).glow(false); light(x, z, 1.3, 6, .45, I.lamp); }
    B.at(0, 0, 0);
  });
}
/* small signs of the world outside, in corners and along walls */
function worldTrim(k, B, x, z, w, R, src) {
  const Y = MZ.Y, H = MZ.H, s = w.length ? R.pick(w) : null, u = R.range(-1.4, 1.4), px = s ? s.x + s.nz * u : x, pz = s ? s.z + s.nx * u : z, nx = s ? s.nx : 0, nz = s ? s.nz : 0;
  if (k === 'ice') { for (let i = 0; i < 8; i++) { const h = R.range(.2, .9); B.cone(.05 + h * .06, h, i % 2 ? '#dff2ff' : '#a8d8f4', px + nx * .2 + R.range(-.9, .9) * (nz ? 1 : .25), Y + H - h / 2 + .02, pz + nz * .2 + R.range(-.9, .9) * (nx ? 1 : .25), Math.PI, 0, 0, 7); } if (s) B.sph(.7, '#f4f9ff', px + nx * .2, Y, pz + nz * .2, 1.1, .34, 1.1).sph(.4, '#e4eefa', px + nx * .5 + nz * .6, Y, pz + nz * .5 + nx * .6, 1.2, .3, 1.1); }
  else if (k === 'sand') { if (s) { B.sph(.95, '#e8c48a', px, Y - .05, pz, 1, .42, 1).sph(.6, '#f0d29c', px + nx * .5 + nz * .5, Y - .05, pz + nz * .5 + nx * .5, 1.1, .28, 1); B.at(s.x + nx * .03, Y, s.z + nz * .03, Math.atan2(nx, nz)); B.box(3.2, .2, .04, '#2f9a9a', 0, 2.42, 0, 0, 0, 0, .01).box(3.2, .05, .06, '#e6bf62', 0, 2.56, 0, 0, 0, 0, .01).box(3.2, .05, .06, '#e6bf62', 0, 2.28, 0, 0, 0, 0, .01); for (let i = -4; i <= 4; i++) B.box(.1, .1, .05, '#f6e6c4', i * .36, 2.42, .01, 0, 0, Math.PI / 4, .01); B.at(0, 0, 0); } }
  else if (k === 'coral') { if (s) { const c = R.pick(['#ff8f9f', '#ffb86c', '#5fe0d4', '#c89aff']), X = px + nx * .35, Q = pz + nz * .35; for (let i = 0; i < 9; i++) { const a = i * 2.4, t = .25 + (i % 3) * .22, h = R.range(.35, .8); B.cyl(.03, .055, h, c, X + Math.cos(a) * t * h * .5, Y + h * .45, Q + Math.sin(a) * t * h * .5, Math.sin(a) * t, 0, -Math.cos(a) * t, 7).sph(.045, c, X + Math.cos(a) * t * h, Y + h * .92, Q + Math.sin(a) * t * h, 1, 1, 1, 0, 0, 0, 8); } for (let i = 0; i < 3; i++) B.sph(.09, i % 2 ? '#fff0e4' : '#ffd8c4', px + nx * R.range(.5, .9) + nz * R.range(-.6, .6), Y + .03, pz + nz * R.range(.5, .9) + nx * R.range(-.6, .6), 1, .45, .8); } }
  else if (k === 'ember') { if (s) { B.glow(); let X = px, Q = pz; for (let i = 0; i < 6; i++) { const a = Math.atan2(nx, nz) + R.range(-1.1, 1.1), l = R.range(.2, .42), ex = X + Math.sin(a) * l, ez = Q + Math.cos(a) * l; B.box(.05, .02, l * 1.1, i % 2 ? '#ff9a3c' : '#ff6a2c', (X + ex) / 2, Y + .012, (Q + ez) / 2, 0, a, 0, .004); X = ex; Q = ez; } B.glow(false); B.rock(.3, '#5a4a4c', px, Y + .08, pz, 1.2, .8, 1).rock(.18, '#463a3e', px + nz * .5, Y + .06, pz + nx * .5); if (R() < .45) src.push({ x: px + nx * .7, z: pz + nz * .7, y: .4, r: 4.5, i: .4, c: '#ff8a48' }); } }
  else if (k === 'root') { if (s) { const c = ['#6f5c8c', '#5c4a78']; let X = px, y = Y + H, Q = pz, a = R() * 6; for (let i = 0; i < 9; i++) { const t = i / 9, e = [px + nx * (.15 + .5 * Math.sin(t * 3)) + nz * Math.sin(a + t * 4) * .8, Y + H * (1 - (i + 1) / 9), pz + nz * (.15 + .5 * Math.sin(t * 3)) + nx * Math.sin(a + t * 4) * .8], d = V3(e[0] - X, e[1] - y, e[2] - Q), l = d.length(), q = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.normalize())); B.cyl(.1 - t * .05, .115 - t * .05, l * 1.15, c[i % 2], (X + e[0]) / 2, (y + e[1]) / 2, (Q + e[2]) / 2, q.x, q.y, q.z, 8); if (i % 3 === 1) B.glow().sph(.055, i % 2 ? '#9affe0' : '#f0b0ff', e[0] + nx * .12, e[1], e[2] + nz * .12).glow(false); [X, y, Q] = e; } } }
}
