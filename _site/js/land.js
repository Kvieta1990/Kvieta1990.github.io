/* The hidden valley: ground, sky, water, trees, grass and things to gather. */
const LAND = { n: 300, x0: -260, z0: -150, size: 520, lakeY: 2, poolY: 4.4, mouthY: 6 };
const RIVER_PTS = [[62, 11], [60.5, 22], [54, 35], [50.5, 50], [55, 64], [53, 78], [48, 92]];
const PATHS = [
  [[0, 1], [1, 10], [5, 22], [8, 36], [11, 50], [12, 66], [7, 84], [2, 100], [6, 112]],
  [[5, 22], [18, 26], [34, 24], [46, 17], [54.6, 11.4]],
  [[11, 49], [26, 50], [40, 49], [46, 50], [55, 50], [66, 53], [78, 60], [84, 66]],
  [[12, 66], [-6, 84], [-26, 104], [-38, 124], [-48, 140], [-56, 150]],
  [[8, 36], [-10, 42], [-24, 50]]
];
const PLACES = [
  { n: 'Cave door', x: 0, z: 6, r: 16 }, { n: 'Waterfall', x: 59, z: 12, r: 20 }, { n: 'Still Lake', x: 42, z: 112, r: 46 },
  { n: 'Orchard', x: 84, z: 64, r: 22 }, { n: 'Lookout', x: -56, z: 150, r: 20 }, { n: 'Wheat field', x: -28, z: 52, r: 17 }, { n: 'Meadow', x: 12, z: 58, r: 34 }
];
function polyDist(pts, x, z) {
  let best = 1e9, bt = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1), d = hyp(x - ax - dx * t, z - az - dz * t);
    if (d < best) { best = d; bt = (i + t) / (pts.length - 1); }
  }
  return [best, bt];
}
const smoothPoly = (pts, n) => { const c = new THREE.CatmullRomCurve3(pts.map(p => V3(p[0], 0, p[1]))); return c.getSpacedPoints(n).map(v => [v.x, v.z]); };

