/* Building: where pieces snap, how they stand, what you bump into, and taking things down again.
   Everything you place lives in S.placed as {k, x, y, z, r, h, u}: kind, place, turn, colour, underground or not.
   House pieces sit on a 2 metre grid: tile centres on odd numbers, edges on even ones, storeys 2.6 metres apart. */
const STOREY = 2.6, QT = Math.PI / 2;
const Bd = { cells: [new Map(), new Map()], pools: new Map(), geos: new Map(), special: [], doors: [], spin: [], at: [1e9, 1e9], dirty: true, undo: [], shows: [] };
const KEEP = ['k', 'x', 'y', 'z', 'r', 'h', 'u', 'on', 'fuel', 'crop', 'grow', 'wet', 'second', 'took', 'f', 'txt', 'fr'];
Object.assign(THINGS.pavilion, { deck: [2.25, .2] }); Object.assign(THINGS.trampoline, { deck: [1.35, .44] }); Object.assign(THINGS.mushhouse, { deck: [1.6, .07] });
for (const [k, v] of Object.entries({ hearth: .55, wardrobe: .31, counter: .35, piano: .4, clock: .22, aquarium: .27, painting: .03, torch: .01 })) THINGS[k].back = v;
THINGS.hearth.tall = 3; THINGS.shelf.tall = 1.9; THINGS.lamppost.tall = 2;
/* what goes under a ground floor so it never floats: stone on land, posts in water */
const UNDER = {
  _base: b => { for (let j = 0; j < 4; j++) for (const [x, z, w, d] of [[-.5, .5, 1, 1], [.5, .45, 1, 1.1], [-.42, -.5, 1.16, 1], [.58, -.5, .84, 1]]) b.box(w * .985, .62, d * .985, b.r.pick(BLOCK), x, -.5 - j * .63, z, 0, 0, 0, .05); },
  _posts: b => { for (const x of [-.86, .86]) for (const z of [-.86, .86]) b.cyl(.09, .1, 6, W2, x, -3.1, z, 0, 0, 0, 8); b.box(1.9, .12, .12, W2, 0, -.24, .86).box(1.9, .12, .12, W2, 0, -.24, -.86); },
  _sill: b => { for (let j = 0; j < 4; j++) for (const s of [-1, 1]) b.box(j % 2 ? (s > 0 ? 1.2 : .78) : .99, .62, .34, b.r.pick(BLOCK), s * (j % 2 ? (s > 0 ? .39 : .61) : .5), -.31 - j * .63, 0, 0, 0, 0, .05); },
  _foot: b => { b.box(.5, 2.4, .5, BLOCK[1], 0, -1.2, 0, 0, 0, 0, .05); }
};

/* ---- a coarse grid of what stands where ---- */
const none = [], bkey = (i, j) => (i + 500) * 2000 + j + 500, bAt = (x, z, u) => Bd.cells[u ? 1 : 0].get(bkey(Math.floor(x / 4), Math.floor(z / 4))) || none;
function bAround(x, z, r, u) { const s = new Set(); for (let i = Math.floor((x - r) / 4); i <= Math.floor((x + r) / 4); i++) for (let j = Math.floor((z - r) / 4); j <= Math.floor((z + r) / 4); j++) for (const o of Bd.cells[u ? 1 : 0].get(bkey(i, j)) || none) s.add(o); return s; }
const feet = o => { const T = THINGS[o.k], c = Math.cos(o.r), s = Math.sin(o.r), at = (a, b, r) => [o.x + a * c + b * s, o.z - a * s + b * c, r]; if (T.s) return []; if (T.feet) return T.feet.map(f => at(...f)); if (T.posts === 1) return [at(-.8, 0, .12), at(.8, 0, .12)];
  if (T.posts === 2) return [...Array(8).keys()].flatMap(i => { const a = (i + .5) / 8 * TAU, m = (i + 1) / 8 * TAU, l = [at(Math.sin(a) * 2, Math.cos(a) * 2, .16)]; if (i % 4 !== 3) for (const k of [-.45, 0, .45]) l.push(at(Math.sin(m) * 1.85 + Math.cos(m) * k, Math.cos(m) * 1.85 - Math.sin(m) * k, .2)); return l; });
  if (!T.r) return []; if (T.long) return [-.55, .1, .7].map(b => at(0, b, T.r * .85)); if (['shelf', 'bench', 'fence', 'garden', 'table', 'hearth'].includes(o.k)) return [-.5, 0, .5].map(a => at(a, 0, T.r * .72)); return [[o.x, o.z, T.r]]; };
/* solid boxes, walkable tops and foot circles of one thing */
function shape(o) {
  const T = THINGS[o.k], c = Math.round(Math.cos(o.r)), s = Math.round(Math.sin(o.r)); o.box = []; o.cir = feet(o); o.fc = o.cir; o.top = o.y + (T.tall || 1);
  if (!T.s) return; const at = (a, b) => [o.x + a * c + b * s, o.z - a * s + b * c], bx = (a0, a1, b0, b1, y0, y1, st = .3) => { const [p, q] = at(a0, b0), [m, n] = at(a1, b1); o.box.push({ x0: Math.min(p, m), x1: Math.max(p, m), z0: Math.min(q, n), z1: Math.max(q, n), y0: o.y + y0, y1: o.y + y1, st }); }, ring = l => l.map(a => { const [x, z] = at(a[0], 0); return [x, z, a[1]]; });
  if (T.s === 'edge') { const h = T.low || (T.gab ? .8 : T.up); if (T.gap) { bx(-1, -T.gap, -.16, .16, 0, h); bx(T.gap, 1, -.16, .16, 0, h); o.fc = ring([[-.86, .15], [.86, .15]]); } else { bx(-1, 1, -.16, .16, 0, h); o.fc = ring([[-.75, .28], [-.25, .28], [.25, .28], [.75, .28]]); } }
  else if (T.s === 'corner') { const w = o.k === 'column' ? .26 : .15; bx(-w, w, -w, w, 0, T.up); o.fc = [[o.x, o.z, w]]; }
  else if (T.s === 'tile') { o.walk = () => o.y; bx(-1, 1, -1, 1, -.22, 0, .66); o.half = [1, 1]; }
  else { const n = T.s === 'stair' ? 8 : 4, l = T.s === 'stair' ? 2 : 1, H = T.up, k = l * 2 / n; o.half = c ? [1, l] : [l, 1]; o.walk = (x, z) => o.y + H * clamp((l - ((x - o.x) * s + (z - o.z) * c)) / (2 * l), 0, 1) + (T.s === 'roof' ? .1 : 0);
    for (let i = 0; i < n; i++) { const t = (i + 1) / n * H, b1 = l - i * k; bx(-1, 1, b1 - k, b1, Math.max(0, t - .6), t, .7); if (T.s === 'stair') for (const q of [-1, 1]) bx(q * .96 - .04, q * .96 + .04, b1 - k, b1, Math.max(0, t - .4), t + .85); } if (T.s === 'stair') o.fc = ring([]); }
}
/* the highest thing you could step up on to at this spot */
function builtY(x, z, py, u, up = .66) { let y = -99; for (const o of bAt(x, z, u)) { let h = -99; if (o.walk) { if (Math.abs(x - o.x) <= o.half[0] + .001 && Math.abs(z - o.z) <= o.half[1] + .001) h = o.walk(x, z); } else { const d = THINGS[o.k].deck; if (d && hyp(x - o.x, z - o.z) < d[0]) h = o.y + d[1]; } if (h > y && h <= py + up) y = h; } return y; }
function builtHit(q, r, y, u) {
  for (const o of bAt(q.x, q.z, u)) { for (const b of o.box) if (y < b.y1 - b.st && y + 1.6 > b.y0) inBox(q, b, r); if (y < o.top - .25 && y + 1.5 > o.y) for (const [x, z, R] of o.cir) inCirc(q, x, z, R + r * .7); }
}
function addCells(o, on) { const T = THINGS[o.k]; let e = T.s === 'stair' ? 2.3 : 1.4; for (const [x, z, r] of o.cir) e = Math.max(e, hyp(x - o.x, z - o.z) + r); if (T.deck) e = Math.max(e, T.deck[0]); e += .7; const g = Bd.cells[o.u ? 1 : 0]; for (let i = Math.floor((o.x - e) / 4); i <= Math.floor((o.x + e) / 4); i++) for (let j = Math.floor((o.z - e) / 4); j <= Math.floor((o.z + e) / 4); j++) { const k = bkey(i, j), l = g.get(k); if (on) l ? l.push(o) : g.set(k, [o]); else if (l) { const n = l.indexOf(o); n >= 0 && l.splice(n, 1); } } }

