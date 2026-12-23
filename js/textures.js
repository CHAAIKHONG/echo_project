// Every surface in the game is painted here at load time, so there are no image files to download or license.
import * as THREE from 'three';
import { makeRng } from './puzzles.js';

const css = (hex) => `#${hex.toString(16).padStart(6, '0')}`;
export function shade(hex, k) {
  const c = new THREE.Color(hex);
  const hsl = {};
  c.getHSL(hsl, THREE.SRGBColorSpace);
  c.setHSL(hsl.h, hsl.s, Math.max(0, Math.min(1, hsl.l * k)), THREE.SRGBColorSpace);
  return c.getHex(THREE.SRGBColorSpace);
}

function paint(w, h, draw, seed = 'tex') {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'), w, h, makeRng(seed));
  return canvas;
}

function speckle(ctx, w, h, amount) {
  const img = ctx.getImageData(0, 0, w, h);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * amount;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}

export function texture(canvas, x = 1, y = 1, srgb = true) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(x, y);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function planks(color) {
  return paint(512, 512, (ctx, w, h, rng) => {
    const rows = 8;
    for (let r = 0; r < rows; r++) {
      const y = (r * h) / rows;
      const cut = rng.int(w);
      for (const [x0, x1] of [[0, cut], [cut, w]]) {
        ctx.fillStyle = css(shade(color, 0.78 + rng.next() * 0.42));
        ctx.fillRect(x0, y, x1 - x0, h / rows);
        ctx.save();
        ctx.beginPath();
        ctx.rect(x0, y, x1 - x0, h / rows);
        ctx.clip();
        ctx.strokeStyle = css(shade(color, 0.6));
        ctx.globalAlpha = 0.28;
        for (let g = 0; g < 7; g++) {
          const gy = y + rng.next() * (h / rows);
          ctx.beginPath();
          ctx.moveTo(x0, gy);
          ctx.bezierCurveTo(x0 + (x1 - x0) * 0.3, gy + rng.int(9) - 4, x0 + (x1 - x0) * 0.7, gy + rng.int(9) - 4, x1, gy);
          ctx.stroke();
        }
        ctx.restore();
        ctx.fillStyle = 'rgba(0,0,0,.55)';
        ctx.fillRect(x1 - 1.5, y, 2, h / rows);
      }
      ctx.fillStyle = 'rgba(0,0,0,.6)';
      ctx.fillRect(0, y, w, 2);
    }
    speckle(ctx, w, h, 14);
  }, 'planks');
}

export function checker(a, b) {
  return paint(512, 512, (ctx, w, h, rng) => {
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        ctx.fillStyle = css(shade((i + j) % 2 ? a : b, 0.92 + rng.next() * 0.16));
        ctx.fillRect(i * 128, j * 128, 128, 128);
        ctx.strokeStyle = 'rgba(255,255,255,.05)';
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.moveTo(i * 128 + rng.int(128), j * 128);
          ctx.bezierCurveTo(i * 128 + rng.int(128), j * 128 + 40, i * 128 + rng.int(128), j * 128 + 80, i * 128 + rng.int(128), j * 128 + 128);
          ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(0,0,0,.5)';
        ctx.strokeRect(i * 128, j * 128, 128, 128);
      }
    }
    speckle(ctx, w, h, 8);
  }, 'checker');
}

export function metalFloor(color) {
  return paint(512, 512, (ctx, w, h) => {
    ctx.fillStyle = css(color);
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = css(shade(color, 1.35));
    for (let y = 0; y < h; y += 32) {
      for (let x = 0; x < w; x += 32) {
        ctx.save();
        ctx.translate(x + 16, y + 16);
        ctx.rotate(((x + y) / 32) % 2 ? 0.78 : -0.78);
        ctx.fillRect(-9, -2, 18, 4);
        ctx.restore();
      }
    }
    ctx.strokeStyle = 'rgba(0,0,0,.75)';
    ctx.lineWidth = 6;
    ctx.strokeRect(0, 0, w, h);
    speckle(ctx, w, h, 12);
  });
}

export function wallpaper(color, motif) {
  return paint(256, 256, (ctx, w, h) => {
    ctx.fillStyle = css(color);
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = css(motif);
    ctx.globalAlpha = 0.5;
    const flower = (cx, cy) => {
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, -24, 7, 20, 0, 0, 7);
        ctx.fill();
        ctx.restore();
      }
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(cx, cy + 34);
        ctx.quadraticCurveTo(cx + s * 40, cy + 44, cx + s * 30, cy + 8);
        ctx.quadraticCurveTo(cx + s * 26, cy + 34, cx, cy + 34);
        ctx.fill();
      }
    };
    flower(64, 60);
    flower(192, 188);
    ctx.globalAlpha = 1;
    speckle(ctx, w, h, 8);
  });
}

