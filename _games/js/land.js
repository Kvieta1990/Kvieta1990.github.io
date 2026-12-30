/* The land outside: ground, sky, water, trees, grass and things to gather, all shaped by the current world, W. */
const LAND = (() => { const st = 520 / 300, n = 576; return { n, st, size: n * st, x0: -n / 2 * st, z0: .8 - 121 * st, cz: 290, R: 300, lakeY: 2, poolY: 4.4, mouthY: 6 }; })();
/* how far out you are: 0 in the middle of the land, LAND.R at the edge of it */
const landD = (x, z) => hyp(x / 1.12, z - LAND.cz);
const nearestOf = (pts, x, z) => pts.reduce((a, p) => hyp(p[0] - x, p[1] - z) < hyp(a[0] - x, a[1] - z) ? p : a);
function polyDist(pts, x, z) {
  let best = 1e9, bt = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1), d = hyp(x - ax - dx * t, z - az - dz * t);
    if (d < best) { best = d; bt = (i + t) / (pts.length - 1); }
  }
  return [best, bt];
}
const smoothPoly = (pts, n) => { const c = new THREE.CatmullRomCurve3(pts.map(p => V3(p[0], 0, p[1]))); return c.getSpacedPoints(n).map(v => [v.x, v.z]); };
/* the same question, asked of many lines very often: segments are kept in a coarse grid */
function polyIndex(polys, reach) {
  const S = 16, g = new Map(), key = (i, j) => (i + 200) * 1000 + j + 200, none = [99, 0, 0];
  polys.forEach((p, k) => { for (let i = 0; i < p.length - 1; i++) { const [ax, az] = p[i], [bx, bz] = p[i + 1]; for (let u = Math.floor((Math.min(ax, bx) - reach) / S); u <= Math.floor((Math.max(ax, bx) + reach) / S); u++) for (let v = Math.floor((Math.min(az, bz) - reach) / S); v <= Math.floor((Math.max(az, bz) + reach) / S); v++) { const q = key(u, v); (g.get(q) || g.set(q, []).get(q)).push([ax, az, bx - ax, bz - az, (bx - ax) ** 2 + (bz - az) ** 2, i, p.length - 1, k]); } } });
  return (x, z) => { const l = g.get(key(Math.floor(x / S), Math.floor(z / S))); if (!l) return none; let b = 1e9, s = null, bt = 0; for (const e of l) { const t = clamp(((x - e[0]) * e[2] + (z - e[1]) * e[3]) / e[4], 0, 1), dx = x - e[0] - e[2] * t, dz = z - e[1] - e[3] * t, d = dx * dx + dz * dz; if (d < b) { b = d; s = e; bt = t; } } return [Math.sqrt(b), (s[5] + bt) / s[6], s[7]]; };
}
/* fill instanced meshes with only the items that pass a test: used to draw what is near and skip the rest */
function fillSet(meshes, items, test) {
  let n = 0; for (const o of items) { if (!test(o)) continue; for (const m of meshes) { m.setMatrixAt(n, o.m); if (o.tint && m.tinted) m.setColorAt(n, o.tint); } n++; }
  for (const m of meshes) { m.count = n; m.visible = n > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
}

function makeLand(seed) {
  const L = { scene: new THREE.Scene(), plats: [], picks: [], trees: [], rocks: [], hash: new Map(), chests: [], glows: [] };
  const N = makeNoise(4242 + WORLD_IDS.indexOf(W.id) * 77), R = rng(seed ^ 991), sc = L.scene, { cz: CZ, R: RAD } = LAND, FX = W.fall;
  const rivers = W.rivers.map(p => smoothPoly(p, Math.max(48, p.length * 9))), river = L.river = rivers[0], paths = W.paths.map(p => smoothPoly(p, p.length * 6));
  const riverAt = L.riverAt = polyIndex(rivers, 13), pathAt = polyIndex(paths, 5);
  const cliffZ = x => (3.5 * Math.sin(x * .05 + .6) + 3 * N(x * .045, 9)) * smooth(6, 26, Math.abs(x));
  const fallZ = L.fallZ = cliffZ(FX), pool = L.pool = { x: FX, z: fallZ + 6.5 };
  const riverY = (t, k) => k ? LAND.lakeY + .02 : lerp(LAND.poolY, LAND.lakeY + .02, smooth(0, .92, t));
  const lakeD = L.lakeD = (x, z) => { let b = 9; for (const [a, c, rx, rz] of W.lakes) { const dx = (x - a) / rx, dz = (z - c) / rz; if (Math.abs(dx) < 2 && Math.abs(dz) < 2) b = Math.min(b, hyp(dx, dz)); } return b < 2 ? b + N(x * .05, z * .05) * .09 : b; };

  /* ---- height field ---- */
  const n = LAND.n, w = n + 1, st = LAND.st, H = new Float32Array(w * w), mask = new Uint8Array(w * w * 4);
  /* islands: above 0 is dry land */
  const isle = L.isle = (x, z) => { if (!W.sea) return 1; let b = -9; for (const [a, c, rx, rz] of W.islands) b = Math.max(b, 1 - hyp((x - a) / rx, (z - c) / rz)); b = Math.max(b, 1 - hyp(x / 150, (z + 90) / 84)); return b + N.fbm(x * .022 + 3, z * .022, 3) * .3; };
  /* the open ground before water, paths and landmarks are cut into it */
  const base = (x, z) => {
    let h = 4.6 + N.fbm(x * .013, z * .013, 3) * W.amp + N(x * .06, z * .06) * .45; const away = smooth(110, 210, hyp(x, z - 60));
    if (away > 0) h += away * W.hilly * N.fbm(x * .0065 + 20, z * .0065 + 7, 3) * 27;
    if (W.dry) { const s = 1 - Math.abs(Math.sin((x * .5 + z * .86) * .043 + N.fbm(x * .008, z * .008, 2) * 5)); h += Math.pow(s, 1.7) * 9.5 * smooth(46, 105, hyp(x, z - 60)) * smooth(1.3, 2, lakeD(x, z)); }
    h = Math.max(2.85, h);
    if (W.sea) { const v = isle(x, z); h = v > 0 ? 2.1 + Math.min(1.6, v * 15) + smooth(.12, .5, v) * (h - 2.2) : Math.max(-4.2, 2.1 + v * 14); }
    else {
      const m = smooth(RAD - 30, RAD + 115, landD(x, z) + N.fbm(x * .02 + 5, z * .02, 3) * 22);
      if (m > 0) { if (W.rim === 'mesa') { const t = smooth(.02, .5, m) * (52 + 30 * N(x * .009, z * .009)) / 13, f = Math.floor(t); h += (f + smooth(.45, .95, t - f)) * 13; } else h += 13 * smooth(0, .3, m) * (.7 + .5 * N(x * .03, z * .03 + 4)) + m * m * (38 + N.ridge(x * .0085 + 3, z * .0085) * 175); }
    }
    for (const [a, c, r, k, top = .23, ramp] of W.hills) { const d = hyp(x - a, z - c); let v = d < r ? k * smooth(r, r * top, d) : 0; if (ramp != null && d < r * 2) { const u = (x - a) * Math.cos(ramp) + (z - c) * Math.sin(ramp), w = Math.abs((z - c) * Math.cos(ramp) - (x - a) * Math.sin(ramp)); if (u > 0 && w < 15) v = Math.max(v, k * clamp(1 - (u - r * top) / (k * 1.8), 0, 1) * smooth(15, 6, w)); } h += v; }
    if (W.cone) { const [a, c, r, k, cr] = W.cone, d = hyp(x - a, z - c); if (d < r) h += k * clamp((r - d + N(x * .1, z * .1) * 2) / (r - cr - 4), 0, 1); } return h;
  };
  const lavas = W.lava.map(([x, z, r], i) => ({ x, z, r, cone: !i && !!W.cone, y: base(x, z) - (!i && W.cone ? 5 : .5) })); L.lavas = lavas;
  L.lava = (x, z) => { for (const o of lavas) if (hyp(x - o.x, z - o.z) < o.r + 2.4) return true; return false; };
  const flats = W.places.filter(p => p.mark).map(p => { p.y = Math.max(3.4, base(p.x, p.z)); return p; });
  const shape = (x, z) => {
    let h = base(x, z);
    for (const p of flats) { const d = hyp(x - p.x, z - p.z); if (d < p.r) h = lerp(h, p.y, smooth(p.r, p.r * .58, d)); }
    for (const o of lavas) { const d = hyp(x - o.x, z - o.z); if (d > o.r + 8) continue; if (o.cone) h -= 9 * smooth(o.r + 2, o.r - 3, d); else { h = lerp(h, o.y + .5, smooth(o.r + 7, o.r + 2, d)); h = lerp(h, o.y - 1.5, smooth(o.r + .8, o.r - 2, d)); } }
    h = lerp(h, 6, smooth(17, 7, hyp(x, z - 5))); h = lerp(h, 6, smooth(5, 3, hyp(x + 9.5, z - 9)));
    const dl = lakeD(x, z); h = lerp(h, LAND.lakeY + .75, smooth(1.55, 1.1, dl));
    const dp = hyp(x - pool.x, z - pool.z); h = lerp(h, LAND.poolY + .75, smooth(16, 9.5, dp));
    const [dr, t, k0] = riverAt(x, z); if (dr < 12) { const ry = riverY(t, k0), out = W.sea ? smooth(1, .9, t) : 1; h = lerp(h, ry + .7, smooth(11, 4, dr) * out); h = Math.min(h, lerp(h, ry - 1, smooth(3.7, 1.3, dr))); }
    h = lerp(h, LAND.poolY - 1.7, smooth(8.6, 4, dp)); h = lerp(h, LAND.lakeY - 3.8, smooth(1.08, .55, dl));
    const k = smooth(1.2, -3.2, z - cliffZ(x)) * (W.sea ? smooth(0, .2, isle(x, z)) : 1);
    if (k > 0) h += k * ((W.sea ? 17 + 30 * smooth(-4, -62, z) + 5 * N.ridge(x * .03, z * .03, 3) : 17) + 6 * N(x * .05, 3) + 2.4 * N(x * .3, z * .3) - 3.4 * Math.exp(-(((x - FX) / 3.2) ** 2))) * smooth(125, 92, Math.abs(x));
    return h;
  };
  for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) { const x = LAND.x0 + i * st, z = LAND.z0 + j * st; H[j * w + i] = Math.abs(x) < 3.6 && z > .5 && z < 4 ? LAND.mouthY : shape(x, z); /* level ground at the cave door, so there is no lip to trip on */ }
  const hAt = L.h = (x, z) => {
    const fx = clamp((x - LAND.x0) / st, 0, n - .001), fz = clamp((z - LAND.z0) / st, 0, n - .001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j;
    const a = H[j * w + i], b = H[(j + 1) * w + i], c = H[(j + 1) * w + i + 1], d = H[j * w + i + 1];
    return u + v < 1 ? a + (d - a) * u + (b - a) * v : c + (b - c) * (1 - u) + (d - c) * (1 - v);
  };
  /* the smooth normal the ground is drawn with */
  const nv = (i, j) => { const g = (a, b) => H[clamp(b, 0, n) * w + clamp(a, 0, n)], a = g(i - 1, j) - g(i + 1, j), b = g(i, j - 1) - g(i, j + 1), l = 1 / hyp(a, 2 * st, b); return [a * l, 2 * st * l, b * l]; };
  L.nAt = (x, z) => { const fx = clamp((x - LAND.x0) / st, 0, n - .001), fz = clamp((z - LAND.z0) / st, 0, n - .001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, up = u + v < 1, a = up ? nv(i, j) : nv(i + 1, j + 1), b = nv(i, j + 1), d = nv(i + 1, j), p = up ? u : 1 - v, q = up ? v : 1 - u, k = 1 - p - q; return [a[0] * k + d[0] * p + b[0] * q, a[1] * k + d[1] * p + b[1] * q, a[2] * k + d[2] * p + b[2] * q]; };
  const slope = L.slope = (x, z) => hyp(hAt(x + .9, z) - hAt(x - .9, z), hAt(x, z + .9) - hAt(x, z - .9)) / 1.8;
  const pathD = (x, z) => pathAt(x, z)[0];
  L.waterY = (x, z) => {
    if (hyp(x - pool.x, z - pool.z) < 9.5) return LAND.poolY;
    if (lakeD(x, z) < 1.15) return LAND.lakeY;
    const [d, t, k] = riverAt(x, z); if (d < 3.9) return riverY(t, k);
    if (W.sea && hAt(x, z) < 2.3) return LAND.lakeY;
    return -99;
  };
  /* the sea is for fishing and swimming, not for drinking */
  L.salt = (x, z) => !!W.sea && hyp(x - pool.x, z - pool.z) > 9.5 && riverAt(x, z)[0] > 3.9;
  /* deep snow: how far down the frozen ground is. Shallow on cliffs, by water, at the cave door and around landmarks */
  L.deep = W.deep ? (x, z) => {
    if (z < 5 || landD(x, z) > RAD - 4) return 0; let k = smooth(9, 17, hyp(x, z - 3)) * smooth(1.2, .8, slope(x, z)) * smooth(1.14, 1.45, lakeD(x, z)) * smooth(9.8, 13, hyp(x - pool.x, z - pool.z)); if (k > 0) k *= smooth(4.6, 7.5, riverAt(x, z)[0]);
    if (k > 0) for (const p of W.places) if (p.mark) k *= smooth(p.r * .8, p.r * 1.1, hyp(x - p.x, z - p.z)); if (k > 0) for (const c of L.chests) k *= smooth(1, 2.2, hyp(x - c.x, z - c.z)); if (k > 0 && L.gate) k *= smooth(3.2, 5.5, hyp(x - L.gate.x, z - L.gate.z)); if (k > 0) for (const p of L.hives) k *= smooth(.7, 1.6, hyp(x - p.x, z - p.z));
    let d = W.deep * k; if (d > 0) for (const [a, c, rx, rz] of W.lakes) if (Math.abs(x - a) < rx * 1.28 + 1 && Math.abs(z - c) < rz * 1.33 + 1) d = Math.min(d, hAt(x, z) - LAND.lakeY - .3); return d < .3 ? 0 : d;
  } : null; L.hives = [];
  L.fishy = (x, z) => lakeD(x, z) < 1.12 || L.salt(x, z);

  /* ---- masks: path, forest floor, grass, flowers ---- */
  const field = W.places.find(p => /herbs/.test(p.say || '')), [, ox, oz] = W.orchard;
  const forest = (x, z) => {
    let f = N.fbm(x * .017 + 40, z * .017, 3) + W.wood + .14 * smooth(RAD - 90, RAD - 20, landD(x, z)) - .55 * smooth(44, 16, hyp((x - 12) * .8, z - 54)) - .5 * smooth(26, 12, hyp(x - ox - 9, z - oz + 7)) - .8 * smooth(24, 10, hyp(x, z - 6));
    for (const p of W.places) if (p.mark || p === field || !p.to && p.say) { const d = hyp(x - p.x, z - p.z); if (d < p.r * 1.2) f -= .7 * smooth(p.r * 1.2, p.r * .6, d); }
    return clamp(smooth(-.16, .2, f), 0, 1);
  };
  L.forest = forest;
  const lush = W.dry ? (x, z) => Math.max(smooth(2, 1.25, lakeD(x, z)), .9 * smooth(30, 16, hyp(x - ox - 9, z - oz - 6)), .9 * smooth(20, 11, hyp(x - field.x, z - field.z)), .8 * smooth(15, 6, riverAt(x, z)[0]), .5 * smooth(18, 10, hyp(x - pool.x, z - pool.z)), .4 * smooth(.1, .4, N.fbm(x * .02 + 9, z * .02, 2))) : null; L.lush = lush;
  for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) {
    const x = LAND.x0 + i * st, z = LAND.z0 + j * st, o = (j * w + i) * 4, h = H[j * w + i];
    if (landD(x, z) > RAD + 60) continue;
    const s = slope(x, z), pd = pathD(x, z), wy = L.waterY(x, z), wet = wy > -50 ? smooth(.65, .1, h - wy) : 0, f = lush ? lush(x, z) : forest(x, z), hot = lavas.length && L.lava(x, z) ? 1 : 0;
    const pth = smooth(2.1, .7, pd + N(x * .5, z * .5) * .5) * (s < .9 ? 1 : 0), dry = lush ? smooth(.25, .7, f) : 1, sand = W.sea ? smooth(3.1, 4.3, h) : 1;
    mask[o] = pth * 255; mask[o + 1] = f * 255;
    mask[o + 2] = 255 * clamp((1 - pth * 1.2) * smooth(.85, .5, s) * (1 - wet) * (1 - (lush ? 0 : f * .45)) * (h > 46 ? 0 : 1) * (hyp(x, z - 3) < 4 ? .2 : 1) * dry * sand * (1 - hot), 0, 1);
    mask[o + 3] = 255 * clamp(smooth(-.2, .35, N.fbm(x * .035 + 90, z * .035, 2)) * (1 - (lush ? 0 : f)) * (1 - pth) * (1 - wet) * smooth(.5, .2, s) * (h < 40 ? 1 : 0) * dry * sand * (1 - hot), 0, 1);
  }
  const half = new Uint16Array(H.length); for (let i = 0; i < H.length; i++) half[i] = THREE.DataUtils.toHalfFloat(H[i]);
  const ht = new THREE.DataTexture(half, w, w, THREE.RedFormat, THREE.HalfFloatType); ht.minFilter = ht.magFilter = THREE.LinearFilter; ht.needsUpdate = true;
  const mt = new THREE.DataTexture(mask, w, w); mt.minFilter = mt.magFilter = THREE.LinearFilter; mt.needsUpdate = true;
  U.height.value = ht; U.mask.value = mt; U.landRect.value.set(LAND.x0 - st / 2, LAND.z0 - st / 2, 1 / (w * st), 1 / (w * st));
  L.mask = mask; L.H = H; L.w = w; L.st = st;
  /* cut the grass and flowers under what you build: a list of [x, z, half size] */
  { const all = mask.slice(); L.mow = list => { mask.set(all); for (const [x, z, r] of list) { const q = r + .9, i0 = Math.ceil((x - q - LAND.x0) / st), i1 = Math.floor((x + q - LAND.x0) / st), j0 = Math.ceil((z - q - LAND.z0) / st), j1 = Math.floor((z + q - LAND.z0) / st); for (let j = Math.max(0, j0); j <= Math.min(n, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(n, i1); i++) { const o = (j * w + i) * 4; mask[o + 2] = mask[o + 3] = 0; } } mt.needsUpdate = true; }; }

  /* where snow has been dug, one texel to the metre: above .4 the snow mesh is drawn instead of the ground, above .9 no grass grows */
  const DG = 1024, DUG = `(${'%s'}+vec2(512.0625,224.0625))/1024.`; if (W.deep) { L.dug = new Uint8Array(DG * DG); L.dugTex = new THREE.DataTexture(L.dug, DG, DG, THREE.RedFormat); L.dugTex.unpackAlignment = 1; L.dugTex.needsUpdate = true; }
  const dugAt = p => `texture2D(uDug,${DUG.replace('%s', p)}).r`;
  const C3 = k => `sr(${W.pal[k].map(v => v.toFixed(1)).join()})`, F = v => v.toFixed(3);
  const GLSL_LAND = `uniform sampler2D uHgt,uMask;uniform vec4 uLR;
    vec3 sr(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
    vec3 grassCol(vec2 p,float forest){float a=fb(p*.045),b=vn(p*.35);vec3 c=mix(${C3('gA')},${C3('gB')},smoothstep(.28,.68,a));c=mix(c,${C3('gC')},smoothstep(.55,.78,b*.5+a*.5)*.55);return mix(c,${C3('gF')},forest*${W.dry ? '.92' : '.7'});}`;
  const landU = s => { s.uniforms.uHgt = U.height; s.uniforms.uMask = U.mask; s.uniforms.uLR = U.landRect; s.uniforms.uT = U.time; s.uniforms.uEye = U.eye; s.uniforms.uSun = U.sunDir; s.uniforms.uSunC = U.sunCol; s.uniforms.uWind = U.wind; if (W.deep) s.uniforms.uDug = { value: L.dugTex }; };

  /* ---- ground: tiles that share one height field, drawn more simply the further away they are ---- */
  {
    const Q = 48, T = n / Q, V = Q + 1, idx = [1, 2, 4].map(s => {
      const I = [], m = Q / s, id = (i, j) => j * V + i, sk = (e, i) => V * V + e * V + i;
      for (let j = 0; j < Q; j += s) for (let i = 0; i < Q; i += s) I.push(id(i, j), id(i, j + s), id(i + s, j), id(i, j + s), id(i + s, j + s), id(i + s, j));
      for (let i = 0; i < Q; i += s) { const e = [[id(i, 0), id(i + s, 0), sk(0, i), sk(0, i + s)], [id(i, Q), id(i + s, Q), sk(1, i), sk(1, i + s)], [id(0, i), id(0, i + s), sk(2, i), sk(2, i + s)], [id(Q, i), id(Q, i + s), sk(3, i), sk(3, i + s)]]; for (const [a, b, c, d] of e) I.push(a, b, c, b, d, c, a, c, b, b, c, d); }
      return new THREE.BufferAttribute(new Uint16Array(I), 1);
    });
    const at = (i, j) => H[clamp(j, 0, n) * w + clamp(i, 0, n)], m = new THREE.MeshLambertMaterial(), P = W.pal;
    /* the same ground drawn in two ways: plain, and as snow that has been dug (dug): dg = freshly cut, light from the sky, depth, frozen earth */
    const ground = (m, dug) => { m.onBeforeCompile = s => {
      landU(s); s.uniforms.uAmb = U.amb;
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP,vNW;${dug ? 'attribute vec4 dg;varying vec4 vDg;' : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvWP=position;vNW=normal;${dug ? 'vDg=dg;' : ''}`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP,vNW;uniform vec3 uEye;${GLSL_NOISE}${GLSL_LAND}${dug ? 'varying vec4 vDg;uniform float uAmb;' + GLSL_SNOW : W.deep ? 'uniform sampler2D uDug;' : ''}`)
        .replace('#include <map_fragment>', dug ? '' : `${W.deep ? `if(${dugAt('vWP.xz')}>.4)discard;` : ''}if(abs(vWP.x)<1.42&&vWP.z<1.2&&vWP.z>-7.&&vWP.y<8.95&&vWP.y>5.9)discard;`)
        .replace('#include <aomap_fragment>', dug ? 'reflectedLight.indirectDiffuse=snowGlow(reflectedLight.indirectDiffuse,diffuseColor.rgb,vDg.y,vDg.z,abs(dot(normal,normalize(vViewPosition))),vNW.y,uAmb);' : '#include <aomap_fragment>')
        .replace('#include <normal_fragment_maps>', `
        vec3 nn=normalize(vNW);vec4 mk=texture2D(uMask,(vWP.xz-uLR.xy)*uLR.zw);
        float n1=mix(.5,vn(vWP.xz*.9),exp(-distance(vWP,uEye)*.012)),n2=fb(vWP.xz*.22);
        float steep=smoothstep(.80,.62,nn.y+(n1-.5)*.12);
        vec2 q=abs(nn.x)>abs(nn.z)?vWP.zy:vWP.xy;q.y+=fb(vWP.xz*.06)*5.;
        float str=fb(vec2(q.x*.09,q.y*.75)),cr=fb(q*vec2(.55,.8));
        float far=distance(vWP,uEye);float df=exp(-far*.011);str=mix(fb(vec2(q.x*.02,q.y*.13)+4.),str,.25+.75*df);cr=mix(.5+(fb(q*vec2(.05,.09))-.47)*1.2,cr,df);
        vec3 rock=mix(${C3('rA')},${C3('rB')},smoothstep(.2,.75,str));rock=mix(rock,${C3('rC')},smoothstep(.55,.3,cr)*.7);rock=mix(rock,${C3('moss')},smoothstep(.5,.72,n2)*smoothstep(.1,.5,nn.y)*.6);
        ${W.rim === 'mesa' ? `rock=mix(rock,${C3('rB')}*1.12,smoothstep(.45,.6,sin(vWP.y*1.1+n2*3.)*.5+.5)*.6);` : ''}
        vec3 gr=grassCol(vWP.xz,mk.g)*(.86+.28*n1);
        ${W.dry ? 'gr*=1.+.05*df*(1.-mk.g)*sin(dot(vWP.xz,vec2(.8,1.9))*2.4+fb(vWP.xz*.15)*9.);' : ''}
        vec3 dirt=mix(${C3('dA')},${C3('dB')},n1);
        vec3 c=mix(gr,dirt,smoothstep(.25,.75,mk.r+(n1-.5)*.4));
        float wetH=vWP.y; float shore=max(smoothstep(${W.sea ? '4.3,3.1' : '2.75,2.35'},wetH+(n1-.5)*${W.sea ? '.9' : '.3'}),0.);
        c=mix(c,${C3('shore')},shore);c=mix(c,${C3('wet')},smoothstep(2.1,.6,wetH));
        ${W.dry || W.sea ? '' : `if(vWP.y<6.4&&mk.b<.35&&nn.y>.6)c=mix(c,${C3('bank')},(1.-mk.b/.35)*(1.-mk.r)*.75);`}
        c=mix(c,rock,steep);
        float sn=smoothstep(${F(P.sn[0])},${F(P.sn[1])},vWP.y+(fb(vWP.xz*.05)-.5)*40.+(nn.y-.6)*30.)*smoothstep(.34,.56,nn.y+(n1-.5)*.1*df+smoothstep(70.,130.,vWP.y)*.16);
        c=mix(c,${C3('top')},sn);
        diffuseColor.rgb=c;
        float e=.35;float rk=steep*(1.-sn);
        if(rk>.04){float a0=fb(q*vec2(.55,.8)),a1=fb((q+vec2(e,0.))*vec2(.55,.8)),a2=fb((q+vec2(0.,e))*vec2(.55,.8));vec3 tx=abs(nn.x)>abs(nn.z)?vec3(0.,0.,1.):vec3(1.,0.,0.);nn=normalize(nn-(tx*(a1-a0)+vec3(0.,1.,0.)*(a2-a0))*3.4*rk*df);}
        else nn=normalize(nn+vec3(n1-.5,0.,vn(vWP.xz*.9+31.)-.5)*.22);
        ${dug ? `if(vDg.x>.003){vec3 n0=normalize(vNW);vec3 sc=snowCol(vWP,n0,vDg.z);float er=smoothstep(.35,.65,vDg.w+(vn(vWP.xz*3.)-.5)*.5);
          vec3 ea=mix(vec3(.17,.13,.105),vec3(.33,.265,.21),fb(vWP.xz*2.6));ea=mix(ea,vec3(.62,.70,.80),smoothstep(.58,.8,vn(vWP.xz*6.))*.6);sc=mix(sc,ea,er);
          diffuseColor.rgb=mix(diffuseColor.rgb,sc,vDg.x);nn=normalize(mix(nn,snowBump(vWP,n0,er),vDg.x));}` : ''}
        normal=normalize((viewMatrix*vec4(nn,0.)).xyz);`);
    }; m.customProgramCacheKey = () => (dug ? 'dug' : 'ground') + W.id; return m; }; ground(m);
    if (W.deep) { L.snowMat = ground(new THREE.MeshLambertMaterial(), true); L.snowMat.shadowSide = THREE.DoubleSide; /* or the sun shines through a snow roof */ L.groundDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); L.groundDepth.onBeforeCompile = s => { s.uniforms.uDug = { value: L.dugTex }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vXZ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvXZ=position.xz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vXZ;uniform sampler2D uDug;').replace('void main() {', `void main() {\nif(${dugAt('vXZ')}>.4)discard;`); }; }
    const tiles = L.tiles = [];
    for (let tj = 0; tj < T; tj++) for (let ti = 0; ti < T; ti++) {
      const P3 = new Float32Array((V * V + 4 * V) * 3), Nn = new Float32Array(P3.length); let lo = 1e9, hi = -1e9;
      const put = (k, i, j, drop) => { const h = H[j * w + i], o = k * 3, a = at(i - 1, j) - at(i + 1, j), b = at(i, j - 1) - at(i, j + 1), l = 1 / hyp(a, 2 * st, b); P3[o] = LAND.x0 + i * st; P3[o + 1] = h - drop; P3[o + 2] = LAND.z0 + j * st; Nn[o] = a * l; Nn[o + 1] = 2 * st * l; Nn[o + 2] = b * l; if (h < lo) lo = h; if (h > hi) hi = h; };
      for (let j = 0; j < V; j++) for (let i = 0; i < V; i++) put(j * V + i, ti * Q + i, tj * Q + j, 0);
      for (let i = 0; i < V; i++) { put(V * V + i, ti * Q + i, tj * Q, 4); put(V * V + V + i, ti * Q + i, tj * Q + Q, 4); put(V * V + 2 * V + i, ti * Q, tj * Q + i, 4); put(V * V + 3 * V + i, ti * Q + Q, tj * Q + i, 4); }
      const g = new THREE.BufferGeometry(), cx = LAND.x0 + (ti + .5) * Q * st, cz = LAND.z0 + (tj + .5) * Q * st; g.setAttribute('position', new THREE.BufferAttribute(P3, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Nn, 3)); g.setIndex(idx[2]); g.boundingSphere = new THREE.Sphere(V3(cx, (lo + hi) / 2, cz), hyp(Q * st * .7072, (hi - lo) / 2 + 4));
      const me = new THREE.Mesh(g, m); me.receiveShadow = true; if (L.groundDepth) me.customDepthMaterial = L.groundDepth; sc.add(me); tiles.push({ me, cx, cz });
    }
    L.tileLOD = (x, z) => { for (const t of tiles) { const d = hyp(Math.max(0, Math.abs(x - t.cx) - 42), Math.max(0, Math.abs(z - t.cz) - 42)); t.me.geometry.setIndex(idx[d < 90 ? 0 : d < 230 ? 1 : 2]); t.me.castShadow = d < 90; } };
  }

  /* ---- far peaks, or far islands ---- */
  {
    const o = W.ring, g = new THREE.CylinderGeometry(1, 1, 1, 200, 14, true), p = g.attributes.position, c = new Float32Array(p.count * 3), [G, A, S] = o.cols.map(lin), t = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i)), v = p.getY(i) + .5; let k = N.ridge(Math.cos(a) * 2.6 + 9, Math.sin(a) * 2.6, 5); if (o.flat) k = smooth(.35, .42, k) * .5 + smooth(.55, .6, k) * .5;
      const r = 800 - v * 44 + 44 * N(a * 6, v * 4), hh = v * (o.h[0] + k * o.h[1]) + N(a * 30, v * 9) * 10 * v * (o.flat ? .3 : 1);
      p.setXYZ(i, Math.cos(a) * r, hh - 20, CZ + Math.sin(a) * r); t.copy(G).lerp(A, smooth(o.at[0], o.at[1], hh)).lerp(S, smooth(o.at[2], o.at[3], hh + N(a * 40, v * 14) * 40)); c.set([t.r, t.g, t.b], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); m.frustumCulled = false; sc.add(m);
  }

  /* ---- sky ---- */
  {
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { uT: U.time, uSun: U.sunDir, uSunC: U.sunCol, uZ: U.zen, uH: U.hor, uStar: U.stars },
      vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
      fragmentShader: `uniform float uT,uStar;uniform vec3 uSun,uSunC,uZ,uH;varying vec3 vD;${GLSL_NOISE}
      void main(){vec3 d=normalize(vD);float y=max(d.y,0.);vec3 c=mix(uH,uZ,1.-exp(-y*3.6));
       float s=max(dot(d,uSun),0.);float day=1.-uStar;c+=uSunC*(pow(s,6.)*.10+pow(s,64.)*.18)*day;c+=uSunC*smoothstep(.9994,.9998,s)*8.*day;
       vec3 md=normalize(vec3(-uSun.x,abs(uSun.y)*.7+.35,.6));float mo=dot(d,md);c+=vec3(.9,.93,1.)*(smoothstep(.99925,.9995,mo)*1.4*(.75+.25*vn(d.xy*90.))+pow(max(mo,0.),220.)*.18)*uStar;
       if(uStar>.01&&d.y>0.){vec3 q=d*170.;vec3 i=floor(q);float h=h31(i);vec3 f=fract(q)-.5;float st=smoothstep(.985,1.,h)*smoothstep(.32,.0,length(f))*(.5+.5*sin(uT*2.+h*900.));c+=vec3(.9,.95,1.)*st*1.5*uStar*smoothstep(0.,.2,d.y);
         float mw=fb(d.xz*3.+4.)*smoothstep(.55,.0,abs(d.x*.7+d.z*.5-.1));c+=vec3(.20,.22,.36)*mw*uStar*.5;}
       ${W.aurora ? `if(uStar>.01&&d.y>.04){vec2 q=d.xz/(d.y+.3);float au=0.;vec3 ac=vec3(0.);for(int k=0;k<3;k++){float fk=float(k);float b=fb(vec2(q.x*.9+fk*3.1+uT*.012,uT*.02+fk))*2.2-1.1;float w=q.y*.55+.25+fk*.42+b;float cu=exp(-w*w*14.)*(.45+.55*vn(vec2(q.x*9.+b*6.,uT*.25+fk)));ac+=mix(vec3(.10,.95,.55),vec3(.45,.30,.95),fk*.45)*cu;}c+=ac*uStar*.62*smoothstep(.04,.3,d.y);}` : ''}
       vec2 p=d.xz/(d.y+.16);float n=fb(p*1.05+vec2(uT*.006,uT*.003)+fb(p*2.1-uT*.004)*.5);float cv=smoothstep(.44,.70,n)*smoothstep(.0,.16,d.y);
       float li=smoothstep(.5,.95,n);vec3 cc=mix(uSunC*.42+uH*.62,uH*.72+uZ*.22,li*.8);cc=mix(cc,uZ*.9+vec3(.03,.035,.06),uStar);c=mix(c,cc,cv*.82);
       gl_FragColor=vec4(c,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
      }` });
    const s = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 20), m); s.frustumCulled = false; s.renderOrder = -10; sc.add(s);
  }

  /* ---- water ---- */
  const waterMat = new THREE.ShaderMaterial({
    transparent: true, uniforms: { uT: U.time, uSun: U.sunDir, uSunC: U.sunCol, uZ: U.zen, uH: U.hor, uStar: U.stars, uHgt: U.height, uMask: U.mask, uLR: U.landRect, uAmb: U.amb, uFog: { value: .002 } },
    vertexShader: 'attribute vec2 flow;varying vec3 vP;varying vec2 vF;void main(){vF=flow;vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}',
    fragmentShader: `uniform float uT,uStar,uAmb,uFog;uniform vec3 uSun,uSunC,uZ,uH;uniform sampler2D uHgt;uniform vec4 uLR;varying vec3 vP;varying vec2 vF;${GLSL_NOISE}
     float wv(vec2 p){return vn(p)+.5*vn(p*2.1+3.);}
     void main(){float hg=texture2D(uHgt,(vP.xz-uLR.xy)*uLR.zw).r;float dep=max(vP.y-hg,0.);float sp=length(vF);
      vec2 a=vP.xz*1.1-vF*uT*1.5+vec2(uT*.22,uT*.13)*(1.-min(sp,1.)),b=vP.xz*1.9-vF*uT*2.1-vec2(uT*.17,-uT*.2)*(1.-min(sp,1.));float e=.12;
      float h0=wv(a)+.6*wv(b),hx=wv(a+vec2(e,0.))+.6*wv(b+vec2(e,0.)),hz=wv(a+vec2(0.,e))+.6*wv(b+vec2(0.,e));
      vec3 V=cameraPosition-vP;float dist=length(V);V/=dist;float k=(.10+.12*min(sp,1.))/(1.+dist*.03);vec3 n=normalize(vec3((h0-hx)/e*k,1.,(h0-hz)/e*k));
      float fr=.03+.97*pow(1.-max(dot(n,V),0.),4.5);vec3 r=reflect(-V,n);vec3 sky=mix(uH,uZ,1.-exp(-max(r.y,0.)*3.));
      sky=mix(vec3(.09,.17,.12)*(uAmb+.1),sky,smoothstep(.06,.34,r.y+(h0-1.)*.06));
      vec3 body=mix(vec3(${W.water[0]}),vec3(${W.water[1]}),1.-exp(-dep*.75))*(uAmb*.95+.04);
      vec3 c=mix(body,sky,clamp(fr,0.,.9));float sg=pow(max(dot(r,uSun),0.),260.);c+=uSunC*sg*3.*(1.-uStar);
      float fo=smoothstep(.34,.0,dep+(vn(vP.xz*2.4+uT*.4)-.5)*.35);fo=max(fo*.55,smoothstep(.62,.82,vn(a*2.3))*min(sp,1.)*.42);c=mix(c,vec3(.92,.97,1.)*(uAmb+.05),fo);
      float al=mix(.42,.94,1.-exp(-dep*1.7));al=max(al,fr);al=max(al,fo);al*=smoothstep(0.,.06,dep);
      c=mix(c,uH,1.-exp(-dist*dist*uFog*uFog));gl_FragColor=vec4(c,al);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }` });
  L.waterMat = waterMat;
  const withFlow = (g, f) => { const c = g.attributes.position.count, a = new Float32Array(c * 2); if (f) for (let i = 0; i < c; i++) a.set(f(i), i * 2); g.setAttribute('flow', new THREE.BufferAttribute(a, 2)); return g; };
  waterMat.uniforms.uFog.value = W.fog;
  const sheet = (rx, rz, x, z, seg = 1) => { const m = new THREE.Mesh(withFlow(new THREE.PlaneGeometry(rx * 2, rz * 2, seg, seg).rotateX(-Math.PI / 2)), waterMat); m.position.set(x, LAND.lakeY, z); m.renderOrder = 1; sc.add(m); return m; };
  for (const [x, z, rx, rz] of W.lakes) sheet(rx * 1.28, rz * 1.33, x, z); if (W.sea) sheet(1500, 1500, 0, CZ, 24);
  const pw = new THREE.Mesh(withFlow(new THREE.CircleGeometry(9.6, 40).rotateX(-Math.PI / 2)), waterMat); pw.position.set(pool.x, LAND.poolY, pool.z); pw.renderOrder = 1; sc.add(pw);
  rivers.forEach((river, ri) => {
    const pos = [], fl = [], idx = []; const S = river.length;
    river.forEach((p, i) => { const a = river[Math.max(0, i - 1)], b = river[Math.min(S - 1, i + 1)], l = hyp(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, y = riverY(i / (S - 1), ri) + (ri ? .004 : .015);
      for (const s of [-4.2, 0, 4.2]) { pos.push(p[0] - dz * s, y, p[1] + dx * s); const f = s ? .7 : 1.15; fl.push(dx * f, dz * f); }
      if (i < S - 1) { const q = i * 3; idx.push(q, q + 3, q + 1, q + 1, q + 3, q + 4, q + 1, q + 4, q + 2, q + 2, q + 4, q + 5); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('flow', new THREE.Float32BufferAttribute(fl, 2)); g.setIndex(idx);
    const m = new THREE.Mesh(g, waterMat.clone()); m.material.side = THREE.DoubleSide; m.material.uniforms = waterMat.uniforms; m.renderOrder = 1; sc.add(m);
  });
  /* waterfall */
  {
    const top = hAt(FX, fallZ - 4.5) + .3, g = new THREE.PlaneGeometry(1, 1, 12, 26), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = .5 - p.getY(i), wd = 4.4 + v * 2.4, y = v < .12 ? top - v * 1.2 : lerp(top - .14, LAND.poolY - .1, Math.pow((v - .12) / .88, 1.25)); const z = fallZ - 4.6 + (v < .12 ? v / .12 * 2.4 : 2.4 + 3.6 * Math.pow((v - .12) / .88, .5)); p.setXYZ(i, FX + u * wd, y, z + (u * u) * -1.2 + .25 * Math.sin(u * 14)); }
    const m = new THREE.ShaderMaterial({
      transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { uT: U.time, uAmb: U.amb, uSunC: U.sunCol },
      vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform float uT,uAmb;uniform vec3 uSunC;varying vec2 vU;${GLSL_NOISE}void main(){float v=1.-vU.y;float n=vn(vec2(vU.x*17.,v*5.-uT*2.3))*.55+vn(vec2(vU.x*38.,v*13.-uT*3.6))*.45;float ed=smoothstep(0.,.16,vU.x+(n-.5)*.16)*smoothstep(1.,.84,vU.x+(n-.5)*.16);
       vec3 c=mix(vec3(.36,.66,.74),vec3(.97,1.,1.),smoothstep(.28,.7,n+v*.22))*(uAmb+.06);gl_FragColor=vec4(c,ed*(.66+.34*n));
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
      }` });
    const f = new THREE.Mesh(g, m); f.renderOrder = 2; sc.add(f);
    sc.add(emitter({ n: 90, at: [FX, LAND.poolY + .2, fallZ + 1.8], spread: [3.6, .3, 1.6], vel: [0, .9, .5], life: 2.6, size: 1.5, grow: 1.4, color: '#eafaff', alpha: .16, add: false, wobble: .2 }));
  }
  /* lava: slow, bright and fenced off by its own warmth */
  if (lavas.length) {
    const m = new THREE.ShaderMaterial({ uniforms: { uT: U.time }, vertexShader: 'varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}', fragmentShader: `uniform float uT;varying vec3 vP;${GLSL_NOISE}void main(){vec2 p=vP.xz*.42;float a=fb(p+vec2(uT*.03,uT*.02)+fb(p*1.7-uT*.03)*1.4);float cr=smoothstep(.36,.62,a);vec3 c=mix(vec3(1.9,.62,.10),vec3(.95,.16,.03),smoothstep(.2,.5,a));c=mix(c,vec3(.10,.045,.05),cr*.9);c+=vec3(1.,.5,.1)*pow(1.-abs(a-.44)*2.,14.)*.5;gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
    for (const o of lavas) { const me = new THREE.Mesh(new THREE.CircleGeometry(o.r + 1, 40).rotateX(-Math.PI / 2), m); me.position.set(o.x, o.y, o.z); sc.add(me); const h = halo('#ff7a30', o.r * 4.4, .3); h.position.set(o.x, o.y + 2, o.z); sc.add(h); sc.add(emitter({ n: 40, at: [o.x, o.y + .3, o.z], spread: [o.r * .7, .1, o.r * .7], vel: [.2, 1.5, .1], life: 5, size: .09, color: '#ffa04c', alpha: 1, wobble: .5 })); L.glows.push({ x: o.x, y: o.y + 3, z: o.z, c: '#ff8a3c', i: 1.6 }); }
  }
  /* steam over hot pools */
  for (const [x, z, rx, rz] of W.lakes) if (W.id === 'frost' && rx < 20) sc.add(emitter({ n: 40, at: [x, 2.2, z], spread: [rx * .8, .1, rz * .8], vel: [.2, .7, .1], life: 6, size: 3, grow: 1.6, color: '#ffffff', alpha: .13, add: false, wobble: .4 }));

  /* ---- foliage ---- */
  const leafTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = rng(8);
    for (let i = 0; i < 46; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 46, s = r.range(9, 16), v = 175 + r() * 80 | 0; g.save(); g.translate(64 + Math.cos(a) * d, 64 + Math.sin(a) * d); g.rotate(a + r.range(-.9, .9)); g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * .72, s, 0); g.quadraticCurveTo(0, s * .72, -s, 0); g.fill(); g.strokeStyle = `rgba(90,90,90,.35)`; g.beginPath(); g.moveTo(-s * .8, 0); g.lineTo(s * .8, 0); g.stroke(); g.restore(); }
    const d = g.getImageData(0, 0, 128, 128); for (let i = 0; i < d.data.length; i += 4) if (d.data[i + 3] < 8) d.data[i] = d.data[i + 1] = d.data[i + 2] = 200; g.putImageData(d, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  })();
  const sway = (s, k) => { s.uniforms.uT = U.time; s.uniforms.uWind = U.wind; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT,uWind;').replace('#include <begin_vertex>', `#include <begin_vertex>
      { vec3 o=vec3(0.);
      #ifdef USE_INSTANCING
      o=instanceMatrix[3].xyz;
      #endif
      float a=uT*1.3+o.x*.35+o.z*.21; float b=max(position.y-.6,0.)*${k}*uWind; transformed.x+=(sin(a)+.4*sin(a*2.7+position.y*2.))*b; transformed.z+=cos(a*.8+position.x*1.7)*b*.7; }`); };
  const leafMat = (map, k, key) => {
    const m = new THREE.MeshLambertMaterial({ map, alphaTest: map ? .42 : 0, side: THREE.DoubleSide, vertexColors: true });
    m.onBeforeCompile = s => {
      sway(s, k); s.uniforms.uSun = U.sunDir; s.uniforms.uSunC = U.sunCol;
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uSun,uSunC;')
        .replace('#include <normal_fragment_begin>', 'float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;')
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        { vec3 v=normalize(vViewPosition); vec3 sv=normalize((viewMatrix*vec4(uSun,0.)).xyz); float bl=pow(max(dot(-v,sv),0.),3.); reflectedLight.directDiffuse+=diffuseColor.rgb*uSunC*(bl*.35+.2)*.55; }`);
    };
    m.customProgramCacheKey = () => 'leaf' + key; return m;
  };
  const dMat = (map, k, key) => { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: map ? .42 : 0, side: THREE.DoubleSide }); m.onBeforeCompile = s => sway(s, k); m.customProgramCacheKey = () => 'leafd' + key; return m; };
  const matLeaf = leafMat(leafTex, '.012', 'a'), depLeaf = dMat(leafTex, '.012', 'a'), matPine = leafMat(null, '.006', 'p'), depPine = dMat(null, '.006', 'p');
  L.matLeaf = matLeaf;

  /* leaf cards arranged in soft clumps, all normals pointing outwards */
  const crown = (clumps, per, size, cols, seed) => {
    const r = rng(seed), P = [], Nm = [], C = [], Uv = [], c1 = lin(cols[0]), c2 = lin(cols[1]), t = new THREE.Color();
    let y0 = 1e9, y1 = -1e9; for (const c of clumps) { y0 = Math.min(y0, c[1] - c[3]); y1 = Math.max(y1, c[1] + c[3]); }
    for (const [cx, cy, cz, cr] of clumps) for (let i = 0; i < per; i++) {
      const v = V3(r() * 2 - 1, r() * 2 - .75, r() * 2 - 1).normalize(), d = cr * r.range(.62, 1), p = V3(cx + v.x * d, cy + v.y * d * .8, cz + v.z * d), nrm = v.clone().multiplyScalar(.8).add(V3(0, .35, 0)).normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(V3(0, 0, 1), v.clone().add(V3(r() - .5, r() - .5, r() - .5).multiplyScalar(1.3)).normalize()), s = size * r.range(.75, 1.25), a = r() * TAU;
      const X = V3(Math.cos(a), Math.sin(a), 0).multiplyScalar(s / 2).applyQuaternion(q), Y = V3(-Math.sin(a), Math.cos(a), 0).multiplyScalar(s / 2).applyQuaternion(q);
      t.copy(c1).lerp(c2, clamp(smooth(y0, y1, p.y) * .75 + (d / cr - .62) * .5 + r.range(-.1, .1), 0, 1)); const sh = .72 + .28 * smooth(y0, y1, p.y);
      const cn = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, w]) => [p.x + X.x * u + Y.x * w, p.y + X.y * u + Y.y * w, p.z + X.z * u + Y.z * w, (u + 1) / 2, (w + 1) / 2]);
      for (const k of [0, 1, 2, 0, 2, 3]) { P.push(cn[k][0], cn[k][1], cn[k][2]); Uv.push(cn[k][3], cn[k][4]); Nm.push(nrm.x, nrm.y, nrm.z); C.push(t.r * sh, t.g * sh, t.b * sh); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nm, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(Uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); return g;
  };
  L.crown = crown;
  const pineGeo = (layers, seg, seed, c0 = '#2f6350', c1 = '#86b06c') => {
    const r = rng(seed), P = [], C = [], a = lin(c0), b = lin(c1), t = new THREE.Color();
    const push = (x, y, z, k) => { P.push(x, y, z); t.copy(a).lerp(b, k); C.push(t.r, t.g, t.b); };
    for (let l = 0; l < layers; l++) {
      const f = l / (layers - 1), y = lerp(2.45, 7, f), rad = lerp(2.05, .62, Math.pow(f, .85)), h = lerp(2.1, 1.75, f), o = r() * TAU, tw = r.range(-.12, .12);
      for (let i = 0; i < seg; i++) {
        const A = o + i / seg * TAU, B = o + (i + .5) / seg * TAU, D = o + (i + 1) / seg * TAU, rr = rad * r.range(.86, 1.12), dr = -.28 * rad * r.range(.7, 1.2), inn = rad * .62;
        const T = [tw, y + h, tw], p1 = [Math.cos(A) * inn, y + .12, Math.sin(A) * inn], p2 = [Math.cos(B) * rr, y + dr, Math.sin(B) * rr], p3 = [Math.cos(D) * inn, y + .12, Math.sin(D) * inn];
        push(...T, .55 + f * .3); push(...p2, 1); push(...p1, .18); push(...T, .55 + f * .3); push(...p3, .18); push(...p2, 1);
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); return g;
  };
  const trunk = (h, r0, r1, col, branches, seed) => {
    const b = new Build(seed); b.add(new THREE.CylinderGeometry(r1, r0, h, 9, 5), col, 0, h / 2, 0, 0, 0, 0, 1, 1, 1, (v) => { const t = v.y / h + .5; v.x += Math.sin(t * 3 + seed) * .12 * t; v.x *= 1 + .5 * Math.pow(1 - t, 6); v.z *= 1 + .5 * Math.pow(1 - t, 6); });
    for (const [y, a, l, t] of branches) b.cyl(.04, .09, l, col, Math.cos(a) * l * .38 * Math.sin(t), y + l * .4 * Math.cos(t), Math.sin(a) * l * .38 * Math.sin(t), Math.sin(a) * t, 0, -Math.cos(a) * t, 7);
    return b.geos().solid;
  };
  L.pineGeo = pineGeo; L.matPine = matPine; L.trunk = trunk;
  /* palms: long folded leaves on a bent trunk */
  const palmGeo = (n, seg, len, y, x, cols, seed) => {
    const r = rng(seed), P = [], C = [], a = lin(cols[0]), b = lin(cols[1]), t = new THREE.Color();
    for (let i = 0; i < n; i++) { const A = i / n * TAU + r.range(-.15, .15), up = r.range(.1, .75), l = len * r.range(.85, 1.12), wd = .46, pt = u => [x + Math.cos(A) * l * u, y + up * Math.sin(u * 2.2) * 1.3 - u * u * 1.9, Math.sin(A) * l * u], w = u => wd * Math.sin(Math.min(1, u * 1.25 + .16) * Math.PI) + .03;
      for (let k = 0; k < seg; k++) for (const s of [-1, 1]) { const u0 = k / seg, u1 = (k + 1) / seg, p0 = pt(u0), p1 = pt(u1), nx = -Math.sin(A) * s, nz = Math.cos(A) * s, w0 = w(u0), w1 = w(u1), e0 = [p0[0] + nx * w0, p0[1] - w0 * .55, p0[2] + nz * w0], e1 = [p1[0] + nx * w1, p1[1] - w1 * .55, p1[2] + nz * w1], q = (v, f) => { P.push(...v); t.copy(a).lerp(b, clamp(f, 0, 1)); C.push(t.r, t.g, t.b); }; const f = s > 0 ? .25 : 0; q(p0, u0 * .5 + f); q(e0, u0 * .8 + .2 + f); q(p1, u1 * .5 + f); q(p1, u1 * .5 + f); q(e0, u0 * .8 + .2 + f); q(e1, u1 * .8 + .2 + f); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); const nm = g.attributes.normal; for (let i = 0; i < nm.count; i++) if (nm.getY(i) < 0) nm.setXYZ(i, -nm.getX(i), -nm.getY(i), -nm.getZ(i)); return g;
  };
  /* far away trees: a trunk and a few round shapes */
  const simple = (h, r, col, clumps, cols, sy = .8) => { const b = new Build(5), a = lin(cols[0]), c = lin(cols[1]), y0 = Math.min(...clumps.map(q => q[1] - q[3])), y1 = Math.max(...clumps.map(q => q[1] + q[3])); b.jit = .03; b.add(new THREE.CylinderGeometry(r * .7, r, h, 5, 1, true), col, 0, h / 2, 0); for (const [x, y, z, q] of clumps) { const g = new THREE.IcosahedronGeometry(q * 1.04, 1), p = g.attributes.position, nn = g.attributes.normal; for (let i = 0; i < p.count; i++) nn.setXYZ(i, p.getX(i) / q, p.getY(i) / q + .3, p.getZ(i) / q); b.add(g, '#ffffff', x, y, z, 0, 0, 0, 1, sy, 1, (v, k) => k.copy(a).lerp(c, clamp((y + v.y * sy - y0) / (y1 - y0), 0, 1) * .85).multiplyScalar(.82)); } return b.geos().solid; };
  const joinGeo = (...gs) => { const o = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'color']) { const a = []; for (const g of gs) for (const v of (g.index ? g.toNonIndexed() : g).attributes[k].array) a.push(v); o.setAttribute(k, new THREE.Float32BufferAttribute(a, 3)); } return o; };
  const stem = (h, r, col, bend = 0) => { const b = new Build(5); b.add(new THREE.CylinderGeometry(r * .7, r, h, 5, 3, true), col, 0, h / 2, 0, 0, 0, 0, 1, 1, 1, v => { const t = v.y / h + .5; v.x += t * t * bend; }); return b.geos().solid; };
  const OAK = [[0, 4.7, 0, 1.75], [1.35, 3.9, .5, 1.3], [-1.15, 3.95, .85, 1.3], [-.2, 3.8, -1.35, 1.3], [.4, 3.6, 1.35, 1.05]], BIRCH = [[0, 5.1, 0, 1.15], [.55, 4.2, .3, 1.05], [-.55, 4.3, -.2, 1.05], [.1, 3.5, -.5, .85]], CHERRY = [[0, 3.9, 0, 1.5], [1.4, 3.3, .4, 1.15], [-1.2, 3.35, .8, 1.15], [-.2, 3.2, -1.4, 1.15]], APPLE = [[0, 3.2, 0, 1.4], [1.1, 2.8, .4, 1.05], [-1, 2.85, .5, 1.05], [0, 2.7, -1.1, 1.05]], FLAT = [[0, 4.5, 0, 1.15], [1.7, 4.35, .5, 1.05], [-1.6, 4.4, .6, 1], [.2, 4.4, -1.7, 1.05], [-1, 4.5, -1.1, .9], [1, 4.5, 1.6, .95]], TALL = [[0, 7, 0, 2], [1.7, 6, .6, 1.5], [-1.5, 6.2, 1, 1.5], [-.2, 5.7, -1.7, 1.5], [.5, 5.4, 1.7, 1.3]];
  const leafy = (tr, cl, per, size, cols, seed, o, r = .3, col = '#8a7060', th = 2.6) => ({ tr, lf: crown(cl, per, size, cols, seed), mat: matLeaf, dep: depLeaf, lo: simple(th, r, col, cl, cols), ...o });
  const piney = (c0, c1, col, o) => ({ tr: trunk(3.7, .25, .13, col, [], 1), lf: pineGeo(7, 13, 2, c0, c1), mat: matPine, dep: depPine, h: 8.7, wood: 8, rad: .36, lo: joinGeo(stem(2.8, .25, col), pineGeo(4, 6, 6, c0, c1)), ...o });
  const oakTr = (col, k = 1) => trunk(3 * k, .34, .17, col, [[1.7 * k, .4, 1.9, .8], [1.9 * k, 2.6, 1.8, .85], [2.1 * k, 4.6, 1.8, .75]], 3), birchTr = col => trunk(3.9, .17, .09, col, [[2.5, 1, 1.3, .7], [3, 3.6, 1.2, .6]], 5);
  const palmTr = (h, col) => { const b = new Build(9); b.add(new THREE.CylinderGeometry(.13, .24, h, 8, 9), col, 0, h / 2, 0, 0, 0, 0, 1, 1, 1, (v, c) => { const t = v.y / h + .5; v.x += t * t * .9; c.multiplyScalar(.86 + .28 * (Math.round(t * 9) % 2)); }); for (let i = 0; i < 4; i++) b.sph(.13, '#7a5a3c', .9 + Math.cos(i * 1.6) * .16, h - .16, Math.sin(i * 1.6) * .16, 1, 1.1, 1, 0, 0, 0, 7); return b.geos().solid; };
  const palm = (h, cols, o) => ({ tr: palmTr(h, '#a8845c'), lf: palmGeo(11, 6, 3.1, h, .9, cols, 4), mat: matPine, dep: depPine, h: h + 1, wood: 6, rad: .3, lo: joinGeo(stem(h, .22, '#a8845c', .9), palmGeo(8, 2, 3.1, h, .9, cols, 4)), ...o });
  let matCap; /* giant mushrooms glow a little when it is dark */
  const capMat = () => matCap ||= (() => { const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); m.onBeforeCompile = s => { sway(s, '.003'); s.uniforms.uStar = U.stars; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uStar;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*(.12+.5*uStar);'); }; m.customProgramCacheKey = () => 'cap'; return m; })(); L.capMat = capMat;
  const capGeo = L.capGeo = (cols, seg, y = 4.6, r = 2.1, spots = 9) => { const b = new Build(12); b.jit = .02; const top = lin(cols[1]); b.add(new THREE.SphereGeometry(r, seg, Math.max(4, seg >> 1), 0, TAU, 0, Math.PI / 2), cols[0], 0, y, 0, 0, 0, 0, 1, .78, 1, (v, c) => c.lerp(top, clamp(1 - v.y / r, 0, 1) * .7)); b.add(new THREE.ConeGeometry(r, .5, seg, 1, true), '#f0e4f6', 0, y - .22, 0, Math.PI); for (let i = 0; i < spots; i++) { const t = i * 2.4, f = .35 + (i % 4) * .28; b.sph(.2 * r / 2.1 * (1 + (i % 3) * .3), '#fff4ff', Math.cos(t) * r * Math.sin(f), y + r * .78 * Math.cos(f), Math.sin(t) * r * Math.sin(f), 1, .5, 1, 0, 0, 0, 7); } return b.geos().solid; };
  const orch = (W.tint && W.tint.apple) || ['#6aa352', '#b9dc72'];
  const SPECIES = {
    pine: () => piney('#2f6350', '#86b06c', '#9a7a66'), snowpine: () => piney('#416e70', '#f7fbff', '#8f7a70'), spruce: () => piney('#3a6474', '#b4d2dc', '#8a7a74'), darkpine: () => piney('#2f3c3a', '#8a7c4a', '#6a5450'), bluepine: () => piney('#2c3c78', '#8fa8ee', '#7a6a90'),
    oak: () => leafy(oakTr('#a08470'), OAK, 26, 1.35, ['#6f9a48', '#c3d566'], 11, { h: 6.4, wood: 8, rad: .42 }), maple: () => leafy(oakTr('#7a5c54'), OAK, 26, 1.35, ['#b83a28', '#ffa848'], 11, { h: 6.4, wood: 8, rad: .42 }), violet: () => leafy(oakTr('#8f7a9c'), OAK, 26, 1.35, ['#6a4cb8', '#e4a4f0'], 11, { h: 6.4, wood: 8, rad: .42 }),
    birch: () => leafy(birchTr('#efe6da'), BIRCH, 24, 1.1, ['#c2ba4c', '#ffe277'], 12, { h: 6.3, wood: 7, rad: .28 }, .16, '#efe6da', 3.6), goldbirch: () => leafy(birchTr('#e4d8cc'), BIRCH, 24, 1.1, ['#d8922c', '#ffe27a'], 12, { h: 6.3, wood: 7, rad: .28 }, .16, '#e4d8cc', 3.6), frostbirch: () => leafy(birchTr('#e8eaf0'), BIRCH, 24, 1.1, ['#b4d0e6', '#ffffff'], 12, { h: 6.3, wood: 7, rad: .28 }, .16, '#e8eaf0', 3.6),
    cherry: () => leafy(trunk(2.5, .27, .14, '#94726a', [[1.4, .2, 1.8, .95], [1.5, 2.3, 1.7, .95], [1.6, 4.3, 1.8, .9]], 7), CHERRY, 26, 1.2, ['#f3a3c2', '#ffeaf2'], 13, { h: 5.4, wood: 7, rad: .34 }),
    apple: () => leafy(trunk(2, .25, .14, '#a0826e', [[1.2, .6, 1.5, .9], [1.3, 2.9, 1.5, .9], [1.3, 5, 1.4, .9]], 9), APPLE, 24, 1.1, orch, 14, { h: 4.6, wood: 7, rad: .32 }, .22, '#8a7060', 1.9),
    jungle: () => leafy(oakTr('#9a8468', 1.7), TALL, 26, 1.6, ['#2f8448', '#a4d860'], 16, { h: 9, wood: 10, rad: .46 }, .34, '#9a8468', 5), flame: () => leafy(oakTr('#9a7c68'), FLAT, 20, 1.2, ['#d4452e', '#ffb45a'], 17, { h: 5.4, wood: 8, rad: .4 }, .3, '#9a7c68', 3.8), acacia: () => leafy(oakTr('#a0805c'), FLAT, 18, 1.1, ['#7f8f3c', '#c8c866'], 18, { h: 5.4, wood: 7, rad: .38 }, .28, '#a0805c', 3.8),
    palm: () => palm(5.8, ['#3f8a48', '#b4d468']), datepalm: () => palm(4.4, ['#5f8a48', '#c4cc78'], { date: 1 }),
    cactus: () => { const mk = d => { const b = new Build(6), c = '#5f9a5c', s = d ? 6 : 12; b.jit = .03; const rib = (v, k) => k.multiplyScalar(d ? 1 : .84 + .3 * (Math.round(Math.atan2(v.z, v.x) / TAU * 12) % 2)); b.add(new THREE.CapsuleGeometry(.3, 2.6, d ? 2 : 5, s), c, 0, 1.5, 0, 0, 0, 0, 1, 1, 1, rib); for (const [k, y, h, t] of [[1, 1.3, 1, 0], [-1, 1.75, .8, .5]]) { b.add(new THREE.CapsuleGeometry(.17, .5, 2, s), c, k * .5 * Math.cos(t), y, k * .5 * Math.sin(t), 0, -t, Math.PI / 2, 1, 1, 1, rib); b.add(new THREE.CapsuleGeometry(.17, h, d ? 2 : 4, s), c, k * .82 * Math.cos(t), y + h / 2, k * .82 * Math.sin(t), 0, 0, 0, 1, 1, 1, rib); } return b.geos().solid; }, f = new Build(7); for (const [x, y, z] of [[0, 3.1, 0], [.82, 2.5, 0], [-.72, 2.72, -.39], [.2, 3, .16]]) for (let i = 0; i < 6; i++) f.sph(.07, i % 2 ? '#ff7aa8' : '#ffb0c8', x + Math.cos(i * 1.05) * .08, y, z + Math.sin(i * 1.05) * .08, 1, .6, 1, 0, 0, 0, 6); return { tr: mk(0), lf: f.geos().solid, mat: matPine, dep: depPine, h: 3.4, wood: 5, rad: .42, lo: mk(1) }; },
    bigcap: () => { const tr = new Build(4); tr.add(new THREE.CylinderGeometry(.3, .55, 4.7, 12, 6), '#e4d8f0', 0, 2.35, 0, 0, 0, 0, 1, 1, 1, v => { const t = v.y / 4.7 + .5; v.x += Math.sin(t * 2.6) * .22; }); tr.tor(.42, .09, '#f4ecfa', .2, 3.7, 0, Math.PI / 2); const c = ['#5a62d8', '#d8a0ff']; return { tr: tr.geos().solid, lf: capGeo(c, 18), mat: capMat(), dep: depPine, h: 6.4, wood: 7, rad: .5, lo: joinGeo(stem(4.6, .5, '#cfc2e2'), capGeo(c, 8, 4.6, 2.1, 0)) }; }
  };
  const TYPES = {}; for (const k of W.trees) { TYPES[k] = SPECIES[(W.as || {})[k] || k](); }
  { const T = TYPES.apple, b = new Build(3), r = rng(77), [c1, c2] = W.fruit || ['#d8343f', '#eaa53a']; if (T.date) for (let i = 0; i < 40; i++) { const a = (i % 4) * 1.57 + r.range(-.3, .3); b.sph(.08, r() < .6 ? '#c8702c' : '#e8a04a', .9 + Math.cos(a) * .42, 4 - r() * .8, Math.sin(a) * .42, 1, 1.4, 1, 0, 0, 0, 6); } else for (let i = 0; i < 22; i++) { const a = r() * TAU, y = r.range(2.2, 3.7), d = 1.45 * Math.sqrt(1 - ((y - 2.9) / 1.6) ** 2) + .1; b.sph(.105, r() < .7 ? c1 : c2, Math.cos(a) * d, y, Math.sin(a) * d, 1, 1, 1, 0, 0, 0, 8); } T.fruit = b.geos().solid; }

  const spots = {}, far = []; for (const k in TYPES) spots[k] = [];
  const freeOf = (x, z, r) => pathD(x, z) > r && L.waterY(x + 1.5, z) < -50 && L.waterY(x - 1.5, z) < -50 && L.waterY(x, z + 1.5) < -50 && L.waterY(x, z - 1.5) < -50;
  L.freeOf = freeOf;
  const cellOf = (x, z) => Math.floor(x / 4) * 4096 + Math.floor(z / 4), used = new Map(), plant = (k, x, z) => { spots[k].push([x, z]); const c = cellOf(x, z); (used.get(c) || used.set(c, []).get(c)).push([x, z]); };
  const taken = (x, z, r) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const s of used.get(cellOf(x + i * 4, z + j * 4)) || []) if (hyp(s[0] - x, s[1] - z) < r) return true; return false; };
  const marked = (x, z) => W.places.some(p => p.mark && hyp(p.x - x, p.z - z) < p.r * .72) || hyp(x + 9.5, z - 9) < 6;
  if (typeof W.groves === 'object') for (const k in W.groves) if (Array.isArray(W.groves[k])) for (const [x, z] of W.groves[k]) { const X = x + R.range(-2, 2), Q = z + R.range(-2, 2); if (freeOf(X, Q, 2)) plant(k, X, Q); }
  if (W.groves.palm === 'lakes') for (const [a, c, rx, rz] of W.lakes) for (let i = 0; i < rx * 2.2; i++) { const t = R() * TAU, d = R.range(1.18, 1.7), x = a + Math.cos(t) * rx * d, z = c + Math.sin(t) * rz * d; if (freeOf(x, z, 2.6) && slope(x, z) < .8 && !taken(x, z, 3)) plant('palm', x, z); }
  if (W.groves.palm === 'shore') for (let i = 0; i < 5200; i++) { const x = R.range(-280, 290), z = R.range(4, 540), h = hAt(x, z); if (h > 2.7 && h < 4.3 && R() < .5 && freeOf(x, z, 2.6) && slope(x, z) < .6 && !taken(x, z, 4.4) && !marked(x, z) && landD(x, z) < RAD) plant('palm', x, z); }
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) plant('apple', ox + i * 6.4 + R.range(-1, 1), oz + j * 6 + R.range(-1, 1));
  for (let z = -30; z < 620; z += 5.4) for (let x = -350; x < 350; x += 5.4) {
    const X = x + R.range(-2.4, 2.4), Z = z + R.range(-2.4, 2.4), d = landD(X, Z); if (d > RAD + 8 || Z < cliffZ(X) + 4) continue;
    const s = slope(X, Z), f = forest(X, Z), h = hAt(X, Z); if (W.sea && h < 4 || s > 1.25 || R() > (f * .8 + .03) * W.dens || !freeOf(X, Z, 3) || hyp(X, Z - 6) < 15 || hyp(X - pool.x, Z - pool.z) < 14 || taken(X, Z, 3.4) || marked(X, Z) || lavas.length && L.lava(X, Z) || W.cone && hyp(X - W.cone[0], Z - W.cone[1]) < W.cone[2] * .8 || h > W.pal.sn[1] + 6) continue;
    plant(W.mix(N(X * .03 + 60, Z * .03), d, s), X, Z);
  }
  if (W.far) for (let z = LAND.z0 + 20; z < LAND.z0 + LAND.size - 20; z += 8.5) for (let x = -480; x < 480; x += 8.5) {
    const X = x + R.range(-4, 4), Z = z + R.range(-4, 4), d = landD(X, Z); if (d < RAD + 6 && Z > cliffZ(X) + 4 || d > RAD + 110 || Math.abs(Z - cliffZ(X)) < 6 && Math.abs(X) < 125) continue;
    const y = hAt(X, Z), s = slope(X, Z); if (y > 66 + N(X * .05, Z * .05) * 14 || s > 1.5 || R() < .3) continue; far.push([X, y, Z]);
  }
  const mm = new THREE.Matrix4(), qq = new THREE.Quaternion(), up = V3(0, 1, 0), tint = new THREE.Color(), inst = (g, m, c, sh, tinted) => { const i = new THREE.InstancedMesh(g, m, Math.max(1, c)); i.castShadow = i.receiveShadow = !!sh; i.frustumCulled = false; i.count = 0; i.tinted = tinted; sc.add(i); return i; };
  L.inst = inst;
  const NEAR = 420; /* how many of one kind can be drawn in full at once */
  for (const k in spots) {
    const T = TYPES[k], c = Math.min(NEAR, spots[k].length); T.meshes = [inst(T.tr, M.land, c, 1), inst(T.lf, T.mat, c, 1, 1)]; T.meshes[1].customDepthMaterial = T.dep; T.meshes[1].receiveShadow = false; T.low = [inst(T.lo, k === 'bigcap' ? T.mat : matPine, spots[k].length, 0, 1)]; if (T.fruit) T.fm = inst(T.fruit, M.land, c, 1);
    T.list = spots[k].map(([x, z], i) => {
      const s = R.range(.82, 1.28) * (/pine|spruce/.test(k) ? 1.12 : 1) * (k === 'bigcap' ? R.range(.7, 1.5) : 1), sy = hAt(x, z), y = sy - .15 - (W.deep && k !== 'apple' ? 1.1 : 0), t = { id: k + i, k, i, x, y, sy, z, s, r: R() * TAU, h: T.h * s, rad: T.rad * s, wood: T.wood, up: true, fruit: true };
      mm.compose(V3(x, y, z), qq.setFromAxisAngle(up, t.r), V3(s, s, s)); t.m = mm.clone(); const j = R.range(-1, 1); t.tint = new THREE.Color().setRGB(1 + j * .1, 1 + R.range(-.06, .06), 1 - j * .12); L.trees.push(t); return t;
    });
  }
  L.types = TYPES; L.reach = 92;
  const drawTrees = (x, z) => { for (const k in TYPES) { const T = TYPES[k]; let n = 0; for (const t of T.list) t.near = t.up && hyp(t.x - x, t.z - z) < L.reach && n++ < T.meshes[0].instanceMatrix.count; fillSet(T.meshes, T.list, t => t.near); fillSet(T.low, T.list, t => t.up && !t.near); if (T.fm) fillSet([T.fm], T.list, t => t.near && t.fruit); } };
  /* called as you walk: everything that depends on how near you are */
  L.groups = []; L.refresh = (x, z, force) => { const o = L.seenAt; if (!force && o && hyp(o[0] - x, o[1] - z) < 9) return; L.seenAt = [x, z]; L.tileLOD(x, z); drawTrees(x, z); for (const g of L.groups) fillSet(g.ms, g.ps, p => p.on && hyp(p.x - x, p.z - z) < g.reach); };
  L.redraw = () => L.refresh(...(L.seenAt || [0, 0]), true);
  L.setTree = (t, on) => { t.up = on; const cut = L.trees.filter(o => !o.up); L.stumps.count = Math.min(cut.length, L.stumps.instanceMatrix.count); cut.slice(0, L.stumps.count).forEach((o, i) => L.stumps.setMatrixAt(i, new THREE.Matrix4().makeTranslation(o.x, o.sy - .05, o.z))); L.stumps.instanceMatrix.needsUpdate = true; L.redraw(); };
  { const b = new Build(4); b.cyl(.3, .38, .5, '#7a5846', 0, .2, 0).cyl(.27, .27, .03, '#e2bd8c', 0, .46, 0).tor(.16, .012, '#c4935f', 0, .478, 0, Math.PI / 2).tor(.08, .01, '#c4935f', 0, .478, 0, Math.PI / 2); L.stumps = new THREE.InstancedMesh(b.geos().solid, M.land, L.trees.length); L.stumps.count = 0; L.stumps.frustumCulled = false; L.stumps.castShadow = L.stumps.receiveShadow = true; sc.add(L.stumps); }
  if (far.length) { const g = pineGeo(3, 7, 6, ...({ frost: ['#4a747c', '#eef6ff'], ember: ['#2f3c3a', '#8a7048'], moon: ['#2c3870', '#8494dc'] }[W.id] || [])), m = new THREE.InstancedMesh(g, matPine, far.length); far.forEach(([x, y, z], i) => { const s = R.range(.9, 1.7); mm.compose(V3(x, y - 2.3 * s, z), qq.setFromAxisAngle(up, R() * 6), V3(s, s * R.range(1, 1.25), s)); m.setMatrixAt(i, mm); tint.setHSL(.36, .1, R.range(.78, 1)); m.setColorAt(i, tint); }); m.frustumCulled = false; sc.add(m); L.far = m; L.farN = far.length; }

  /* ---- boulders: any of these can be broken up for stone ---- */
  {
    const ca = '#' + lin(0).setRGB(...W.pal.rB.map(v => (v / 255) ** 2.2 * .72)).getHexString(), cb = '#' + lin(0).setRGB(...W.pal.moss.map(v => (v / 255) ** 2.2)).getHexString(), top = W.id === 'frost' ? '#f6faff' : cb;
    const vs = [1, 2, 3].map(i => { const b = new Build(i * 7); b.rock(1, ca, 0, .35, 0, 1.15, .8, 1); if (i === 2) b.rock(.55, ca, .9, .1, .4); b.sph(.62, top, -.1, .72, 0, 1.15, .42, 1.05); return b.geos().solid; });
    const list = []; const put = (x, z, s, sink = .15) => list.push([x, hAt(x, z) - sink * s, z, s]);
    for (const [x, z, s] of [[-3.1, 1.6, 1.25], [3.3, 1.4, 1.35], [-4.6, 3, .8], [4.7, 3.4, .7], [-6, 2.2, 1.5], [6.6, 2.6, 1.35]]) put(x, z, s); const fixed = list.length + 6;
    for (const [x, z, s] of [[-10.4, 6, 1.4], [9.5, 10, 1.6], [-8.4, 3.4, 1.2], [6, 5.5, 1.3], [7.5, 16, .9], [-8.5, 18, .8]]) put(FX + x, z, s);
    for (let i = 0; i < 5200 && list.length < 430; i++) { const x = R.range(-330, 330), z = R.range(4, 585); if (landD(x, z) > RAD - 6 || slope(x, z) > 1 || !freeOf(x, z, 2.6) || hyp(x, z - 6) < 12 || marked(x, z) || lavas.length && L.lava(x, z) || taken(x, z, 1.6)) continue; put(x, z, R.range(.35, 1.4) * (R() < .15 ? 1.6 : 1)); }
    const items = list.map(([x, y, z, s], i) => ({ id: 'b' + i, rock: i >= fixed, x, z, y, s, rad: s > .5 ? s * .95 : 0, up: true, m: new THREE.Matrix4().compose(V3(x, y, z), new THREE.Quaternion().setFromAxisAngle(up, R() * 6), V3(s, s, s)) }));
    L.boulders = items; L.rocks.push(...items.filter(o => o.rad)); const ms = vs.map((g, v) => inst(g, M.land, Math.ceil(list.length / 3), 1)); L.drawRocks = () => ms.forEach((m, v) => fillSet([m], items.filter((_, i) => i % 3 === v), o => o.up)); L.drawRocks();
  }

  /* ---- grass and flowers: a patch that wraps around you, placed on the GPU ---- */
  const scatter = (geo, count, size, chan, key, o) => {
    const g = new THREE.InstancedBufferGeometry(); for (const a in geo.attributes) g.setAttribute(a, geo.attributes[a]); g.index = geo.index;
    const r = rng(o.seed), a = new Float32Array(count * 4); for (let i = 0; i < count; i++) a.set([r(), r(), r(), r()], i * 4);
    g.setAttribute('off', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = count;
    const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, vertexColors: true });
    m.onBeforeCompile = s => {
      landU(s); s.uniforms.uSize = { value: size };
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 off;uniform float uT,uSize,uWind;uniform vec3 uEye;${W.deep ? 'uniform sampler2D uDug;' : ''}varying float vK;varying vec3 vG;${GLSL_NOISE}${GLSL_LAND}`)
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,1.,0.);')
        .replace('#include <begin_vertex>', `vec2 b=off.xy*uSize;vec2 cell=floor((uEye.xz-b)/uSize+.5);vec2 q=b+cell*uSize;float hh=h21(cell+off.zw*7.);
          vec2 uvh=(q-uLR.xy)*uLR.zw;vec4 mk=texture2D(uMask,uvh);float y=texture2D(uHgt,uvh).r;float dd=distance(q,uEye.xz);
          float keep=step(hh${o.sparse ? '+' + o.sparse : ''},mk.${chan}*${F(o.much)})*smoothstep(uSize*.5,uSize*.36,dd);${W.deep ? `keep*=step(${dugAt('q')},.9);` : ''}
          float sc=keep*mix(.65,1.25,off.z)*${o.scale || '1.'};float an=off.w*6.2831;mat2 ro=mat2(cos(an),sin(an),-sin(an),cos(an));
          vec3 transformed=position*sc;transformed.xz=ro*transformed.xz;float tip=position.y;
          float w1=sin(uT*1.5+q.x*.32+q.y*.27)+.5*sin(uT*3.1+q.x*1.1);transformed.x+=(w1*.09*uWind+.05)*tip*tip*sc*${o.bend || '1.6'};transformed.z+=cos(uT*1.2+q.x*.4)*.05*tip*tip*sc*uWind;
          vec2 aw=q-uEye.xz;float ps=smoothstep(.9,.2,length(aw));transformed.xz+=normalize(aw+.001)*ps*.35*tip;transformed.y*=1.-ps*.5;
          transformed+=vec3(q.x,y-.04,q.y);if(keep<.02)transformed=vec3(0.,-999.,0.);vK=tip;vG=grassCol(q,mk.g);`);
      if (o.flower) s.vertexShader = s.vertexShader.replace('vK=tip;vG=grassCol(q,mk.g);', `vK=tip;vG=grassCol(q,mk.g);
          if(color.r>.9&&color.b>.9){float k=vn(q*.09+5.)*.75+hh*.35;vec3 pc=k<.38?sr(255.,214.,76.):k<.55?sr(250.,248.,255.):k<.72?sr(150.,126.,240.):k<.86?sr(245.,120.,160.):sr(238.,84.,74.);vColor=pc;}`);
      else {
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vK;varying vec3 vG;').replace('#include <color_fragment>', 'diffuseColor.rgb=vG*mix(.8,1.55,min(vK*1.7,1.))+vec3(.03,.03,0.)*vK*vK;');
      }
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;');
      if (o.flower && W.glowBloom) { s.uniforms.uStar = U.stars; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uStar;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vColor*uStar*1.3;'); }
    };
    m.customProgramCacheKey = () => 'sc' + key + W.id;
    const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.receiveShadow = true; sc.add(me); return me;
  };
  {
    const P = [], C = [], r = rng(2);
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + r(), d = i ? .13 : 0, x = Math.cos(a) * d, z = Math.sin(a) * d, h = r.range(.6, 1) * .52, wx = Math.cos(a + 1.3) * .024, wz = Math.sin(a + 1.3) * .024, lx = Math.cos(a) * .12, lz = Math.sin(a) * .12; P.push(x - wx, 0, z - wz, x + wx, 0, z + wz, x + wx * .7 + lx * .4, h * .55, z + wz * .7 + lz * .4, x - wx, 0, z - wz, x + wx * .7 + lx * .4, h * .55, z + wz * .7 + lz * .4, x - wx * .7 + lx * .4, h * .55, z - wz * .7 + lz * .4, x - wx * .7 + lx * .4, h * .55, z - wz * .7 + lz * .4, x + wx * .7 + lx * .4, h * .55, z + wz * .7 + lz * .4, x + lx, h, z + lz); for (let k = 0; k < 27; k++) C.push(.5); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(P.length).fill(0).map((_, i) => i % 3 === 1 ? 1 : 0), 3));
    L.grass = scatter(g, 30000, 58, 'b', 'grass', { seed: 5, bend: '1.7', much: W.grass });
    const f = new Build(9); f.jit = 0; f.add(new THREE.CylinderGeometry(.006, .008, .34, 3, 1, true), '#5f8f3c', 0, .17, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; f.add(new THREE.CircleGeometry(.036, 5), '#ffffff', Math.cos(a) * .05, .35, Math.sin(a) * .05, -Math.PI / 2 + .35 * Math.sin(a), .35 * Math.cos(a) * -1, 0, 1.25, 1, 1); } f.add(new THREE.CircleGeometry(.026, 5), '#f0a92c', 0, .366, 0, -Math.PI / 2);
    L.flowers = scatter(f.geos().solid, 5600, 62, 'a', 'flower', { seed: 6, flower: true, sparse: '.0', scale: W.glowBloom ? '1.7' : '1.45', bend: '.8', much: W.blooms });
  }

  /* ---- bridges and dock ---- */
  L.rails = []; L.bridges = W.bridges.map(([ri, bz, half]) => {
    const bx = rivers[ri].reduce((a, p) => Math.abs(p[1] - bz) < Math.abs(a[1] - bz) ? p : a)[0], by = Math.max(hAt(bx - half + .4, bz), hAt(bx + half - .4, bz)) + .12, b = new Build(12), dy = u => .75 * (1 - u * u), c = Math.round(half / .52), pn = Math.round(half / 1.2), pw = half / (pn + .1);
    for (let i = -c + 1; i < c; i++) { const u = i / c; b.box(.47, .09, 2.5, i % 3 ? '#b07f55' : '#c08f62', u * half, dy(u), 0, 0, 0, -.14 * u, .02); }
    for (const s of [-1, 1]) for (let i = -pn; i <= pn; i++) { const u = i * pw / half; b.box(.13, 1, .13, '#8a5f43', i * pw, dy(u) + .45, s * 1.2, 0, 0, 0, .03); if (i < pn) { const u2 = (i + 1) * pw / half, a = Math.atan2(dy(u2) - dy(u), pw); b.box(pw + .06, .1, .1, '#9c6d4b', (i + .5) * pw, (dy(u) + dy(u2)) / 2 + .9, s * 1.2, 0, 0, a, .03); b.box(pw + .06, .06, .06, '#9c6d4b', (i + .5) * pw, (dy(u) + dy(u2)) / 2 + .5, s * 1.2, 0, 0, a, .02); } }
    const m = b.mesh(false); m.position.set(bx, by, bz); sc.add(m);
    L.plats.push((x, z) => Math.abs(x - bx) < half && Math.abs(z - bz) < 1.15 ? by + dy((x - bx) / half) + .05 : -99);
    L.rails.push({ x0: bx - half + .2, x1: bx + half - .2, z: bz + 1.2, y: by }, { x0: bx - half + .2, x1: bx + half - .2, z: bz - 1.2, y: by }); return { x: bx, z: bz, y: by };
  }); L.bridge = L.bridges[0];
  {
    const [px, pz, ax] = W.dock, dz = ax === 'z' ? 1 : 0, dx = 1 - dz; let s0 = 0; for (let s = -18; s < 18; s += .25) if (hAt(px + dx * s, pz + dz * s) > 2.62) s0 = s; const x0 = px + dx * (s0 - .4), z0 = pz + dz * (s0 - .4);
    const d = new Build(13); for (let i = 0; i < 26; i++) d.box(.46, .08, 2, i % 4 ? '#b98a5f' : '#a57750', i * .5, 0, 0, 0, d.r() * .03, 0, .02); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) d.cyl(.09, .1, 2.8, '#86604a', i * 3.1 + .3, -.85, s * .95, 0, 0, 0, 8);
    const q = d.mesh(false); q.position.set(x0, 2.72, z0); q.rotation.y = dz ? -Math.PI / 2 : 0; sc.add(q); L.dock = { x: x0 + dx * 6, z: z0 + dz * 6 }; L.plats.push((x, z) => { const a = (x - x0) * dx + (z - z0) * dz, b = (x - x0) * dz + (z - z0) * dx; return a > -.4 && a < 12.9 && Math.abs(b) < 1.05 ? 2.77 : -99; });
  }

  /* ---- landmarks, each with a chest to find ---- */
  L.solid = (x, z, rad, top) => L.rocks.push({ x, z, rad, top });
  for (const p of flats) { p.y = hAt(p.x, p.z); landmark(p, L, N, rng(seed ^ (p.x * 31 + p.z))); }
  W.places.forEach((p, i) => { if (!p.mark && !p.to && p.say && p !== field) L.chests.push({ id: 'p' + i, x: p.x + 2.5, y: hAt(p.x + 2.5, p.z + 2), z: p.z + 2, r: .6 }); });
  worldGate(L);

  /* ---- things to gather ---- */
  const scatterPick = (kind, count, ok, area) => { let made = 0, id = L.picks.filter(p => p.kind === kind).length; for (let i = 0; i < count * 70 && made < count; i++) { const [x, z] = area(); if (landD(x, z) > RAD - 16 || z < 4 || slope(x, z) > .7 || !ok(x, z) || L.lava(x, z) || marked(x, z)) continue; if (pickNear(x, z) || taken(x, z, .95) || rockNear(x, z)) continue; const p = { id: kind[0] + kind[1] + (id + made), kind, x, y: hAt(x, z), z, r: R() * TAU, s: R.range(.85, 1.2) }; L.picks.push(p); const c = cellOf(x, z); (pg.get(c) || pg.set(c, []).get(c)).push(p); made++; } };
  const pg = new Map(), rg = new Map(); for (const o of L.rocks) { const c = cellOf(o.x, o.z); (rg.get(c) || rg.set(c, []).get(c)).push(o); } const look = (g, x, z, f) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const o of g.get(cellOf(x + i * 4, z + j * 4)) || []) if (f(o)) return true; return false; }, pickNear = (x, z) => look(pg, x, z, p => hyp(p.x - x, p.z - z) < 1.6), rockNear = (x, z) => look(rg, x, z, o => hyp(o.x - x, o.z - z) < o.rad + .4);
  const all = () => [R.range(-326, 326), R.range(5, 580)], near = (cx, cz, r) => () => { const a = R() * TAU, d = Math.sqrt(R()) * r; return [cx + Math.cos(a) * d, cz + Math.sin(a) * d]; };
  const land = W.sea ? (x, z) => hAt(x, z) > 2.5 : () => true, dry = (x, z) => freeOf(x, z, 1.3) && land(x, z), open_ = W.dry || W.sea, wood = (x, z) => dry(x, z) && (open_ || forest(x, z) > .3), open = (x, z) => dry(x, z) && (open_ || forest(x, z) < .4);
  const shore = (a, b) => (x, z) => { const y = hAt(x, z), wy = Math.max(L.waterY(x + 1.8, z), L.waterY(x - 1.8, z), L.waterY(x, z + 1.8), L.waterY(x, z - 1.8)); return wy > -50 && y - wy > a && y - wy < b; };
  const coast = () => { const l = W.lakes.length ? R.pick(W.lakes) : R.pick(W.islands), a = R() * TAU, d = R.range(.85, 1.3); return [l[0] + Math.cos(a) * l[2] * d, l[1] + Math.sin(a) * l[3] * d]; }, banks = () => { const p = R.pick(R.pick(rivers)); return near(p[0], p[1], 6)(); };
  scatterPick('wood', 14, dry, near(2, 30, 26)); scatterPick('wood', 230, wood, all);
  scatterPick('stone', 8, dry, near(0, 12, 18)); scatterPick('stone', 190, dry, all);
  scatterPick('berry', 6, dry, near(14, 32, 20)); scatterPick('berry', 90, dry, all);
  scatterPick('mushroom', 10, dry, near(-20, 80, 40)); scatterPick('mushroom', 110, wood, all); scatterPick('herb', 8, open, near(24, 28, 18)); scatterPick('herb', 90, open, all);
  scatterPick('carrot', 20, open, near(8, 52, 40)); scatterPick('carrot', 40, open, all); scatterPick('potato', 20, open, near(-10, 60, 44)); scatterPick('potato', 40, open, all);
  scatterPick('wheat', 34, dry, near(field.x, field.z, 13)); scatterPick('wheat', 40, open, all); scatterPick('flower', 110, open, all);
  scatterPick('fibre', 120, shore(-.35, .5), () => R() < .6 ? coast() : banks()); scatterPick('clay', 60, shore(0, .7), () => R() < .7 ? coast() : banks()); scatterPick('egg', 28, shore(.3, 1.3), coast);
  if (W.id !== 'valley') scatterPick(W.id === 'moon' ? 'glowcap' : 'crystal', 40, dry, all);
  TYPES.apple.list.forEach((t, i) => L.picks.push({ id: 'apple' + i, kind: 'apple', x: t.x, y: t.y + .15, z: t.z, r: 0, s: 1, tree: t }));
  [[17, -13], [20, -8], [15, -18]].forEach(([a, c], i) => { const x = ox + a, z = oz + c; L.picks.push({ id: 'honey' + i, kind: 'honey', x, y: hAt(x, z), z, r: -1.2 + i * .3, s: 1 }); L.hives.push({ x, z }); L.rocks.push({ x, z, rad: .5 }); });
  L.woods = L.picks.filter(p => p.kind === 'wood');

  /* ---- colliders in a coarse grid ---- */
  const hk = (i, j) => (i + 512) * 2048 + j + 512, addC = o => { for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const k = hk(Math.floor(o.x / 6) + i, Math.floor(o.z / 6) + j); (L.hash.get(k) || L.hash.set(k, []).get(k)).push(o); } }, none = [];
  L.trees.forEach(addC); L.rocks.forEach(addC); L.near = (x, z) => L.hash.get(hk(Math.floor(x / 6), Math.floor(z / 6))) || none;
  const cells = new Map(); for (const p of L.picks) { const k = hk(Math.floor(p.x / 8), Math.floor(p.z / 8)); (cells.get(k) || cells.set(k, []).get(k)).push(p); }
  L.picksNear = (x, z) => { const o = []; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const l = cells.get(hk(Math.floor(x / 8) + i, Math.floor(z / 8) + j)); if (l) o.push(...l); } return o; };

  /* ---- cave doorway ---- */
  {
    const b = new Build(21), r = rng(5), [sa, sb] = W.inn.arch || ['#c4ae9c', '#ae9789'], ivy = W.inn.vine || ['#6f9a45', '#93b85a'];
    for (let i = 0; i < 13; i++) { const a = Math.PI * (i + .5) / 13, q = 1.72; b.rock(.42, r() < .5 ? sa : sb, Math.cos(a) * q, 1.62 + Math.sin(a) * q * .92, .1 + r() * .15, 1.1, .85, 1.1, r() * 6); }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) b.rock(.5, r() < .5 ? sa : sb, s * (1.78 + r() * .12), .1 + i * .48, .12 + r() * .15, .95, .75, 1.1, r() * 6);
    for (let i = 0; i < 34; i++) { const a = r() * Math.PI, l = r.range(.3, 1.1), x = Math.cos(a) * 1.8, y = 1.8 + Math.sin(a) * 1.8; for (let k = 0; k < l * 7; k++) b.leaf(.13, .16, k % 3 ? ivy[0] : ivy[1], x + r.range(-.05, .05), y - k * .13, .52 + r() * .1, .5 + r() * .5, r() * 6, r.range(-1, 1)); }
    for (let i = 0; i < 12; i++) { const a = r() * Math.PI; b.sph(.05, r.pick(['#ffd8e4', '#fff3c4', '#ff9fb8']), Math.cos(a) * 1.85, 1.75 + Math.sin(a) * 1.8, .6, 1, 1, .6, 0, 0, 0, 6); }
    const m = b.mesh(false); m.position.set(0, LAND.mouthY, .75); sc.add(m);
    const lan = new Build(22); for (const s of [-1, 1]) { lan.at(s * 2.9, 0, 2.6).cyl(.05, .07, 1.7, '#7b5743', 0, .85, 0).box(.36, .06, .06, '#7b5743', -s * .14, 1.66, 0).box(.24, .05, .24, '#5e4238', -s * .28, 1.55, 0).box(.2, .04, .2, '#5e4238', -s * .28, 1.2, 0).glow().box(.16, .28, .16, '#ffcf7a', -s * .28, 1.38, 0).glow(false); }
    const lm = lan.mesh(false); lm.position.set(0, LAND.mouthY, 0); sc.add(lm); L.doorGlow = [-1, 1].map(s => { const h = halo('#ffb85c', 1.6, .3); h.position.set(s * 2.62, LAND.mouthY + 1.38, 2.6); sc.add(h); return h; });
  }

  /* ---- light ---- */
  L.sun = new THREE.DirectionalLight('#fff', 3); L.sun.castShadow = true; const sh = L.sun.shadow; sh.mapSize.set(2048, 2048); Object.assign(sh.camera, { left: -52, right: 52, top: 52, bottom: -52, near: 1, far: 330 }); sh.bias = -.0006; sh.normalBias = .09; sc.add(L.sun, L.sun.target);
  L.hemi = new THREE.HemisphereLight('#fff', '#888', 1); sc.add(L.hemi); sc.fog = new THREE.FogExp2('#cde', .0030);
  L.hand = new THREE.PointLight('#ffcf94', 0, 13, 1.6); sc.add(L.hand);
  L.pts = [0, 1, 2].map(() => { const p = new THREE.PointLight('#ffb765', 0, 13, 1.6); sc.add(p); return p; });

  /* ---- floating specks ---- */
  { const a = W.air; L.pollen = emitter({ n: a.n, spread: a.spread, vel: a.vel, life: 9, size: a.size, color: a.color, alpha: a.alpha, wrap: true, wobble: .5, twinkle: !!a.tw, add: W.id !== 'frost' }); L.flies = emitter({ n: 90, spread: [20, 2.2, 20], vel: [.1, 0, .05], life: 9, size: .16, color: W.flies, alpha: 1, wrap: true, twinkle: true, wobble: 1.1 }); sc.add(L.pollen, L.flies); }

  /* ---- light through the day ---- */
  const K = [[0, '#0e1a45', '#33508c', '#b4c8ff', 1.15, '#7f98e0', '#475a7c', 1.85, 1], [4.8, '#16265a', '#5a5f96', '#9db8ff', .6, '#6a7cc0', '#33405a', 1.1, .85], [6, '#4d6db8', '#ffb592', '#ffab70', 1.3, '#a9a6cf', '#6d5a55', 1.25, .15], [7.6, '#3f86d8', '#ffe2c0', '#ffdcae', 2.7, '#b9d3f2', '#8a7a5c', 1.35, 0], [12, '#2d78d2', '#c3e2f7', '#fff4e0', 3.3, '#bcd9f7', '#8f8a62', 1.45, 0], [16.6, '#3a7ccb', '#f4e2c4', '#ffe3b0', 3, '#bcd3f0', '#90805c', 1.4, 0], [18.7, '#5a6cb6', '#ffa877', '#ff9a58', 2.3, '#c4b4d8', '#8a6d60', 1.6, 0], [20, '#36418a', '#c77d95', '#d98aa0', 1, '#a298d2', '#5d5570', 1.65, .4], [21.4, '#15235a', '#3f5596', '#b4c8ff', 1.1, '#7f98e0', '#475a7c', 1.8, 1], [24, '#0e1a45', '#33508c', '#b4c8ff', 1.15, '#7f98e0', '#475a7c', 1.85, 1]].map(k => k.map((v, i) => typeof v === 'string' ? lin(v) : v));
  /* each world leans the sky towards its own colours */
  if (W.sky) { const { z, h, s, g, a } = W.sky, lum = c => c.r * .3 + c.g * .59 + c.b * .11, lean = (c, to, k) => { const t = lin(to), f = clamp(lum(c) / Math.max(.02, lum(t)), 0, 3); c.lerp(t.multiplyScalar(f), k); }; for (const k of K) { const q = k[8] > .8 ? a * .45 : a; lean(k[1], z, q); lean(k[2], h, q); lean(k[3], s, q * .7); lean(k[5], h, q * .5); lean(k[6], g, q); } }
  const c1 = new THREE.Color(), dir = V3();
  L.setTime = (t0, eye) => {
    const t = W.dusk && t0 > 5.4 && t0 < 20.2 ? 5.4 + 1.05 * Math.sin((t0 - 5.4) / 14.8 * Math.PI) : t0;
    let i = 0; while (i < K.length - 2 && K[i + 1][0] <= t) i++; const a = K[i], b = K[i + 1], f = smooth(a[0], b[0], t), mix = (n, c) => c.copy(a[n]).lerp(b[n], f), num = n => lerp(a[n], b[n], f);
    mix(1, U.zen.value); mix(2, U.hor.value); U.stars.value = num(8);
    U.stars.value = Math.max(W.stars, U.stars.value);
    const s = clamp((t - 5.4) / 14.8, 0, 1) * Math.PI, night = t < 5.4 || t > 20.2;
    dir.set(Math.cos(s) * .85, Math.sin(s) * .95 + .06, .52).normalize(); U.sunDir.value.copy(dir);
    if (night) dir.set(-.35, .85, .45).normalize();
    mix(3, L.sun.color); L.sun.intensity = num(4) * (night ? 1 : clamp(dir.y * 5, .15, 1)) * (W.dusk && !night ? 1.5 : 1); U.sunCol.value.copy(L.sun.color).multiplyScalar(num(4) * .32);
    mix(5, L.hemi.color); mix(6, L.hemi.groundColor); L.hemi.intensity = num(7) * (W.dusk && !night ? 1.45 : 1); U.amb.value = clamp(num(4) * .26 + .12, .2, 1);
    sc.fog.color.copy(U.hor.value).lerp(c1.copy(U.zen.value), .18);
    const tx = 104 / 2048, cx = Math.round(eye.x / tx) * tx, cz = Math.round(eye.z / tx) * tx; L.sun.target.position.set(cx, eye.y, cz); L.sun.position.set(cx + dir.x * 160, eye.y + dir.y * 160, cz + dir.z * 160);
    U.dayIn.value.copy(U.zen.value).lerp(U.hor.value, .6).multiplyScalar(1.25).add(c1.copy(L.sun.color).multiplyScalar(num(4) * .12));
    const dk = U.stars.value, air = W.air; L.flies.material.uniforms.uA.value = dk; L.pollen.material.uniforms.uA.value = air.day ? air.alpha * (1 - dk) : air.alpha * (air.tw ? 1 : lerp(1, .55, dk)); L.doorGlow.forEach(h => h.material.opacity = .12 + .5 * dk); L.flies.visible = dk > .02; L.pollen.visible = !air.day || dk < .98;
  };
  sc.fog.density = W.fog;
  L.dispose = () => { const seen = new Set(); sc.traverse(o => { if (o.geometry && o.geometry !== M.blobGeo) o.geometry.dispose(); for (const m of [].concat(o.material || [])) if (!seen.has(m) && !Object.values(M).includes(m) && m !== M.land.glow && m !== M.under.glow) { seen.add(m); m.dispose(); } if (o.isInstancedMesh) o.dispose(); }); ht.dispose(); mt.dispose(); if (L.dugTex) L.dugTex.dispose(); leafTex.dispose(); if (L.sun.shadow.map) L.sun.shadow.map.dispose(); };
  return L;
}

/* A painted map of the land, used by the map panel */
function paintValley(L, size = 640) {
  const span = 690, c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'), im = g.createImageData(size, size), X0 = -span / 2, Z0 = LAND.cz - span / 2, S = span / size, P = W.pal, mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const x = X0 + i * S, z = Z0 + j * S, h = L.h(x, z), sl = (L.h(x + 1.6, z) - L.h(x - 1.6, z)) * .36 + (L.h(x, z + 1.6) - L.h(x, z - 1.6)) * .36, wy = L.waterY(x, z), o = (j * size + i) * 4;
    let q; if (h < wy) { const d = clamp((wy - h) / 3, 0, 1); q = mix([128, 204, 208], [58, 132, 172], d); } else {
      const k = (Math.round((z - LAND.z0) / L.st) * L.w + Math.round((x - LAND.x0) / L.st)) * 4, p = L.mask[k] / 255, f = L.mask[k + 1] / 255;
      q = mix(mix(P.gB, P.gF, f * .8), P.dB, p); if (h < (W.sea ? 3.6 : 2.7)) q = mix(q, P.shore, .8); q = mix(q, P.rB, smooth(.7, 1.3, L.slope(x, z))); q = mix(q, P.top, smooth(P.sn[0] + 4, P.sn[1] + 2, h)); for (const v of L.lavas) if (hyp(x - v.x, z - v.z) < v.r) q = [255, 128, 52]; const s = clamp(1 + sl * .22, .62, 1.25); q = q.map(v => v * s); }
    if (landD(x, z) > LAND.R + 4) q = mix(q, [59, 34, 51], .38); im.data[o] = q[0]; im.data[o + 1] = q[1]; im.data[o + 2] = q[2]; im.data[o + 3] = 255;
  }
  g.putImageData(im, 0, 0); const col = { pine: '#3f6f55', oak: '#6f9444', birch: '#d6bb4c', cherry: '#f0a9c2', apple: '#6aa34e', snowpine: '#8fb0b4', spruce: '#6a94a0', frostbirch: '#dce8f4', palm: '#5f9a4c', acacia: '#94983f', cactus: '#5f9a5c', jungle: '#3f8a48', flame: '#e06a3c', darkpine: '#4a4a40', maple: '#c84a2c', goldbirch: '#e8b03c', bigcap: '#8a7ae8', bluepine: '#4a5a9c', violet: '#a070d8' };
  for (const t of L.trees) { const x = (t.x - X0) / S, y = (t.z - Z0) / S; g.fillStyle = col[t.k]; g.beginPath(); g.arc(x, y, 2.5, 0, TAU); g.fill(); }
  c.toMap = (x, z) => [(x - X0) / S, (z - Z0) / S]; return c;
}