/* ---- drawing: everything of one kind and colour is one instanced mesh, simpler from further away ---- */
function geoOf(key, fn, seed = 1, low = false) { key += low ? '~' : ''; let g = Bd.geos.get(key); if (!g) { const b = new Build(seed); b.low = low; fn(b); Bd.geos.set(key, g = b.geos()); g.set = 1; } return g; }
const seedOf = k => k.length * 5 + 1;
function poolFor(key, u, geo, reach, near, small) { const id = key + (u ? '/u' : '/l'); let p = Bd.pools.get(id); if (!p) Bd.pools.set(id, p = { u, geo, reach, near, small, items: [], ms: [null, null], gs: [null, null], cap: [0, 0] }); return p; }
function poolsOf(o) {
  const T = THINGS[o.k], h = o.h || 0, s = seedOf(o.k), l = [poolFor(o.k + ':' + h, o.u, low => geoOf(o.k + ':' + h, b => T.make(b, h), s, low), o.u ? 48 : T.s || T.big ? 300 : 120, o.u ? 26 : T.big ? 60 : 34)];
  if (o.f) l.push(poolFor(o.f, o.u, low => geoOf(o.f, UNDER[o.f], 3, low), 300, 20)); return l;
}
function drawPools(x, z, force) {
  if (!force && !Bd.dirty && hyp(Bd.at[0] - x, Bd.at[1] - z) < 5) return; Bd.at = [x, z]; Bd.dirty = false;
  for (const p of Bd.pools.values()) { const sets = [[], []]; for (const o of p.items) { const d = hyp(o.x - x, o.z - z); if (d < p.near) sets[0].push(o); else if (d < p.reach) sets[1].push(o); } for (const i of [0, 1]) { const l = sets[i], need = l.length; if (need > p.cap[i]) { const g = p.geo(!!i), sc = p.u ? Z.scene : L.scene; p.cap[i] = Math.max(8, need * 1.6 | 0); for (const [n, geo] of [['ms', g.solid], ['gs', g.glow]]) { if (p[n][i]) { sc.remove(p[n][i]); p[n][i].dispose(); } p[n][i] = null; if (!geo) continue; const mt = p.u ? M.under : M.land, m = p[n][i] = new THREE.InstancedMesh(geo, n === 'gs' ? mt.glow : mt, p.cap[i]); m.frustumCulled = false; if (!p.u && n === 'ms') m.castShadow = m.receiveShadow = true; sc.add(m); } }
    if (p.ms[i]) fillSet([p.ms[i]], l, () => true); if (p.gs[i]) fillSet([p.gs[i]], l, o => THINGS[o.k].use !== 'light' || o.on !== false); } }
  for (const u of [0, 1]) { const l = Bd.special.filter(o => !!o.u === !!u && o.bm && hyp(o.x - x, o.z - z) < 40); let m = Bd['blob' + u]; if (l.length > (m ? m.cap : 0)) { const sc = u ? Z.scene : L.scene; if (m) { sc.remove(m); m.dispose(); } const c = Math.max(32, l.length * 1.6 | 0); m = Bd['blob' + u] = new THREE.InstancedMesh(M.blobGeo, M.blob, c); m.cap = c; m.frustumCulled = false; sc.add(m); } if (m) fillSet([m], l.map(o => ({ m: o.bm })), () => true); }
  for (const o of Bd.special) if (o.fx) o.fx.visible = hyp(o.x - x, o.z - z) < (THINGS[o.k].big ? 260 : 80); for (const o of Bd.doors) if (o.fx) o.fx.visible = hyp(o.x - x, o.z - z) < 80;
}
const partMesh = (o, name) => { const T = THINGS[o.k], h = o.h || 0, g = geoOf(o.k + '.' + name + ':' + h, b => T[name](b, h), 4), m = new THREE.Mesh(g.solid, o.u ? M.under : M.land); m.castShadow = m.receiveShadow = !o.u; return m; };
function textBoard(text, w, h, col = '#4a2c22') { const c = document.createElement('canvas'); c.width = 512; c.height = 512 * h / w | 0; const g = c.getContext('2d'); let f = 96, lines; for (; f > 30; f -= 6) { g.font = `400 ${f}px Caprasimo, Georgia, serif`; lines = ['']; for (const q of text.split(/\s+/)) { const t = (lines[lines.length - 1] + ' ' + q).trim(); if (g.measureText(t).width > 470 && lines[lines.length - 1]) lines.push(q); else lines[lines.length - 1] = t; } if (lines.length * f * 1.1 < c.height && lines.every(l => g.measureText(l).width < 490)) break; } g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach((l, i) => g.fillText(l, 256, c.height / 2 + (i - (lines.length - 1) / 2) * f * 1.1)); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); }

/* moving parts and parts that depend on state */
function fireFx(o) {
  const T = THINGS[o.k], [x, y, z, w, h] = T.fire, g = new THREE.Group(); for (const [a, b, s] of [[0, 0, 1], [-.2, .06, .7], [.2, -.04, .72]]) { const f = flame(w * s * .8, h * s); f.position.set(x + a, y, z + b); g.add(f); }
  g.add(emitter({ n: 16, at: [x, y + .3, z], spread: [.2, .05, .1], vel: [0, .8, 0], life: 1.5, size: .035, color: '#ffb45c', alpha: 1, wobble: .1 })); const H = halo('#ff8a3c', 2.6, .3); H.position.set(x, y + .4, z + .3); g.add(H); g.add(emitter({ n: 12, at: [x, y + .75, z + .05], spread: [.1, .03, .1], vel: [0, .4, 0], life: 2.4, size: .3, grow: 1.5, color: '#fff0e4', alpha: .09, add: false, wobble: .06 })); return g;
}
const cistCap = () => Math.max(1, Bd.special.filter(p => p.k === 'cistern').length) * 24;
function undress(o) { if (!o.fx) return; o.fx.parent && o.fx.parent.remove(o.fx); o.fx.traverse(q => { if (q.geometry && q.userData.own) q.geometry.dispose(); }); o.fx = o.leaf = o.sail = null; }
function dress(o) {
  undress(o); const T = THINGS[o.k], g = new THREE.Group(), own = m => { m.traverse(q => q.userData.own = true); return m; };
  if (T.fire && o.fuel > 0) g.add(fireFx(o)); if (T.flame && o.on !== false) { const [x, y, z, w, h] = T.flame, f = flame(w, h), H = halo('#ff9a4c', w * 4, .3); f.position.set(x, y, z); H.position.set(x, y + h * .4, z); g.add(f, H); }
  if (T.use === 'light') Bd.dirty = true; if (T.use === 'garden' && o.crop) for (const [x, z] of o.k === 'bigbed' ? [[-.72, -.5], [.72, -.5], [-.72, .5], [.72, .5]] : [[0, 0]]) { const m = own(cropMesh(o.crop, o.grow, o.u)); m.position.set(x, o.k === 'bigbed' ? -.02 : 0, z); g.add(m); }
  if (T.use === 'cistern' && S.cist > 0) { const w = own(new THREE.Mesh(new THREE.CircleGeometry(.35, 22).rotateX(-QT), new THREE.MeshBasicMaterial({ color: '#5fb9c9' }))); w.position.y = .3 + .62 * clamp(S.cist / cistCap(), 0, 1); g.add(w); }
  if (T.leaf) { o.leaf = partMesh(o, 'leaf'); o.leaf.position.x = -.53; o.leaf.rotation.y = o.open || 0; g.add(o.leaf); } if (T.sails) { o.sail = partMesh(o, 'sails'); o.sail.position.set(0, 5.1, 1.76); g.add(o.sail); } if (T.seatPart) { o.sail = partMesh(o, 'seatPart'); o.sail.position.y = 2.36; g.add(o.sail); }
  if (T.spray) g.add(emitter({ n: 70, at: [0, 2.06, 0], spread: [.16, .05, .16], vel: [0, -.62, 0], life: 1.9, size: .05, color: '#d8f6ff', alpha: .9, wobble: .3 })); if (T.use === 'sign') { const t = own(textBoard(o.txt || 'Write on me', .84, .36)); t.position.set(0, 1.2, .1); t.rotation.z = .02; g.add(t); } if (T.use === 'way') { const t = labelSprite(o.txt || 'Waystone', .3); t.position.y = 2.35; g.add(t); }
  if (!g.children.length) return; g.position.set(o.x, o.y, o.z); g.rotation.y = o.r; (o.u ? Z.scene : L.scene).add(g); o.fx = g;
}
const listOf = T => T.leaf ? Bd.doors : T.s ? null : Bd.special;
function stand(o) {
  const T = THINGS[o.k]; if (T.s) o.r = Math.round(o.r / QT) * QT; shape(o); addCells(o, true); o.m = new THREE.Matrix4().makeRotationY(o.r).setPosition(o.x, o.y, o.z); for (const p of poolsOf(o)) p.items.push(o); const l = listOf(T); if (l) l.push(o); if (T.sails || T.seatPart) Bd.spin.push(o);
  if (!T.s && T.r) { const s = T.r * 3; o.bm = new THREE.Matrix4().compose(V3(o.x, o.y + .03, o.z), new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), o.r), V3(T.long ? 2 : s, 1, T.long ? 2.9 : s)); } Bd.dirty = true; dress(o); return o;
}
function unstand(o) { const cut = (l, x) => { const i = l.indexOf(x); if (i >= 0) l.splice(i, 1); }; undress(o); addCells(o, false); for (const p of poolsOf(o)) cut(p.items, o); cut(Bd.special, o); cut(Bd.doors, o); cut(Bd.spin, o); Bd.dirty = true; }
const drop = o => { unstand(o); S.placed.splice(S.placed.indexOf(o), 1); };
const packPlaced = () => S.placed.map(o => { const r = {}; for (const k of KEEP) if (o[k] != null && o[k] !== false || k === 'u' || k === 'on' && o.on === false) r[k] = typeof o[k] === 'number' ? Math.round(o[k] * 1000) / 1000 : o[k]; return r; });
/* no grass inside houses */
function mow() { L.mow(S.placed.filter(o => !o.u && (THINGS[o.k].s === 'tile' && o.f || THINGS[o.k].big)).map(o => [o.x, o.z, THINGS[o.k].s ? 1 : o.k === 'windmill' ? 2 : 1.4])); }

