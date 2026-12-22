// The investigation site: a row of rooms, seen either first-person (3D) or from above (2D).
import * as THREE from 'three';

const ROOM = 10;
const HALF = 5;
const SPOTS = [[-3.9, 1.6], [3.9, 1.6], [-3.9, -2], [3.9, -2], [-1.7, 0.4], [1.7, 0.4]];
const REACH = 2;
const SPEED = 4;

const centreZ = (room) => -room * ROOM;

function textSprite(text, color = '#ffffff', size = 0.5) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const font = 'bold 56px system-ui, sans-serif';
  ctx.font = font;
  canvas.width = Math.ceil(ctx.measureText(text).width) + 40;
  canvas.height = 80;
  ctx.font = font;
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = color;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 20, 42);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture }));
  sprite.scale.set((size * canvas.width) / canvas.height, size, 1);
  return sprite;
}

export function createWorld(container, { theme, rooms, objects, onTap }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  container.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(theme.fog);
  const fog = new THREE.Fog(theme.fog, 8, 30);

  const persp = new THREE.PerspectiveCamera(72, 1, 0.1, 80);
  persp.rotation.order = 'YXZ';
  const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 80);
  ortho.rotation.set(-Math.PI / 2, 0, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, theme.floor, 1.4));
  const sun = new THREE.DirectionalLight(0xffffff, 0.8);
  sun.position.set(3, 10, 4);
  scene.add(sun);

  const mat = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...extra });
  const wallMat = mat(theme.wall);
  const accentMat = mat(theme.accent, { emissive: theme.accent, emissiveIntensity: 0.35 });
  const darkMat = mat(0x14161a);

  function box(w, height, d, material, x, y, z, parent = scene) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, height, d), material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  // shell
  const length = rooms * ROOM;
  const midZ = HALF - length / 2;
  box(ROOM, 0.2, length, mat(theme.floor), 0, -0.1, midZ);
  for (let z = HALF; z > HALF - length; z -= 2) box(ROOM, 0.005, 0.04, darkMat, 0, 0.003, z);
  box(0.3, 3.2, length, wallMat, -HALF - 0.15, 1.6, midZ);
  box(0.3, 3.2, length, wallMat, HALF + 0.15, 1.6, midZ);
  box(ROOM, 3.2, 0.3, wallMat, 0, 1.6, HALF + 0.15);
  const ceiling = box(ROOM, 0.2, length, mat(theme.fog), 0, 3.3, midZ);

  const doors = [];
  for (let i = 0; i < rooms; i++) {
    const z = centreZ(i) - HALF;
    box(3.8, 3.2, 0.3, wallMat, -3.1, 1.6, z);
    box(3.8, 3.2, 0.3, wallMat, 3.1, 1.6, z);
    const door = box(2.4, 2.9, 0.18, mat(theme.accent, { metalness: 0.4 }), 0, 1.45, z);
    box(2.4, 0.12, 0.2, darkMat, 0, 0, 0, door).position.set(0, 0.3, 0.02);
    doors.push({ mesh: door, open: false });
    const sign = textSprite(i === rooms - 1 ? 'EXIT' : `0${i + 2}`, '#ffffff', 0.35);
    sign.position.set(0, 3, z + 0.3);
    scene.add(sign);
    const lamp = new THREE.PointLight(theme.accent, 18, 12);
    lamp.position.set(0, 2.9, centreZ(i));
    scene.add(lamp);
    // shelves as set dressing
    for (const side of [-1, 1]) box(0.5, 1.8, 1.6, mat(theme.wall, { roughness: 0.6 }), side * 4.7, 0.9, centreZ(i) - 0.2);
  }

  // interactable props
  const items = objects.map((o) => {
    const group = new THREE.Group();
    const z = centreZ(o.room);
    if (o.kind === 'lock') {
      group.position.set(2.2, 0, z - HALF + 0.45);
      box(0.9, 1.5, 0.3, darkMat, 0, 0.75, 0, group);
      box(0.7, 0.45, 0.05, accentMat, 0, 1.2, 0.17, group);
    } else {
      const [x, dz] = SPOTS[o.spot];
      group.position.set(x, 0, z + dz);
      box(0.9, 0.85, 0.9, darkMat, 0, 0.425, 0, group);
      if (o.spot % 3 === 0) box(0.6, 0.04, 0.45, mat(0xe9e2cf), 0, 0.88, 0, group);
      else if (o.spot % 3 === 1) {
        box(0.6, 0.45, 0.08, accentMat, 0, 1.15, 0, group);
        box(0.1, 0.1, 0.1, darkMat, 0, 0.9, 0, group);
      } else box(0.45, 0.25, 0.45, mat(theme.accent), 0, 0.98, 0, group);
    }
    const gemMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), gemMat);
    gem.position.y = o.kind === 'lock' ? 1.85 : 1.6;
    const label = textSprite(o.label, '#ffffff', 0.3);
    label.position.y = gem.position.y + 0.38;
    group.add(gem, label);
    group.userData.id = o.id;
    scene.add(group);
    return { ...o, group, gem, gemMat };
  });

  // avatars
  const avatars = new Map();
  function avatar(id, name, color) {
    const group = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.75, 4, 12), mat(color));
    body.position.y = 0.68;
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.35, 10), mat(0xffffff));
    nose.rotation.x = -Math.PI / 2;
    nose.position.set(0, 0.9, -0.36);
    const tag = textSprite(name, color, 0.32);
    tag.position.y = 1.75;
    group.add(body, nose, tag);
    scene.add(group);
    return { group, name, color, target: null };
  }

  const pings = [];
  const pose = { x: 0, z: 3, yaw: 0, pitch: -0.08 };
  const keys = new Set();
  const stick = { x: 0, y: 0 };
  let mode = '3d';
  let enabled = true;
  let self = null;

  function resize() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h);
    persp.aspect = w / h;
    persp.fov = w < h ? 92 : 72; // wider in portrait so side objects stay visible
    persp.updateProjectionMatrix();
    const viewH = w < h ? 18 : 12;
    ortho.left = (-viewH * w) / h / 2;
    ortho.right = (viewH * w) / h / 2;
    ortho.top = viewH / 2;
    ortho.bottom = -viewH / 2;
    ortho.updateProjectionMatrix();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(container);

  const moveKeys = { KeyW: [0, -1], ArrowUp: [0, -1], KeyS: [0, 1], ArrowDown: [0, 1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
  const typing = () => ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
  const onKeyDown = (e) => { if (moveKeys[e.code] && !typing()) { keys.add(e.code); e.preventDefault(); } };
  const onKeyUp = (e) => keys.delete(e.code);
  const onBlur = () => keys.clear();
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);

  // drag to look, tap to inspect
  let drag = null;
  const ray = new THREE.Raycaster();
  const canvas = renderer.domElement;
  canvas.addEventListener('pointerdown', (e) => {
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0 };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    if (mode === '3d' && enabled) {
      pose.yaw -= dx * 0.005;
      pose.pitch = Math.max(-1, Math.min(0.7, pose.pitch - dy * 0.004));
    }
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const tapped = drag.moved < 8;
    drag = null;
    if (!tapped || !enabled) return;
    const rect = canvas.getBoundingClientRect();
    const point = new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(point, mode === '3d' ? persp : ortho);
    for (const hit of ray.intersectObjects(items.map((i) => i.group), true)) {
      if (hit.object.isSprite) continue;
      let node = hit.object;
      while (node && !node.userData.id) node = node.parent;
      const item = items.find((i) => i.id === node?.userData.id);
      if (item && distance(item) <= REACH + 0.5) { onTap(item.id); break; }
    }
  });
  canvas.addEventListener('pointercancel', () => { drag = null; });

  const distance = (item) => Math.hypot(item.group.position.x - pose.x, item.group.position.z - pose.z);

  function walkable(x, z) {
    if (Math.abs(x) > HALF - 0.35 || z > HALF - 0.35 || z < HALF - length + 0.35) return false;
    for (let i = 0; i < rooms - 1; i++) {
      if (Math.abs(z - (centreZ(i) - HALF)) < 0.45 && (Math.abs(x) > 0.9 || !doors[i].open)) return false;
    }
    return !items.some((o) => o.kind !== 'lock' && Math.abs(o.group.position.x - x) < 0.65 && Math.abs(o.group.position.z - z) < 0.65);
  }

  let last = performance.now();
  let frame = 0;
  function tick(now) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.25, (now - last) / 1000);
    last = now;

    let ix = stick.x;
    let iy = stick.y;
    for (const code of keys) { ix += moveKeys[code][0]; iy += moveKeys[code][1]; }
    const len = Math.hypot(ix, iy);
    if (enabled && len > 0.1) {
      if (len > 1) { ix /= len; iy /= len; }
      let vx = ix;
      let vz = iy;
      if (mode === '3d') {
        const sin = Math.sin(pose.yaw);
        const cos = Math.cos(pose.yaw);
        vx = ix * cos + iy * sin;
        vz = -ix * sin + iy * cos;
      } else {
        pose.yaw = Math.atan2(-vx, -vz);
      }
      // small sub-steps so a slow frame cannot skip through a wall
      const steps = Math.ceil(dt / 0.05);
      const stride = (SPEED * dt) / steps;
      for (let s = 0; s < steps; s++) {
        if (walkable(pose.x + vx * stride, pose.z)) pose.x += vx * stride;
        if (walkable(pose.x, pose.z + vz * stride)) pose.z += vz * stride;
      }
    }

    persp.position.set(pose.x, 1.6, pose.z);
    persp.rotation.set(pose.pitch, pose.yaw, 0);
    // keep the room framed instead of showing empty space behind the entrance
    ortho.position.set(0, 20, Math.min(pose.z, HALF + 1.2 - ortho.top));
    if (self) {
      self.group.position.set(pose.x, 0, pose.z);
      self.group.rotation.y = pose.yaw;
      self.group.visible = mode === '2d';
    }
    for (const a of avatars.values()) {
      if (!a.target) continue;
      const k = Math.min(1, dt * 12);
      a.group.position.x += (a.target[0] - a.group.position.x) * k;
      a.group.position.z += (a.target[1] - a.group.position.z) * k;
      a.group.rotation.y = a.target[2];
    }
    for (const item of items) item.gem.rotation.y += dt * 1.5;
    for (const door of doors) {
      const y = door.open ? 4.3 : 1.45;
      door.mesh.position.y += (y - door.mesh.position.y) * Math.min(1, dt * 3);
      door.mesh.visible = !(mode === '2d' && door.open);
    }
    for (let i = pings.length - 1; i >= 0; i--) {
      const p = pings[i];
      p.life -= dt;
      p.mesh.scale.setScalar(1 + Math.sin(p.life * 8) * 0.2);
      if (p.life <= 0) { scene.remove(p.mesh); pings.splice(i, 1); }
    }
    renderer.render(scene, mode === '3d' ? persp : ortho);
  }

  function setMode(next) {
    mode = next;
    ceiling.visible = mode === '3d';
    scene.fog = mode === '3d' ? fog : null;
  }
  setMode('3d');
  resize();
  frame = requestAnimationFrame(tick);

  return {
    setMode,
    pose,
    stick,
    setEnabled(v) { enabled = v; if (!v) keys.clear(); },
    nearest() {
      let best = null;
      for (const item of items) {
        const d = distance(item);
        if (d <= REACH && (!best || d < best.d)) best = { id: item.id, d };
      }
      return best?.id || null;
    },
    setDoors(open) {
      doors.forEach((d, i) => { d.open = i < open; });
      items.forEach((item) => { item.group.visible = item.room <= open; });
    },
    setMarker(id, color) { items.find((i) => i.id === id)?.gemMat.color.set(color); },
    setSelf(name, color) {
      if (self) scene.remove(self.group);
      self = avatar('self', name, color);
    },
    setOthers(list) {
      const keep = new Set(list.map((p) => p.id));
      for (const [id, a] of avatars) if (!keep.has(id)) { scene.remove(a.group); avatars.delete(id); }
      for (const p of list) {
        let a = avatars.get(p.id);
        if (!a || a.name !== p.name || a.color !== p.color) {
          if (a) scene.remove(a.group);
          a = avatar(p.id, p.name, p.color);
          if (p.pos) a.group.position.set(p.pos[0], 0, p.pos[1]);
          avatars.set(p.id, a);
        }
        a.target = p.pos;
        a.group.visible = Boolean(p.pos);
      }
    },
    ping(x, z, color) {
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.07, 8, 24), new THREE.MeshBasicMaterial({ color, depthTest: false }));
      mesh.rotation.x = Math.PI / 2;
      mesh.position.set(x, 0.15, z);
      mesh.renderOrder = 9;
      scene.add(mesh);
      pings.push({ mesh, life: 6 });
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
