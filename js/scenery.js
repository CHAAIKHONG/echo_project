// Builds the rooms and their set dressing. Four kits (archive, noir, station, mine), recoloured by each story's theme.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as tex from './textures.js';
import { makeRng } from './puzzles.js';

export const ROOM = 10;
export const HALF = 5;
export const HEIGHT = 3.6;
export const centreZ = (room) => -room * ROOM;

const { shade } = tex;

/** Bakes everything that never moves into one mesh per material, which cuts the draw calls to a fraction. */
export function mergeStatic(root, moving = new Set()) {
  const batches = new Map();
  root.updateMatrixWorld(true);
  const toRoot = root.matrixWorld.clone().invert();
  (function visit(o) {
    if (moving.has(o)) return;
    if (o.isMesh && !o.isInstancedMesh && !o.userData.beam && o.material.visible && !o.material.transparent) {
      const key = `${o.material.uuid}${o.castShadow}${o.receiveShadow}`;
      if (!batches.has(key)) batches.set(key, []);
      batches.get(key).push(o);
    }
    o.children.forEach(visit);
  }(root));
  for (const list of batches.values()) {
    if (list.length < 2) continue;
    const parts = list.map((m) => {
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
      return g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(toRoot, m.matrixWorld));
    });
    const merged = new THREE.Mesh(mergeGeometries(parts), list[0].material);
    merged.castShadow = list[0].castShadow;
    merged.receiveShadow = list[0].receiveShadow;
    parts.forEach((g) => g.dispose());
    for (const m of list) {
      if (!m.children.length) { m.removeFromParent(); continue; }
      m.geometry = new THREE.BufferGeometry(); // keep it as a parent for what hangs on it
    }
    root.add(merged);
  }
}