/* ---- light underground ---- */
const burning = o => { const T = THINGS[o.k]; return T.light && (T.fire ? o.fuel > 0 : o.on !== false); };
function relight() {
  const ex = []; for (const o of Bd.special) { if (!o.u || !burning(o)) continue; const l = THINGS[o.k].light; ex.push({ x: o.x + Math.sin(o.r) * (l.z || 0), z: o.z + Math.cos(o.r) * (l.z || 0), y: l.y + o.y - MZ.Y, r: l.r, i: l.i, c: l.c, fire: !!(THINGS[o.k].fire || THINGS[o.k].flame) }); }
  const r = Z.roomBy.garden, d = U.dayIn.value, m = Math.max(d.r, d.g, d.b, .01), nt = U.stars.value; ex.push({ x: r.x, z: r.z, y: 3, r: 12.5, i: lerp(1.2, .75, nt), c: '#' + new THREE.Color(d.r / m, d.g / m, d.b / m).lerp(lin('#fff0dc'), .45 * (1 - nt)).getHexString() }); Z.relight(ex); Z.relitAt = G.t;
}

/* ---- the first furniture in a new home ---- */
function furnish() {
  const r = Z.roomBy.home, sl = Z.slots(r).flatMap(s => [{ ...s, u: 0 }]).filter(s => Z.doorClear(r, s.x, s.z, 2.6)), doorD = s => { let m = 9; for (let j = 0; j < r.h; j++) for (let i = 0; i < r.w; i++) for (let d = 0; d < 4; d++) if (Z.get(r.c + i, r.r + j, d) === 2) m = Math.min(m, hyp(Z.cx(r.c + i) + Z.D[d][0] * 2 - s.x, Z.cz(r.r + j) + Z.D[d][1] * 2 - s.z)); return m; };
  sl.sort((a, b) => doorD(b) - doorD(a)); const used = [], out = []; const add = (k, w, off, f = {}) => { let b = null; for (const s of sl) if (!used.some(u => hyp(u.x - s.x, u.z - s.z) < w)) { b = s; break; } b ||= sl[used.length % sl.length]; used.push(b); out.push({ k, x: b.x + b.nx * off, y: MZ.Y, z: b.z + b.nz * off, r: Math.atan2(b.nx, b.nz), h: 0, u: true, ...f }); return b; };
  const h = add('hearth', 0, .55); const sx = h.nz, sz = h.nx; for (const [k, t, o] of [['cistern', 1.75, .55], ['chest', -1.8, .45]]) { const x = h.x + sx * t + h.nx * o, z = h.z + sz * t + h.nz * o; out.push({ k, x, y: MZ.Y, z, r: Math.atan2(h.nx, h.nz), h: 0, u: true }); }
  add('strawbed', 3.4, 1.25); out.push({ k: 'table', x: r.x - h.nx * 1.2 - sx * 2.4, y: MZ.Y, z: r.z - h.nz * 1.2 - sz * 2.4, r: Math.atan2(sx, sz) + QT, h: 0, u: true }, { k: 'rug', x: r.x + h.nx * -.9, y: MZ.Y, z: r.z + h.nz * -.9, r: 0, h: 0, u: true }); const t = out.find(o => o.k === 'table'); out.push({ k: 'chair', x: t.x + sx * .9, y: MZ.Y, z: t.z + sz * .9, r: Math.atan2(-sx, -sz), h: 2, u: true }, { k: 'lantern', x: r.x + h.nx * 3.9 + sx * 4.2, y: MZ.Y, z: r.z + h.nz * 3.9 + sz * 4.2, r: 0, h: 0, u: true, on: true });
  Z.lamps.forEach(l => { if (l.room === 'home' && hyp(l.x - h.x, l.z - h.z) < 1.3) l.gone = true; }); S.gone = Z.lamps.filter(l => l.gone).map(l => l.id); for (const o of out) if (!['hearth', 'cistern', 'chest'].includes(o.k)) { const q = { x: o.x, z: o.z }; mazeHit(q, Math.max(.4, THINGS[o.k].r), true); o.x = q.x; o.z = q.z; } return out;
}

