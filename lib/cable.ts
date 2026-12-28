// @ts-nocheck: процедурная геометрия, типы здесь только мешают
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { loom } from './loom';

type Parts = { hero: HTMLElement; stage: HTMLElement; canvas: HTMLCanvasElement; say: HTMLElement[]; layersBox: HTMLElement; coresBox: HTMLElement };

// Прокрутка ведёт кабель через четыре кадра: целый, разрез по слоям, веер из пяти жил, жилы уходят вниз на страницу
export function mountCable({ hero, stage, canvas, say, layersBox, coresBox }: Parts, still: boolean): () => void {
  const layerEls = [...layersBox.children], coreEls = [...coresBox.children];
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a + (b - a) * t;

  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = .95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene(), VIEW = 10; // высота кадра в единицах сцены
  const cam = new THREE.PerspectiveCamera(25, 1, 1, 80);
  cam.position.z = VIEW / 2 / Math.tan(12.5 * Math.PI / 180);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .03).texture;
  scene.environmentIntensity = .75;
  const sun = new THREE.DirectionalLight(0xffffff, 2.6);
  sun.position.set(-5, 11, 13); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 7; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 12, bottom: -12, near: 1, far: 45 });
  scene.add(sun);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.ShadowMaterial({ opacity: .13, color: 0x1a2050 }));
  wall.position.z = -2.2; wall.receiveShadow = true; scene.add(wall);

  const cable = new THREE.Group(); cable.rotation.order = 'ZYX'; scene.add(cable);
  // Мелкое зерно пластика и следы проката на стали
  const noise = (w, h, sx) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x += sx) { const v = 110 + Math.random() * 90 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, y, sx, 1); }
    const tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; return tx;
  };
  const grain = noise(128, 128, 1); grain.repeat.set(14, 60);
  const rolled = noise(256, 64, 64);
  const pvc = o => new THREE.MeshPhysicalMaterial({ roughness: .5, clearcoat: .18, clearcoatRoughness: .35, envMapIntensity: .7, ...o });
  const add = (geo, mat, to = cable) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; to.add(m); return m; };

  // Полая оболочка: наружная стенка и торец
  const LEN = 36;
  const shell = (rIn, rOut, mat, endMat) => {
    const g = new THREE.Group(), b = .025;
    const lathe = pts => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 96).rotateZ(-Math.PI / 2);
    add(lathe([[rOut, 0 + b], [rOut, LEN]]), mat, g);
    add(lathe([[rIn, 1.2], [rIn, 0], [rOut - b, 0]]), endMat, g);
    add(lathe([[rOut - b, 0], [rOut, b]]), endMat, g);
    endMat.side = mat.side = THREE.DoubleSide;
    cable.add(g); return g;
  };

  // Маркировка на оболочке. SPIN поворачивает надпись к зрителю
  const SPIN = Math.PI - .1;
  const mark = document.createElement('canvas'); mark.width = 1024; mark.height = 2048;
  const c2 = mark.getContext('2d');
  c2.fillStyle = '#17181b'; c2.fillRect(0, 0, 1024, 2048);
  c2.translate(512, 1024); c2.rotate(-Math.PI / 2); c2.fillStyle = '#d9dce2';
  c2.font = '600 84px Arial'; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.fillText('ВБбШв  5×50  0,66/1 кВ', 0, 0);
  const markTex = new THREE.CanvasTexture(mark);
  markTex.colorSpace = THREE.SRGBColorSpace; markTex.wrapS = markTex.wrapT = THREE.RepeatWrapping;
  markTex.repeat.set(1, LEN * .0923); markTex.offset.y = .205; markTex.anisotropy = 8;

  const sheath = shell(.945, 1.04, pvc({ map: markTex, bumpMap: grain, bumpScale: .5 }), pvc({ color: 0x1c1d20 }));
  sheath.children[0].rotation.x = SPIN;
  const belt = shell(.80, .87, pvc({ color: 0xc3c7cf, roughness: .6 }), pvc({ color: 0xc3c7cf, roughness: .6 }));

  // Броня: две стальные ленты внахлёст
  const tape = (r, phase) => {
    const turns = 20, seg = 72, n = turns * seg, w = .74, pitch = 1.02, cross = [[0, -.018], [.03, 0], [.5, .004], [w - .03, 0], [w, -.018]];
    const pos = [], uv = [], idx = [], k = cross.length;
    for (let i = 0; i <= n; i++) {
      const a = i / seg * Math.PI * 2 + phase;
      for (const [dx, dr] of cross) { uv.push(i / seg * 3, dx / w); pos.push(i / seg * pitch + dx - w, Math.cos(a) * (r + dr), Math.sin(a) * (r + dr)); }
      if (i < n) for (let j = 0; j < k - 1; j++) { const q = i * k + j; idx.push(q, q + 1, q + k, q + 1, q + k + 1, q + k); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  };
  const armour = new THREE.Group(); cable.add(armour);
  const steel = new THREE.MeshStandardMaterial({ color: 0xb9bfc8, metalness: 1, roughness: .42, roughnessMap: rolled, bumpMap: rolled, bumpScale: .25, side: THREE.DoubleSide });
  add(tape(.935, 0), steel, armour); add(tape(.91, Math.PI), steel, armour);

  // Гибкая трубка, форма пересчитывается при прокрутке
  const P = new THREE.Vector3(), Q = new THREE.Vector3(), T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(), UP = new THREE.Vector3(0, 0, 1);
  class Tube {
    constructor(nx, nr, r, mat) {
      Object.assign(this, { nx, nr, r });
      const count = (nx + 1) * (nr + 1) + nr + 2, idx = [], uv = new Float32Array(count * 2);
      for (let i = 0; i <= nx; i++) for (let j = 0; j <= nr; j++) {
        const q = i * (nr + 1) + j; uv[q * 2] = j / nr; uv[q * 2 + 1] = i / nx;
        if (i < nx && j < nr) idx.push(q, q + nr + 1, q + 1, q + 1, q + nr + 1, q + nr + 2);
      }
      const c = (nx + 1) * (nr + 1);
      for (let j = 0; j < nr; j++) idx.push(c, c + 1 + j, c + 2 + j);
      this.g = new THREE.BufferGeometry();
      this.p = new Float32Array(count * 3); this.n = new Float32Array(count * 3);
      this.g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); this.g.setAttribute('normal', new THREE.BufferAttribute(this.n, 3));
      this.g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); this.g.setIndex(idx);
      this.mesh = add(this.g, mat); this.mesh.material.side = THREE.DoubleSide;
    }
    update(path, x0, x1) {
      const { nx, nr, r, p, n } = this; let o = 0;
      for (let i = 0; i <= nx; i++) {
        const x = mix(x0, x1, i / nx);
        path(x, P); path(x + .02, Q); T.subVectors(Q, P).normalize(); N.crossVectors(UP, T).normalize(); B.crossVectors(T, N);
        for (let j = 0; j <= nr; j++) {
          const a = j / nr * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
          const nxv = N.x * c + B.x * s, ny = N.y * c + B.y * s, nz = N.z * c + B.z * s;
          p[o] = P.x + nxv * r; n[o++] = nxv; p[o] = P.y + ny * r; n[o++] = ny; p[o] = P.z + nz * r; n[o++] = nz;
        }
      }
      path(x0, P); path(x0 + .02, Q); T.subVectors(Q, P).normalize();
      const put = (x, y, z) => { p[o] = x; n[o++] = -T.x; p[o] = y; n[o++] = -T.y; p[o] = z; n[o++] = -T.z; };
      put(P.x, P.y, P.z); for (let j = 0; j <= nr; j++) put(p[j * 3], p[j * 3 + 1], p[j * 3 + 2]);
      this.g.attributes.position.needsUpdate = this.g.attributes.normal.needsUpdate = true;
    }
  }

  // Пять жил: коричневая, чёрная, серая, синяя, жёлто-зелёная
  const pe = document.createElement('canvas'); pe.width = 64; pe.height = 4;
  const c3 = pe.getContext('2d'); c3.fillStyle = '#f0c800'; c3.fillRect(0, 0, 64, 4); c3.fillStyle = '#1f8a34'; c3.fillRect(6, 0, 14, 4); c3.fillRect(38, 0, 14, 4);
  const peTex = new THREE.CanvasTexture(pe); peTex.colorSpace = THREE.SRGBColorSpace; peTex.wrapS = THREE.RepeatWrapping;
  const copper = new THREE.MeshStandardMaterial({ color: 0xe08a4c, metalness: 1, roughness: .27 });
  const ANG = [90, 18, 162, -54, -126].map(d => d * Math.PI / 180), RC = .485, TW = .34, BEND = [1.9, 5];
  const state = { fan: 0, gap: 1.2, ext: 0 };
  const cores = [0x7a4120, 0x26272c, 0x9aa0a8, 0x1f66c4, null].map((color, i) => {
    const path = (x, v) => {
      const a = ANG[i] + TW * (BEND[1] - x), k = state.fan * (1 - smooth(BEND[0], BEND[1], x));
      v.set(x, mix(Math.sin(a) * RC, (2 - i) * state.gap, k), mix(Math.cos(a) * RC, .15, k));
    };
    const skin = new Tube(110, 28, .283, pvc(color === null ? { map: peTex } : { color }));
    const wires = [];
    for (const [n, r] of [[1, 0], [6, .098], [12, .19]]) for (let j = 0; j < n; j++) {
      const t = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), q = new THREE.Vector3();
      wires.push([new Tube(16, 10, .05, copper), (x, v) => {
        path(x, v); path(x + .02, q); t.subVectors(q, v).normalize(); u.crossVectors(UP, t).normalize(); w.crossVectors(t, u);
        const a = j / n * Math.PI * 2 + x * 1.5; v.addScaledVector(u, Math.cos(a) * r).addScaledVector(w, Math.sin(a) * r);
      }]);
    }
    return { path, skin, wires };
  });

  const BASE = {
    wide: [
      { x: -.1, y: -.31, s: 1.62, rz: .19, ry: .62, belt: 1.35, arm: 1.75, sh: 2.35, fan: .05, spin: 0 },
      { x: -.41, y: -.24, s: 1.6, rz: .07, ry: .30, belt: 2.7, arm: 4.5, sh: 6.6, fan: .02, spin: 0 },
      { x: -.08, y: -.135, s: 1.16, rz: 0, ry: .12, belt: 5.3, arm: 5.9, sh: 6.6, fan: 1, spin: 0 }],
    tall: [
      { x: -.33, y: -.33, s: 1.12, rz: .42, ry: .5, belt: 1.35, arm: 1.75, sh: 2.35, fan: .05, spin: 0 },
      { x: -.44, y: -.16, s: .64, rz: .05, ry: .22, belt: 2.1, arm: 3.4, sh: 4.9, fan: .02, spin: 0 },
      { x: -.02, y: -.1, s: .47, rz: 0, ry: .1, belt: 5.3, arm: 5.9, sh: 6.6, fan: 1, spin: 0 }],
  };
  let keys = BASE.wide, gaps = [1, 1], W = 1, H = 1, tall = false, p = 0, goal = 0, intro = still ? 1 : 0;
  let mx = 0, my = 0, gx = 0, gy = 0, twist = 0, spinV = 0, last = -1, raf = 0, seen = true, t0 = 0, drag = null, dead = false;
  const V = new THREE.Vector3();
  const place = (el, x, y, z, tx, ty) => {
    V.set(x, y, z).applyMatrix4(cable.matrixWorld).project(cam);
    el.style.transform = `translate(${(V.x + 1) / 2 * W}px,${(1 - V.y) / 2 * H}px) translate(${tx},${ty})`;
  };
  const show = (el, o) => { el.style.opacity = o; el.style.visibility = o < .02 ? 'hidden' : 'visible'; };

  function draw() {
    const a = smooth(.05, .27, p), b = smooth(.4, .62, p), c = smooth(.76, .97, p), m = {};
    for (const key in keys[0]) m[key] = mix(mix(mix(keys[0][key], keys[1][key], a), keys[2][key], b), keys[3][key], c);
    const width = VIEW * W / H, e = 1 - (1 - intro) ** 3, calm = (1 - .75 * b) * (1 - c);
    state.fan = m.fan; state.ext = m.ext; state.gap = mix(gaps[0], gaps[1], c);
    cable.position.set(m.x * width + (1 - e) * width * .8, m.y * VIEW + (1 - e) * 1.4, 0);
    cable.scale.setScalar(m.s);
    cable.rotation.set((1 - e) * 2.2 + m.spin + twist * (1 - b), m.ry + mx * .1 * calm, m.rz - my * .05 * calm);
    cable.updateMatrixWorld();
    belt.position.x = m.belt; armour.position.x = m.arm; sheath.position.x = m.sh;
    armour.rotation.x = (m.arm - 1.75) * 1.4;
    if (Math.abs(p - last) > 1e-5 || last < 0) for (const core of cores) {
      core.skin.update(core.path, .62 - state.ext, 9); for (const [t, path] of core.wires) t.update(path, -state.ext, .8 - state.ext);
    }
    last = p;
    show(say[0], 1 - smooth(.03, .1, p)); show(say[1], smooth(.16, .23, p) * (1 - smooth(.38, .44, p))); show(say[2], smooth(.5, .58, p) * (1 - smooth(.77, .83, p)));
    show(layersBox, smooth(.24, .3, p) * (1 - smooth(.38, .42, p))); show(coresBox, smooth(.58, .64, p) * (1 - smooth(.75, .79, p)));
    const mid = [.62 + (m.belt - .62) * .4, (m.belt + m.arm) / 2, (m.arm + m.sh) / 2, m.sh + (tall ? .35 : 1)], rad = [.75, .87, .94, 1.04];
    layerEls.forEach((el, i) => { const up = i % 2; el.dataset.at = up ? 'up' : 'dn'; place(el, mid[i], up ? rad[i] : -rad[i], 0, '0px', up ? '-100%' : '0px'); });
    coreEls.forEach((el, i) => place(el, 0, (2 - i) * state.gap, .15, tall ? '-14px' : '-28px', '-50%'));
    renderer.render(scene, cam);
  }
  function tick(t) {
    raf = 0; if (dead) return;
    const dt = Math.min(.05, (t - t0) / 1000 || .016); t0 = t;
    const f = 1 - Math.exp(-dt * 9);
    p += (goal - p) * f; mx += (gx - mx) * f * .5; my += (gy - my) * f * .5; intro = Math.min(1, intro + dt / 1.5);
    if (!drag) { twist += spinV * dt; spinV *= Math.exp(-dt * 2.2); }
    if (Math.abs(goal - p) < 2e-4) p = goal;
    draw();
    if (p !== goal || intro < 1 || Math.abs(gx - mx) + Math.abs(gy - my) > .002 || Math.abs(spinV) > .02) wake();
  }
  const wake = () => { if (!raf && seen && !dead) raf = requestAnimationFrame(tick); };
  const onScroll = () => { if (still) return; goal = clamp((stage.getBoundingClientRect().top - hero.getBoundingClientRect().top) / (hero.offsetHeight - stage.clientHeight)); wake(); };
  const resize = () => {
    W = stage.clientWidth; H = stage.clientHeight; tall = W / H < .95;
    // Последний кадр встаёт точно над жилами, нарисованными в следующем разделе
    const l = loom(W), base = tall ? BASE.tall : BASE.wide, s = l.d * VIEW / (H * .566);
    const yTip = -.8 - 6.6 * s;
    keys = [...base.map(k => ({ ...k, ext: 0 })), { x: l.x(2) / W - .5, y: yTip / VIEW, s, ext: (6.2 + yTip) / s, rz: Math.PI / 2, ry: 0, belt: 5.3, arm: 5.9, sh: 6.6, fan: 1, spin: Math.PI }];
    gaps = [VIEW * (tall ? .128 : .122) / base[2].s, l.gap * VIEW / H / s];
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W, H, false);
    cam.aspect = W / H; cam.updateProjectionMatrix(); last = -1; onScroll(); wake();
  };
  const ac = new AbortController(), on = { signal: ac.signal, passive: true };
  const ro = new ResizeObserver(resize); ro.observe(stage);
  const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }); io.observe(stage);
  addEventListener('scroll', onScroll, on);
  if (!still) {
    if (matchMedia('(pointer:fine)').matches) addEventListener('pointermove', e => { gx = e.clientX / innerWidth - .5; gy = e.clientY / innerHeight - .5; wake(); }, on);
    // Кабель можно крутить вокруг оси
    canvas.addEventListener('pointerdown', e => { drag = { y: e.clientY, x: e.clientX, t: twist }; canvas.setPointerCapture(e.pointerId); }, on);
    canvas.addEventListener('pointermove', e => {
      if (!drag) return;
      const next = drag.t + (e.clientY - drag.y) * .008 + (e.clientX - drag.x) * .006;
      spinV = (next - twist) * 30; twist = next; wake();
    }, on);
    for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { drag = null; wake(); }, on);
  }
  (window as any).__cable = { set: v => { p = goal = v; intro = 1; last = -1; draw(); } };
  resize();
  return () => { dead = true; ac.abort(); ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); renderer.dispose(); };
}