export function plaster(color) {
  return paint(512, 512, (ctx, w, h, rng) => {
    ctx.fillStyle = css(color);
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 90);
      g.addColorStop(0, rng.next() > 0.5 ? 'rgba(0,0,0,.10)' : 'rgba(255,255,255,.05)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save();
      ctx.translate(rng.int(w), rng.int(h));
      ctx.fillStyle = g;
      ctx.fillRect(-90, -90, 180, 180);
      ctx.restore();
    }
    speckle(ctx, w, h, 18);
  }, 'plaster');
}

export function panels(color) {
  return paint(512, 512, (ctx, w, h, rng) => {
    ctx.fillStyle = css(color);
    ctx.fillRect(0, 0, w, h);
    const cells = [[0, 0, 256, 320], [256, 0, 256, 190], [256, 190, 256, 130], [0, 320, 170, 192], [170, 320, 342, 192]];
    for (const [x, y, cw, ch] of cells) {
      ctx.fillStyle = css(shade(color, 0.86 + rng.next() * 0.28));
      ctx.fillRect(x + 4, y + 4, cw - 8, ch - 8);
      ctx.fillStyle = 'rgba(255,255,255,.12)';
      ctx.fillRect(x + 4, y + 4, cw - 8, 3);
      ctx.fillStyle = 'rgba(0,0,0,.45)';
      ctx.fillRect(x + 4, y + ch - 7, cw - 8, 3);
      for (const [rx, ry] of [[16, 16], [cw - 16, 16], [16, ch - 16], [cw - 16, ch - 16]]) {
        ctx.beginPath();
        ctx.arc(x + rx, y + ry, 4, 0, 7);
        ctx.fillStyle = 'rgba(0,0,0,.5)';
        ctx.fill();
      }
    }
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    for (let i = 0; i < 7; i++) ctx.fillRect(290, 215 + i * 12, 190, 5);
    speckle(ctx, w, h, 8);
  }, 'panels');
}

/** Hewn rock: big facets that catch the light differently, with bands of sediment and a few glints of ore. */
export function rockWall(color, glint) {
  return paint(512, 512, (ctx, w, h, rng) => {
    const n = 7;
    const cell = w / n;
    // a jittered grid that repeats at the edges, two facets per cell
    const jitter = Array.from({ length: n * n }, () => [(rng.next() - 0.5) * cell * 0.72, (rng.next() - 0.5) * cell * 0.72, rng.next()]);
    const at = (c, r) => jitter[((r + n) % n) * n + ((c + n) % n)];
    const point = (c, r) => [c * cell + at(c, r)[0], r * cell + at(c, r)[1]];
    const bands = Array.from({ length: n }, () => 0.86 + rng.next() * 0.3);
    const facet = (corners) => {
      const [p, q, o] = corners.map(([c, r]) => [...point(c, r), at(c, r)[2]]);
      // the tilt of the facet decides how much light it gets, as if lit from the upper left
      const slope = (q[2] - p[2]) * 0.5 + (o[2] - p[2]) * 0.6;
      const row = ((corners[0][1] % n) + n) % n;
      ctx.fillStyle = css(shade(color, bands[row] * (1 + slope * 0.42)));
      ctx.strokeStyle = ctx.fillStyle;
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]);
      ctx.lineTo(q[0], q[1]);
      ctx.lineTo(o[0], o[1]);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };
    for (let r = -1; r <= n; r++) {
      for (let c = -1; c <= n; c++) {
        facet([[c, r], [c + 1, r], [c, r + 1]]);
        facet([[c + 1, r + 1], [c + 1, r], [c, r + 1]]);
      }
    }
    ctx.strokeStyle = 'rgba(0,0,0,.38)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 6; i++) {
      let x = rng.int(w);
      let y = rng.int(h);
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 5; k++) { x += rng.int(60) - 30; y += 14 + rng.int(26); ctx.lineTo(x, y); }
      ctx.stroke();
    }
    ctx.fillStyle = css(glint);
    for (let i = 0; i < 22; i++) {
      ctx.globalAlpha = 0.4 + rng.next() * 0.6;
      ctx.fillRect(rng.int(w), rng.int(h), 2 + rng.int(4), 2 + rng.int(3));
    }
    ctx.globalAlpha = 1;
    speckle(ctx, w, h, 22);
  }, 'rock');
}