/* ---- where a house piece can go ---- */
const alongX = r => Math.abs(Math.cos(r)) > .5, spanOf = (T, r) => T.s === 'edge' ? alongX(r) ? [1, 0] : [0, 1] : T.s === 'corner' ? [0, 0] : T.s === 'stair' ? alongX(r) ? [1, 2] : [2, 1] : [1, 1], highOf = T => T.s === 'tile' ? .1 : T.low || T.up || 1.3, classOf = T => T.s === 'edge' ? T.gab ? 'gab' : 'edge' : T.s;
/* the ground, or the snow as you have left it */
const topY = (x, z) => Snow.at(x, z) ? Snow.floor(x, z, P.y + 1) : L.h(x, z);
/* the floor under a piece: just above the highest ground it covers */
function groundUnder(T, x, z, r, u) {
  if (u) return { y: MZ.Y + (T.s === 'tile' ? .06 : 0), f: null }; const [a, b] = spanOf(T, r); let hi = -99, lo = 99, w = -99; for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { const X = x + i * a, Q = z + j * b, h = topY(X, Q); hi = Math.max(hi, h); lo = Math.min(lo, h); w = Math.max(w, L.waterY(X, Q)); }
  if (w > hi - .1) return { y: w + .45, f: T.s === 'tile' || T.s === 'stair' ? '_posts' : null, wet: true }; return { y: hi + .06, f: T.s === 'edge' ? '_sill' : T.s === 'corner' ? '_foot' : '_base', steep: hi - lo > 2.4 };
}
/* storeys offered by what already stands next to this spot */
function levelsAt(T, x, z, r, u) {
  const out = [], [a, b] = spanOf(T, r), add = (y, r1) => { if (!out.some(o => Math.abs(o.y - y) < .05 && o.r === r1)) out.push({ y, r: r1 }); };
  for (const o of bAround(x, z, 2.5, u)) { const Q = THINGS[o.k]; if (!Q.s) continue; const [c, d] = spanOf(Q, o.r), ox = a + c - Math.abs(o.x - x), oz = b + d - Math.abs(o.z - z); if (ox < -.05 || oz < -.05) continue; const side = ox > .5 || oz > .5 || !(a + b + c + d > 3.5); if (!side) continue;
    if (T.gab) { if (Q.s === 'roof' && Math.abs(Math.abs((x - o.x) * Math.cos(o.r) - (z - o.z) * Math.sin(o.r)) - 1) < .1 && Math.abs((x - o.x) * Math.sin(o.r) + (z - o.z) * Math.cos(o.r)) < .1) add(o.y, o.r + QT); else if (Q.gab || Q.s === 'edge' && Q.up) add(o.y + (Q.gab ? 0 : Q.up)); continue; }
    if (T.s === 'roof') { if (Q.s === 'roof') { const f = (x - o.x) * -Math.sin(o.r) + (z - o.z) * -Math.cos(o.r), same = Math.cos(o.r - r) > .9, opp = Math.cos(o.r - r) < -.9; if (Math.abs(f) < .5) add(o.y); else if (same) add(o.y + (f > 0 ? 1.3 : -1.3)); else if (opp && f > 0) add(o.y); } else if ((Q.s === 'edge' || Q.s === 'corner') && Q.up) { add(o.y + Q.up); add(o.y + Q.up + 1.3); } else if (Q.s === 'tile' && side) add(o.y); continue; }
    if (Q.s === 'roof') { if (T.s === 'tile') add(o.y + 1.3); continue; } if (!Q.gab) add(o.y); if (Q.up && T.s !== 'stair') add(o.y + Q.up); if (Q.s === 'tile' && T.s !== 'tile' && T.s !== 'stair' && T.up && o.y > (u ? MZ.Y : -99) + 1) { /* a wall that reaches up to an existing floor */ const y = o.y - T.up, g = groundUnder(T, x, z, r, u); if (y > g.y - .7) add(y); } }
  return out;
}
function occupied(T, x, z, y, r, u) {
  const cl = classOf(T), h = highOf(T), [a, b] = spanOf(T, r); for (const o of bAround(x, z, 2.5, u)) { const Q = THINGS[o.k]; if (!Q.s) continue; const qc = classOf(Q), near = Math.abs(o.x - x) < .1 && Math.abs(o.z - z) < .1;
    if (qc === cl && cl !== 'stair') { if (near && (cl === 'tile' || cl === 'roof' ? Math.abs(o.y - y) < 1.2 : y < o.y + highOf(Q) - .1 && y + h > o.y + .1)) return o; continue; }
    if (cl === 'stair' && qc === 'stair') { const [c, d] = spanOf(Q, o.r); if (Math.abs(o.x - x) < a + c - .1 && Math.abs(o.z - z) < b + d - .1 && Math.abs(o.y - y) < 2.5) return o; }
    if (cl === 'tile' && qc === 'stair') { const [c, d] = spanOf(Q, o.r); if (Math.abs(o.x - x) < c && Math.abs(o.z - z) < d && Math.abs(o.y + Q.up - y) < .5) return o; } } return null;
}
/* a reason why not, or null */
function blocked(T, x, z, y, r, u) {
  let [a, b] = spanOf(T, r); a = Math.max(.12, a - .1); b = Math.max(.12, b - .1); const h = highOf(T);
  if (u) {
    const g = Z.roomBy.garden, s = Z.spring; if (hyp(x - g.x, z - g.z) < 5) return 'Leave the lawn to the flowers'; if (hyp(x - s.x, z - s.z) < 3.6) return 'Too close to the pool'; if (hyp(x, z + 27) < 2.2) return 'Keep the stairs clear';
    for (const i of [-1, 1]) for (const j of [-1, 1]) { const X = x + i * a, Q = z + j * b, k = Z.cellAt(X, Q); if (k < 0 || Q > -26.1) return 'Solid rock'; if (y + h > MZ.Y + Z.ceil(X, Q) + .25) return 'No room under the ceiling'; for (const w of Z.boxes[k]) if (x + a > w.x0 && x - a < w.x1 && z + b > w.z0 && z - b < w.z1) return 'A wall is in the way'; }
    if (y < MZ.Y + 2) for (const s of Z.solids) if (hyp(Math.max(0, Math.abs(s.x - x) - a), Math.max(0, Math.abs(s.z - z) - b)) < s.rad) return 'Something is in the way'; return null;
  }
  if (hyp(x, z - 2) < 5.5 || L.gate && hyp(x - L.gate.x, z - L.gate.z) < 3.2) return 'Too close to the cave door'; if (z < 1.5 || landD(x, z) > LAND.R - 3) return 'Too close to the edge'; if (L.lava(x, z)) return 'Much too warm here'; for (const f of L.blocks || none) if (f(x, z)) return 'Something old stands here';
  for (const t of L.near(x, z)) if (t.up !== false && (t.top == null || t.top > y - .2) && y < (t.y ?? y) + 7 && hyp(Math.max(0, Math.abs(t.x - x) - a), Math.max(0, Math.abs(t.z - z) - b)) < t.rad + .1) return t.k ? 'A tree is in the way' : 'A rock is in the way'; return null;
}
const rayBox = (o, d, x0, y0, z0, x1, y1, z1) => { let a = 0, b = 1e9; for (const [p, v, l, h] of [[o.x, d.x, x0, x1], [o.y, d.y, y0, y1], [o.z, d.z, z0, z1]]) { if (Math.abs(v) < 1e-6) { if (p < l || p > h) return null; continue; } let t0 = (l - p) / v, t1 = (h - p) / v; if (t0 > t1) [t0, t1] = [t1, t0]; a = Math.max(a, t0); b = Math.min(b, t1); } return a <= b ? a : null; };
const aim = () => { const c = Math.cos(P.pitch); return [V3(P.x, P.y + (P.eye ?? 1.62) + (P.lift || 0), P.z), V3(-Math.sin(P.yaw) * c, Math.sin(P.pitch), -Math.cos(P.yaw) * c)]; };
/* look at every free spot nearby and take the one you are looking at */
function findSlot(k, turn, u) {
  const T = THINGS[k], [e, d] = aim(), qy = Math.round(P.yaw / QT), q = qy + turn, R = 4, cx = Math.floor(P.x / 2) * 2 + 1, cz = Math.floor(P.z / 2) * 2 + 1, list = []; let best = null, bs = -1e9;
  for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) { const x = cx + i * 2, z = cz + j * 2; if (T.s === 'tile' || T.s === 'roof') list.push([x, z, q * QT]); else if (T.s === 'corner') list.push([x + 1, z + 1, 0]); else if (T.s === 'stair') list.push(q % 2 ? [x + 1, z, q * QT] : [x, z + 1, q * QT]); else list.push([x, z + 1, (turn & 1) * Math.PI], [x + 1, z, QT + (turn & 1) * Math.PI]); }
  for (const [x, z, r0] of list) { const far = hyp(x - P.x, z - P.z); if (far > 8.2) continue; const lv = levelsAt(T, x, z, r0, u), g = groundUnder(T, x, z, r0, u), gab = T.s === 'roof' || T.gab; if (!gab && !lv.some(l => Math.abs(l.y - g.y) < 1.3) && !(g.wet && T.s !== 'tile')) lv.push({ y: g.y, g });
    for (const l of lv) { const r = l.r ?? r0, y = l.y, [a, b] = spanOf(T, r), h = highOf(T); if (y - P.y > 4.6 || P.y - y > 5) continue; if (occupied(T, x, z, y, r, u)) continue; const t = rayBox(e, d, x - Math.max(a, .12), y - (T.s === 'tile' ? .1 : 0), z - Math.max(b, .12), x + Math.max(a, .12), y + h, z + Math.max(b, .12)), vx = x - e.x, vy = y + h / 2 - e.y, vz = z - e.z, vl = hyp(vx, vy, vz) || 1, dot = (vx * d.x + vy * d.y + vz * d.z) / vl; let s = t != null ? 10 - Math.abs(Math.max(t, .1) - 2.6) * .9 - (t < .6 ? 2 : 0) : dot * 7 - vl * .3; if (l.g) s -= .5; s += dot * .8; if (s > bs) { bs = s; best = { x, y, z, r, g: l.g, f: l.g ? l.g.f : null }; } } }
  if (!best) return null; if (!best.g && !u && T.s === 'tile') { const g = groundUnder(T, best.x, best.z, best.r, u); if (best.y - g.y < 1.6) best.f = g.f; } else if (!best.g && !u && T.s !== 'roof' && !T.gab) { const g = groundUnder(T, best.x, best.z, best.r, u); if (best.y - g.y < 1.3 && !g.wet) best.f = g.f; }
  best.why = blocked(T, best.x, best.z, best.y, best.r, u) || (best.g && best.g.steep ? 'Too steep here' : null); return best;
}

