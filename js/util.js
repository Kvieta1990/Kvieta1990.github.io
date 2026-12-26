/* Shared helpers: maths, noise, the model builder, materials and stone textures. */
const TAU = Math.PI * 2;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
const hyp = Math.hypot;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const lin = hex => new THREE.Color(hex);

function rng(seed) {
  let a = seed >>> 0;
  const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.range = (a, b) => a + (b - a) * f();
  f.int = (a, b) => Math.floor(f.range(a, b + 1));
  f.pick = arr => arr[Math.floor(f() * arr.length)];
  f.shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  return f;
}

/* Gradient noise, roughly -1..1 */
function makeNoise(seed) {
  const r = rng(seed), p = new Uint8Array(512), gx = new Float32Array(256), gy = new Float32Array(256);
  const b = r.shuffle([...Array(256).keys()]);
  for (let i = 0; i < 512; i++) p[i] = b[i & 255];
  for (let i = 0; i < 256; i++) { const a = r() * TAU; gx[i] = Math.cos(a); gy[i] = Math.sin(a); }
  const n = (x, y) => {
    const X = Math.floor(x), Y = Math.floor(y), fx = x - X, fy = y - Y, xi = X & 255, yi = Y & 255;
    const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
    const g = (ix, iy, dx, dy) => { const h = p[p[ix & 255] + (iy & 255)]; return gx[h] * dx + gy[h] * dy; };
    return 1.5 * lerp(lerp(g(xi, yi, fx, fy), g(xi + 1, yi, fx - 1, fy), u), lerp(g(xi, yi + 1, fx, fy - 1), g(xi + 1, yi + 1, fx - 1, fy - 1), u), v);
  };
  n.fbm = (x, y, o = 4) => { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * n(x * f + i * 17.3, y * f - i * 9.1); a *= .5; f *= 2.03; } return s; };
  n.ridge = (x, y, o = 5) => { let s = 0, a = .5, f = 1, w = 1; for (let i = 0; i < o; i++) { let v = 1 - Math.abs(n(x * f + i * 11.7, y * f + i * 5.3)); v *= v * w; w = clamp(v * 1.6, 0, 1); s += a * v; a *= .5; f *= 2.05; } return s; };
  return n;
}

/* GLSL noise shared by many materials */
const GLSL_NOISE = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
`;

/* packed snow, inside a hole or on a cut block: faint layers on the walls, bluer the deeper it lies */
const GLSL_SNOW = `
vec3 snowCol(vec3 p,vec3 n,float dp){float side=1.-smoothstep(.35,.8,abs(n.y)),ly=p.y+vn(p.xz*.45)*.24;
 float st=fb(vec2(ly*4.6,3.7))*.62+fb(vec2(ly*15.,p.x*.35+p.z*.3))*.38,g=vn3(p*17.)*.6+vn3(p*43.)*.4;
 vec3 c=mix(vec3(.80,.87,.95),vec3(.60,.75,.91),smoothstep(.2,4.6,dp)*.7);return c*mix(1.,.80+.36*st,side*.85)*(.92+.15*g);}
/* daylight that comes through the snow: pale near the top, bluer further down. face is how squarely you look at the spot, so shapes still read in the shade */
vec3 snowGlow(vec3 ind,vec3 al,float ao,float dp,float face,float up,float amb){float s=1.-ao;ind*=ao;ind=mix(ind,vec3(dot(ind,vec3(.3,.5,.2))),.45*s);
 return ind+al*mix(vec3(.42,.495,.585),vec3(.26,.345,.46),smoothstep(.4,4.4,dp))*amb*s*(.42+.75*smoothstep(0.,.42,ao))*(.5+.5*face)*(.9+.14*up);}
