// Xenia — 3D forest globe, fixed behind the page and steered by scroll.
// One WebGL context, ~7k instanced tree puffs (20 tris each), instanced clouds, one draw call per layer.
import * as THREE from '../assets/vendor/three.module.min.js';

const canvas = document.getElementById('globe');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
  catch { return false; }
}
if (!canvas || !webglOK()) { canvas && canvas.remove(); document.documentElement.classList.add('no-globe'); }
else init();

async function init() {
  const isSmall = Math.min(innerWidth, innerHeight) < 700;
  const lowPower = isSmall || (navigator.hardwareConcurrency || 8) <= 4;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, lowPower ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  scene.add(new THREE.HemisphereLight(0xfffbea, 0x5d7a62, 1.6));
  const sun = new THREE.DirectionalLight(0xfff1d2, 2.0);
  sun.position.set(-4, 5, 6);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xdff3ff, 0.8);
  rim.position.set(5, -2, -3);
  scene.add(rim);

  // ---------- land mask -> textures ----------
  const img = await loadImage('assets/globe/land-mask.jpg');
  const W = 1024, H = 512;
  const maskC = makeCanvas(W, H);
  const mctx = maskC.getContext('2d', { willReadFrequently: true });
  mctx.filter = 'invert(1)';           // land white, sea black
  mctx.drawImage(img, 0, 0, W, H);
  mctx.filter = 'none';
  const mask = mctx.getImageData(0, 0, W, H).data;
  const isLand = (x, y) => mask[((y | 0) * W + (x | 0)) * 4] > 140;

  // ocean: deep blue with turquoise shallows hugging the coasts
  const blurC = makeCanvas(W, H);
  const bctx = blurC.getContext('2d', { willReadFrequently: true });
  bctx.filter = 'blur(10px)';
  bctx.drawImage(maskC, 0, 0);
  const blur = bctx.getImageData(0, 0, W, H).data;
  const oceanC = makeCanvas(W, H);
  const octx = oceanC.getContext('2d');
  const od = octx.createImageData(W, H);
  const deep = [52, 112, 146], mid = [70, 146, 164], shallow = [132, 198, 190];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const t = Math.min(1, blur[i] / 170);
      const n = hash(x * 0.37, y * 0.53) * 10 - 5;
      const a = t < 0.5 ? lerp3(deep, mid, t * 2) : lerp3(mid, shallow, (t - 0.5) * 2);
      od.data[i] = a[0] + n; od.data[i + 1] = a[1] + n; od.data[i + 2] = a[2] + n; od.data[i + 3] = 255;
    }
  }
  octx.putImageData(od, 0, 0);

  // land floor: dark moss with ice toward the poles
  const landC = makeCanvas(W, H);
  const lctx = landC.getContext('2d');
  const ld = lctx.createImageData(W, H);
  for (let y = 0; y < H; y++) {
    const lat = 90 - (y / H) * 180;
    const ice = smooth(64, 76, Math.abs(lat));
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const n = hash(x * 1.7, y * 2.3);
      const moss = [44 + n * 20, 70 + n * 26, 38 + n * 12];
      const snow = [236, 240, 232];
      ld.data[i] = moss[0] + (snow[0] - moss[0]) * ice;
      ld.data[i + 1] = moss[1] + (snow[1] - moss[1]) * ice;
      ld.data[i + 2] = moss[2] + (snow[2] - moss[2]) * ice;
      ld.data[i + 3] = 255;
    }
  }
  lctx.putImageData(ld, 0, 0);

  const tex = (c, srgb = true) => {
    const t = new THREE.CanvasTexture(c);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };

  // ---------- globe ----------
  const tilt = new THREE.Group();
  tilt.rotation.z = 0.32;
  tilt.rotation.x = 0.18;
  const roll = new THREE.Group();   // up/down spin (second half of the page)
  const spin = new THREE.Group();   // left/right spin (first half of the page)
  tilt.add(roll);
  roll.add(spin);
  scene.add(tilt);

  const seg = lowPower ? 64 : 96;
  const ocean = new THREE.Mesh(
    new THREE.SphereGeometry(1, seg, seg / 2),
    new THREE.MeshStandardMaterial({ map: tex(oceanC), roughness: 0.32, metalness: 0.05 })
  );
  spin.add(ocean);

  const land = new THREE.Mesh(
    new THREE.SphereGeometry(1.006, seg, seg / 2),
    new THREE.MeshStandardMaterial({ map: tex(landC), alphaMap: tex(maskC, false), alphaTest: 0.5, roughness: 0.95 })
  );
  spin.add(land);

  // trees: clustered low-poly puffs on land
  const treeCount = lowPower ? 7000 : 14000;
  const treeGeo = smoothIco(1, 0);
  const treeMat = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0 });
  const trees = new THREE.InstancedMesh(treeGeo, treeMat, treeCount);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  let placed = 0, guard = 0;
  while (placed < treeCount && guard++ < treeCount * 60) {
    // uniform point on the sphere
    const u = Math.random(), v = Math.acos(2 * Math.random() - 1) / Math.PI;
    const px = u * W, py = v * H;
    const lat = 90 - v * 180;
    if (Math.abs(lat) > 70 || !isLand(px, py)) continue;
    // a seed tree plus a few neighbours, so the canopy reads lumpy, not even
    const cluster = 1 + ((Math.random() * 3) | 0);
    for (let k = 0; k < cluster && placed < treeCount; k++) {
      const uu = u + (k ? (Math.random() - 0.5) * 0.006 : 0);
      const vv = v + (k ? (Math.random() - 0.5) * 0.008 : 0);
      if (k && !isLand(((uu % 1) + 1) % 1 * W, Math.min(H - 1, Math.max(0, vv * H)))) continue;
      dirFromUV(uu, vv, p);
      const size = 0.009 + Math.pow(Math.random(), 1.6) * 0.017 + (Math.abs(lat) < 25 ? 0.003 : 0);
      q.setFromUnitVectors(up, p);
      s.set(size, size * (0.75 + Math.random() * 0.4), size);
      p.multiplyScalar(1.004 + size * 0.45);
      m4.compose(p, q, s);
      trees.setMatrixAt(placed, m4);
      const dry = Math.abs(lat) < 32 && Math.abs(lat) > 15 ? 0.35 : 0; // a touch drier at the desert belts
      const r = Math.random();
      col.setHSL((96 + r * 34 - dry * 40) / 360, 0.38 + Math.random() * 0.2 - dry * 0.12, 0.14 + r * r * 0.2 + dry * 0.07);
      trees.setColorAt(placed, col);
      placed++;
    }
  }
  trees.count = placed;
  trees.instanceMatrix.needsUpdate = true;
  trees.instanceColor.needsUpdate = true;
  spin.add(trees);

  // clouds: soft puffs in loose clusters, drifting a little faster than the ground
  const clouds = new THREE.Group();
  spin.add(clouds);
  const puffGeo = smoothIco(1, 2);
  const puffMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, emissive: 0xf4f6f0, emissiveIntensity: 0.28 });
  const clusterN = lowPower ? 10 : 14;
  const puffsPer = 16;
  const puffs = new THREE.InstancedMesh(puffGeo, puffMat, clusterN * puffsPer);
  let pi = 0;
  const t1 = new THREE.Vector3(), t2 = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < clusterN; i++) {
    const u = Math.random(), v = 0.22 + Math.random() * 0.56;
    dirFromUV(u, v, c);
    t1.crossVectors(c, up).normalize(); t2.crossVectors(c, t1).normalize();
    const spread = 0.07 + Math.random() * 0.06;
    const n = 6 + ((Math.random() * (puffsPer - 5)) | 0);
    for (let k = 0; k < n; k++) {
      const a = (Math.random() - 0.5) * 2 * spread * 1.6, b = (Math.random() - 0.5) * 2 * spread * 0.7;
      p.copy(c).addScaledVector(t1, a).addScaledVector(t2, b).normalize();
      const r = 0.018 + Math.random() * 0.038 * (1 - Math.abs(a) / (spread * 2));
      p.multiplyScalar(1.05 + r * 0.6);
      q.setFromUnitVectors(up, p);
      s.set(r * 1.25, r, r * 1.25);
      m4.compose(p, q, s);
      puffs.setMatrixAt(pi++, m4);
    }
  }
  puffs.count = pi;
  puffs.instanceMatrix.needsUpdate = true;
  clouds.add(puffs);

  // Point Nemo: the spot in the ocean farthest from any land (48°52.6' S, 123°23.6' W), marked with a buoy, a pulse and a label
  const nemo = new THREE.Group();
  const nDir = dirFromUV((-123.393 + 180) / 360, (90 + 48.877) / 180, new THREE.Vector3());
  nemo.position.copy(nDir);
  nemo.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nDir);
  spin.add(nemo);
  const flat = (geo, color, o = 1) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: o < 1, opacity: o, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; return m; };
  const nRing = flat(new THREE.RingGeometry(0.036, 0.043, 48), 0xffffff, 0.95); nRing.position.y = 0.006;
  const nPulse = flat(new THREE.RingGeometry(0.043, 0.049, 48), 0xffffff, 0.8); nPulse.position.y = 0.006;
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.09, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 })); mast.position.y = 0.045;
  const buoy = new THREE.Mesh(new THREE.SphereGeometry(0.018, 20, 14), new THREE.MeshStandardMaterial({ color: 0xe0522d, roughness: 0.4, emissive: 0xe0522d, emissiveIntensity: 0.35 })); buoy.position.y = 0.098;
  nemo.add(nRing, nPulse, mast, buoy);
  const nC = makeCanvas(640, 200), nx = nC.getContext('2d');
  const nTex = new THREE.CanvasTexture(nC); nTex.colorSpace = THREE.SRGBColorSpace; nTex.anisotropy = 4;
  const nLabel = new THREE.Sprite(new THREE.SpriteMaterial({ map: nTex, transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); nLabel.renderOrder = 9;
  nLabel.scale.set(0.52, 0.1625, 1); nLabel.center.set(0.5, 0); nLabel.position.y = 0.135;
  nemo.add(nLabel);
  function drawNemo() {
    nx.clearRect(0, 0, 640, 200);
    nx.fillStyle = 'rgba(15, 42, 54, .86)'; nx.beginPath(); nx.roundRect(20, 14, 600, 172, 34); nx.fill();
    nx.textAlign = 'center'; nx.fillStyle = '#fff';
    nx.font = '600 78px "Source Serif 4", Georgia, serif'; nx.fillText('Point Nemo', 320, 96);
    nx.font = '600 36px "Barlow Condensed", "Arial Narrow", sans-serif'; nx.fillStyle = '#ffc9a8'; nx.fillText('48°52.6′ S   123°23.6′ W', 320, 152);
    nTex.needsUpdate = true;
  }
  drawNemo(); if (document.fonts) document.fonts.ready.then(drawNemo);
  const nWorld = new THREE.Vector3(), nCentre = new THREE.Vector3(), nLift = new THREE.Vector3();

  // atmosphere: a pale fresnel rim that melts into the page ground
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(1.13, 64, 32),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.BackSide,
      uniforms: { color: { value: new THREE.Color(0xf2f8ee) } },
      vertexShader: `varying vec3 vN; varying vec3 vV;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform vec3 color; varying vec3 vN; varying vec3 vV;
        void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); gl_FragColor = vec4(color, f * 0.55); }`
    })
  );
  tilt.add(atmo);

  // ---------- scroll choreography ----------
  // Each stop pins the globe to a place on screen when an anchor reaches the viewport top.
  // x, y: centre as a share of the viewport; d: diameter as a share of the base size; o: opacity.
  const desktopStops = [
    { el: null,          x: 0.70, y: 0.53, d: 1.02, o: 1.0 },
    { el: '#xenia',      x: 0.84, y: 0.70, d: 0.70, o: 0.55 },
    // after the first move right, the globe stays on the right and shrinks a little at each section
    { el: '#design',     x: 0.84, y: 0.70, d: 0.62, o: 0.50 },
    { el: '#ai',         x: 0.84, y: 0.70, d: 0.54, o: 0.46 },
    { el: '#book',       x: 0.84, y: 0.70, d: 0.46, o: 0.42 },
  ];
  let stops = [];
  function textRight() {
    let r = 0;
    for (const el of document.querySelectorAll('.hero__inner > *')) {
      const range = document.createRange();
      range.selectNodeContents(el);
      r = Math.max(r, range.getBoundingClientRect().right);
    }
    return r;
  }
  function fitHero(st) {
    const w = innerWidth, base = Math.min(innerHeight, w * 0.62);
    const left = textRight() + Math.max(48, w * 0.04);   // gap between words and globe
    const room = w - left;
    const halo = 1.12;                                    // the glow reaches past the sphere
    // up to a fifth of the globe may run off the right edge
    const d = Math.min(st.d, room / 0.8 / base / halo);
    const centre = Math.max(st.x * w, left + (d * base * halo) / 2);
    return { ...st, x: centre / w, d };
  }
  function measure() {
    // hero: keep the globe clear of the headline, shrinking it if the words leave too little room
    const src = desktopStops.map((st, i) => (i === 0 ? fitHero(st) : st));
    const maxY = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    stops = src.map((st) => {
      const el = st.el && document.querySelector(st.el);
      let at = 0;
      if (el) at = el.getBoundingClientRect().top + scrollY;
      if (st.el === '#book') at = Math.min(at, maxY);
      return { ...st, at: Math.min(at, maxY) };
    }).filter((st, i, a) => i === 0 || st.at > a[i - 1].at);
  }
  function targetAt(y) {
    if (y <= stops[0].at) return stops[0];
    for (let i = 1; i < stops.length; i++) {
      if (y <= stops[i].at) {
        const a = stops[i - 1], b = stops[i];
        const t = ease((y - a.at) / (b.at - a.at));
        return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), d: mix(a.d, b.d, t), o: mix(a.o, b.o, t) };
      }
    }
    return stops[stops.length - 1];
  }

  let vw = 0, vh = 0;
  function resize() {
    vw = innerWidth; vh = innerHeight;
    renderer.setSize(vw, vh, false);
    camera.aspect = vw / vh;
    camera.updateProjectionMatrix();
    measure();
  }
  resize();
  addEventListener('resize', resize);
  new ResizeObserver(measure).observe(document.body);
  if (document.fonts) document.fonts.ready.then(measure);

  const state = { ...targetAt(scrollY) };
  let lastScroll = scrollY, spinVel = 0, mx = 0, my = 0, tmx = 0, tmy = 0;
  addEventListener('pointermove', (e) => { tmx = e.clientX / vw - 0.5; tmy = e.clientY / vh - 0.5; }, { passive: true });

  const visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const clock = new THREE.Clock();
  let running = true;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) { clock.getDelta(); loop(); } });

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    const sy = scrollY;
    const tgt = targetAt(sy);
    const k = reduceMotion ? 1 : 1 - Math.pow(0.0008, dt); // frame-rate independent easing
    state.x += (tgt.x - state.x) * k; state.y += (tgt.y - state.y) * k;
    state.d += (tgt.d - state.d) * k; state.o += (tgt.o - state.o) * k;

    const dScroll = sy - lastScroll; lastScroll = sy;
    if (!reduceMotion) {
      // a light nudge from scrolling, then the axis hands over from left/right to up/down around halfway
      spinVel += dScroll * 0.00005;
      spinVel *= Math.pow(0.04, dt);
      const maxY = Math.max(1, document.documentElement.scrollHeight - vh);
      const w = smooth(0.42, 0.58, sy / maxY);
      const turn = dt * 0.11 + spinVel;
      spin.rotation.y += turn * (1 - w);
      roll.rotation.x += turn * w;
      clouds.rotation.y += dt * 0.025;
      mx += (tmx - mx) * k * 0.5; my += (tmy - my) * k * 0.5;
      tilt.rotation.x = 0.0 + my * 0.18;
      tilt.rotation.y = mx * 0.25;
    }

    const base = Math.min(vh, vw * 0.62);
    const perPx = visH / vh;
    const radiusPx = (state.d * base) / 2;
    tilt.scale.setScalar((radiusPx * perPx) / 1.1);
    tilt.position.set((state.x * vw - vw / 2) * perPx, -(state.y * vh - vh / 2) * perPx, 0);
    // the label and pulse: fade out as Point Nemo turns toward the far side
    nemo.getWorldPosition(nWorld); tilt.getWorldPosition(nCentre);
    nLift.copy(nWorld); nLift.y += 0.075 * tilt.scale.y; nLabel.position.copy(nemo.worldToLocal(nLift));
    const facing = nWorld.sub(nCentre).normalize().z;
    nLabel.material.opacity = smooth(0.12, 0.38, facing);
    const beat = reduceMotion ? 0.4 : (clock.elapsedTime % 2.4) / 2.4;
    nPulse.scale.setScalar(1 + beat * 1.9); nPulse.material.opacity = (1 - beat) * 0.85;
    canvas.style.opacity = state.o.toFixed(3);
    renderer.render(scene, camera);
  }
  function loop() { if (!running) return; frame(); requestAnimationFrame(loop); }
  canvas.classList.add('is-ready');
  loop();
}