/* ---- placing ---- */
let ghost = null, okTint;
const isPlan = k => !!THINGS[k].plan;
function startPlace(k, moving) { closePanel(); stopModes(); if (P.ride) return toast('Step down first.'); G.place = { k, h: moving ? moving.h || 0 : (startPlace.hue || {})[k] || 0, r: moving && !THINGS[k].s ? moving.r - P.yaw : 0, q: 0, moving }; makeGhost(); if (!moving) { G.bar = [k, ...(G.bar || []).filter(x => x !== k)].slice(0, 9); drawBar(); } }
function makeGhost() { if (ghost) ghost.parent && ghost.parent.remove(ghost); const T = THINGS[G.place.k], k = G.place.k + ':' + G.place.h, g = geoOf(k, b => T.make(b, G.place.h), seedOf(G.place.k), isPlan(G.place.k)), t = okTint ||= new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .62, depthWrite: false }); ghost = new THREE.Group(); for (const q of [g.solid, g.glow]) if (q) ghost.add(new THREE.Mesh(q, t)); for (const [n, x, y, z] of [['leaf', -.53, 0, 0], ['sails', 0, 5.1, 1.76], ['seatPart', 0, 2.36, 0]]) if (T[n]) { const m = partMesh({ k: G.place.k, h: G.place.h, u: 1 }, n); m.material = t; m.position.set(x, y, z); ghost.add(m); } }
/* the flat face of a wall you built, near a point */
function builtWall(q, y, u) { let b = null, m = 1.25; for (const o of bAt(q.x, q.z, u)) { const T = THINGS[o.k]; if (T.s !== 'edge' || T.low || T.gab || T.gap || o.y > y + 1 || o.y + T.up < y + 1.2) continue; const ax = alongX(o.r), d = ax ? q.z - o.z : q.x - o.x, al = ax ? q.x - o.x : q.z - o.z; if (Math.abs(al) > 1.05 || Math.abs(d) > m) continue; m = Math.abs(d); const sd = Math.sign(ax ? P.z - o.z : P.x - o.x) || 1; b = { nx: ax ? 0 : sd, nz: ax ? sd : 0, x: ax ? q.x : o.x + sd * .14, z: ax ? o.z + sd * .14 : q.z }; } return b; }
function ceilingAt(x, z, y, u) { let c = u ? MZ.Y + Z.ceil(x, z) : 99; for (const o of bAt(x, z, u)) if (o.walk && Math.abs(x - o.x) <= o.half[0] && Math.abs(z - o.z) <= o.half[1] && THINGS[o.k].s !== 'stair') { const h = o.walk(x, z) - (THINGS[o.k].s === 'roof' ? .2 : .22); if (h > y + 1.9 && h < c) c = h; } if (!u && Snow.at(x, z)) { const h = Snow.ceil(x, z, y + .8, 5); if (h > y + 1.1 && h < y + 5.7) c = Math.min(c, h); } return c < 90 ? c : null; }
/* the lowest thing over your head, when your feet are at y: snow, blocks, floors, roofs and stairs you built, bridges, and the ceilings of the halls */
function overhead(x, z, y) {
  const u = P.zone !== 'land'; let c = P.zone === 'stair' ? stairY(z) + 2.75 : u ? MZ.Y + Z.ceil(x, z) : 99; if (P.zone === 'stair') return c;
  for (const o of bAt(x, z, u)) if (o.walk && Math.abs(x - o.x) <= o.half[0] + .15 && Math.abs(z - o.z) <= o.half[1] + .15) { const h = o.walk(x, z) - .22; if (h > y + 1 && h < c) c = h; }
  for (const o of bAt(x, z, u)) for (const b of o.box) if (b.y0 > y + 1 && b.y0 + .15 < c && x > b.x0 - .3 && x < b.x1 + .3 && z > b.z0 - .3 && z < b.z1 + .3) c = b.y0 + .15; /* the low end of a sloping roof, before it pushes you aside */
  if (u) return c; for (const p of L.plats) if (!p.r || Math.abs(p.x - x) < p.r && Math.abs(p.z - z) < p.r) for (const s of [1.4, 2.1, 2.8]) { const h = p(x, z, y + s) - .25; if (h > y + 1.1 && h < c) c = h; }
  return Snow.on ? Math.min(c, Snow.over(x, z, y)) : c;
}
function updateGhost() {
  const p = G.place, T = THINGS[p.k], u = P.zone !== 'land', sc = u ? Z.scene : L.scene; if (ghost.parent !== sc) { ghost.parent && ghost.parent.remove(ghost); sc.add(ghost); } let why = P.zone === 'stair' ? 'Not on the stairs' : null, s = null;
  if (T.plan) s = planSpot(p, u); else if (T.s) { s = why ? null : findSlot(p.k, p.q, u) || { x: P.x, y: P.y, z: P.z, r: 0, why: 'Look at a wall or a floor to build on' }; if (s && T.s === 'roof' && s.why == null && s.g) s.why = 'A roof needs walls'; }
  if (s) why ||= s.why; else if (!why) { s = freeSpot(p, T, u); why = s.why; } s ||= { x: P.x, y: P.y, z: P.z, r: 0 };
  ghost.position.set(s.x, s.y, s.z); ghost.rotation.y = s.r; okTint.color.set(why ? '#ff8a8a' : '#d8ffd0'); Object.assign(p, { ok: !why, x: s.x, y: s.y, z: s.z, wr: s.r, u, f: s.f || null, set: s.set });
  chips([[G.touch ? '' : 'Click', why || (T.plan ? 'Build it here' : 'Place here'), doPlace], ['R', 'Turn', turnGhost], ...(T.hue ? [['C', 'Colour', hueGhost]] : []), ...(Bd.undo.length ? [['Z', 'Undo', undoPlace]] : []), ['Q', p.moving ? 'Pack it away' : 'Stop', endPlace]]);
}
/* how far ahead the nearest wall is, up to m */
function wallAhead(m, u) { const [fx, fz] = fwd(), y = P.y + 1.2, inn = (x, z, b) => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1; const w = u ? null : Snow.side(m); for (let k = .2; k < m; k += .08) { const x = P.x + fx * k, z = P.z + fz * k; if (w && k >= w.t) return w.t; if (u) { const c = Z.cellAt(x, z); if (c < 0 || Z.boxes[c].some(b => inn(x, z, b))) return k; } for (const o of bAt(x, z, u)) { const T = THINGS[o.k]; if (T.s === 'edge' && !T.low && !T.gap && !T.gab && o.box.some(b => y > b.y0 && y < b.y1 && inn(x, z, b))) return k; } } return null; }
/* furniture and garden things: free on the floor, against a wall, on a ceiling or on water */
function freeSpot(p, T, u) {
  const [fx, fz] = fwd(), d0 = clamp(1.62 / Math.tan(clamp(-P.pitch, .2, 1.3)), 1.1 + T.r, T.big ? 9 : 6), d1 = T.big ? Math.max(d0, 3.2 + T.r) : T.hang ? Math.min(d0, 3.4) : u ? d0 : Math.max(.3, Snow.clear(fx, fz, d0 + T.r) - T.r), wd = T.wall ? wallAhead(T.hang ? 5 : d1 + 1, P.zone !== 'land') : null, d = wd != null && (T.hang || wd < d1) ? Math.max(.2, wd - .16) : d1, q = { x: P.x + fx * d, z: P.z + fz * d }; let r = P.yaw + p.r, y, why = null, wall = false; const rad = T.big ? Math.max(1.2, T.r) : Math.max(.12, T.r * .9);
  if (T.out && u) why = 'This one belongs outside';
  if (T.water) { let k = d; const deep = () => L.waterY(q.x, q.z) > -50 && L.h(q.x, q.z) < L.waterY(q.x, q.z) - .45; for (; k < 9 && !deep(); k += .5) { q.x = P.x + fx * k; q.z = P.z + fz * k; } if (u || !deep()) return { ...q, y: P.y, r, why: why || 'A boat needs water' }; return { ...q, y: L.waterY(q.x, q.z) + .08, r, why: null }; }
  if (u) {
    const k = Z.cellAt(q.x, q.z); if (k < 0) return { ...q, y: MZ.Y, r, why: why || 'Solid rock' }; if (T.wall) { const w = builtWall(q, P.y, u) || Z.wallSpots(k % Z.N, k / Z.N | 0).filter(s => Math.abs((q.x - s.x) * s.nx + (q.z - s.z) * s.nz) < 1.4).sort((a, b) => hyp(a.x - q.x, a.z - q.z) - hyp(b.x - q.x, b.z - q.z))[0]; if (w) { wall = true; r = Math.atan2(w.nx, w.nz); const o = T.back ?? .24; if (w.nx) q.x = w.x + w.nx * o; else q.z = w.z + w.nz * o; } }
    if (!T.ceil && !T.hang) mazeHit(q, wall ? .2 : rad, true); y = Math.max(MZ.Y, builtY(q.x, q.z, P.y + .3, u)); if (y === MZ.Y && Z.roomBy.garden && hyp(q.x - Z.roomBy.garden.x, q.z - Z.roomBy.garden.z) < 4.4) why ||= 'Leave the lawn to the flowers'; const o = Z.pond; if (y === MZ.Y && T.r && hyp((q.x - o.x) / o.rx, (q.z - o.z) / o.rz) < 1) why ||= 'Too wet here'; const a = Z.cellAt(P.x, P.z), k2 = Z.cellAt(q.x, q.z); if (k2 !== a && !Z.roomAt(q.x, q.z) && (Z.path(a, k2) || []).length > 3) why ||= 'Out of reach'; if (T.big && (T.tall || 3) > Z.ceil(q.x, q.z)) why ||= 'No room under the ceiling'; if (T.r) for (const s of Z.solids) if (hyp(s.x - q.x, s.z - q.z) < s.rad + T.r * .6) why ||= 'No room here';
  } else {
    if (T.wall) { const w = builtWall(q, P.y, u) || Snow.side(T.hang ? 5 : d1 + 1); if (w) { wall = true; r = Math.atan2(w.nx, w.nz); const o = T.back ?? .24; if (w.free) { q.x = w.x + w.nx * o; q.z = w.z + w.nz * o; } else if (w.nx) q.x = w.x + w.nx * o; else q.z = w.z + w.nz * o; } }
    const sp = T.big || T.ceil || wall ? null : Snow.spot(5); if (sp) { q.x = sp.x; q.z = sp.z; } const terr = L.h(q.x, q.z); y = sp ? sp.y : landY(q.x, q.z, P.y + .3); const on = y > terr + .03; if (!on) { if (L.waterY(q.x, q.z) > y - .02) why ||= 'Too wet here'; if (L.slope(q.x, q.z) > .8) why ||= 'Too steep here'; if (hyp(q.x, q.z) < 3) why ||= 'Too close to the cave door'; if (L.lava(q.x, q.z)) why ||= 'Much too warm here'; for (const t of L.near(q.x, q.z)) if (t.up !== false && (t.top == null || t.top > y) && hyp(t.x - q.x, t.z - q.z) < t.rad + (T.big ? rad + .3 : T.r)) why ||= t.k ? 'A tree is in the way' : 'No room here'; if (T.big) { const e = rad * .8; y = Math.max(y, topY(q.x + e, q.z), topY(q.x - e, q.z), topY(q.x, q.z + e), topY(q.x, q.z - e)) - .06; } } if (landD(q.x, q.z) > LAND.R - 2) why ||= 'Too close to the edge';
  }
  if (T.hang && !wall) why ||= 'Hang it on a wall'; if (T.hang) y = Math.max(y, P.y - .1); if (T.hang && !u && Snow.at(q.x, q.z)) y = Math.min(y, Snow.ceil(q.x, q.z, P.y + .7, 3) - 2.1); if (T.big && !u && Snow.at(P.x, P.z) && Snow.clear(fx, fz, d) < d - .2) why ||= 'Snow is in the way'; if (T.ceil) { const c = ceilingAt(q.x, q.z, P.y, u); if (c == null) why ||= 'It needs a ceiling to hang from'; else y = c; }
  const me = { k: p.k, x: q.x, z: q.z, r }; if (T.r && !why) { const mine = feet(me); for (const o of bAround(q.x, q.z, 3, u)) { if (o === p.moving || Math.abs(o.y - y) > 1.6 && !(o.y < y && o.top > y + .3)) continue; for (const a of o.cir) for (const b of mine) if (hyp(a[0] - b[0], a[1] - b[1]) < (a[2] + b[2]) * .8) why = 'No room here'; if (!wall) for (const w of o.box) if (y < w.y1 - w.st && y + 1 > w.y0) for (const b of mine) if (hyp(Math.max(w.x0 - b[0], 0, b[0] - w.x1), Math.max(w.z0 - b[1], 0, b[1] - w.z1)) < b[2] * .55) why = 'No room here'; } }
  return { x: q.x, y, z: q.z, r, why };
}
/* a whole building, on the highest ground it covers */
function planSpot(p, u) {
  const T = THINGS[p.k], q = (Math.round(P.yaw / QT) + p.q) % 4, r = q * QT, c = Math.round(Math.cos(r)), s = Math.round(Math.sin(r)), [fx, fz] = fwd(), b = T.bounds ||= (() => { let a = [9, -9, 9, -9]; for (const [, x, , z] of T.plan) a = [Math.min(a[0], x), Math.max(a[1], x), Math.min(a[2], z), Math.max(a[3], z)]; return a; })(), mx = Math.round((b[0] + b[1]) / 2) * 2, mz = Math.round((b[2] + b[3]) / 2) * 2, half = (b[3] - b[2]) + 2.6, tx = P.x + fx * half, tz = P.z + fz * half;
  const x0 = Math.floor((tx - (mx * c + mz * s)) / 2) * 2 + 1, z0 = Math.floor((tz - (-mx * s + mz * c)) / 2) * 2 + 1; let y = -99, lo = 99, wet = 0, why = null; const set = T.plan.map(([k, dx, dy, dz, qr, h]) => ({ k, x: x0 + (dx * c + dz * s) * 2, z: z0 + (-dx * s + dz * c) * 2, dy, r: (qr + q) * QT, h, u })), grounds = set.map(e => { if (e.dy || !THINGS[e.k].s) return null; const g = groundUnder(THINGS[e.k], e.x, e.z, e.r, u); y = Math.max(y, g.y); if (!g.wet) lo = Math.min(lo, g.y); else wet++; return g; });
  if (!u && p.k === 'plan_pier') for (const e of set) for (const o of bAround(e.x, e.z, 1.5, u)) if (THINGS[o.k].s === 'tile' && Math.abs(o.y - y) < 1.4) y = o.y;
  if (!u && lo < 90 && y - lo > 4.2) why = 'Too steep here'; if (wet && p.k !== 'plan_pier' && wet > set.length / 5) why = 'Too wet here';
  set.forEach((e, i) => { const E = THINGS[e.k]; e.y = E.s ? y + e.dy : u ? MZ.Y : landY(e.x, e.z, y + 1); if (grounds[i]) e.f = u ? null : grounds[i].f; if (!why && E.s) why = blocked(E, e.x, e.z, e.y, e.r, u); if (!why && E.s && occupied(E, e.x, e.z, e.y, e.r, u)) why = 'Something you built is in the way'; }); return { x: x0, y, z: z0, r, why, set };
}
const turnGhost = (s = 1) => { const p = G.place; if (!p) return; const d = s === -1 ? -1 : 1; if (THINGS[p.k].s || THINGS[p.k].plan) p.q = (p.q + d + 4) % 4; else p.r += Math.PI / 8 * d; Snd.click(); }, hueGhost = () => { if (G.place && THINGS[G.place.k].hue) { G.place.h = (G.place.h + 1) % 6; (startPlace.hue ||= {})[G.place.k] = G.place.h; makeGhost(); Snd.click(); } };
function doPlace() {
  const p = G.place; if (!p || !p.ok || G.busy) return; const T = THINGS[p.k], made = []; if (!p.moving) { if (!canPay(T.cost)) { shortOf(T.cost); return endPlace(); } pay(T.cost); }
  if (T.plan) for (const e of p.set) { const o = { k: e.k, x: e.x, y: e.y, z: e.z, r: e.r, h: e.h || 0, u: p.u }; if (e.f) o.f = e.f; made.push(o); } else { const o = { ...(p.moving || {}), k: p.k, x: p.x, y: p.y, z: p.z, r: p.wr, h: p.h, u: p.u }; delete o.f; if (p.f) o.f = p.f; if (!p.moving && T.light && !T.fire) o.on = true; made.push(o); }
  for (const o of made) { if (S.free && !p.moving) o.fr = 1; S.placed.push(stand(o)); const Q = THINGS[o.k]; if (Q.s === 'tile') settle(o); if (Q.s === 'stair') for (const f of [...bAround(o.x, o.z, 2.5, o.u)]) if (THINGS[f.k].s === 'tile' && Math.abs(f.y - o.y - STOREY) < .5 && Math.abs(f.x - o.x) < o.half[0] && Math.abs(f.z - o.z) < o.half[1]) { refund(f); drop(f); } }
  Bd.undo.push(made); if (Bd.undo.length > 60) Bd.undo.shift(); Snd.place(); if (T.plan) for (let i = 1; i < 6; i++) setTimeout(() => Snd.place(), i * 90); burst(V3(p.x, p.y + .2, p.z), '#fff0d0', T.plan ? 40 : 10); if (made.some(o => o.u && THINGS[o.k].light)) relight(); if (made.some(o => !o.u && (o.f || THINGS[o.k].big))) mow(); if (made.some(o => !o.u)) fox.f = LG.ok = null;
  if (!p.moving) { did('build'); if (T.s === 'roof' || p.k === 'plan_cottage' || p.k === 'plan_house' || p.k === 'plan_lookout') did('house'); } if (T.use === 'sign' || T.use === 'way') { const o = made[0]; G.place = null; ghost.parent.remove(ghost); hud(true); save(); return openPanel('name', o); }
  if (p.moving || !canPay(T.cost)) { G.place = null; ghost.parent.remove(ghost); if (!p.moving) toast('That used the last of what it needs.', p.k); } hud(true); save();
}
/* furniture already standing where a floor goes is lifted on to it */
function settle(f) { for (const o of [...bAround(f.x, f.z, 1.2, f.u)]) if (!THINGS[o.k].s && !THINGS[o.k].water && !THINGS[o.k].ceil && Math.abs(o.x - f.x) <= 1 && Math.abs(o.z - f.z) <= 1 && o.y < f.y && o.y > f.y - 1.2) { unstand(o); o.y = f.y; stand(o); } if (hyp(P.x - f.x, P.z - f.z) < 2 && P.y < f.y && P.y > f.y - 1.2 && Math.abs(P.x - f.x) <= 1.1 && Math.abs(P.z - f.z) <= 1.1) P.y = f.y; }
const refund = o => { if (o.fr) return; for (const [k, n] of Object.entries(THINGS[o.k].cost)) put(k, n); };
function shortOf(c) { toast('Not enough yet: ' + Object.entries(c).filter(([a, b]) => has(a) < b).map(([a, b]) => `${b - has(a)} more ${RES[a].n.toLowerCase()}`).join(', ')); }
function endPlace() { const p = G.place; if (!p) return; G.place = null; if (ghost && ghost.parent) ghost.parent.remove(ghost); drawBar(); if (p.moving) { refund(p.moving); toast('Packed away. The materials are back in your chest.', p.k); relight(); save(); } }
function pickUp(o) { drop(o); startPlace(o.k, o); if (o.u) relight(); }
function undoPlace() { const l = Bd.undo.pop(); if (!l) return; let n = 0; for (const o of l) if (S.placed.includes(o)) { refund(o); drop(o); n++; } if (!n) return undoPlace(); Snd.pop(); if (l.some(o => o.u && THINGS[o.k].light)) relight(); if (l.some(o => o.f)) mow(); LG.ok = null; toast(n > 1 ? `${n} pieces taken back` : `${THINGS[l[0].k].n} taken back`); hud(true); save(); }