export function dirt(color) {
  return paint(512, 512, (ctx, w, h, rng) => {
    ctx.fillStyle = css(color);
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) {
      const r = 2 + rng.next() ** 3 * 15;
      const x = rng.int(w);
      const y = rng.int(h);
      ctx.fillStyle = 'rgba(0,0,0,.35)';
      ctx.beginPath();
      ctx.ellipse(x + 2, y + 2, r, r * 0.75, rng.next() * 3, 0, 7);
      ctx.fill();
      ctx.fillStyle = css(shade(color, 0.8 + rng.next() * 0.75));
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 0.72, rng.next() * 3, 0, 7);
      ctx.fill();
    }
    speckle(ctx, w, h, 34);
  }, 'dirt');
}

export function rug(a, b, c) {
  return paint(512, 512, (ctx, w, h) => {
    ctx.fillStyle = css(a);
    ctx.fillRect(0, 0, w, h);
    [[14, b, 10], [40, c, 4], [58, b, 3]].forEach(([inset, col, lw]) => {
      ctx.strokeStyle = css(col);
      ctx.lineWidth = lw;
      ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);
    });
    ctx.translate(w / 2, h / 2);
    // concentric rings: the bureau's mark
    for (let r = 160; r > 0; r -= 26) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, 7);
      ctx.fillStyle = css((r / 26) % 2 < 1 ? b : shade(a, 0.8));
      ctx.globalAlpha = 0.75;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    speckle(ctx, w, h, 26);
  });
}

export function painting(seed, accent) {
  return paint(256, 192, (ctx, w, h, rng) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, css(shade(accent, 0.35)));
    sky.addColorStop(1, css(shade(accent, 1.15)));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    ctx.beginPath();
    ctx.arc(60 + rng.int(130), 40 + rng.int(40), 16 + rng.int(16), 0, 7);
    ctx.fillStyle = 'rgba(255,240,210,.85)';
    ctx.fill();
    for (let layer = 0; layer < 4; layer++) {
      ctx.fillStyle = css(shade(accent, 0.5 - layer * 0.1));
      ctx.beginPath();
      ctx.moveTo(0, h);
      let y = 90 + layer * 22;
      for (let x = 0; x <= w; x += 16) {
        y += rng.int(17) - 8;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.fill();
    }
    speckle(ctx, w, h, 22);
  }, seed);
}

export function terminal(seed) {
  return paint(256, 192, (ctx, w, h, rng) => {
    ctx.fillStyle = '#0a0d0c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    for (let y = 18; y < h - 14; y += 15) {
      let x = 14;
      while (x < w - 40) {
        const len = 8 + rng.int(40);
        if (rng.next() > 0.3) ctx.fillRect(x, y, len, 6);
        x += len + 8;
      }
    }
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 2);
  }, seed);
}

export function page(seed) {
  return paint(180, 240, (ctx, w, h, rng) => {
    ctx.fillStyle = '#d9e4d3';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#2a2e5c';
    ctx.fillRect(16, 18, 90, 11);
    ctx.globalAlpha = 0.65;
    for (let y = 48; y < h - 20; y += 14) ctx.fillRect(16, y, 80 + rng.int(66), 5);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#ff5a4a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(136, 200, 20, 0, 7);
    ctx.stroke();
  }, seed);
}

/** Vertical gradient used for lamp cones and moonlight shafts. */
export function beam() {
  return paint(4, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255,255,255,.85)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

export function glow() {
  return paint(128, 128, (ctx) => {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.4, 'rgba(255,255,255,.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  });
}

/** A lens with a number in it; tinted per player at runtime. */
export function lensIcon(label) {
  return paint(192, 192, (ctx) => {
    ctx.translate(96, 96);
    ctx.beginPath();
    ctx.arc(0, 0, 66, 0, 7);
    ctx.fillStyle = 'rgba(255,255,255,.26)';
    ctx.fill();
    ctx.lineWidth = 12;
    ctx.strokeStyle = '#fff';
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 84, 0, 7);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    if (label === 'lock') {
      ctx.fillRect(-26, -6, 52, 40);
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.arc(0, -8, 18, Math.PI, 0);
      ctx.stroke();
    } else {
      ctx.font = '700 78px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, 6);
    }
  });
}

export function nameTag(text) {
  const probe = document.createElement('canvas').getContext('2d');
  const font = '600 44px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';
  probe.font = font;
  const w = Math.ceil(probe.measureText(text).width) + 48;
  return paint(w, 72, (ctx) => {
    ctx.font = font;
    ctx.fillStyle = 'rgba(23,25,54,.85)';
    ctx.beginPath();
    ctx.roundRect(0, 0, w, 72, 10);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 24, 39);
  });
}

export function doorSign(text) {
  return paint(256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#10122a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fff';
    ctx.font = '56px "Bureau", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2 + 3);
  });
}