const WINDOW_VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const WINDOW_FRAG = `
uniform float uTime; uniform int uKind; uniform vec3 uSky; varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
void main(){
  vec2 p = vUv; vec3 c = uSky * (0.35 + 0.65 * p.y);
  if (uKind == 0) { // stars and a planet
    c = uSky * 0.10;
    vec2 g = floor(p * 46.0); float s = hash(g);
    if (s > 0.955) c += vec3(0.9) * smoothstep(0.45, 0.0, length(fract(p * 46.0) - 0.5)) * (0.55 + 0.45 * sin(uTime * 2.0 + s * 90.0));
    vec2 q = p - vec2(0.72, 0.18); float d = length(q * vec2(1.25, 1.0));
    float lit = clamp(dot(normalize(vec3(q, 0.35)), normalize(vec3(-0.6, 0.7, 0.4))), 0.0, 1.0);
    c = mix(c, uSky * (0.15 + 1.5 * lit), smoothstep(0.405, 0.395, d));
    c += uSky * 0.7 * smoothstep(0.52, 0.40, d) * step(0.4, d) * lit;
  } else if (uKind == 1) { // rain
    c += vec3(0.55, 0.6, 0.75) * smoothstep(0.17, 0.15, length(p - vec2(0.7, 0.74)));
    for (int i = 0; i < 3; i++) {
      float f = float(i); vec2 q = vec2(p.x * (26.0 + f * 17.0) + p.y * 2.0, p.y * (2.0 + f) + uTime * (2.2 + f));
      c += vec3(0.32, 0.37, 0.5) * step(0.90, hash(floor(q))) * smoothstep(0.5, 0.0, abs(fract(q.x) - 0.5)) * 0.65;
    }
    float flash = step(0.994, hash(vec2(floor(uTime * 5.0), 3.0))); c += flash * vec3(0.7, 0.75, 1.0);
  } else if (uKind == 2) { // deep water
    float a = sin(p.x * 13.0 + uTime * 0.8 + sin(p.y * 9.0 + uTime)) * sin(p.y * 11.0 - uTime * 0.6);
    c += uSky * 0.55 * pow(max(a, 0.0), 3.0) * p.y;
    for (int i = 0; i < 4; i++) {
      float f = float(i); vec2 q = p - vec2(fract(uTime * (0.03 + 0.012 * f) + f * 0.31) * 1.3 - 0.15, 0.25 + 0.17 * f + 0.03 * sin(uTime + f));
      float body = length(q * vec2(9.0, 24.0)); float tail = length((q + vec2(0.105, 0.0)) * vec2(24.0, 20.0 + 100.0 * abs(q.y)));
      c = mix(c, uSky * 0.05, max(smoothstep(1.0, 0.85, body), smoothstep(1.0, 0.8, tail)));
    }
  } else { // snow
    for (int i = 0; i < 4; i++) {
      float f = float(i); vec2 q = p * (9.0 + f * 5.0) + vec2(sin(uTime * 0.5 + f) * 0.6, uTime * (1.1 + 0.3 * f));
      vec2 id = floor(q); vec2 o = vec2(hash(id), hash(id + 7.0)) * 0.6 + 0.2;
      c += vec3(0.8) * smoothstep(0.16, 0.04, length(fract(q) - o)) * step(0.45, hash(id + 3.0));
    }
    c += vec3(0.35, 0.4, 0.5) * smoothstep(0.32, 0.0, p.y + 0.05 * sin(p.x * 7.0));
  }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const WINDOW_KIND = { stars: 0, rain: 1, sea: 2, snow: 3 };

export function buildScenery(scene, theme, rooms) {
  const rng = makeRng(`dress:${theme.kit}:${theme.accent}`);
  const std = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0, ...extra });
  const white = 0xffffff;
  const station = theme.kit === 'station';
  const mine = theme.kit === 'mine';

  const floorCanvas = station ? tex.metalFloor(theme.floor) : theme.kit === 'noir' ? tex.checker(theme.floor, shade(theme.floor, 0.4)) : mine ? tex.dirt(theme.floor) : tex.planks(theme.floor);
  const wallCanvas = station ? tex.panels(theme.wall) : theme.kit === 'noir' ? tex.wallpaper(theme.wall, theme.motif) : mine ? tex.rockWall(theme.wall, theme.accent) : tex.plaster(theme.wall);
  const woodCanvas = tex.planks(theme.trim);

  const floorMat = std(white, { map: tex.texture(floorCanvas, 3, 3), bumpMap: tex.texture(floorCanvas, 3, 3, false), bumpScale: mine ? 2.2 : 0.6, roughness: station ? 0.5 : theme.kit === 'noir' ? 0.28 : mine ? 0.95 : 0.55, metalness: station ? 0.55 : 0 });
  const wallScale = theme.kit === 'noir' ? [7, 2.6] : station ? [4, 1.45] : [3, 1.1];
  const wallMat = std(white, { map: tex.texture(wallCanvas, ...wallScale), bumpMap: tex.texture(wallCanvas, ...wallScale, false), bumpScale: station ? 1.4 : mine ? 4 : 0.5, metalness: station ? 0.45 : 0, roughness: station ? 0.55 : 0.9 });
  const endWallMat = std(white, { map: tex.texture(wallCanvas, wallScale[0] * 0.38, wallScale[1]), metalness: station ? 0.45 : 0, roughness: station ? 0.55 : 0.9 });
  const ceilMat = std(shade(theme.wall, 0.45), { roughness: 0.95 });
  const woodMat = std(white, { map: tex.texture(woodCanvas), roughness: 0.5 });
  const trimMat = std(theme.trim, { roughness: station ? 0.35 : 0.45, metalness: station ? 0.8 : 0.05 });
  const darkMat = std(shade(theme.trim, 0.45), { roughness: 0.45, metalness: station ? 0.7 : 0.15 });
  const brassMat = std(station ? 0x9fb0bd : 0xb98a45, { roughness: 0.28, metalness: 1 });
  const paperMat = std(0xe2e6d4, { roughness: 0.95 });
  const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(theme.lamp).multiplyScalar(2.2), toneMapped: false });
  const beamTex = tex.texture(tex.beam());
  const additive = (color, opacity) => new THREE.MeshBasicMaterial({ color, map: beamTex, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  // fades at its silhouette, so it reads as lit dust instead of a solid shape
  const coneMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: new THREE.Color(theme.lamp) } },
    vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
    fragmentShader: 'uniform vec3 uColor; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.4); gl_FragColor = vec4(uColor * edge * vUv.y * vUv.y * 0.11, 1.0); }',
  });
  const shaftMat = additive(theme.sky, 0.1);
  const windowMat = new THREE.ShaderMaterial({
    vertexShader: WINDOW_VERT,
    fragmentShader: WINDOW_FRAG,
    uniforms: { uTime: { value: 0 }, uKind: { value: WINDOW_KIND[theme.window] }, uSky: { value: new THREE.Color(theme.sky) } },
  });
  const fireMat = new THREE.MeshBasicMaterial({ color: 0xff7a2a, toneMapped: false });

  const unit = new THREE.BoxGeometry(1, 1, 1);
  const cyl = new THREE.CylinderGeometry(1, 1, 1, 20);

  function box(parent, w, h, d, material, x, y, z, cast = true) {
    const m = new THREE.Mesh(unit, material);
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function tube(parent, r, h, material, x, y, z, cast = true) {
    const m = new THREE.Mesh(cyl, material);
    m.scale.set(r, h, r);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function plane(parent, w, h, material, x, y, z, rx = 0, ry = 0) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, 0, 'YXZ');
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // ---- set pieces. `side` is -1 (left wall) or 1 (right wall); pieces are built facing +x and flipped. ----
  const facing = (parent, side, z) => {
    const g = new THREE.Group();
    g.position.set(side * HALF, 0, z);
    g.rotation.y = side < 0 ? 0 : Math.PI;
    parent.add(g);
    return g;
  };

  const bookGeo = new THREE.BoxGeometry(1, 1, 1);
  const bookMat = std(white, { roughness: 0.75 });
  const bookColors = [0x7d3b34, 0x39556b, 0x4e6146, 0x8a6a3a, 0x5b4668, 0xb7a98a, 0x2f3550].map((c) => new THREE.Color(c));
  function shelf(parent, side, z, width = 2.1) {
    const g = facing(parent, side, z);
    box(g, 0.46, 2.6, 0.06, trimMat, 0.23, 1.3, -width / 2);
    box(g, 0.46, 2.6, 0.06, trimMat, 0.23, 1.3, width / 2);
    box(g, 0.04, 2.6, width, darkMat, 0.02, 1.3, 0);
    const books = [];
    for (let s = 0; s < 6; s++) {
      const y = 0.08 + s * 0.49;
      box(g, 0.46, 0.05, width, trimMat, 0.23, y, 0);
      if (s === 5) break;
      let along = -width / 2 + 0.09;
      while (along < width / 2 - 0.12) {
        if (rng.next() < 0.1) { along += 0.16; continue; }
        const thick = 0.035 + rng.next() * 0.055;
        const tall = 0.24 + rng.next() * 0.15;
        books.push([0.24, y + 0.025 + tall / 2, along + thick / 2, 0.28, tall, thick, rng.next() < 0.08 ? 0.16 : 0, rng.pick(bookColors)]);
        along += thick + 0.004;
      }
    }
    const inst = new THREE.InstancedMesh(bookGeo, bookMat, books.length);
    const dummy = new THREE.Object3D();
    books.forEach(([x, y, zz, w, h, d, tilt, color], i) => {
      dummy.position.set(x, y, zz);
      dummy.rotation.x = tilt;
      dummy.scale.set(w, h, d);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      inst.setColorAt(i, color);
    });
    inst.receiveShadow = true;
    g.add(inst);
  }

  function cabinet(parent, side, z) {
    const g = facing(parent, side, z);
    const steel = std(0x55695f, { roughness: 0.45, metalness: 0.5 });
    for (const dz of [-0.31, 0.31]) {
      box(g, 0.6, 1.5, 0.58, steel, 0.32, 0.75, dz);
      for (let d = 0; d < 4; d++) {
        box(g, 0.02, 0.32, 0.5, darkMat, 0.63, 0.21 + d * 0.36, dz, false);
        box(g, 0.02, 0.29, 0.47, steel, 0.64, 0.21 + d * 0.36, dz, false);
        box(g, 0.03, 0.03, 0.14, brassMat, 0.665, 0.25 + d * 0.36, dz, false);
      }
    }
    box(g, 0.4, 0.26, 0.5, std(0xa88c5f), 0.32, 1.63, -0.28);
    box(g, 0.36, 0.18, 0.36, std(0x8a7350), 0.32, 1.59, 0.32);
  }

  function crates(parent, side, z) {
    const g = facing(parent, side, z);
    const m = std(shade(theme.wall, 0.8), { metalness: 0.4, roughness: 0.5 });
    const stack = [[0.45, 0.4, 0, 0.8, 0.8, 0.9], [0.42, 1.08, 0.08, 0.6, 0.55, 0.66]];
    for (const [x, y, dz, w, h, d] of stack) {
      box(g, w, h, d, m, x, y, dz);
      box(g, w + 0.03, 0.06, d + 0.03, trimMat, x, y + h * 0.28, dz, false);
      box(g, w + 0.03, 0.06, d + 0.03, trimMat, x, y - h * 0.28, dz, false);
    }
    box(g, 0.02, 0.1, 0.22, lampMat, 0.86, 0.42, 0.2, false);
  }

  function plant(parent, side, z) {
    const g = facing(parent, side, z);
    tube(g, 0.2, 0.42, brassMat, 0.45, 0.21, 0);
    const leaf = std(0x31543f, { side: THREE.DoubleSide, roughness: 0.6 });
    const geo = new THREE.ConeGeometry(0.1, 1.1, 4, 4);
    for (let i = 0; i < 13; i++) {
      const m = new THREE.Mesh(geo, leaf);
      const a = i * 2.4;
      const lean = 0.25 + (i % 4) * 0.17;
      m.scale.z = 0.18;
      m.position.set(0.45 + Math.cos(a) * lean * 0.55, 0.85 + (i % 3) * 0.1, Math.sin(a) * lean * 0.55);
      m.rotation.set(Math.sin(a) * lean, -a, -Math.cos(a) * lean);
      m.castShadow = true;
      g.add(m);
    }
  }

  function fireplace(parent, side, z) {
    const g = facing(parent, side, z);
    const stone = std(shade(theme.wall, 0.85), { roughness: 0.75 });
    box(g, 0.5, 1.25, 0.32, stone, 0.25, 0.62, -0.86);
    box(g, 0.5, 1.25, 0.32, stone, 0.25, 0.62, 0.86);
    box(g, 0.5, 0.36, 2.04, stone, 0.25, 1.24, 0);
    box(g, 0.62, 0.09, 2.3, trimMat, 0.31, 1.46, 0);
    box(g, 0.05, 1.1, 1.4, std(0x0c0a0c), 0.05, 0.55, 0, false);
    box(g, 0.36, 2.0, 1.5, wallMat, 0.18, 2.6, 0);
    const flames = [];
    const flame = new THREE.ConeGeometry(0.12, 0.5, 7);
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(flame, fireMat);
      m.position.set(0.24, 0.3, -0.4 + i * 0.2);
      g.add(m);
      flames.push(m);
    }
    for (let i = 0; i < 3; i++) {
      const log = tube(g, 0.07, 1, darkMat, 0.24 + (i % 2) * 0.1, 0.08 + (i === 2 ? 0.12 : 0), 0);
      log.rotation.x = Math.PI / 2;
    }
    picture(parent, side, z, 1.0, 0.37, 2.35);
    return flames;
  }

  let pictures = 0;
  function picture(parent, side, z, w = 1.1, out = 0.02, y = 2.15) {
    const g = facing(parent, side, z);
    const h = w * 0.75;
    box(g, 0.05, h + 0.14, w + 0.14, brassMat, out + 0.02, y, 0);
    const art = std(white, { map: tex.texture(tex.painting(`art-${theme.accent}-${pictures++}`, theme.accent)), roughness: 0.6 });
    plane(g, w, h, art, out + 0.05, y, 0, 0, Math.PI / 2);
  }

  function windowPane(parent, side, z) {
    const g = facing(parent, side, z);
    if (station) {
      const pane = new THREE.Mesh(new THREE.CircleGeometry(0.72, 36), windowMat);
      pane.position.set(0.04, 2.2, 0);
      pane.rotation.y = Math.PI / 2;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.09, 12, 36), brassMat);
      rim.position.copy(pane.position);
      rim.rotation.y = Math.PI / 2;
      g.add(pane, rim);
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        box(g, 0.06, 0.07, 0.07, darkMat, 0.12, 2.2 + Math.sin(a) * 0.76, Math.cos(a) * 0.76, false);
      }
    } else {
      plane(g, 1.3, 1.9, windowMat, 0.03, 2.2, 0, 0, Math.PI / 2);
      for (const dz of [-0.68, 0, 0.68]) box(g, 0.08, 2.0, dz ? 0.1 : 0.05, trimMat, 0.05, 2.2, dz);
      for (const y of [1.22, 2.0, 2.6, 3.18]) box(g, 0.08, y === 1.22 || y === 3.18 ? 0.1 : 0.05, 1.46, trimMat, 0.05, y, 0);
      box(g, 0.2, 0.05, 1.6, trimMat, 0.1, 1.17, 0);
      const cloth = std(theme.curtain ?? shade(theme.accent, 0.5), { roughness: 0.95 });
      for (const s of [-1, 1]) {
        for (let k = 0; k < 4; k++) tube(g, 0.055, 2.5, cloth, 0.13, 2.05, s * (0.72 + k * 0.085));
      }
      const rail = tube(g, 0.025, 2.4, brassMat, 0.14, 3.32, 0, false);
      rail.rotation.x = Math.PI / 2;
    }
    // light falling through the glass onto the floor
    const shaft = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 3.6), shaftMat);
    shaft.position.set(1.15, 1.25, 0);
    shaft.rotation.set(0, Math.PI / 2, 0);
    shaft.rotateX(-0.72);
    shaft.userData.beam = true;
    g.add(shaft);
  }

  function pipes(parent) {
    for (const [x, y, r, m] of [[-4.6, 3.3, 0.11, brassMat], [-4.3, 3.42, 0.07, trimMat], [4.62, 3.28, 0.09, trimMat]]) {
      const p = tube(parent, r, ROOM, m, x, y, 0, false);
      p.rotation.x = Math.PI / 2;
      for (let k = -4; k <= 4; k += 2) {
        const c = tube(parent, r * 1.35, 0.14, darkMat, x, y, k, false);
        c.rotation.x = Math.PI / 2;
      }
    }
  }

  // ---- mine ----
  const oreMats = [0x3461c4, 0xf0bd2e, 0xc9743e, 0x8f98a6].map((c) => std(c, { roughness: 0.35, metalness: 0.45 }));
  const lumpGeo = new THREE.DodecahedronGeometry(1, 0);
  function lump(parent, r, material, x, y, z) {
    const m = new THREE.Mesh(lumpGeo, material);
    m.scale.set(r, r * (0.75 + rng.next() * 0.3), r * (0.8 + rng.next() * 0.3));
    m.rotation.set(rng.next() * 3, rng.next() * 3, 0);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
  }
  function rails(parent) {
    for (let k = -9; k <= 9; k++) box(parent, 1.3, 0.05, 0.2, woodMat, 0, 0.02, k * 0.52, false);
    for (const x of [-0.42, 0.42]) box(parent, 0.07, 0.09, ROOM, brassMat, x, 0.09, 0, false);
  }
  function oreCart(parent, side, z, material) {
    const g = facing(parent, side, z);
    const iron = std(0x4a4f5c, { roughness: 0.5, metalness: 0.7 });
    box(g, 0.9, 0.12, 1.2, darkMat, 0.62, 0.32, 0);
    for (const [w, h, d, x, y, dz] of [[0.06, 0.62, 1.4, 0.16, 0.7, 0], [0.06, 0.62, 1.4, 1.08, 0.7, 0], [0.92, 0.62, 0.06, 0.62, 0.7, -0.68], [0.92, 0.62, 0.06, 0.62, 0.7, 0.68]]) box(g, w, h, d, iron, x, y, dz);
    for (const x of [0.16, 1.08]) box(g, 0.1, 0.06, 1.5, trimMat, x, 1.02, 0);
    for (const dz of [-0.42, 0.42]) for (const x of [0.2, 1.04]) { const w = tube(g, 0.2, 0.08, darkMat, x, 0.2, dz); w.rotation.z = Math.PI / 2; }
    for (let k = 0; k < 15; k++) lump(g, 0.15 + rng.next() * 0.1, k % 3 ? material : darkMat, 0.3 + rng.next() * 0.62, 0.92 + rng.next() * 0.22, (rng.next() - 0.5) * 1.1);
  }
  function crystals(parent, side, z, color, scale = 1) {
    const g = facing(parent, side, z);
    const m = std(color, { roughness: 0.12, metalness: 0.1, emissive: color, emissiveIntensity: 0.75 });
    const shard = new THREE.CylinderGeometry(0.02, 0.13, 1, 6);
    for (let k = 0; k < 9; k++) {
      const p = new THREE.Mesh(shard, m);
      const tall = (0.35 + rng.next() * 0.75) * scale;
      const a = (k / 9) * Math.PI - Math.PI / 2;
      const lean = 0.2 + rng.next() * 0.5;
      p.scale.set(scale, tall, scale);
      p.position.set(0.25 + Math.cos(a) * 0.24 * scale, tall / 2 - 0.05, Math.sin(a) * 0.45 * scale);
      p.rotation.set(Math.sin(a) * lean, 0, -Math.cos(a) * lean);
      p.castShadow = true;
      g.add(p);
    }
    for (let k = 0; k < 5; k++) lump(g, 0.12 + rng.next() * 0.16, wallMat, 0.2 + rng.next() * 0.4, 0.08, (rng.next() - 0.5) * 1.5 * scale);
  }
  function timber(parent, z) {
    for (const s of [-1, 1]) {
      box(parent, 0.3, HEIGHT, 0.32, woodMat, s * (HALF - 0.17), HEIGHT / 2, z);
      const brace = box(parent, 0.2, 1.3, 0.22, woodMat, s * (HALF - 0.66), HEIGHT - 0.6, z, false);
      brace.rotation.z = s * -0.85;
      // lantern on a hook
      box(parent, 0.3, 0.03, 0.03, darkMat, s * (HALF - 0.44), 2.42, z, false);
      tube(parent, 0.1, 0.05, darkMat, s * (HALF - 0.56), 2.32, z, false);
      tube(parent, 0.07, 0.2, lampMat, s * (HALF - 0.56), 2.2, z, false);
      tube(parent, 0.1, 0.04, darkMat, s * (HALF - 0.56), 2.09, z, false);
    }
  }
  function barrels(parent, side, z) {
    const g = facing(parent, side, z);
    for (const [x, dz, h] of [[0.42, -0.3, 0.9], [0.46, 0.38, 0.9], [0.95, 0.05, 0.7]]) {
      tube(g, 0.3, h, woodMat, x, h / 2, dz);
      for (const y of [0.2, h - 0.16]) tube(g, 0.315, 0.06, darkMat, x, y, dz, false);
    }
    // a pickaxe leaning on them
    const handle = box(g, 0.05, 1.25, 0.05, woodMat, 1.2, 0.6, -0.42);
    handle.rotation.set(0.3, 0, 0.25);
    const head = box(g, 0.05, 0.07, 0.72, brassMat, 1.05, 1.16, -0.22);
    head.rotation.set(0.3, 0, 0.25);
  }

  const doors = [];
  const groups = [];
  const overhead = []; // hidden in the 2D view
  const flames = [];
  const beams = [];

  for (let i = 0; i < rooms; i++) {
    const g = new THREE.Group();
    g.position.z = centreZ(i);
    scene.add(g);
    groups.push(g);

    plane(g, ROOM, ROOM, floorMat, 0, 0, 0, -Math.PI / 2);
    const lid = plane(g, ROOM, ROOM, ceilMat, 0, HEIGHT, 0, Math.PI / 2);
    overhead.push(lid);
    plane(g, ROOM, HEIGHT, wallMat, -HALF, HEIGHT / 2, 0, 0, Math.PI / 2);
    plane(g, ROOM, HEIGHT, wallMat, HALF, HEIGHT / 2, 0, 0, -Math.PI / 2);
    // solid backing so the 2D view shows wall thickness and no light leaks
    for (const s of [-1, 1]) box(g, 0.3, HEIGHT, ROOM, darkMat, s * (HALF + 0.16), HEIGHT / 2, 0, false);
    if (i === 0) {
      plane(g, ROOM, HEIGHT, wallMat, 0, HEIGHT / 2, HALF, 0, Math.PI);
      box(g, ROOM + 0.6, HEIGHT, 0.3, darkMat, 0, HEIGHT / 2, HALF + 0.16, false);
      box(g, 2.4, 2.9, 0.12, trimMat, 0, 1.45, HALF - 0.05);
      box(g, 1.1, 2.7, 0.06, woodMat, -0.58, 1.38, HALF - 0.12);
      box(g, 1.1, 2.7, 0.06, woodMat, 0.58, 1.38, HALF - 0.12);
    }

    // end wall with a sliding double door
    for (const s of [-1, 1]) box(g, 3.8, HEIGHT, 0.3, endWallMat, s * 3.1, HEIGHT / 2, -HALF);
    box(g, 2.4, HEIGHT - 2.9, 0.3, endWallMat, 0, (HEIGHT + 2.9) / 2, -HALF);
    for (const s of [-1, 1]) box(g, 0.16, 3.0, 0.46, trimMat, s * 1.24, 1.5, -HALF);
    box(g, 2.64, 0.16, 0.46, trimMat, 0, 2.98, -HALF);
    const stripMat = new THREE.MeshBasicMaterial({ color: 0xff3a2e, toneMapped: false });
    box(g, 2.1, 0.05, 0.5, stripMat, 0, 2.88, -HALF, false);
    const leaves = [-1, 1].map((s) => {
      const leaf = new THREE.Group();
      leaf.position.set(s * 0.58, 0, -HALF);
      box(leaf, 1.16, 2.86, 0.14, station ? trimMat : woodMat, 0, 1.43, 0);
      box(leaf, 0.86, 0.95, 0.18, darkMat, 0, 2.05, 0, false);
      box(leaf, 0.86, 1.05, 0.18, darkMat, 0, 0.78, 0, false);
      box(leaf, 0.72, 0.8, 0.2, station ? trimMat : woodMat, 0, 2.05, 0, false);
      box(leaf, 0.72, 0.9, 0.2, station ? trimMat : woodMat, 0, 0.78, 0, false);
      tube(leaf, 0.035, 0.34, brassMat, -s * 0.44, 1.3, 0.16, false);
      g.add(leaf);
      return { leaf, side: s };
    });
    const sign = plane(g, 0.95, 0.36, new THREE.MeshBasicMaterial({ map: tex.texture(tex.doorSign(i === rooms - 1 ? 'EXIT' : String(i + 2))) }), 0, 3.27, -HALF + 0.16);
    overhead.push(sign);
    doors.push({ leaves, open: false, amount: 0, stripMat });

    // trims
    for (const s of [-1, 1]) {
      if (station) {
        box(g, 0.05, 0.06, ROOM, lampMat, s * (HALF - 0.03), 1.02, 0, false);
        for (const z of [-4.75, 0.9, 4.75]) box(g, 0.24, HEIGHT, 0.34, trimMat, s * (HALF - 0.1), HEIGHT / 2, z);
      } else if (mine) {
        for (let k = 0; k < 14; k++) lump(g, 0.08 + rng.next() * 0.2, wallMat, s * (HALF - 0.05 - rng.next() * 0.2), 0.05, (rng.next() - 0.5) * 9.4);
      } else {
        box(g, 0.06, 1.0, ROOM, woodMat, s * (HALF - 0.03), 0.5, 0, false);
        box(g, 0.12, 0.07, ROOM, trimMat, s * (HALF - 0.05), 1.03, 0, false);
        box(g, 0.14, 0.14, ROOM, trimMat, s * (HALF - 0.06), HEIGHT - 0.07, 0, false);
      }
      if (!mine) box(g, 0.1, 0.16, ROOM, trimMat, s * (HALF - 0.05), 0.08, 0, false);
    }

    // ceiling lamp, its cone of light, and beams
    const lamp = new THREE.Group();
    lamp.position.set(0, 0, 0);
    tube(lamp, 0.02, 0.5, darkMat, 0, HEIGHT - 0.25, 0, false);
    if (station) {
      box(lamp, 1.8, 0.08, 0.34, trimMat, 0, HEIGHT - 0.36, 0, false);
      box(lamp, 1.6, 0.04, 0.22, lampMat, 0, HEIGHT - 0.42, 0, false);
    } else {
      const hood = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.3, 28, 1, true), std(shade(theme.accent, 0.55), { side: THREE.DoubleSide, metalness: 0.4, roughness: 0.4 }));
      hood.position.y = HEIGHT - 0.58;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), lampMat);
      bulb.position.y = HEIGHT - 0.68;
      lamp.add(hood, bulb);
    }
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 2.7, 2.7, 32, 1, true), coneMat);
    cone.position.y = HEIGHT - 2.02;
    lamp.add(cone);
    g.add(lamp);
    overhead.push(lamp);
    if (theme.kit !== 'noir') {
      for (const z of [-3.2, 0.9, 4]) overhead.push(box(g, ROOM, 0.22, 0.26, station ? darkMat : woodMat, 0, HEIGHT - 0.1, z, false));
    }

    // dressing
    if (station) {
      pipes(g);
      windowPane(g, -1, -2);
      windowPane(g, 1, 2.6);
      crates(g, i % 2 ? 1 : -1, 3.9);
      crates(g, i % 2 ? -1 : 1, -4.1);
    } else if (theme.kit === 'noir') {
      windowPane(g, -1, -2);
      windowPane(g, -1, 1.7);
      if (i % 2 === 0) flames.push(...fireplace(g, 1, -0.2));
      else shelf(g, 1, -0.2);
      picture(g, 1, 2.2, 0.95);
      picture(g, 1, -2.7, 0.8);
      plant(g, 1, 4.1);
      plant(g, -1, -4.2);
    } else if (mine) {
      rails(g);
      timber(g, -3.2);
      timber(g, 3.2);
      oreCart(g, i % 2 ? 1 : -1, -0.2, oreMats[i % 4]);
      crystals(g, i % 2 ? -1 : 1, -0.2, theme.crystal, 1.15);
      crystals(g, i % 2 ? 1 : -1, -4.2, theme.accent, 0.8);
      barrels(g, i % 2 ? -1 : 1, 4.1);
    } else {
      shelf(g, -1, -0.2);
      shelf(g, 1, -0.2);
      cabinet(g, 1, 3.95);
      cabinet(g, -1, -4.1);
      picture(g, -1, 2.2, 0.9);
      picture(g, 1, -2.6, 0.9);
      if (theme.window !== 'none') windowPane(g, -1, 3.6);
    }
    if (!station && !mine) {
      const mat = std(white, { map: tex.texture(tex.rug(theme.rug ?? shade(theme.accent, 0.45), shade(theme.accent, 0.62), 0x9c8a62)), roughness: 1 });
      plane(g, 3.6, 3.6, mat, 0, 0.012, 0.6, -Math.PI / 2);
    }
    g.traverse((o) => { if (o.userData.beam) beams.push(o); });
    const moving = new Set([...overhead, ...flames, ...doors.flatMap((d) => d.leaves.map((l) => l.leaf))]);
    overhead.filter((o) => o.isGroup).forEach((o) => mergeStatic(o));
    doors.at(-1)?.leaves.forEach((l) => l.leaf.isGroup && mergeStatic(l.leaf));
    mergeStatic(g, moving);
  }

  // drifting dust, one cloud that follows the viewer
  const dustCount = 260;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 9.4;
    dustPos[i * 3 + 1] = Math.random() * 3.3;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 12;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: theme.lamp, size: 0.022, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, map: tex.texture(tex.glow()) }));
  dust.frustumCulled = false;
  scene.add(dust);

  // two light rigs leapfrog between rooms, so the shader cost stays the same however many rooms there are
  const rigs = [0, 1].map((k) => {
    const key = new THREE.SpotLight(theme.lamp, 0, 13, 1.12, 0.65, 1.5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.03;
    key.shadow.radius = 5;
    key.shadow.camera.near = 0.4;
    key.shadow.camera.far = 9;
    const fill = new THREE.PointLight(theme.accent, 0, 9, 1.7);
    const sky = new THREE.PointLight(theme.sky, 0, 7, 1.6);
    scene.add(key, key.target, fill, sky);
    return { key, fill, sky, room: k < rooms ? k : -9, level: 0 };
  });

  return {
    groups,
    doors,
    overhead,
    beams,
    dust,
    rigs,
    materials: { std, trimMat, darkMat, woodMat, brassMat, paperMat, lampMat },
    box,
    tube,
    plane,
    animate(time, dt, z) {
      windowMat.uniforms.uTime.value = time;
      const here = Math.max(0, Math.min(rooms - 1, Math.round(-z / ROOM)));
      const frac = -z / ROOM - here;
      let next = frac > 0 ? here + 1 : here - 1;
      if (next < 0 || next >= rooms) next = here === 0 ? 1 : here - 1;
      const flicker = flames.length ? 0.86 + 0.14 * Math.sin(time * 11) * Math.sin(time * 7.3) : 1;
      rigs.forEach((rig, k) => {
        const want = here % 2 === k ? here : next;
        const exists = want >= 0 && want < rooms;
        if (rig.room !== want && rig.level < 0.02) rig.room = want;
        const aim = rig.room === want && exists ? 1 : 0;
        rig.level += (aim - rig.level) * Math.min(1, dt * 7);
        const zz = centreZ(rig.room);
        rig.key.position.set(0, HEIGHT - 0.5, zz);
        rig.key.target.position.set(0, 0, zz - 0.2);
        rig.fill.position.set(3.6, 1.3, zz - 0.2);
        rig.sky.position.set(-3.5, 2.1, zz - 0.4);
        rig.key.intensity = 44 * rig.level * (theme.power ?? 1);
        rig.fill.intensity = 9 * rig.level * flicker;
        rig.sky.intensity = 8 * rig.level;
      });
      flames.forEach((f, i) => f.scale.set(1, 0.75 + 0.45 * Math.abs(Math.sin(time * (5 + (i % 5)) + i * 1.7)), 1));
      const p = dustGeo.attributes.position;
      for (let i = 0; i < dustCount; i++) {
        let y = p.array[i * 3 + 1] - dt * 0.035;
        if (y < 0) y = 3.3;
        p.array[i * 3 + 1] = y;
        p.array[i * 3] += Math.sin(time * 0.4 + i) * dt * 0.03;
      }
      p.needsUpdate = true;
      dust.position.z = z;
      for (const d of doors) {
        const target = d.open ? 1 : 0;
        if (d.amount !== target) {
          d.amount += Math.sign(target - d.amount) * Math.min(Math.abs(target - d.amount), dt * 0.9);
          const e = d.amount * d.amount * (3 - 2 * d.amount);
          for (const { leaf, side } of d.leaves) leaf.position.x = side * (0.58 + e * 1.14);
        }
      }
    },
  };
}