/* ---- taking things down ---- */
let razeBox;
function startRaze() { closePanel(); stopModes(); G.raze = {}; }
function updateRaze() {
  const u = P.zone !== 'land', [e, d] = aim(); let b = null, bt = 7.5; for (const o of bAround(P.x, P.z, 7, u)) { if (P.ride && P.ride.o === o) continue; const T = THINGS[o.k]; let t = 9; if (T.s) { const [a, c] = spanOf(T, o.r), h = highOf(T); t = rayBox(e, d, o.x - Math.max(a, .13), o.y - (T.s === 'tile' ? .25 : 0), o.z - Math.max(c, .13), o.x + Math.max(a, .13), o.y + h, o.z + Math.max(c, .13)) ?? 9; } else { const s = Math.max(.35, T.r || .5), y0 = T.ceil ? o.y - 1 : T.hang ? o.y + 1.1 : o.y, y1 = T.ceil ? o.y : T.hang ? o.y + 2 : o.y + Math.max(.2, T.tall || (T.r ? 1 : .15)); t = rayBox(e, d, o.x - s, y0, o.z - s, o.x + s, y1, o.z + s) ?? 9; } if (t < bt) { bt = t; b = o; } }
  if (!razeBox) razeBox = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: '#ffd0a0' })); const sc = u ? Z.scene : L.scene; if (razeBox.parent !== sc) sc.add(razeBox); razeBox.visible = !!b; G.raze.o = b;
  if (b) { const T = THINGS[b.k], [a, c] = T.s ? spanOf(T, b.r) : [Math.max(.4, T.r), Math.max(.4, T.r)], h = T.s ? highOf(T) : T.tall || 1, y = T.ceil ? b.y - .5 : T.hang ? b.y + 1.55 : b.y + h / 2; razeBox.position.set(b.x, y, b.z); razeBox.scale.set(Math.max(.3, a * 2) + .06, h + .08, Math.max(.3, c * 2) + .06); }
  chips([['E', b ? `Take down: ${THINGS[b.k].n.toLowerCase()}` : 'Look at something you built', doRaze], ...(Bd.undo.length ? [['Z', 'Undo last piece', undoPlace]] : []), ['Q', 'Stop', stopModes]]);
}
function doRaze() { const o = G.raze && G.raze.o; if (!o) return; refund(o); drop(o); G.raze.o = null; G.swing = .7; Snd.chop(); burst(V3(o.x, o.y + .6, o.z), '#e8c69a', 12); if (o.u && THINGS[o.k].light) relight(); if (o.f || THINGS[o.k].big) mow(); LG.ok = null; const c = THINGS[o.k].cost; if (!o.fr) toast(Object.entries(c).map(([k, n]) => `${n} ${RES[k].n.toLowerCase()}`).join(', ') + ' back', Object.keys(c)[0]); hud(true); save(); }