// ---------- helpers ----------
function dirFromUV(u, v, out) {
  // matches THREE.SphereGeometry: phi = u * 2PI, theta = v * PI (v measured from the north pole)
  const phi = u * Math.PI * 2, theta = v * Math.PI;
  return out.set(-Math.cos(phi) * Math.sin(theta), Math.cos(theta), Math.sin(phi) * Math.sin(theta));
}
function smoothIco(r, detail) {
  const g = new THREE.IcosahedronGeometry(r, detail);
  g.deleteAttribute('uv');
  const m = mergeVerts(g);
  m.computeVertexNormals();
  return m;
}
function mergeVerts(g) {
  const pos = g.attributes.position, map = new Map(), verts = [], idx = [];
  for (let i = 0; i < pos.count; i++) {
    const key = `${pos.getX(i).toFixed(4)},${pos.getY(i).toFixed(4)},${pos.getZ(i).toFixed(4)}`;
    let j = map.get(key);
    if (j === undefined) { j = verts.length / 3; map.set(key, j); verts.push(pos.getX(i), pos.getY(i), pos.getZ(i)); }
    idx.push(j);
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  out.setIndex(idx);
  return out;
}
function loadImage(src) {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
}
function makeCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function hash(x, y) { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }
function lerp3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function smooth(e0, e1, x) { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); }
function mix(a, b, t) { return a + (b - a) * t; }
function ease(t) { t = Math.min(1, Math.max(0, t)); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
