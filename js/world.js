// The investigation site at runtime: cameras, movement, agents, interactable props and effects.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildScenery, ROOM, HALF, HEIGHT, centreZ, mergeStatic } from './scenery.js';
import * as tex from './textures.js';

export const SPOTS = [[-3.9, 1.6], [3.9, 1.6], [-3.9, -2], [3.9, -2], [-1.7, 0.4], [1.7, 0.4]];
const REACH = 2;
const SPEED = 3.6;
const LEVELS = ['low', 'medium', 'high'];

export function createWorld(container, { theme, rooms, objects = [], onTap = () => {}, onStep = () => {}, quality = 'auto', touch = false, attract = false, sensitivity = 1, calm = false }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = theme.exposure ?? 1;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false; // refreshed a few times a second in tick(): the rooms barely move
  container.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(theme.fog);
  scene.fog = new THREE.Fog(theme.fog, 9, 34);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.16;
  pmrem.dispose();
  scene.add(new THREE.HemisphereLight(theme.sky, tex.shade(theme.floor, 0.8), theme.ambient ?? 0.85));

  const persp = new THREE.PerspectiveCamera(70, 1, 0.08, 70);
  persp.rotation.order = 'YXZ';
  scene.add(persp);

  const set = buildScenery(scene, theme, rooms);
  const { std, trimMat, darkMat, woodMat, brassMat, paperMat } = set.materials;

  // ---- interactable props ----
  const keyMat = std(0xb9c2b4, { roughness: 0.9 });
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const glowTex = tex.texture(tex.glow());
  const items = objects.map((o) => {
    const group = new THREE.Group();
    const tint = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const label = o.kind === 'lock' ? 'lock' : o.label;
    let top = 1.72;
    if (o.kind === 'lock') {
      group.position.set(2.35, 0, centreZ(o.room) - HALF + 0.19);
      set.box(group, 0.92, 1.12, 0.12, darkMat, 0, 1.42, 0);
      set.box(group, 0.78, 0.98, 0.08, trimMat, 0, 1.42, 0.05);
      set.box(group, 0.6, 0.3, 0.05, tint, 0, 1.72, 0.09, false);
      for (let k = 0; k < 4; k++) set.box(group, 0.09, 0.025, 0.02, darkMat, -0.195 + k * 0.13, 1.66, 0.12, false);
      for (let k = 0; k < 9; k++) set.box(group, 0.13, 0.11, 0.06, keyMat, -0.19 + (k % 3) * 0.19, 1.42 - Math.floor(k / 3) * 0.16, 0.1, false);
      set.tube(group, 0.03, 1.4, darkMat, 0.3, 2.6, 0, false);
      top = 2.28;
    } else if (o.kind === 'echo') {
      const [x, dz] = o.at;
      group.position.set(x, 0, centreZ(o.room) + dz);
      const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 1), tint);
      orb.position.y = 1.15;
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.5, transparent: true }));
      halo.position.y = 1.15;
      halo.scale.setScalar(0.9);
      group.add(orb, halo);
      group.userData.spin = orb;
      group.userData.halo = halo;
    } else {
      const [x, dz] = SPOTS[o.spot];
      group.position.set(x, 0, centreZ(o.room) + dz);
      const turn = x < 0 ? 1 : -1; // things sit angled towards the middle of the room
      if (o.look === 'screen') {
        set.box(group, 0.86, 0.78, 0.72, darkMat, 0, 0.39, 0);
        set.box(group, 0.94, 0.06, 0.8, trimMat, 0, 0.81, 0);
        const head = new THREE.Group();
        head.position.set(0, 1.12, 0);
        head.rotation.y = turn * 0.6;
        set.box(head, 0.62, 0.5, 0.42, darkMat, 0, 0, 0);
        const canvas = tex.terminal(o.id);
        tint.map = tex.texture(canvas);
        set.box(head, 0.52, 0.38, 0.02, tint, 0, 0.01, 0.215, false);
        group.add(head);
        set.box(group, 0.46, 0.03, 0.18, trimMat, turn * 0.12, 0.855, 0.27);
      } else if (o.look === 'crate') {
        set.box(group, 0.86, 0.74, 0.76, woodMat, 0, 0.39, 0);
        for (const y of [0.1, 0.68]) set.box(group, 0.9, 0.09, 0.8, darkMat, 0, y, 0, false);
        for (const lx of [-0.42, 0.42]) set.box(group, 0.08, 0.74, 0.8, darkMat, lx, 0.39, 0, false);
        const sheetMat = std(0xffffff, { map: tex.texture(tex.page(o.id)), roughness: 0.95 });
        const sheet = set.box(group, 0.32, 0.01, 0.42, sheetMat, turn * 0.12, 0.775, 0.06, false);
        sheet.rotation.y = turn * 0.4;
        // a miner's lantern in the colour of the lens
        set.tube(group, 0.1, 0.04, darkMat, -turn * 0.24, 0.79, -0.14);
        set.tube(group, 0.072, 0.2, tint, -turn * 0.24, 0.91, -0.14, false);
        set.tube(group, 0.1, 0.04, darkMat, -turn * 0.24, 1.03, -0.14);
        set.tube(group, 0.012, 0.14, brassMat, -turn * 0.24, 1.1, -0.14, false);
      } else if (o.look === 'case') {
        set.box(group, 0.62, 0.86, 0.62, woodMat, 0, 0.43, 0);
        set.box(group, 0.72, 0.05, 0.72, brassMat, 0, 0.88, 0);
        const glass = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.46, 0.58), new THREE.MeshStandardMaterial({ color: 0xcfe6ea, transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0.1, depthWrite: false }));
        glass.position.y = 1.13;
        group.add(glass);
        const sheet = set.box(group, 0.34, 0.02, 0.42, paperMat, 0, 0.98, 0);
        sheet.rotation.set(0.35, turn * 0.5, 0);
        set.box(group, 0.4, 0.012, 0.03, tint, 0, 0.915, 0.33, false);
      } else {
        set.box(group, 1.02, 0.06, 0.8, woodMat, 0, 0.79, 0);
        for (const [lx, lz] of [[-0.45, -0.34], [0.45, -0.34], [-0.45, 0.34], [0.45, 0.34]]) set.box(group, 0.07, 0.76, 0.07, trimMat, lx, 0.38, lz);
        set.box(group, 0.94, 0.14, 0.7, trimMat, 0, 0.69, 0, false);
        const sheetMat = std(0xffffff, { map: tex.texture(tex.page(o.id)), roughness: 0.95 });
        for (let k = 0; k < 3; k++) {
          const sheet = set.box(group, 0.3, 0.008, 0.4, k === 2 ? sheetMat : paperMat, -0.05 + k * 0.05, 0.828 + k * 0.009, 0.06, false);
          sheet.rotation.y = turn * (0.5 - k * 0.24);
        }
        set.tube(group, 0.09, 0.03, brassMat, -turn * 0.34, 0.835, -0.2);
        set.tube(group, 0.014, 0.36, brassMat, -turn * 0.34, 1.02, -0.2);
        const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.15, 0.13, 18, 1, true), tint);
        hood.position.set(-turn * 0.34, 1.22, -0.2);
        tint.side = THREE.DoubleSide;
        group.add(hood);
      }
    }
    let icon = null;
    if (o.kind !== 'echo') {
      icon = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex.texture(tex.lensIcon(label)), transparent: true, depthWrite: false, toneMapped: false }));
      icon.position.y = top;
      icon.position.z = o.kind === 'lock' ? 0.2 : 0;
      icon.scale.setScalar(0.46);
      group.add(icon);
    }
    const hit = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2, o.kind === 'lock' ? 0.5 : 1), hitMat);
    hit.position.y = 1.1;
    group.add(hit);
    group.userData.id = o.id;
    if (o.kind !== 'echo') mergeStatic(group);
    scene.add(group);
    return { ...o, group, icon, tint, baseY: top, shown: true };
  });

  // ---- agents ----
  const avatars = new Map();
  function agent(name, color) {
    const group = new THREE.Group();
    const coat = std(0x3a3f63, { roughness: 0.85 });
    const dark = std(0x1d2040, { roughness: 0.7 });
    const skin = std(0xd8a988, { roughness: 0.8 });
    const lens = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.5), toneMapped: false });
    const band = std(color, { roughness: 0.7 });
    const add = (geo, m, x, y, z, parent = group) => {
      const mesh = new THREE.Mesh(geo, m);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    };
    const bust = new THREE.Group();
    group.add(bust);
    add(new THREE.CylinderGeometry(0.17, 0.31, 0.86, 14), coat, 0, 0.88, 0, bust);
    add(new THREE.CylinderGeometry(0.245, 0.255, 0.07, 14), band, 0, 0.92, 0, bust);
    add(new THREE.CylinderGeometry(0.13, 0.2, 0.14, 12), coat, 0, 1.33, 0, bust);
    add(new THREE.SphereGeometry(0.155, 18, 14), skin, 0, 1.5, 0, bust);
    add(new THREE.CylinderGeometry(0.29, 0.29, 0.025, 24), dark, 0, 1.585, 0, bust);
    add(new THREE.CylinderGeometry(0.15, 0.175, 0.17, 20), dark, 0, 1.68, 0, bust);
    add(new THREE.CylinderGeometry(0.178, 0.18, 0.045, 20), band, 0, 1.615, 0, bust);
    for (const s of [-1, 1]) {
      const eye = add(new THREE.CylinderGeometry(0.052, 0.052, 0.04, 16), lens, s * 0.062, 1.515, -0.145, bust);
      eye.rotation.x = Math.PI / 2;
    }
    const limb = (x, y, len, r, m) => {
      const pivot = new THREE.Group();
      pivot.position.set(x, y, 0);
      add(new THREE.CapsuleGeometry(r, len, 4, 10), m, 0, -len / 2 - r / 2, 0, pivot);
      group.add(pivot);
      return pivot;
    };
    const legs = [limb(-0.1, 0.5, 0.36, 0.075, dark), limb(0.1, 0.5, 0.36, 0.075, dark)];
    const arms = [limb(-0.25, 1.24, 0.44, 0.06, coat), limb(0.25, 1.24, 0.44, 0.06, coat)];
    if (name) {
      const map = tex.texture(tex.nameTag(name));
      const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map, depthWrite: false, toneMapped: false }));
      tag.scale.set((0.24 * map.image.width) / map.image.height, 0.24, 1);
      tag.position.y = 2.02;
      group.add(tag);
    }
    scene.add(group);
    const cloth = [coat, dark, skin, band].map((m) => [m, m.color.clone()]);
    return { group, bust, legs, arms, name, color, cloth, target: null, phase: 0, swing: 0 };
  }
  function walk(a, speed, dt) {
    // a hat right under the lamp would burn out to white
    const { x, z } = a.group.position;
    const under = Math.min(1, 0.36 + Math.hypot(x, z - centreZ(Math.max(0, Math.round(-z / ROOM)))) * 0.24);
    for (const [m, base] of a.cloth) m.color.copy(base).multiplyScalar(under);
    a.phase += dt * speed * 3.1;
    a.swing += (Math.min(1, speed / 2.4) - a.swing) * Math.min(1, dt * 9);
    const s = Math.sin(a.phase) * 0.62 * a.swing;
    a.legs[0].rotation.x = s;
    a.legs[1].rotation.x = -s;
    a.arms[0].rotation.x = -s * 0.8;
    a.arms[1].rotation.x = s * 0.8;
    a.bust.position.y = Math.abs(Math.cos(a.phase)) * 0.035 * a.swing;
  }

  const pings = [];
  const pose = { x: 0, z: 3, yaw: 0, pitch: -0.05 };
  const keys = new Set();
  const stick = { x: 0, y: 0 };
  const length = rooms * ROOM;
  let mode = 'first'; // or 'third': the camera follows behind the right shoulder
  let reachBack = 0; // how far behind the camera is now, 0 to 1 of the full distance
  let facing = 0; // which way your own figure is turned
  let enabled = !attract;
  let self = null;
  let focus = null;
  let shake = 0;
  let level = quality === 'auto' ? (touch ? 1 : 2) : Math.max(0, LEVELS.indexOf(quality));

  // ---- rendering quality ----
  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, target);
  const renderPass = new RenderPass(scene, persp);

  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.42, 0.55, 0.92);
  composer.addPass(renderPass);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  function resize() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    const ratio = Math.min(devicePixelRatio || 1, [1, 1, 1.75][level]);
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h);
    composer.setPixelRatio(ratio);
    composer.setSize(w, h);
    if (level === 1) bloom.setSize((w * ratio) / 2, (h * ratio) / 2);
    persp.aspect = w / h;
    persp.fov = w < h ? (mode === 'third' ? 80 : 90) : 70; // wider in portrait so side objects stay visible
    persp.updateProjectionMatrix();
  }
  function applyQuality() {
    renderer.shadowMap.enabled = level > 0;
    if (target.samples !== level * 2) {
      composer.renderTarget1.samples = composer.renderTarget2.samples = level * 2;
      composer.renderTarget1.dispose();
      composer.renderTarget2.dispose();
    }
    for (const rig of set.rigs) rig.key.castShadow = level > 0;
    set.dust.visible = level > 0;
    resize();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(container);

  // ---- input ----
  const moveKeys = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
  const typing = () => ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
  const onKeyDown = (e) => { if (enabled && moveKeys[e.code] && !typing()) { keys.add(e.code); e.preventDefault(); } };
  const onKeyUp = (e) => keys.delete(e.code);
  const onBlur = () => keys.clear();
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);

  // Mouse look: the pointer is held by the page while you walk around, and let go for panels and Esc.
  let canLook = !attract && !touch && Boolean(renderer.domElement.requestPointerLock);
  let lookFails = 0;
  let looked = false;
  const looking = () => document.pointerLockElement === renderer.domElement;
  const wantsLook = () => canLook && enabled && !looking();
  /** Browsers refuse without a click, and for about a second after Esc; a click therefore tries once more. */
  async function look(retry = false) {
    if (!wantsLook()) return;
    try {
      await renderer.domElement.requestPointerLock();
    } catch {
      if (retry) setTimeout(look, 1300);
    }
  }
  const unlook = () => { if (looking()) document.exitPointerLock(); };
  const onLookChange = () => {
    if (!looking()) return;
    looked = true;
    drag = null;
    if (!enabled) unlook(); // a panel opened while the browser was still switching
  };
  const turn = (dx, dy, k) => {
    pose.yaw -= dx * k;
    pose.pitch = Math.max(-1, Math.min(0.8, pose.pitch - dy * k * 0.8));
    turned += Math.abs(dx) * k;
  };
  document.addEventListener('pointerlockchange', onLookChange);

  let drag = null;
  let turned = 0;
  const ray = new THREE.Raycaster();
  const canvas = renderer.domElement;
  canvas.addEventListener('pointerdown', (e) => {
    if (attract) return;
    if (looking()) {
      if (e.button === 0 && !tapAt(0, 0)) { const id = api.nearest(); if (id) onTap(id); }
      return;
    }
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0 };
    canvas.setPointerCapture(e.pointerId);
    if (e.pointerType === 'mouse' && wantsLook()) {
      if (!looked && ++lookFails > 3) canLook = false; // some embedded pages never allow it: dragging still works there
      look(true);
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (looking()) {
      // some browsers report a huge jump right after switching
      if (enabled && Math.abs(e.movementX) < 400 && Math.abs(e.movementY) < 400) turn(e.movementX, e.movementY, 0.0024 * sensitivity);
      return;
    }
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    if (enabled) turn(dx, dy, (e.pointerType === 'touch' ? 0.0062 : 0.005) * sensitivity);
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const tapped = drag.moved < 9;
    drag = null;
    if (!tapped || !enabled) return;
    const rect = canvas.getBoundingClientRect();
    tapAt(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
  });
  /** Uses the object at this point of the view, if it is within reach. */
  function tapAt(x, y) {
    ray.setFromCamera(new THREE.Vector2(x, y), persp);
    for (const hit of ray.intersectObjects(items.filter((i) => i.group.visible).map((i) => i.group), true)) {
      let node = hit.object;
      while (node && !node.userData.id) node = node.parent;
      const item = items.find((i) => i.id === node?.userData.id);
      if (item && distance(item) <= REACH + 0.6) { onTap(item.id); return true; }
    }
    return false;
  }
  canvas.addEventListener('pointercancel', () => { drag = null; });

  const distance = (item) => Math.hypot(item.group.position.x - pose.x, item.group.position.z - pose.z);

  function walkable(x, z) {
    if (Math.abs(x) > HALF - 0.4 || z > HALF - 0.45 || z < HALF - length + 0.45) return false;
    for (let i = 0; i < rooms - 1; i++) {
      if (Math.abs(z - (centreZ(i) - HALF)) < 0.5 && (Math.abs(x) > 0.85 || set.doors[i].amount < 0.55)) return false;
    }
    // furniture along the side walls and in the corners
    const dz = z - centreZ(Math.max(0, Math.min(rooms - 1, Math.round(-z / ROOM))));
    const deep = theme.kit === 'mine' ? 1.5 : 0.75; // ore carts stand further out than bookcases
    if (theme.kit !== 'station' && Math.abs(x) > HALF - deep && dz > (deep > 1 ? -1.1 : -1.4) && dz < (deep > 1 ? 0.75 : 1)) return false;
    return !items.some((o) => o.kind === 'doc' && Math.abs(o.group.position.x - x) < 0.72 && Math.abs(o.group.position.z - z) < 0.62);
  }

  /** Whether the following camera may be at this point: below the lamps, and not in a wall, a closed door or furniture. */
  function open(x, y, z) {
    if (Math.abs(x) > HALF - 0.3 || y < 0.3 || y > HEIGHT - 1 || z > HALF - 0.3 || z < HALF - length + 0.3) return false;
    for (let i = 0; i < rooms - 1; i++) {
      if (Math.abs(z - (centreZ(i) - HALF)) < 0.35 && (Math.abs(x) > 1 || y > 2.6 || set.doors[i].amount < 0.55)) return false;
    }
    const dz = z - centreZ(Math.max(0, Math.min(rooms - 1, Math.round(-z / ROOM))));
    if (theme.kit !== 'station' && y < 2.4 && Math.abs(x) > HALF - 0.75 && dz > -1.5 && dz < 1.1) return false;
    return !items.some((o) => o.kind === 'doc' && y < 1.5 && Math.abs(o.group.position.x - x) < 0.6 && Math.abs(o.group.position.z - z) < 0.55);
  }

  const SHOULDER = new THREE.Vector3();
  const turnBy = new THREE.Euler(0, 0, 0, 'YXZ');
  function follow(dt) {
    const tall = persp.aspect < 1;
    SHOULDER.set(tall ? 0.34 : 0.78, 0.34, tall ? 2.9 : 2.5).applyEuler(turnBy.set(pose.pitch, pose.yaw, 0));
    // go back from the head as far as there is room
    let free = 0;
    for (let k = 1; k <= 20; k++) {
      const f = k / 20;
      if (!open(pose.x + SHOULDER.x * f, 1.52 + SHOULDER.y * f, pose.z + SHOULDER.z * f)) break;
      free = f;
    }
    // in at once, so that no wall is ever between you and the camera; out again gently
    reachBack = free < reachBack ? free : reachBack + (free - reachBack) * Math.min(1, dt * 5);
    persp.position.set(pose.x + SHOULDER.x * reachBack, 1.52 + SHOULDER.y * reachBack, pose.z + SHOULDER.z * reachBack);
  }

  // ---- loop ----
  let last = performance.now();
  let frame = 0;
  let time = 0;
  let stepDistance = 0;
  let bob = 0;
  let travelled = 0;
  let slow = { frames: 0, seconds: 0 };
  let shadowAge = 1;

  function watchSpeed(dt) {
    if (quality !== 'auto' || dt > 0.4) { slow = { frames: 0, seconds: 0 }; return; }
    slow.frames++;
    slow.seconds += dt;
    if (slow.seconds < 2.5) return;
    if (slow.frames / slow.seconds < 38 && level > 0) { level--; applyQuality(); }
    slow = { frames: 0, seconds: 0 };
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    const raw = (now - last) / 1000;
    const dt = Math.min(0.25, raw);
    last = now;
    time += dt;
    watchSpeed(raw);

    let speed = 0;
    let ix = stick.x;
    let iy = stick.y;
    for (const code of keys) { ix += moveKeys[code][0]; iy += moveKeys[code][1]; }
    const len = Math.hypot(ix, iy);
    if (enabled && len > 0.1) {
      if (len > 1) { ix /= len; iy /= len; }
      const sin = Math.sin(pose.yaw);
      const cos = Math.cos(pose.yaw);
      const vx = ix * cos + iy * sin;
      const vz = -ix * sin + iy * cos;
      const bend = Math.atan2(-vx, -vz) - facing; // your figure turns the way it walks
      facing += Math.atan2(Math.sin(bend), Math.cos(bend)) * Math.min(1, dt * 11);
      // small sub-steps so a slow frame cannot skip through a wall
      const steps = Math.ceil(dt / 0.05);
      const stride = (SPEED * dt) / steps;
      const from = [pose.x, pose.z];
      for (let s = 0; s < steps; s++) {
        if (walkable(pose.x + vx * stride, pose.z)) pose.x += vx * stride;
        if (walkable(pose.x, pose.z + vz * stride)) pose.z += vz * stride;
      }
      const moved = Math.hypot(pose.x - from[0], pose.z - from[1]);
      speed = moved / Math.max(dt, 0.001);
      travelled += moved;
      stepDistance += moved;
      if (stepDistance > 1.35) { stepDistance = 0; onStep(); }
    }
    bob += speed * dt * 2.35;

    if (attract) {
      const drift = calm ? 0 : time;
      persp.position.set(-0.6 + Math.sin(drift * 0.09) * 0.9, 1.75, 3.5 + Math.cos(drift * 0.07) * 0.5);
      persp.rotation.set(-0.07 + Math.sin(drift * 0.11) * 0.02, -0.26 + Math.sin(drift * 0.08) * 0.16, 0);
    } else {
      shake = Math.max(0, shake - dt * 2.2);
      const sway = calm ? 0 : Math.min(1, speed / 3);
      const jolt = calm ? 0 : shake;
      if (mode === 'third') {
        follow(dt);
        persp.position.x += (Math.random() - 0.5) * jolt * 0.06;
      } else {
        persp.position.set(pose.x + Math.sin(bob) * 0.018 * sway + (Math.random() - 0.5) * jolt * 0.06, 1.62 + Math.abs(Math.cos(bob)) * 0.035 * sway, pose.z);
      }
      persp.rotation.set(pose.pitch + (Math.random() - 0.5) * jolt * 0.02, pose.yaw, 0);
    }

    if (self) {
      self.group.position.set(pose.x, 0, pose.z);
      self.group.rotation.y = facing;
      self.group.visible = mode === 'third' && reachBack > 0.3; // with your back to the wall the camera is inside the head
      walk(self, speed, dt);
    }
    for (const a of avatars.values()) {
      if (!a.target) continue;
      const k = Math.min(1, dt * 9);
      const dx = a.target[0] - a.group.position.x;
      const dz = a.target[1] - a.group.position.z;
      a.group.position.x += dx * k;
      a.group.position.z += dz * k;
      let turn = a.target[2] - a.group.rotation.y;
      turn = Math.atan2(Math.sin(turn), Math.cos(turn));
      a.group.rotation.y += turn * k;
      // someone standing where the camera is would fill the whole view
      a.group.visible = Math.hypot(a.group.position.x - persp.position.x, a.group.position.z - persp.position.z) > 0.75;
      walk(a, (Math.hypot(dx, dz) * k) / Math.max(dt, 0.001), dt);
    }
    for (const item of items) {
      if (item.icon) {
        const near = item.id === focus;
        // up close the marker shrinks out of the way of the thing it marks
        const size = 0.46 * (near ? 1.28 + Math.sin(time * 6) * 0.06 : 1) * Math.min(1, 0.3 + distance(item) * 0.24);
        item.icon.scale.setScalar(item.icon.scale.x + (size - item.icon.scale.x) * Math.min(1, dt * 10));
        item.icon.position.y = item.baseY + Math.sin(time * 1.6 + item.group.position.x) * 0.035;
      } else {
        item.group.userData.spin.rotation.y += dt * 1.4;
        item.group.userData.spin.position.y = item.group.userData.halo.position.y = 1.15 + Math.sin(time * 1.3) * 0.08;
      }
    }
    set.animate(time, dt, attract ? persp.position.z : pose.z);
    for (let i = pings.length - 1; i >= 0; i--) {
      const p = pings[i];
      p.life -= dt;
      p.rings.forEach((r, k) => {
        const f = ((time * 0.8 + k * 0.5) % 1);
        r.scale.setScalar(0.3 + f * 1.5);
        r.material.opacity = (1 - f) * Math.min(1, p.life);
      });
      p.pole.material.opacity = 0.5 * Math.min(1, p.life);
      if (p.life <= 0) { scene.remove(p.group); pings.splice(i, 1); }
    }
    shadowAge += dt;
    if (shadowAge > (level === 2 ? 0.045 : 0.12)) { shadowAge = 0; renderer.shadowMap.needsUpdate = true; }
    if (level > 0) composer.render(dt);
    else renderer.render(scene, persp);
  }

  function setMode(next) {
    mode = next;
    facing = pose.yaw;
    reachBack = 0; // the camera glides out of the head
    resize();
    look();
  }
  applyQuality();
  frame = requestAnimationFrame(tick);

  const api = {
    scene, // for tools/photos.mjs
    setMode,
    /** 'on' while the mouse turns the view, 'off' when a click would start that, null when it does not apply. */
    get looking() { return looking() ? 'on' : wantsLook() ? 'off' : null; },
    pose,
    /** Which way your figure looks to the others. */
    get heading() { return mode === 'third' ? facing : pose.yaw; },
    stick,
    /** Where the camera is, and how far it stands behind you (0 in first person); used by the tests. */
    get eye() { return { x: persp.position.x, y: persp.position.y, z: persp.position.z, back: mode === 'third' ? reachBack : 0 }; },
    /** How far the player has walked and turned; used by the tutorial. */
    get activity() { return { travelled, turned }; },
    get qualityLevel() { return LEVELS[level]; },
    get drawCalls() { return renderer.info.render.calls; },
    tune(next) {
      sensitivity = next.sensitivity;
      calm = next.calm;
      if (next.quality === quality) return;
      quality = next.quality;
      level = quality === 'auto' ? (touch ? 1 : 2) : Math.max(0, LEVELS.indexOf(quality));
      applyQuality();
    },
    setEnabled(v) {
      enabled = v;
      if (v) { look(); return; }
      keys.clear();
      stick.x = stick.y = 0;
      unlook();
    },
    nearest() {
      let best = null;
      for (const item of items) {
        if (!item.group.visible) continue;
        const d = distance(item);
        if (d <= REACH && (!best || d < best.d)) best = { id: item.id, d };
      }
      focus = best?.id || null;
      return focus;
    },
    setDoors(open, instant) {
      set.doors.forEach((d, i) => {
        d.open = i < open;
        d.stripMat.color.set(d.open ? 0x38e08a : 0xff3a2e);
        if (instant) {
          d.amount = d.open ? 0.999 : 0;
        }
      });
      set.groups.forEach((g, i) => { g.visible = i <= open; });
      items.forEach((item) => { item.group.visible = item.shown && item.room <= open; });
      this.reached = open;
    },
    reached: 0,
    setShown(id, shown) {
      const item = items.find((i) => i.id === id);
      if (item) { item.shown = shown; item.group.visible = shown && item.room <= this.reached; }
    },
    setMarker(id, color) {
      const item = items.find((i) => i.id === id);
      if (!item) return;
      const c = new THREE.Color(color);
      item.tint.color.copy(c).multiplyScalar(1.35);
      item.icon?.material.color.copy(c).multiplyScalar(1.25);
      item.group.userData.halo?.material.color.copy(c);
    },
    setSelf(color) {
      if (self) scene.remove(self.group);
      self = agent('', color); // you know your own name
    },
    setOthers(list) {
      const keep = new Set(list.map((p) => p.id));
      for (const [id, a] of avatars) if (!keep.has(id)) { scene.remove(a.group); avatars.delete(id); }
      for (const p of list) {
        let a = avatars.get(p.id);
        if (!a || a.name !== p.name || a.color !== p.color) {
          if (a) scene.remove(a.group);
          a = agent(p.name, p.color);
          if (p.pos) a.group.position.set(p.pos[0], 0, p.pos[1]);
          avatars.set(p.id, a);
        }
        a.target = p.pos;
        a.group.visible = Boolean(p.pos);
      }
    },
    ping(x, z, color) {
      const group = new THREE.Group();
      const m = () => new THREE.MeshBasicMaterial({ color, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
      const rings = [0, 1].map(() => {
        const r = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.035, 8, 32), m());
        r.rotation.x = Math.PI / 2;
        return r;
      });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, HEIGHT - 0.4, 8), m());
      pole.position.y = (HEIGHT - 0.4) / 2;
      group.add(...rings, pole);
      group.position.set(x, 0.08, z);
      group.renderOrder = 9;
      scene.add(group);
      pings.push({ group, rings, pole, life: 6 });
    },
    shake(amount = 1) { shake = amount; },
    dispose() {
      enabled = false;
      unlook();
      document.removeEventListener('pointerlockchange', onLookChange);
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      scene.traverse((o) => {
        o.geometry?.dispose();
        for (const m of [o.material].flat()) {
          m?.map?.dispose();
          m?.bumpMap?.dispose();
          m?.dispose();
        }
      });
      scene.environment?.dispose();
      composer.dispose();
      target.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
  return api;
}