/* ---- opening and closing the maze itself ---- */
let edgeBox;
const CARVE = { open: ['Open an archway', 2], gone: ['Knock the whole wall down', 0], shut: ['Close it with a wall', 1], tall: ['Raise the ceiling', 0] };
function startCarve(mode) { closePanel(); stopModes(); if (P.zone !== 'maze') return toast('Go down into the maze first.'); G.carve = { mode }; }
function updateCarve() {
  const mode = G.carve.mode, k = Z.cellAt(P.x, P.z), c = k % Z.N, q = k / Z.N | 0, [fx, fz] = fwd(), d = Math.abs(fx) > Math.abs(fz) ? fx > 0 ? 1 : 3 : fz > 0 ? 2 : 0, C = c + Z.D[d][0], Q = q + Z.D[d][1]; let why = null; if (!edgeBox) { edgeBox = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: '#fff' })); Z.scene.add(edgeBox); }
  if (mode === 'tall') {
    if (k < 0 || Z.room[k] >= 0) why = 'This hall is tall already'; else if (Z.ceil(P.x, P.z) > 5) why = 'It is as high as it goes'; else if (!S.free && has('stone') < 0) why = null; edgeBox.visible = k >= 0; edgeBox.position.set(Z.cx(c), MZ.Y + 2.8, Z.cz(q)); edgeBox.rotation.y = 0; edgeBox.scale.set(3.4, 5.6, 3.4);
    G.carve.go = why ? null : () => dig(V3(P.x, MZ.Y + 3, P.z), () => { Z.tall.add(k); S.tall = [...Z.tall]; gatherHome('stone', 4); did('carve'); });
  } else {
    const inb = k >= 0 && Z.inb(C, Q), cur = inb ? Z.get(c, q, d) : 1, same = inb && Z.room[k] >= 0 && Z.room[k] === Z.room[Z.id(C, Q)]; if (!inb) why = 'Solid mountain beyond this wall'; else if (same) why = 'This is all one hall'; else if (mode === 'open' && cur === 2 || mode === 'gone' && cur === 0) why = 'It is open already'; else if (mode === 'open' && cur === 0) why = 'It is wide open already'; else if (mode === 'shut' && cur === 1) why = 'There is a wall here'; else if (mode === 'shut' && !canPay({ stone: 3 })) why = 'You need 3 stone'; else if (mode === 'shut') { const st = cur; Z.set(c, q, d, 1); if (!Z.path(Z.id(c, q), Z.id(C, Q))) why = 'That would shut the maze in two'; Z.set(c, q, d, st); }
    if (!why && mode === 'shut') { const x = Z.cx(c) + Z.D[d][0] * 2, z = Z.cz(q) + Z.D[d][1] * 2; for (const o of bAround(x, z, 2, true)) if (Math.abs(o.x - x) < (d % 2 ? .6 : 1.8) && Math.abs(o.z - z) < (d % 2 ? 1.8 : .6)) why = 'Something you built is in the way'; }
    if (!why && mode !== 'shut') { const x = Z.cx(c) + Z.D[d][0] * 2, z = Z.cz(q) + Z.D[d][1] * 2; for (const o of bAround(x, z, 2, true)) if (THINGS[o.k].wall && hyp(o.x - x, o.z - z) < 1.5) why = 'Move the furniture first'; }
    edgeBox.visible = inb; edgeBox.scale.set(3.3, 2.7, .7); edgeBox.position.set(Z.cx(c) + Z.D[d][0] * 2, MZ.Y + 1.4, Z.cz(q) + Z.D[d][1] * 2); edgeBox.rotation.y = d % 2 ? QT : 0;
    G.carve.go = why ? null : () => dig(edgeBox.position.clone().add(V3(-Z.D[d][0] * .4, 0, -Z.D[d][1] * .4)), () => { const st = CARVE[mode][1]; Z.set(c, q, d, st); S.edges[[c, q, d]] = st; if (mode === 'shut') pay({ stone: 3 }); else { gatherHome('stone', mode === 'gone' ? 5 : 3); did('carve'); } Z.lamps.forEach(l => { if (l.d != null && !l.gone && (l.c === c && l.q === q && l.d === d || l.c === C && l.q === Q && l.d === (d + 2) % 4)) { l.gone = true; S.gone.push(l.id); } }); });
  }
  edgeBox.material.color.set(why ? '#ff8a8a' : '#c8ffb8'); chips([['E', why || CARVE[mode][0], () => G.carve.go && G.carve.go()], ['Q', 'Stop', stopModes]]);
}
const gatherHome = (k, n) => { if (S.free) return; put(k, n); toast(`${n} ${RES[k].n.toLowerCase()} for your chest`, k); };
function dig(p, done) { G.held = 'pick'; G.swing = 1; Snd.tick(); G.busy = true; let n = 0; const t = setInterval(() => { n++; G.swing = 1; Snd.tick(); burst(p, '#d9c2a8', 9); if (n < 3) return; clearInterval(t); G.busy = false; done(); Z.buildWalls(); Z.bakeAO(); Z.lampLook(); relight(); Snd.place(); Z.lastCell = -1; hud(true); save(); }, 340); }
function stopModes() { if (G.snow) Snow.stop(); if (G.place) endPlace(); if (G.raze) { G.raze = null; if (razeBox) razeBox.visible = false; } if (G.carve) { G.carve = null; if (edgeBox) edgeBox.visible = false; } if (G.fish) endFish(); chips.k = ''; drawBar(); }

/* ---- fireworks ---- */
function fireworks(o) { const C = ['#ff6f8f', '#ffd36a', '#8fe3ff', '#b7ff9a', '#d9a8ff', '#ffb06a']; for (let i = 0; i < 9; i++) Bd.shows.push({ t: -i * .75, x: o.x, y: o.y + .6, z: o.z, vx: (Math.random() - .5) * 5, vz: (Math.random() - .5) * 5, up: 1.25 + Math.random() * .4, c: C[i % 6], c2: C[(i + 2) % 6], ring: i % 3 === 1 }); toast('Stand back and look up.', 'fireworks'); did('show'); }
function updateShows(dt) {
  for (let i = Bd.shows.length - 1; i >= 0; i--) { const f = Bd.shows[i]; f.t += dt; if (f.t < 0) continue; if (!f.s) { f.s = halo(f.c, 1.4, 1); L.scene.add(f.s); Snd.puff(700, .9, { v: .12, to: 2600 }); }
    if (!f.p) { const k = f.t / f.up; f.s.position.set(f.x + f.vx * f.t, f.y + 34 * (1 - (1 - Math.min(1, k)) ** 2), f.z + f.vz * f.t); if (k < 1) continue; const n = 150, g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), v = f.v = new Float32Array(n * 3), c = new Float32Array(n * 3), A = lin(f.c), B = lin(f.c2); for (let j = 0; j < n; j++) { const u = f.ring ? (Math.random() - .5) * .12 : Math.random() * 2 - 1, t = Math.random() * TAU, s = Math.sqrt(1 - u * u), q = f.ring ? 13 : 9 + Math.random() * 5, K = j % 3 ? A : B; v.set([Math.cos(t) * s * q, u * q, Math.sin(t) * s * q], j * 3); c.set([K.r * 2, K.g * 2, K.b * 2], j * 3); a.set([f.s.position.x, f.s.position.y, f.s.position.z], j * 3); } g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); f.p = new THREE.Points(g, new THREE.PointsMaterial({ map: M.haloTex, size: 1.1, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); f.p.frustumCulled = false; L.scene.add(f.p); f.s.scale.setScalar(26); f.b = 0; Snd.puff(260, 1.1, { v: .3, to: 90, type: 'lowpass', rev: 1 }); Snd.puff(3200, .9, { v: .05, at: .25 }); }
    f.b += dt; const a = f.p.geometry.attributes.position, d = Math.exp(-dt * 1.5); for (let j = 0; j < a.array.length; j += 3) { f.v[j] *= d; f.v[j + 1] = f.v[j + 1] * d - 3.2 * dt; f.v[j + 2] *= d; a.array[j] += f.v[j] * dt; a.array[j + 1] += f.v[j + 1] * dt; a.array[j + 2] += f.v[j + 2] * dt; } a.needsUpdate = true; f.p.material.opacity = smooth(2.4, .9, f.b); f.s.material.opacity = Math.max(0, .5 - f.b * 1.6);
    if (f.b > 2.4) { L.scene.remove(f.s, f.p); f.p.geometry.dispose(); f.p.material.dispose(); f.s.material.dispose(); Bd.shows.splice(i, 1); } }
}