function makeLand(seed) {
  const L = { scene: new THREE.Scene(), plats: [], picks: [], trees: [], rocks: [], hash: new Map() };
  const N = makeNoise(4242), R = rng(seed ^ 991), sc = L.scene;
  const river = L.river = smoothPoly(RIVER_PTS, 48), paths = PATHS.map(p => smoothPoly(p, p.length * 5));
  const cliffZ = x => (3.5 * Math.sin(x * .05 + .6) + 3 * N(x * .045, 9)) * smooth(6, 26, Math.abs(x));
  const fallZ = L.fallZ = cliffZ(62), pool = L.pool = { x: 62, z: fallZ + 6.5 };
  const riverY = t => lerp(LAND.poolY, LAND.lakeY + .02, smooth(0, .92, t));
  const lakeD = (x, z) => hyp((x - 42) / 36, (z - 112) / 27) + N(x * .05, z * .05) * .09;
  L.lakeD = lakeD;

  /* ---- height field ---- */
  const n = LAND.n, w = n + 1, st = LAND.size / n, H = new Float32Array(w * w), mask = new Uint8Array(w * w * 4);
  const shape = (x, z) => {
    const d = hyp(x / 1.12, z - 112), dw = d + N.fbm(x * .02 + 5, z * .02, 3) * 22, m = smooth(92, 236, dw);
    let h = Math.max(2.8, 4.6 + N.fbm(x * .013, z * .013, 3) * 7.5 + N(x * .06, z * .06) * .45);
    if (m > 0) h += 13 * smooth(0, .3, m) * (.7 + .5 * N(x * .03, z * .03 + 4)) + m * m * (34 + N.ridge(x * .0085 + 3, z * .0085) * 165);
    h += 16 * smooth(30, 7, hyp(x + 56, z - 150));
    h = lerp(h, 6, smooth(17, 7, hyp(x, z - 5)));
    const dl = lakeD(x, z); h = lerp(h, LAND.lakeY + .75, smooth(1.55, 1.1, dl));
    const dp = hyp(x - pool.x, z - pool.z); h = lerp(h, LAND.poolY + .75, smooth(16, 9.5, dp));
    if (x > 25 && x < 85 && z > -8 && z < 104) {
      const [dr, t] = polyDist(river, x, z), ry = riverY(t);
      h = lerp(h, ry + .7, smooth(11, 4, dr)); h = lerp(h, ry - 1, smooth(3.7, 1.3, dr));
    }
    h = lerp(h, LAND.poolY - 1.7, smooth(8.6, 4, dp)); h = lerp(h, LAND.lakeY - 3.8, smooth(1.08, .55, dl));
    const k = smooth(1.2, -3.2, z - cliffZ(x));
    if (k > 0) h += k * (17 + 6 * N(x * .05, 3) + 2.4 * N(x * .3, z * .3) - 3.4 * Math.exp(-(((x - 62) / 3.2) ** 2))) * smooth(125, 92, Math.abs(x));
    return h;
  };
  for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) { const x = LAND.x0 + i * st, z = LAND.z0 + j * st; H[j * w + i] = Math.abs(x) < 3.6 && z > .5 && z < 4 ? LAND.mouthY : shape(x, z); /* level ground at the cave door, so there is no lip to trip on */ }
  const hAt = L.h = (x, z) => {
    const fx = clamp((x - LAND.x0) / st, 0, n - .001), fz = clamp((z - LAND.z0) / st, 0, n - .001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j;
    const a = H[j * w + i], b = H[(j + 1) * w + i], c = H[(j + 1) * w + i + 1], d = H[j * w + i + 1];
    return u + v < 1 ? a + (d - a) * u + (b - a) * v : c + (b - c) * (1 - u) + (d - c) * (1 - v);
  };
  const slope = L.slope = (x, z) => hyp(hAt(x + .9, z) - hAt(x - .9, z), hAt(x, z + .9) - hAt(x, z - .9)) / 1.8;
  const pathD = (x, z) => { let b = 99; for (const p of paths) { const d = polyDist(p, x, z)[0]; if (d < b) b = d; } return b; };
  L.waterY = (x, z) => {
    if (hyp(x - pool.x, z - pool.z) < 9.5) return LAND.poolY;
    if (lakeD(x, z) < 1.15) return LAND.lakeY;
    if (x > 40 && x < 72 && z > 8 && z < 98) { const [d, t] = polyDist(river, x, z); if (d < 3.9) return riverY(t); }
    return -99;
  };

  /* ---- masks: path, forest floor, grass, flowers ---- */
  const forest = (x, z) => clamp(smooth(-.16, .2, N.fbm(x * .017 + 40, z * .017, 3) + .12 * smooth(50, 90, hyp(x, z - 112)) - .55 * smooth(44, 16, hyp((x - 12) * .8, z - 54)) - .5 * smooth(24, 8, hyp(x + 56, z - 150)) - .6 * smooth(20, 8, hyp(x + 28, z - 52)) - .5 * smooth(26, 12, hyp(x - 84, z - 64)) - .8 * smooth(24, 10, hyp(x, z - 6))), 0, 1);
  L.forest = forest;
  for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) {
    const x = LAND.x0 + i * st, z = LAND.z0 + j * st, o = (j * w + i) * 4, h = H[j * w + i];
    if (hyp(x, z - 112) > 190) continue;
    const s = slope(x, z), pd = pathD(x, z), wy = L.waterY(x, z), wet = wy > -50 ? smooth(.65, .1, h - wy) : 0, f = forest(x, z);
    const pth = smooth(2.1, .7, pd + N(x * .5, z * .5) * .5) * (s < .9 ? 1 : 0);
    mask[o] = pth * 255; mask[o + 1] = f * 255;
    mask[o + 2] = 255 * clamp((1 - pth * 1.2) * smooth(.85, .5, s) * (1 - wet) * (1 - f * .45) * (h > 46 ? 0 : 1) * (hyp(x, z - 3) < 4 ? .2 : 1), 0, 1);
    mask[o + 3] = 255 * clamp(smooth(-.2, .35, N.fbm(x * .035 + 90, z * .035, 2)) * (1 - f) * (1 - pth) * (1 - wet) * smooth(.5, .2, s) * (h < 26 ? 1 : 0), 0, 1);
  }
  const half = new Uint16Array(H.length); for (let i = 0; i < H.length; i++) half[i] = THREE.DataUtils.toHalfFloat(H[i]);
  const ht = new THREE.DataTexture(half, w, w, THREE.RedFormat, THREE.HalfFloatType); ht.minFilter = ht.magFilter = THREE.LinearFilter; ht.needsUpdate = true;
  const mt = new THREE.DataTexture(mask, w, w); mt.minFilter = mt.magFilter = THREE.LinearFilter; mt.needsUpdate = true;
  U.height.value = ht; U.mask.value = mt; U.landRect.value.set(LAND.x0 - st / 2, LAND.z0 - st / 2, 1 / (w * st), 1 / (w * st));
  L.mask = mask; L.H = H; L.w = w; L.st = st;

  const GLSL_LAND = `uniform sampler2D uHgt,uMask;uniform vec4 uLR;
    vec3 sr(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
    vec3 grassCol(vec2 p,float forest){float a=fb(p*.045),b=vn(p*.35);vec3 c=mix(sr(116.,158.,74.),sr(172.,190.,92.),smoothstep(.28,.68,a));c=mix(c,sr(206.,196.,112.),smoothstep(.55,.78,b*.5+a*.5)*.55);return mix(c,sr(102.,130.,70.),forest*.7);}`;
  const landU = s => { s.uniforms.uHgt = U.height; s.uniforms.uMask = U.mask; s.uniforms.uLR = U.landRect; s.uniforms.uT = U.time; s.uniforms.uEye = U.eye; s.uniforms.uSun = U.sunDir; s.uniforms.uSunC = U.sunCol; s.uniforms.uWind = U.wind; };

  /* ---- ground mesh ---- */
  {
    const g = new THREE.BufferGeometry(), P = new Float32Array(w * w * 3), Nn = new Float32Array(w * w * 3), I = new Uint32Array(n * n * 6); let k = 0;
    const at = (i, j) => H[clamp(j, 0, n) * w + clamp(i, 0, n)];
    for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) {
      const o = (j * w + i) * 3; P[o] = LAND.x0 + i * st; P[o + 1] = H[j * w + i]; P[o + 2] = LAND.z0 + j * st;
      const a = at(i - 1, j) - at(i + 1, j), b = at(i, j - 1) - at(i, j + 1), l = 1 / hyp(a, 2 * st, b); Nn[o] = a * l; Nn[o + 1] = 2 * st * l; Nn[o + 2] = b * l;
      if (i < n && j < n) { const q = j * w + i; I[k++] = q; I[k++] = q + w; I[k++] = q + 1; I[k++] = q + w; I[k++] = q + w + 1; I[k++] = q + 1; }
    }
    g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Nn, 3)); g.setIndex(new THREE.BufferAttribute(I, 1));
    const m = new THREE.MeshLambertMaterial();
    m.onBeforeCompile = s => {
      landU(s);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP,vNW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=position;vNW=normal;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP,vNW;uniform vec3 uEye;${GLSL_NOISE}${GLSL_LAND}`)
        .replace('#include <map_fragment>', 'if(abs(vWP.x)<1.42&&vWP.z<1.2&&vWP.z>-7.&&vWP.y<8.95&&vWP.y>5.9)discard;')
        .replace('#include <normal_fragment_maps>', `
        vec3 nn=normalize(vNW);vec4 mk=texture2D(uMask,(vWP.xz-uLR.xy)*uLR.zw);
        float n1=mix(.5,vn(vWP.xz*.9),exp(-distance(vWP,uEye)*.012)),n2=fb(vWP.xz*.22);
        float steep=smoothstep(.80,.62,nn.y+(n1-.5)*.12);
        vec2 q=abs(nn.x)>abs(nn.z)?vWP.zy:vWP.xy;q.y+=fb(vWP.xz*.06)*5.;
        float str=fb(vec2(q.x*.09,q.y*.75)),cr=fb(q*vec2(.55,.8));
        float far=distance(vWP,uEye);float df=exp(-far*.011);str=mix(fb(vec2(q.x*.02,q.y*.13)+4.),str,.25+.75*df);cr=mix(.5+(fb(q*vec2(.05,.09))-.47)*1.2,cr,df);
        vec3 rock=mix(sr(158.,140.,142.),sr(214.,196.,182.),smoothstep(.2,.75,str));rock=mix(rock,sr(112.,98.,104.),smoothstep(.55,.3,cr)*.7);rock=mix(rock,sr(118.,132.,84.),smoothstep(.5,.72,n2)*smoothstep(.1,.5,nn.y)*.6);
        vec3 gr=grassCol(vWP.xz,mk.g)*(.86+.28*n1);
        vec3 dirt=mix(sr(178.,142.,104.),sr(206.,174.,132.),n1);
        vec3 c=mix(gr,dirt,smoothstep(.25,.75,mk.r+(n1-.5)*.4));
        float wetH=vWP.y; float shore=max(smoothstep(2.75,2.35,wetH+(n1-.5)*.3),0.);
        c=mix(c,sr(214.,194.,150.),shore);c=mix(c,sr(120.,128.,104.),smoothstep(2.1,.6,wetH));
        if(vWP.z<100.&&vWP.x>38.&&vWP.x<76.&&mk.b<.35&&nn.y>.6)c=mix(c,sr(150.,142.,126.),(1.-mk.b/.35)*(1.-mk.r)*.75);
        c=mix(c,rock,steep);
        float sn=smoothstep(44.,64.,vWP.y+(fb(vWP.xz*.05)-.5)*40.+(nn.y-.6)*30.)*smoothstep(.34,.56,nn.y+(n1-.5)*.1*df+smoothstep(70.,130.,vWP.y)*.16);
        c=mix(c,sr(243.,244.,252.),sn);
        diffuseColor.rgb=c;
        float e=.35;float rk=steep*(1.-sn);
        if(rk>.04){float a0=fb(q*vec2(.55,.8)),a1=fb((q+vec2(e,0.))*vec2(.55,.8)),a2=fb((q+vec2(0.,e))*vec2(.55,.8));vec3 tx=abs(nn.x)>abs(nn.z)?vec3(0.,0.,1.):vec3(1.,0.,0.);nn=normalize(nn-(tx*(a1-a0)+vec3(0.,1.,0.)*(a2-a0))*3.4*rk*df);}
        else nn=normalize(nn+vec3(n1-.5,0.,vn(vWP.xz*.9+31.)-.5)*.22);
        normal=normalize((viewMatrix*vec4(nn,0.)).xyz);`);
    };
    m.customProgramCacheKey = () => 'ground';
    const me = new THREE.Mesh(g, m); me.receiveShadow = true; me.castShadow = true; me.frustumCulled = false; sc.add(me); L.ground = me;
  }

  /* ---- far peaks ---- */
  {
    const g = new THREE.CylinderGeometry(1, 1, 1, 160, 14, true), p = g.attributes.position, c = new Float32Array(p.count * 3), A = lin('#8f8aa6'), S = lin('#f4f5ff'), G = lin('#54705e'), t = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i)), v = p.getY(i) + .5, k = N.ridge(Math.cos(a) * 2.6 + 9, Math.sin(a) * 2.6, 5), r = 640 - v * 40 + 40 * N(a * 6, v * 4), hh = v * (110 + k * 330) + N(a * 30, v * 9) * 10 * v;
      p.setXYZ(i, Math.cos(a) * r, hh - 20, 112 + Math.sin(a) * r); t.copy(G).lerp(A, smooth(40, 110, hh)).lerp(S, smooth(150, 215, hh + N(a * 40, v * 14) * 40)); c.set([t.r, t.g, t.b], i * 3);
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
      vec3 body=mix(vec3(.12,.46,.44),vec3(.012,.13,.22),1.-exp(-dep*.75))*(uAmb*.95+.04);
      vec3 c=mix(body,sky,clamp(fr,0.,.9));float sg=pow(max(dot(r,uSun),0.),260.);c+=uSunC*sg*3.*(1.-uStar);
      float fo=smoothstep(.34,.0,dep+(vn(vP.xz*2.4+uT*.4)-.5)*.35);fo=max(fo*.55,smoothstep(.62,.82,vn(a*2.3))*min(sp,1.)*.42);c=mix(c,vec3(.92,.97,1.)*(uAmb+.05),fo);
      float al=mix(.42,.94,1.-exp(-dep*1.7));al=max(al,fr);al=max(al,fo);al*=smoothstep(0.,.06,dep);
      c=mix(c,uH,1.-exp(-dist*dist*uFog*uFog));gl_FragColor=vec4(c,al);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
     }` });
  L.waterMat = waterMat;
  const withFlow = (g, f) => { const c = g.attributes.position.count, a = new Float32Array(c * 2); if (f) for (let i = 0; i < c; i++) a.set(f(i), i * 2); g.setAttribute('flow', new THREE.BufferAttribute(a, 2)); return g; };
  const lake = new THREE.Mesh(withFlow(new THREE.PlaneGeometry(92, 72).rotateX(-Math.PI / 2)), waterMat); lake.position.set(42, LAND.lakeY, 112); lake.renderOrder = 1; sc.add(lake);
  const pw = new THREE.Mesh(withFlow(new THREE.CircleGeometry(9.6, 40).rotateX(-Math.PI / 2)), waterMat); pw.position.set(pool.x, LAND.poolY, pool.z); pw.renderOrder = 1; sc.add(pw);
  {
    const pos = [], fl = [], idx = []; const S = river.length;
    river.forEach((p, i) => { const a = river[Math.max(0, i - 1)], b = river[Math.min(S - 1, i + 1)], l = hyp(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, y = riverY(i / (S - 1)) + .015;
      for (const s of [-4.2, 0, 4.2]) { pos.push(p[0] - dz * s, y, p[1] + dx * s); const f = s ? .7 : 1.15; fl.push(dx * f, dz * f); }
      if (i < S - 1) { const q = i * 3; idx.push(q, q + 3, q + 1, q + 1, q + 3, q + 4, q + 1, q + 4, q + 2, q + 2, q + 4, q + 5); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('flow', new THREE.Float32BufferAttribute(fl, 2)); g.setIndex(idx);
    const m = new THREE.Mesh(g, waterMat.clone()); m.material.side = THREE.DoubleSide; m.material.uniforms = waterMat.uniforms; m.renderOrder = 1; sc.add(m);
  }
  /* waterfall */
  {
    const top = hAt(62, fallZ - 4.5) + .3, g = new THREE.PlaneGeometry(1, 1, 12, 26), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = .5 - p.getY(i), wd = 4.4 + v * 2.4, y = v < .12 ? top - v * 1.2 : lerp(top - .14, LAND.poolY - .1, Math.pow((v - .12) / .88, 1.25)); const z = fallZ - 4.6 + (v < .12 ? v / .12 * 2.4 : 2.4 + 3.6 * Math.pow((v - .12) / .88, .5)); p.setXYZ(i, 62 + u * wd, y, z + (u * u) * -1.2 + .25 * Math.sin(u * 14)); }
    const m = new THREE.ShaderMaterial({
      transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { uT: U.time, uAmb: U.amb, uSunC: U.sunCol },
      vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform float uT,uAmb;uniform vec3 uSunC;varying vec2 vU;${GLSL_NOISE}void main(){float v=1.-vU.y;float n=vn(vec2(vU.x*17.,v*5.-uT*2.3))*.55+vn(vec2(vU.x*38.,v*13.-uT*3.6))*.45;float ed=smoothstep(0.,.16,vU.x+(n-.5)*.16)*smoothstep(1.,.84,vU.x+(n-.5)*.16);
       vec3 c=mix(vec3(.36,.66,.74),vec3(.97,1.,1.),smoothstep(.28,.7,n+v*.22))*(uAmb+.06);gl_FragColor=vec4(c,ed*(.66+.34*n));
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
      }` });
    const f = new THREE.Mesh(g, m); f.renderOrder = 2; sc.add(f);
    sc.add(emitter({ n: 90, at: [62, LAND.poolY + .2, fallZ + 1.8], spread: [3.6, .3, 1.6], vel: [0, .9, .5], life: 2.6, size: 1.5, grow: 1.4, color: '#eafaff', alpha: .16, add: false, wobble: .2 }));
  }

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
  const pineGeo = (layers, seg, seed) => {
    const r = rng(seed), P = [], C = [], a = lin('#2f6350'), b = lin('#86b06c'), t = new THREE.Color();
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
  const TYPES = {
    pine: { tr: trunk(3.7, .25, .13, '#9a7a66', [], 1), lf: pineGeo(7, 13, 2), mat: matPine, dep: depPine, h: 8.7, wood: 5, rad: .36 },
    oak: { tr: trunk(3, .34, .17, '#a08470', [[1.7, .4, 1.9, .8], [1.9, 2.6, 1.8, .85], [2.1, 4.6, 1.8, .75]], 3), lf: crown([[0, 4.7, 0, 1.75], [1.35, 3.9, .5, 1.3], [-1.15, 3.95, .85, 1.3], [-.2, 3.8, -1.35, 1.3], [.4, 3.6, 1.35, 1.05]], 26, 1.35, ['#6f9a48', '#c3d566'], 11), mat: matLeaf, dep: depLeaf, h: 6.4, wood: 5, rad: .42 },
    birch: { tr: trunk(3.9, .17, .09, '#efe6da', [[2.5, 1, 1.3, .7], [3, 3.6, 1.2, .6]], 5), lf: crown([[0, 5.1, 0, 1.15], [.55, 4.2, .3, 1.05], [-.55, 4.3, -.2, 1.05], [.1, 3.5, -.5, .85]], 24, 1.1, ['#c2ba4c', '#ffe277'], 12), mat: matLeaf, dep: depLeaf, h: 6.3, wood: 4, rad: .28 },
    cherry: { tr: trunk(2.5, .27, .14, '#94726a', [[1.4, .2, 1.8, .95], [1.5, 2.3, 1.7, .95], [1.6, 4.3, 1.8, .9]], 7), lf: crown([[0, 3.9, 0, 1.5], [1.4, 3.3, .4, 1.15], [-1.2, 3.35, .8, 1.15], [-.2, 3.2, -1.4, 1.15]], 26, 1.2, ['#f3a3c2', '#ffeaf2'], 13), mat: matLeaf, dep: depLeaf, h: 5.4, wood: 4, rad: .34 },
    apple: { tr: trunk(2, .25, .14, '#a0826e', [[1.2, .6, 1.5, .9], [1.3, 2.9, 1.5, .9], [1.3, 5, 1.4, .9]], 9), lf: crown([[0, 3.2, 0, 1.4], [1.1, 2.8, .4, 1.05], [-1, 2.85, .5, 1.05], [0, 2.7, -1.1, 1.05]], 24, 1.1, ['#6aa352', '#b9dc72'], 14), mat: matLeaf, dep: depLeaf, h: 4.6, wood: 4, rad: .32 }
  };
  { const b = new Build(3), r = rng(77); for (let i = 0; i < 22; i++) { const a = r() * TAU, y = r.range(2.2, 3.7), d = 1.45 * Math.sqrt(1 - ((y - 2.9) / 1.6) ** 2) + .1; b.sph(.105, r() < .7 ? '#d8343f' : '#eaa53a', Math.cos(a) * d, y, Math.sin(a) * d, 1, 1, 1, 0, 0, 0, 8); } TYPES.apple.fruit = b.geos().solid; }

  const spots = { pine: [], oak: [], birch: [], cherry: [], apple: [] }, far = [];
  const freeOf = (x, z, r) => pathD(x, z) > r && L.waterY(x + 1.5, z) < -50 && L.waterY(x - 1.5, z) < -50 && L.waterY(x, z + 1.5) < -50 && L.waterY(x, z - 1.5) < -50;
  L.freeOf = freeOf;
  for (const [x, z] of [[4, 92], [10, 130], [26, 141], [60, 142], [80, 122], [82, 104], [66, 84], [16, 88]]) spots.cherry.push([x + R.range(-2, 2), z + R.range(-2, 2)]);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) spots.apple.push([75 + i * 6.4 + R.range(-1, 1), 71 + j * 6 + R.range(-1, 1)]);
  const taken = (x, z, r) => { for (const k in spots) for (const s of spots[k]) if (hyp(s[0] - x, s[1] - z) < r) return true; return false; };
  for (let z = -30; z < 250; z += 5) for (let x = -130; x < 130; x += 5) {
    const X = x + R.range(-2.2, 2.2), Z = z + R.range(-2.2, 2.2), d = hyp(X / 1.12, Z - 112); if (d > 128 || Z < cliffZ(X) + 4) continue;
    const s = slope(X, Z), f = forest(X, Z); if (s > 1.25 || R() > f * .8 + .035 || !freeOf(X, Z, 3) || hyp(X, Z - 6) < 15 || hyp(X - pool.x, Z - pool.z) < 14 || taken(X, Z, 3.4)) continue;
    const k = N(X * .03 + 60, Z * .03); spots[d > 92 || s > .55 ? 'pine' : k > .16 ? 'birch' : k > -.2 ? 'oak' : 'pine'].push([X, Z]);
  }
  for (let z = -140; z < 360; z += 6) for (let x = -250; x < 250; x += 6) {
    const X = x + R.range(-3, 3), Z = z + R.range(-3, 3), d = hyp(X / 1.12, Z - 112); if (d < 118 && Z > cliffZ(X) + 4 || d > 225) continue; if (Math.abs(Z - cliffZ(X)) < 6 && Math.abs(X) < 125) continue;
    const y = hAt(X, Z), s = slope(X, Z); if (y > 66 + N(X * .05, Z * .05) * 14 || s > 1.5 || R() < .28) continue; far.push([X, y, Z]);
  }
  const mm = new THREE.Matrix4(), qq = new THREE.Quaternion(), up = V3(0, 1, 0), tint = new THREE.Color();
  for (const k in spots) {
    const T = TYPES[k], c = spots[k].length, a = new THREE.InstancedMesh(T.tr, M.land, c), b = new THREE.InstancedMesh(T.lf, T.mat, c), f = T.fruit && new THREE.InstancedMesh(T.fruit, M.land, c);
    b.customDepthMaterial = T.dep; T.meshes = [a, b]; if (f) { T.meshes.push(f); L.fruit = f; }
    spots[k].forEach(([x, z], i) => {
      const s = R.range(.82, 1.28) * (k === 'pine' ? 1.12 : 1), y = hAt(x, z) - .15, t = { id: k + i, k, i, x, y, z, s, r: R() * TAU, h: T.h * s, rad: T.rad * s, wood: T.wood, up: true };
      L.trees.push(t); mm.compose(V3(x, y, z), qq.setFromAxisAngle(up, t.r), V3(s, s, s)); T.meshes.forEach(m => m.setMatrixAt(i, mm)); t.m = mm.clone();
      const j = R.range(-1, 1); tint.setRGB(1 + j * .1, 1 + R.range(-.06, .06), 1 - j * .12); b.setColorAt(i, tint);
    });
    T.meshes.forEach(m => { m.castShadow = true; m.receiveShadow = m !== b; m.frustumCulled = false; sc.add(m); });
  }
  L.types = TYPES;
  L.setTree = (t, on) => { t.up = on; if (!on) mm.makeScale(0, 0, 0); TYPES[t.k].meshes.forEach(m => { m.setMatrixAt(t.i, on ? t.m : mm); m.instanceMatrix.needsUpdate = true; }); const cut = L.trees.filter(o => !o.up); L.stumps.count = cut.length; cut.forEach((o, i) => L.stumps.setMatrixAt(i, new THREE.Matrix4().makeTranslation(o.x, o.y + .1, o.z))); L.stumps.instanceMatrix.needsUpdate = true; };
  { const b = new Build(4); b.cyl(.3, .38, .5, '#7a5846', 0, .2, 0).cyl(.27, .27, .03, '#e2bd8c', 0, .46, 0).tor(.16, .012, '#c4935f', 0, .478, 0, Math.PI / 2).tor(.08, .01, '#c4935f', 0, .478, 0, Math.PI / 2); L.stumps = new THREE.InstancedMesh(b.geos().solid, M.land, L.trees.length); L.stumps.count = 0; L.stumps.frustumCulled = false; L.stumps.castShadow = L.stumps.receiveShadow = true; sc.add(L.stumps); }
  { const g = pineGeo(3, 8, 6), m = new THREE.InstancedMesh(g, matPine, far.length); far.forEach(([x, y, z], i) => { const s = R.range(.9, 1.7); mm.compose(V3(x, y - 2.3 * s, z), qq.setFromAxisAngle(up, R() * 6), V3(s, s * R.range(1, 1.25), s)); m.setMatrixAt(i, mm); tint.setHSL(.36, .1, R.range(.78, 1)); m.setColorAt(i, tint); }); m.frustumCulled = false; sc.add(m); L.far = m; L.farN = far.length; }

  /* ---- boulders ---- */
  {
    const vs = [1, 2, 3].map(i => { const b = new Build(i * 7); b.rock(1, '#b3a39c', 0, .35, 0, 1.15, .8, 1); if (i === 2) b.rock(.55, '#a4948f', .9, .1, .4); b.sph(.62, '#8ea158', -.1, .72, 0, 1.15, .42, 1.05); return b.geos().solid; });
    const list = []; const put = (x, z, s, sink = .15) => list.push([x, hAt(x, z) - sink * s, z, s]);
    for (const [x, z, s] of [[-3.1, 1.6, 1.25], [3.3, 1.4, 1.35], [-4.6, 3, .8], [4.7, 3.4, .7], [-6, 2.2, 1.5], [6.6, 2.6, 1.35], [51.6, 6, 1.4], [71.5, 10, 1.6], [53.6, 3.4, 1.2], [68, 5.5, 1.3], [69.5, 16, .9], [53.5, 18, .8]]) put(x, z, s);
    for (let i = 0; i < 900 && list.length < 95; i++) { const x = R.range(-110, 110), z = R.range(4, 215); if (hyp(x / 1.12, z - 112) > 108 || slope(x, z) > 1 || !freeOf(x, z, 2.6) || hyp(x, z - 6) < 12) continue; put(x, z, R.range(.35, 1.4) * (R() < .15 ? 1.5 : 1)); }
    vs.forEach((g, v) => { const l = list.filter((_, i) => i % 3 === v), m = new THREE.InstancedMesh(g, M.land, l.length); l.forEach(([x, y, z, s], i) => { mm.compose(V3(x, y, z), qq.setFromAxisAngle(up, R() * 6), V3(s, s, s)); m.setMatrixAt(i, mm); if (s > .5) L.rocks.push({ x, z, rad: s * .95 }); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; sc.add(m); });
  }

  /* ---- grass and flowers: a patch that wraps around you, placed on the GPU ---- */
  const scatter = (geo, count, size, chan, key, o) => {
    const g = new THREE.InstancedBufferGeometry(); for (const a in geo.attributes) g.setAttribute(a, geo.attributes[a]); g.index = geo.index;
    const r = rng(o.seed), a = new Float32Array(count * 4); for (let i = 0; i < count; i++) a.set([r(), r(), r(), r()], i * 4);
    g.setAttribute('off', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = count;
    const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, vertexColors: true });
    m.onBeforeCompile = s => {
      landU(s); s.uniforms.uSize = { value: size };
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 off;uniform float uT,uSize,uWind;uniform vec3 uEye;varying float vK;varying vec3 vG;${GLSL_NOISE}${GLSL_LAND}`)
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,1.,0.);')
        .replace('#include <begin_vertex>', `vec2 b=off.xy*uSize;vec2 cell=floor((uEye.xz-b)/uSize+.5);vec2 q=b+cell*uSize;float hh=h21(cell+off.zw*7.);
          vec2 uvh=(q-uLR.xy)*uLR.zw;vec4 mk=texture2D(uMask,uvh);float y=texture2D(uHgt,uvh).r;float dd=distance(q,uEye.xz);
          float keep=step(hh${o.sparse ? '+' + o.sparse : ''},mk.${chan})*smoothstep(uSize*.5,uSize*.36,dd);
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
    };
    m.customProgramCacheKey = () => 'sc' + key;
    const me = new THREE.Mesh(g, m); me.frustumCulled = false; me.receiveShadow = true; sc.add(me); return me;
  };
  {
    const P = [], C = [], r = rng(2);
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + r(), d = i ? .13 : 0, x = Math.cos(a) * d, z = Math.sin(a) * d, h = r.range(.6, 1) * .52, wx = Math.cos(a + 1.3) * .024, wz = Math.sin(a + 1.3) * .024, lx = Math.cos(a) * .12, lz = Math.sin(a) * .12; P.push(x - wx, 0, z - wz, x + wx, 0, z + wz, x + wx * .7 + lx * .4, h * .55, z + wz * .7 + lz * .4, x - wx, 0, z - wz, x + wx * .7 + lx * .4, h * .55, z + wz * .7 + lz * .4, x - wx * .7 + lx * .4, h * .55, z - wz * .7 + lz * .4, x - wx * .7 + lx * .4, h * .55, z - wz * .7 + lz * .4, x + wx * .7 + lx * .4, h * .55, z + wz * .7 + lz * .4, x + lx, h, z + lz); for (let k = 0; k < 27; k++) C.push(.5); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(P.length).fill(0).map((_, i) => i % 3 === 1 ? 1 : 0), 3));
    L.grass = scatter(g, 30000, 58, 'b', 'grass', { seed: 5, bend: '1.7' });
    const f = new Build(9); f.jit = 0; f.add(new THREE.CylinderGeometry(.006, .008, .34, 3, 1, true), '#5f8f3c', 0, .17, 0); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; f.add(new THREE.CircleGeometry(.036, 5), '#ffffff', Math.cos(a) * .05, .35, Math.sin(a) * .05, -Math.PI / 2 + .35 * Math.sin(a), .35 * Math.cos(a) * -1, 0, 1.25, 1, 1); } f.add(new THREE.CircleGeometry(.026, 5), '#f0a92c', 0, .366, 0, -Math.PI / 2);
    L.flowers = scatter(f.geos().solid, 5600, 62, 'a', 'flower', { seed: 6, flower: true, sparse: '.0', scale: '1.45', bend: '.8' });
  }

  /* ---- bridge and dock ---- */
  const bx = river.reduce((a, p) => Math.abs(p[1] - 50) < Math.abs(a[1] - 50) ? p : a);
  {
    const by = Math.max(hAt(bx[0] - 5.6, 50), hAt(bx[0] + 5.6, 50)) + .12, b = new Build(12); L.bridge = { x: bx[0], z: 50, y: by };
    const dy = u => .75 * (1 - u * u);
    for (let i = -11; i <= 11; i++) { const u = i / 11.5; b.box(.47, .09, 2.5, i % 3 ? '#b07f55' : '#c08f62', i * .52, dy(u), 0, 0, 0, -.13 * u * 1.1, .02); }
    for (const s of [-1, 1]) for (let i = -5; i <= 5; i++) { const u = i / 5.2; b.box(.13, 1, .13, '#8a5f43', i * 1.15, dy(u) + .45, s * 1.2, 0, 0, 0, .03); if (i < 5) { const u2 = (i + 1) / 5.2, a = Math.atan2(dy(u2) - dy(u), 1.15); b.box(1.2, .1, .1, '#9c6d4b', (i + .5) * 1.15, (dy(u) + dy(u2)) / 2 + .9, s * 1.2, 0, 0, a, .03); b.box(1.2, .06, .06, '#9c6d4b', (i + .5) * 1.15, (dy(u) + dy(u2)) / 2 + .5, s * 1.2, 0, 0, a, .02); } }
    const m = b.mesh(false); m.position.set(bx[0], by, 50); sc.add(m);
    L.plats.push((x, z) => Math.abs(x - bx[0]) < 6 && Math.abs(z - 50) < 1.15 ? by + dy((x - bx[0]) / 6) + .05 : -99);
    L.rails = [{ x0: bx[0] - 5.8, x1: bx[0] + 5.8, z: 51.2 }, { x0: bx[0] - 5.8, x1: bx[0] + 5.8, z: 48.8 }];
    const d = new Build(13); for (let i = 0; i < 22; i++) d.box(.46, .08, 2, i % 4 ? '#b98a5f' : '#a57750', i * .5, 0, 0, 0, d.r() * .03, 0, .02); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) d.cyl(.09, .1, 2.8, '#86604a', i * 3.3 + .3, -.85, s * .95, 0, 0, 0, 8);
    const q = d.mesh(false); q.position.set(5.6, 2.72, 112); sc.add(q); L.plats.push((x, z) => x > 5.2 && x < 16.6 && Math.abs(z - 112) < 1.05 ? 2.77 : -99);
  }

  /* ---- things to gather ---- */
  const scatterPick = (kind, count, ok, area) => { let made = 0; for (let i = 0; i < count * 60 && made < count; i++) { const [x, z] = area(); if (hyp(x / 1.12, z - 112) > 100 || slope(x, z) > .7 || !ok(x, z)) continue; if (L.picks.some(p => hyp(p.x - x, p.z - z) < 1.6) || L.trees.some(t => hyp(t.x - x, t.z - z) < .9) || L.rocks.some(t => hyp(t.x - x, t.z - z) < t.rad + .4)) continue; L.picks.push({ id: kind[0] + kind[1] + made, kind, x, y: hAt(x, z), z, r: R() * TAU, s: R.range(.85, 1.2) }); made++; } };
  const all = () => [R.range(-100, 100), R.range(5, 206)], near = (cx, cz, r) => () => { const a = R() * TAU, d = Math.sqrt(R()) * r; return [cx + Math.cos(a) * d, cz + Math.sin(a) * d]; };
  const dry = (x, z) => freeOf(x, z, 1.3), wood = (x, z) => dry(x, z) && forest(x, z) > .3, open = (x, z) => dry(x, z) && forest(x, z) < .4;
  const shore = (a, b) => (x, z) => { const y = hAt(x, z), wy = Math.max(L.waterY(x + 1.8, z), L.waterY(x - 1.8, z), L.waterY(x, z + 1.8), L.waterY(x, z - 1.8)); return wy > -50 && y - wy > a && y - wy < b; };
  scatterPick('wood', 14, dry, near(2, 30, 26)); scatterPick('wood', 62, wood, all);
  scatterPick('stone', 8, dry, near(0, 12, 18)); scatterPick('stone', 44, dry, all);
  scatterPick('berry', 6, dry, near(14, 32, 20)); scatterPick('berry', 24, dry, all);
  scatterPick('mushroom', 36, wood, all); scatterPick('herb', 8, open, near(24, 28, 18)); scatterPick('herb', 26, open, all);
  scatterPick('carrot', 20, open, near(8, 52, 40)); scatterPick('potato', 20, open, near(-10, 60, 44));
  scatterPick('wheat', 34, open, near(-28, 52, 13)); scatterPick('flower', 30, open, all);
  scatterPick('fibre', 40, shore(-.35, .5), () => R() < .6 ? near(42, 112, 42)() : near(54, 50, 45)()); scatterPick('clay', 16, shore(0, .7), near(42, 112, 44)); scatterPick('egg', 9, shore(.3, 1.3), near(42, 112, 46));
  spots.apple.forEach(([x, z], i) => L.picks.push({ id: 'apple' + i, kind: 'apple', x, y: hAt(x, z), z, r: 0, s: 1, tree: i }));
  [[92, 58], [95, 63], [90, 53]].forEach(([x, z], i) => L.picks.push({ id: 'honey' + i, kind: 'honey', x, y: hAt(x, z), z, r: -1.2 + i * .3, s: 1 }));

  /* ---- colliders in a coarse grid ---- */
  const addC = (o) => { for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const k = (Math.floor(o.x / 6) + i) + ',' + (Math.floor(o.z / 6) + j); (L.hash.get(k) || L.hash.set(k, []).get(k)).push(o); } };
  L.trees.forEach(addC); L.rocks.forEach(addC); L.near = (x, z) => L.hash.get(Math.floor(x / 6) + ',' + Math.floor(z / 6)) || [];

  /* ---- cave doorway ---- */
  {
    const b = new Build(21), r = rng(5);
    for (let i = 0; i < 13; i++) { const a = Math.PI * (i + .5) / 13, q = 1.72; b.rock(.42, r() < .5 ? '#c4ae9c' : '#ae9789', Math.cos(a) * q, 1.62 + Math.sin(a) * q * .92, .1 + r() * .15, 1.1, .85, 1.1, r() * 6); }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) b.rock(.5, r() < .5 ? '#c4ae9c' : '#ae9789', s * (1.78 + r() * .12), .1 + i * .48, .12 + r() * .15, .95, .75, 1.1, r() * 6);
    for (let i = 0; i < 34; i++) { const a = r() * Math.PI, l = r.range(.3, 1.1), x = Math.cos(a) * 1.8, y = 1.8 + Math.sin(a) * 1.8; for (let k = 0; k < l * 7; k++) b.leaf(.13, .16, k % 3 ? '#6f9a45' : '#93b85a', x + r.range(-.05, .05), y - k * .13, .52 + r() * .1, .5 + r() * .5, r() * 6, r.range(-1, 1)); }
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
  L.pollen = emitter({ n: 160, spread: [16, 4, 16], vel: [.25, 0, .1], life: 9, size: .05, color: '#fff2c4', alpha: .5, wrap: true, wobble: .5 }); L.flies = emitter({ n: 90, spread: [20, 2.2, 20], vel: [.1, 0, .05], life: 9, size: .16, color: '#ffe27a', alpha: 1, wrap: true, twinkle: true, wobble: 1.1 }); sc.add(L.pollen, L.flies);

  /* ---- light through the day ---- */
  const K = [[0, '#0e1a45', '#33508c', '#b4c8ff', 1.15, '#7f98e0', '#475a7c', 1.85, 1], [4.8, '#16265a', '#5a5f96', '#9db8ff', .6, '#6a7cc0', '#33405a', 1.1, .85], [6, '#4d6db8', '#ffb592', '#ffab70', 1.3, '#a9a6cf', '#6d5a55', 1.25, .15], [7.6, '#3f86d8', '#ffe2c0', '#ffdcae', 2.7, '#b9d3f2', '#8a7a5c', 1.35, 0], [12, '#2d78d2', '#c3e2f7', '#fff4e0', 3.3, '#bcd9f7', '#8f8a62', 1.45, 0], [16.6, '#3a7ccb', '#f4e2c4', '#ffe3b0', 3, '#bcd3f0', '#90805c', 1.4, 0], [18.7, '#5a6cb6', '#ffa877', '#ff9a58', 2.3, '#c4b4d8', '#8a6d60', 1.6, 0], [20, '#36418a', '#c77d95', '#d98aa0', 1, '#a298d2', '#5d5570', 1.65, .4], [21.4, '#15235a', '#3f5596', '#b4c8ff', 1.1, '#7f98e0', '#475a7c', 1.8, 1], [24, '#0e1a45', '#33508c', '#b4c8ff', 1.15, '#7f98e0', '#475a7c', 1.85, 1]].map(k => k.map((v, i) => typeof v === 'string' ? lin(v) : v));
  const c1 = new THREE.Color(), dir = V3();
  L.setTime = (t, eye) => {
    let i = 0; while (i < K.length - 2 && K[i + 1][0] <= t) i++; const a = K[i], b = K[i + 1], f = smooth(a[0], b[0], t), mix = (n, c) => c.copy(a[n]).lerp(b[n], f), num = n => lerp(a[n], b[n], f);
    mix(1, U.zen.value); mix(2, U.hor.value); U.stars.value = num(8);
    const s = clamp((t - 5.4) / 14.8, 0, 1) * Math.PI, night = t < 5.4 || t > 20.2;
    dir.set(Math.cos(s) * .85, Math.sin(s) * .95 + .06, .52).normalize(); U.sunDir.value.copy(dir);
    if (night) dir.set(-.35, .85, .45).normalize();
    mix(3, L.sun.color); L.sun.intensity = num(4) * (night ? 1 : clamp(dir.y * 5, .15, 1)); U.sunCol.value.copy(L.sun.color).multiplyScalar(num(4) * .32);
    mix(5, L.hemi.color); mix(6, L.hemi.groundColor); L.hemi.intensity = num(7); U.amb.value = clamp(num(4) * .26 + .12, .2, 1);
    sc.fog.color.copy(U.hor.value).lerp(c1.copy(U.zen.value), .18);
    const tx = 104 / 2048, cx = Math.round(eye.x / tx) * tx, cz = Math.round(eye.z / tx) * tx; L.sun.target.position.set(cx, eye.y, cz); L.sun.position.set(cx + dir.x * 160, eye.y + dir.y * 160, cz + dir.z * 160);
    U.dayIn.value.copy(U.zen.value).lerp(U.hor.value, .6).multiplyScalar(1.25).add(c1.copy(L.sun.color).multiplyScalar(num(4) * .12));
    const dk = U.stars.value; L.flies.material.uniforms.uA.value = dk; L.pollen.material.uniforms.uA.value = .5 * (1 - dk); L.doorGlow.forEach(h => h.material.opacity = .12 + .5 * dk); L.flies.visible = dk > .02; L.pollen.visible = dk < .98;
  };
  return L;
}

/* A painted map of the valley, used by the map panel */
function paintValley(L, size = 520) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'), im = g.createImageData(size, size), X0 = -125, Z0 = -18, S = 250 / size;
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const x = X0 + i * S, z = Z0 + j * S, h = L.h(x, z), sl = (L.h(x + 1.2, z) - L.h(x - 1.2, z)) * .5 + (L.h(x, z + 1.2) - L.h(x, z - 1.2)) * .5, wy = L.waterY(x, z), o = (j * size + i) * 4;
    let r, G, b; if (h < wy) { const d = clamp((wy - h) / 3, 0, 1); r = lerp(128, 58, d); G = lerp(204, 132, d); b = lerp(208, 172, d); } else {
      const k = Math.round((L.st ? (z - LAND.z0) / L.st : 0)) * L.w + Math.round((x - LAND.x0) / L.st), p = L.mask[k * 4] / 255, f = L.mask[k * 4 + 1] / 255, rk = smooth(.7, 1.3, L.slope(x, z)), sn = smooth(48, 66, h);
      r = lerp(lerp(166, 104, f), 226, p); G = lerp(lerp(196, 150, f), 192, p); b = lerp(lerp(98, 84, f), 146, p); r = lerp(r, 176, rk); G = lerp(G, 158, rk); b = lerp(b, 152, rk); r = lerp(r, 246, sn); G = lerp(G, 246, sn); b = lerp(b, 252, sn); const s = clamp(1 + sl * .22, .62, 1.25); r *= s; G *= s; b *= s; }
    im.data[o] = r; im.data[o + 1] = G; im.data[o + 2] = b; im.data[o + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  for (const t of L.trees) { const x = (t.x - X0) / S, y = (t.z - Z0) / S, q = 4.2; g.fillStyle = { pine: '#3f6f55', oak: '#6f9444', birch: '#d6bb4c', cherry: '#f0a9c2', apple: '#6aa34e' }[t.k]; g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.arc(x - 1.2, y - 1.2, q * .5, 0, TAU); g.fill(); }
  c.toMap = (x, z) => [(x - X0) / S, (z - Z0) / S]; return c;
}