vec3 snowBump(vec3 p,vec3 n,float k){float a=vn3(p*7.),b=vn3(p*7.+vec3(19.,3.,7.)),c=vn3(p*7.+vec3(5.,31.,11.));return normalize(n+(vec3(a,b,c)-.5)*(.24+k*.4));}
`;

/* Uniforms every shader can read; the game loop updates them once per frame. */
const U = {
  time: { value: 0 }, lm: { value: null }, lmRect: { value: new THREE.Vector4(0, 0, 1, 1) },
  dayIn: { value: new THREE.Color(1, 1, 1) }, mouth: { value: new THREE.Vector4(0, 6, 0, 0) },
  height: { value: null }, mask: { value: null }, landRect: { value: new THREE.Vector4() },
  eye: { value: V3() }, sunDir: { value: V3(0, 1, 0) }, sunCol: { value: new THREE.Color() },
  zen: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, stars: { value: 0 },
  wind: { value: 1 }, amb: { value: 1 }
};

/* Underground light: a top-down light map with soft wall shadows, so any number of lamps is free. */
function patchUnder(mat, opts = {}) {
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, r) => {
    prev && prev.call(mat, s, r);
    s.uniforms.uLM = U.lm; s.uniforms.uLMR = U.lmRect; s.uniforms.uDayIn = U.dayIn; s.uniforms.uMouth = U.mouth;
    if (!s.vertexShader.includes('varying vec3 vWP;')) {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
        .replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 wpp=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        wpp=instanceMatrix*wpp;
        #endif
        vWP=(modelMatrix*wpp).xyz; }`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;');
    }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D uLM; uniform vec4 uLMR; uniform vec3 uDayIn; uniform vec4 uMouth;`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { vec3 nW=inverseTransformDirection(normal,viewMatrix);
        vec2 q=vWP.xz+nW.xz*.62;
        vec4 L4=texture2D(uLM,(q-uLMR.xy)*uLMR.zw);vec3 L=L4.rgb;float edge=mix(1.,L4.a,smoothstep(.6,.9,abs(nW.y)));
        vec3 L2=texture2D(uLM,(vWP.xz+nW.xz*1.5-uLMR.xy)*uLMR.zw).rgb;
        L=mix(L,L2,.35);
        float hgt=vWP.y-(uMouth.y-13.)-clamp((vWP.z+24.)/21.,0.,1.)*13.;
        float up=.62+.38*nW.y; float vf=mix(1.,smoothstep(7.,1.2,hgt),.55);
        float ao=smoothstep(-.15,.75,hgt)*.35+.65;
        float day=smoothstep(-19.,-1.,vWP.z)*step(-26.,vWP.z);
        vec3 E=L*up*vf*ao*edge+uDayIn*day*day*(.35+.65*max(0.,nW.z*.6+nW.y*.5+.3));
        reflectedLight.indirectDiffuse+=E*BRDF_Lambert(material.diffuseColor)*3.14159;
      }`);
  };
  mat.customProgramCacheKey = () => 'under' + (opts.key || '');
  return mat;
}