/* ---- things to ride ---- */
function ride(kind, o) { stopModes(); P.sit = null; P.ride = { kind, o, t: 0, yaw: kind === 'boat' ? P.yaw + Math.PI : o.r ?? o.yaw ?? 0, v: 0, w: 0 }; if (kind !== 'deer') { unstand(o); const g = P.ride.g = new THREE.Group(), T = THINGS[o.k], q = geoOf(o.k + ':' + (o.h || 0), b => T.make(b, o.h || 0), seedOf(o.k)); for (const [m, t] of [[q.solid, M.land], [q.glow, M.land.glow]]) if (m) { const e = new THREE.Mesh(m, t); e.castShadow = true; e.receiveShadow = true; g.add(e); } L.scene.add(g); if (kind === 'balloon') { const f = flame(.9, 1.5); f.position.y = 2.35; g.add(f); P.ride.f = f; } } P.x = o.x; P.z = o.z; P.y = o.y; P.vy = 0; Snd.chime(-3); did('ride'); toast({ boat: 'Row wherever the water goes.', balloon: G.touch ? 'Hold Up to rise and Down to sink.' : 'Hold Space to rise, Shift to sink.', deer: 'Hold on. It knows how to run.' }[kind]); document.body.classList.toggle('flying', kind === 'balloon'); placeRide(); }
function placeRide() { const r = P.ride; if (!r) return; if (r.kind === 'deer') { const a = r.o; a.x = P.x; a.z = P.z; a.y = P.y; a.yaw = r.yaw; a.sp = r.v; a.look = 0; return; } r.g.position.set(P.x, P.y + (r.kind === 'boat' ? Math.sin(G.t * 1.6) * .03 : 0), P.z); r.g.rotation.set(0, r.yaw, r.kind === 'boat' ? Math.sin(G.t * 1.1) * .025 : Math.sin(G.t * .7) * .012); }
function getOff(quiet) {
  const r = P.ride; if (!r) return true; let to = null; if (r.kind === 'balloon' && P.y - landY(P.x, P.z, P.y + .2) > 1.4) { if (!quiet) toast('Come down to the ground first.'); if (!quiet) return false; }
  if (r.kind === 'boat') { for (let d = 1.2; d < 6 && !to; d += .5) for (let i = 0; i < 16 && !to; i++) { const a = P.yaw + (i % 2 ? 1 : -1) * Math.ceil(i / 2) / 8 * Math.PI, x = P.x - Math.sin(a) * d, z = P.z - Math.cos(a) * d; if (landY(x, z, P.y + .8) > L.waterY(x, z) - .4 && landY(x, z, P.y + .8) < P.y + 1.6 && L.slope(x, z) < 1.2) to = [x, z]; } to ||= [P.x + Math.cos(P.yaw) * 1.3, P.z - Math.sin(P.yaw) * 1.3]; } else to = [P.x + Math.cos(P.yaw) * 1.5, P.z - Math.sin(P.yaw) * 1.5];
  const o = r.o; P.ride = null; document.body.classList.remove('flying'); if (r.kind === 'deer') { o.tx = null; o.wait = 4; o.hx = P.x; o.hz = P.z; } else { L.scene.remove(r.g); o.x = P.x; o.z = P.z; o.r = r.yaw; o.y = r.kind === 'boat' ? L.waterY(P.x, P.z) > -50 ? L.waterY(P.x, P.z) + .08 : P.y : landY(P.x, P.z, P.y + .4) - .03; stand(o); mow(); }
  [P.x, P.z] = to; P.y = Math.max(landY(P.x, P.z, P.y + 1.2), L.waterY(P.x, P.z) - 1.3); P.vy = 0; P.speed = 0; Snd.place(); save(); return true;
}
/* returns true while the ride is doing the moving */
function moveRide(dt, mx, mz, l) {
  const r = P.ride; if (!r) return false; r.t += dt; const c = Math.cos(P.yaw), s = Math.sin(P.yaw), k = l > 1 ? 1 / l : 1, wx = (mx * c + mz * s) * k, wz = (-mx * s + mz * c) * k, go = l > .05, top = { boat: 6.5, balloon: 8, deer: G.keys.ShiftLeft || G.keys.ShiftRight || G.joyRun ? 11 : 6.5 }[r.kind]; r.v = damp(r.v, go ? top * Math.min(1, l) : 0, r.kind === 'deer' ? 4 : 1.4, dt); if (go) { r.dx = wx; r.dz = wz; } P.speed = r.kind === 'deer' ? r.v * .3 : 0; P.idle = go ? 0 : P.idle + dt;
  if (go) { const f = Math.atan2(r.dx, r.dz); r.yaw += angDiff(r.yaw, f) * Math.min(1, dt * (r.kind === 'deer' ? 7 : 2.2)); } const vx = (r.dx || 0) * r.v * dt, vz = (r.dz || 0) * r.v * dt;
  if (r.kind === 'boat') { const ok = (x, z) => { const w = L.waterY(x, z); return w > -50 && L.h(x, z) < w - .32 && Math.abs(w - L.waterY(P.x, P.z)) < .6 && landD(x, z) < LAND.R; }; if (ok(P.x + vx, P.z + vz)) { P.x += vx; P.z += vz; } else if (ok(P.x + vx, P.z)) P.x += vx; else if (ok(P.x, P.z + vz)) P.z += vz; else r.v *= .5; P.y = L.waterY(P.x, P.z) + .08; if (r.v > 1 && Math.floor(r.t * 1.1) !== r.b) { r.b = Math.floor(r.t * 1.1); Snd.puff(700, .4, { v: .1, to: 1500 }); } }
  else if (r.kind === 'balloon') { const up = (G.keys.Space || G.rise > 0 ? 1 : 0) - (G.keys.ShiftLeft || G.keys.ShiftRight || G.keys.KeyC || G.rise < 0 ? 1 : 0); r.w = damp(r.w, up * 4.5, 1.6, dt); const x = P.x + vx + Math.sin(G.t * .11) * dt * .25, z = P.z + vz, on = P.y < landY(P.x, P.z, P.y + .4) + .1; if (landD(x, z) < LAND.R + 4 && z > -20 && !on) { P.x = x; P.z = z; } P.y += r.w * dt; const g = Math.max(landY(P.x, P.z, P.y + .4), L.waterY(P.x, P.z)); if (P.y < g) { P.y = damp(P.y, g, 8, dt); if (P.y < g - .8) P.y = g - .8; r.w = Math.max(0, r.w); } P.y = Math.min(P.y, 95); r.f.scale.y = .9 + (up > 0 ? .9 : 0) + Math.sin(G.t * 13) * .08; if (up > 0 && Math.floor(r.t * 3) !== r.b) { r.b = Math.floor(r.t * 3); Snd.puff(420, .5, { v: .1, to: 900 }); } }
  else { const ox = P.x, oz = P.z; landStep(P, vx, vz, 1.4); for (const o of L.near(P.x, P.z)) if (o.up !== false && (o.top == null || P.y < o.top - .2)) inCirc(P, o.x, o.z, o.rad + .5); builtHit(P, .5, P.y, false); if (P.z < 4 && Math.abs(P.x) < 3) { P.x = ox; P.z = Math.max(oz, 4); getOff(true); return true; } const w = L.waterY(P.x, P.z), g = Math.max(landY(P.x, P.z, P.y), w - 1); if (g - P.y > 1.2) { P.x = ox; P.z = oz; } else P.y = damp(P.y, g, 14, dt); if (r.v > 2) { const b = Math.floor(r.t * r.v * .55); if (b !== r.b) { r.b = b; Snd.foot('grass'); } } }
  placeRide(); return true;
}

/* ---- every frame ---- */
function updateBuilt(dt) {
  drawPools(P.x, P.z); for (const o of Bd.doors) { if (!o.leaf || !o.fx.visible) continue; const u = P.zone !== 'land', near = (x, y, z, w) => w === !!o.u && Math.abs(y - o.y) < 1.4 && hyp(x - o.x, z - o.z) < 1.75, me = near(P.x, P.y, P.z, u), fx = near(fox.x, fox.y, fox.z, region(fox.x, fox.z) !== 'land'), want = me || fx; if (want && !o.want) { const [x, z] = me ? [P.x, P.z] : [fox.x, fox.z]; o.side = Math.sign((x - o.x) * Math.sin(o.r) + (z - o.z) * Math.cos(o.r)) || 1; Snd.tone(150, .12, { v: .05, to: 230, type: 'triangle' }); } o.want = want; o.open = damp(o.open || 0, want ? 1.75 * o.side : 0, want ? 9 : 5, dt); o.leaf.rotation.y = o.open; }
  for (const o of Bd.spin) if (o.sail && o.fx.visible) { if (o.k === 'windmill') o.sail.rotation.z = G.t * .55; else { const on = P.sit && P.sit.o === o; o.sw = damp(o.sw || .05, on ? .42 : .05, .8, dt); o.sail.rotation.x = Math.sin(G.t * 2) * o.sw; if (on) { const a = o.sail.rotation.x, f = -Math.sin(a) * 1.7; P.x = o.x + Math.sin(o.r) * f; P.z = o.z + Math.cos(o.r) * f; P.sit.y = P.sit.y0 + (1 - Math.cos(a)) * 1.7; } } }
  if (Bd.shows.length) updateShows(dt);
}