/* Hand-painted grain so flat vertex colours never look like plastic */
function patchGrain(mat, amt = .22) {
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, r) => {
    prev && prev.call(mat, s, r);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vOP;${GLSL_NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      { float g=vn3(vOP*vec3(26.,5.,26.))*.6+vn3(vOP*vec3(7.,31.,7.))*.4; diffuseColor.rgb*=1.+(g-.5)*${amt.toFixed(2)}*2.; }`);
  };
  return mat;
}

const M = {};
function makeMaterials() {
  for (const u of [0, 1]) {
    let m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82, metalness: 0 });
    patchGrain(m); if (u) patchUnder(m, { key: 'grain' }); else m.customProgramCacheKey = () => 'grain';
    m.glow = new THREE.MeshBasicMaterial({ vertexColors: true });
    m.glow.color.setScalar(1.35);
    M[u ? 'under' : 'land'] = m;
  }
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 2, 32, 32, 32);
  gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(.55, 'rgba(0,0,0,.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  M.blob = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  M.blobGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const h = document.createElement('canvas'); h.width = h.height = 64;
  const q = h.getContext('2d'), hr = q.createRadialGradient(32, 32, 0, 32, 32, 32);
  hr.addColorStop(0, 'rgba(255,255,255,1)'); hr.addColorStop(.25, 'rgba(255,255,255,.45)'); hr.addColorStop(1, 'rgba(255,255,255,0)');
  q.fillStyle = hr; q.fillRect(0, 0, 64, 64);
  M.haloTex = new THREE.CanvasTexture(h);
}
function halo(color, size, alpha = .5) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: M.haloTex, color, transparent: true, opacity: alpha, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  s.scale.setScalar(size); return s;
}

/* words that float in the world: names over gates, signs and waystones */
function labelSprite(text, h = .3, bg = 'rgba(255,246,236,.95)', fg = '#3b2233') {
  const c = document.createElement('canvas'), g = c.getContext('2d'), f = '600 46px Figtree, system-ui, sans-serif'; g.font = f; const w = Math.ceil(g.measureText(text).width) + 52; c.width = w; c.height = 78; g.font = f; g.fillStyle = bg; g.beginPath(); g.roundRect ? g.roundRect(2, 2, w - 4, 74, 26) : g.rect(2, 2, w - 4, 74); g.fill(); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, 41);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, fog: false })); s.scale.set(h * w / 78, h, 1); return s;
}

/* Rounded box: edges catch the light, which is what makes simple furniture read as real */
const boxCache = new Map();
function roundBox(w, h, d, r) {
  r = Math.min(r, w * .49, h * .49, d * .49);
  const k = [w, h, d, r].map(v => v.toFixed(3)).join();
  if (boxCache.has(k)) return boxCache.get(k);
  if (!r) { const q = new THREE.BoxGeometry(w, h, d); boxCache.set(k, q); return q; }
  const g = new THREE.BoxGeometry(1, 1, 1, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal;
  const mp = (v, s) => { const a = Math.abs(v), q = a > .4 ? s / 2 : s / 2 - r; return Math.sign(v) * q; };
  const v = V3(), c = V3();
  for (let i = 0; i < p.count; i++) {
    v.set(mp(p.getX(i), w), mp(p.getY(i), h), mp(p.getZ(i), d));
    c.set(clamp(v.x, -w / 2 + r, w / 2 - r), clamp(v.y, -h / 2 + r, h / 2 - r), clamp(v.z, -d / 2 + r, d / 2 - r));
    v.sub(c); if (v.lengthSq() < 1e-9) v.set(n.getX(i), n.getY(i), n.getZ(i)); v.normalize();
    n.setXYZ(i, v.x, v.y, v.z); p.setXYZ(i, c.x + v.x * r, c.y + v.y * r, c.z + v.z * r);
  }
  boxCache.set(k, g); return g;
}

/* Model builder: many simple parts merged into one mesh with vertex colours */
class Build {
  constructor(seed = 1) { this.s = [[], [], []]; this.g = [[], [], []]; this.r = rng(seed); this.lit = false; this.m = new THREE.Matrix4(); this.jit = .05; }
  glow(on = true) { this.lit = on; return this; }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1, fn) {
    const t = this.lit ? this.g : this.s, q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz));
    const m = new THREE.Matrix4().compose(V3(x, y, z), q, V3(sx, sy, sz)).premultiply(this.m); if (this.pre) m.premultiply(this.pre); const nm = new THREE.Matrix3().getNormalMatrix(m);
    const P = geo.attributes.position, N = geo.attributes.normal, I = geo.index, v = V3(), c = lin(color), c2 = new THREE.Color();
    const j = 1 + (this.r() - .5) * 2 * this.jit, cnt = I ? I.count : P.count;
    for (let i = 0; i < cnt; i++) {
      const k = I ? I.getX(i) : i;
      v.fromBufferAttribute(P, k); c2.copy(c); if (fn) fn(v, c2);
      v.applyMatrix4(m); t[0].push(v.x, v.y, v.z);
      v.fromBufferAttribute(N, k).applyMatrix3(nm).normalize(); t[1].push(v.x, v.y, v.z);
      t[2].push(c2.r * j, c2.g * j, c2.b * j);
    }
    return this;
  }
  at(x, y, z, ry = 0, s = 1) { this.m.compose(V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), V3(s, s, s)); return this; }
  /* low: plain shapes for things seen from far away */
  box(w, h, d, c, x, y, z, rx, ry, rz, r = Math.min(w, h, d) * .16) { return this.add(this.low ? roundBox(w, h, d, 0) : roundBox(w, h, d, r), c, x, y, z, rx, ry, rz); }
  cyl(rt, rb, h, c, x, y, z, rx, ry, rz, seg = 14) { return this.add(new THREE.CylinderGeometry(rt, rb, h, this.low ? Math.min(seg, 6) : seg), c, x, y, z, rx, ry, rz); }
  sph(r, c, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0, d = r < .03 ? 6 : r < .062 ? 8 : 14) { if (this.low) d = 6; return this.add(new THREE.SphereGeometry(r, d, this.low ? 4 : Math.max(6, d * .7 | 0)), c, x, y, z, rx, ry, rz, sx, sy, sz); }
  cone(r, h, c, x, y, z, rx, ry, rz, seg = 14) { return this.add(new THREE.ConeGeometry(r, h, this.low ? Math.min(seg, 7) : seg), c, x, y, z, rx, ry, rz); }
  tor(r, t, c, x, y, z, rx, ry, rz, arc = TAU, seg = 20) { return this.add(new THREE.TorusGeometry(r, t, this.low ? 4 : 8, this.low ? Math.min(seg, 10) : seg, arc), c, x, y, z, rx, ry, rz); }
  lathe(pts, c, x, y, z, seg = 20) { return this.add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), this.low ? Math.min(seg, 8) : seg), c, x, y, z); }
  rock(r, c, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0) {
    const g = new THREE.IcosahedronGeometry(r, 1), p = g.attributes.position, o = this.r() * 90, n = makeNoise(7);
    for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), k = 1 + n(X / r * 1.1 + o, Y / r * 1.1 + Z / r + o) * .32; p.setXYZ(i, X * k, Y * k, Z * k); }
    g.computeVertexNormals(); return this.add(g, c, x, y, z, 0, ry, 0, sx, sy, sz);
  }
  leaf(w, h, c, x, y, z, rx = 0, ry = 0, rz = 0) { /* a small double-sided leaf */
    const g = new THREE.BufferGeometry(), a = [0, 0, 0, w / 2, h * .5, 0, 0, h, 0, 0, 0, 0, 0, h, 0, -w / 2, h * .5, 0], b = [];
    for (let i = 0; i < 18; i += 9) b.push(a[i], a[i + 1], a[i + 2], a[i + 6], a[i + 7], a[i + 8], a[i + 3], a[i + 4], a[i + 5]);
    g.setAttribute('position', new THREE.Float32BufferAttribute(a.concat(b), 3)); g.computeVertexNormals(); return this.add(g, c, x, y, z, rx, ry, rz);
  }
  static geo(t) { if (!t[0].length) return null; const g = new THREE.BufferGeometry(); ['position', 'normal', 'color'].forEach((n, i) => g.setAttribute(n, new THREE.Float32BufferAttribute(t[i], 3))); g.computeBoundingSphere(); return g; }
  geos() { return { solid: Build.geo(this.s), glow: Build.geo(this.g) }; }
  mesh(under) {
    const o = new THREE.Group(), g = this.geos(), mt = under ? M.under : M.land;
    if (g.solid) { const m = new THREE.Mesh(g.solid, mt); m.castShadow = m.receiveShadow = !under; o.add(m); }
    if (g.glow) { const m = new THREE.Mesh(g.glow, mt.glow); o.add(m); o.glow = m; }
    return o;
  }
}

/* Procedural stone: height field -> colour + normal map */
function stoneTexture(size, fn) {
  const H = new Float32Array(size * size), C = new Uint8ClampedArray(size * size * 4), N = new Uint8ClampedArray(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x, o = fn(x / size, y / size);
    H[i] = o[0]; C[i * 4] = o[1]; C[i * 4 + 1] = o[2]; C[i * 4 + 2] = o[3]; C[i * 4 + 3] = 255;
  }
  const at = (x, y) => H[((y + size) % size) * size + (x + size) % size];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = (y * size + x) * 4, k = 3.4 * size / 512, dx = (at(x - 1, y) - at(x + 1, y)) * k, dy = (at(x, y + 1) - at(x, y - 1)) * k, l = 1 / hyp(dx, dy, 1);
    N[i] = (dx * l * .5 + .5) * 255; N[i + 1] = (-dy * l * .5 + .5) * 255; N[i + 2] = (l * .5 + .5) * 255; N[i + 3] = 255;
  }
  const mk = (d, srgb) => {
    const c = document.createElement('canvas'); c.width = c.height = size; c.getContext('2d').putImageData(new ImageData(d, size, size), 0, 0);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  return { map: mk(C, true), normalMap: mk(N) };
}
/* tileable noise for the textures */
function tileNoise(seed, period) {
  const r = rng(seed), g = new Float32Array(period * period); for (let i = 0; i < g.length; i++) g[i] = r();
  return (u, v) => { const x = u * period, y = v * period, X = Math.floor(x), Y = Math.floor(y); let fx = x - X, fy = y - Y; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const a = (i, j) => g[((j % period + period) % period) * period + (i % period + period) % period];
    return lerp(lerp(a(X, Y), a(X + 1, Y), fx), lerp(a(X, Y + 1), a(X + 1, Y + 1), fx), fy); };
}
function makeStone(o = {}) {
  const [sr, sg, sb] = o.base || [226, 192, 162], [mr, mg, mb] = o.mortar || [158, 126, 106], [gr, gg, gb] = o.moss || [140, 160, 88], fk = o.base ? 1 : .92;
  const n1 = tileNoise(3, 8), n2 = tileNoise(5, 32), n3 = tileNoise(9, 96), R = rng(41);
  const fine = (u, v) => n1(u, v) * .4 + n2(u, v) * .35 + n3(u, v) * .25;
  /* walls: uneven courses of soft, rounded stone */
  const rows = []; let y = 0; const hs = [.15, .11, .17, .12, .16, .13, .16];
  for (const h of hs) { const cuts = [R() * .1]; while (cuts[cuts.length - 1] < 1 - .14) cuts.push(cuts[cuts.length - 1] + R.range(.13, .27)); if (1 + cuts[0] - cuts[cuts.length - 1] < .09) cuts.pop(); rows.push({ y, h, cuts, t: cuts.map(() => [R(), R(), R()]) }); y += h; }
  const wall = stoneTexture(1024, (u, v) => {
    const wob = (n2(u, v) - .5) * .009, wv = (v + wob + 1) % 1, wu = (u + (n2(v, u) - .5) * .01 + 1) % 1;
    let row = rows[rows.length - 1]; for (const r of rows) if (wv >= r.y && wv < r.y + r.h) { row = r; break; }
    let k = -1; for (let i = 0; i < row.cuts.length; i++) if (wu >= row.cuts[i]) k = i;
    const uu = k < 0 ? wu + 1 : wu; if (k < 0) k = row.cuts.length - 1;
    const x0 = row.cuts[k], x1 = k + 1 < row.cuts.length ? row.cuts[k + 1] : 1 + row.cuts[0];
    const ex = Math.min(uu - x0, x1 - uu), ey = Math.min(wv - row.y, row.y + row.h - wv), c = .02;
    const e = clamp(1 - hyp(Math.max(0, c - ex), Math.max(0, c - ey)) / c, 0, 1), f = fine(u, v), t = row.t[k];
    const s = smooth(.02, .7, e), h = s * (1.3 + t[0] * .5) + f * .55, sh = (.72 + t[1] * .3) * (.8 + f * .38);
    const moss = smooth(.58, .75, n1(v, u) * .7 + n2(u, v) * .3) * (1 - s * .55);
    let r = sr * sh, g = (sg + t[2] * 14) * sh, b = (sb + t[2] * 26) * sh;
    r = lerp(mr, r, s); g = lerp(mg, g, s); b = lerp(mb, b, s);
    return [h, lerp(r, gr, moss * .6), lerp(g, gg, moss * .6), lerp(b, gb, moss * .6)];
  });
  /* floor: rounded flagstones */
  const pts = []; const G = 6; for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) pts.push([(i + .18 + R() * .64) / G, (j + .18 + R() * .64) / G, R(), R()]);
  const floor = stoneTexture(768, (u, v) => {
    let a = 9, b = 9, id = 0; const gi = Math.floor(u * G), gj = Math.floor(v * G), wu = u + (n2(u, v) - .5) * .008, wv = v + (n2(v, u) - .5) * .008;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const q = ((gj + j + G) % G) * G + (gi + i + G) % G, p = pts[q]; const dx = wu - p[0] - Math.floor((gi + i) / G), dy = wv - p[1] - Math.floor((gj + j) / G), d = hyp(dx, dy); if (d < a) { b = a; a = d; id = q; } else if (d < b) b = d; }
    const e = smooth(.004, .03, b - a), f = fine(u, v), p = pts[id], sh = (.7 + p[2] * .28) * (.82 + f * .34), moss = smooth(.56, .72, n1(u, v)) * (1 - e * .8);
    let r = lerp(mr * .835, sr * fk * sh, e), g = lerp(mg * .857, (sg * fk + 3 + p[3] * 12) * sh, e), bb = lerp(mb * .85, (sb * fk + 9 + p[3] * 20) * sh, e);
    return [e * 1.5 + f * .4, lerp(r, gr * .743, moss * .7), lerp(g, gg * .775, moss * .7), lerp(bb, gb * .705, moss * .7)];
  });
  const ceil = stoneTexture(256, (u, v) => { const f = fine(u, v), k = n1(u, v), s = .62 + f * .5; return [f * 1.2 + k * 2, sr * .9 * s, sg * .9 * s, sb * .925 * s]; });
  return { wall, floor, ceil };
}

/* GPU particles: every point loops along its own path, no work on the CPU */
function emitter(o) {
  const n = o.n, g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), b = new Float32Array(n * 4), r = rng(o.seed || 5);
  for (let i = 0; i < n; i++) { a[i * 3] = r() * 2 - 1; a[i * 3 + 1] = r() * 2 - 1; a[i * 3 + 2] = r() * 2 - 1; for (let k = 0; k < 4; k++) b[i * 4 + k] = r(); }
  g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('rnd', new THREE.BufferAttribute(b, 4));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: o.add === false ? THREE.NormalBlending : THREE.AdditiveBlending,
    uniforms: { uT: U.time, uC: { value: lin(o.color) }, uA: { value: o.alpha ?? .7 }, uS: { value: o.size }, uSp: { value: V3(...o.spread) }, uV: { value: V3(...o.vel) }, uL: { value: o.life }, uW: { value: o.wobble ?? .3 }, uWrap: { value: o.wrap ? 1 : 0 }, uEye: U.eye, uTex: { value: M.haloTex }, uTw: { value: o.twinkle ? 1 : 0 }, uG: { value: o.grow ?? 0 }, uH: { value: innerHeight } },
    vertexShader: `attribute vec4 rnd;uniform float uT,uS,uL,uW,uWrap,uTw,uG,uH;uniform vec3 uSp,uV,uEye;varying float vA;
    void main(){float t=fract(uT/uL*(.7+.6*rnd.y)+rnd.x);vec3 p=position*uSp+uV*t*uL*(.6+.8*rnd.z);
     p+=uW*vec3(sin(uT*(.6+rnd.y)+rnd.x*40.),sin(uT*(.5+rnd.z)+rnd.y*40.)*.6,cos(uT*(.7+rnd.w)+rnd.z*40.));
     vec4 w;if(uWrap>.5){w=vec4(p,1.);w.xz+=uEye.xz;vec3 s=uSp*2.;w.xz=uEye.xz+mod(position.xz*uSp.xz+p.xz*.0+uV.xz*uT+uW*vec2(sin(uT*.4+rnd.x*40.),cos(uT*.5+rnd.y*40.))-uEye.xz+uSp.xz,s.xz)-uSp.xz;w.y=uEye.y+mod(position.y*uSp.y+uV.y*uT*(.7+.6*rnd.y)+uSp.y,2.*uSp.y)-uSp.y+uW*sin(uT*.6+rnd.z*40.);}else w=modelMatrix*vec4(p,1.);
     vA=uWrap>.5?1.:smoothstep(0.,.15,t)*smoothstep(1.,.5,t);if(uTw>.5)vA*=.15+.85*pow(.5+.5*sin(uT*(1.4+rnd.y*1.8)+rnd.x*60.),3.);
     vec4 mv=viewMatrix*w;gl_PointSize=clamp(uS*(1.+uG*t)*(.6+.8*rnd.w)*uH/max(.3,-mv.z),1.,220.);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform sampler2D uTex;uniform vec3 uC;uniform float uA;varying float vA;void main(){float a=texture2D(uTex,gl_PointCoord).a*uA*vA;if(a<.004)discard;gl_FragColor=vec4(uC,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`
  });
  const p = new THREE.Points(g, m); p.frustumCulled = false; if (o.at) p.position.set(...o.at); return p;
}

/* Flames: a noisy shader on a card that turns to face you */
let flameMat;
function flame(w, h) {
  flameMat ||= new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: U.time },
    vertexShader: `varying vec2 vU;varying float vR;void main(){vU=uv;vec4 c=modelMatrix*vec4(0.,0.,0.,1.);vR=fract(c.x*3.1+c.z*1.7);vec3 s=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),1.);
     vec3 d=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));vec3 r=vec3(d.z,0.,-d.x);vec3 p=c.xyz+r*position.x*s.x+vec3(0.,position.y*s.y,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `uniform float uT;varying vec2 vU;varying float vR;${GLSL_NOISE}
    void main(){vec2 p=vec2(vU.x*2.-1.,vU.y);float t=uT*1.6+vR*30.;float n=fb(vec2(p.x*2.2+vR*9.,p.y*2.4-t));p.x+=(n-.5)*1.1*p.y;
     float w=mix(.62,.04,pow(p.y,.8));float d=1.-smoothstep(w*.25,w,abs(p.x));d*=smoothstep(0.,.07,p.y)*smoothstep(1.,.3,p.y+(n-.4)*.7);
     vec3 c=mix(vec3(1.,.2,.04),vec3(1.,.62,.16),smoothstep(.1,.6,d));c=mix(c,vec3(1.,.93,.66),smoothstep(.55,1.,d*(1.25-p.y)));gl_FragColor=vec4(c*1.5,d*.95);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
  });
  const m = new THREE.Mesh(flame.geo ||= new THREE.PlaneGeometry(1, 1).translate(0, .5, 0), flameMat);
  m.scale.set(w, h, 1); m.renderOrder = 5; m.frustumCulled = false; return m;
}
