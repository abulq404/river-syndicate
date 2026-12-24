import * as THREE from 'three';

function seededRand(seedInit: number): () => number {
  let s = seedInit;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function makeCanvas(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  opts: {
    repeatX?: number;
    repeatY?: number;
    anisotropy?: number;
    srgb?: boolean;
    clampT?: boolean;
    clampS?: boolean;
  } = {}
): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.floor(width));
  canvas.height = Math.max(1, Math.floor(height));
  const ctx = canvas.getContext('2d');
  if (ctx) {
    draw(ctx, canvas.width, canvas.height);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = opts.clampS ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.wrapT = opts.clampT ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.repeat.set(opts.repeatX ?? 1, opts.repeatY ?? 1);
  // Strictly smooth mipmapped filtering — NEVER NearestFilter!
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = Math.min(8, Math.max(1, opts.anisotropy ?? 4));
  tex.colorSpace = opts.srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function makeSignTexture(text: string, bg: string, fg: string, aniso = 4): THREE.CanvasTexture | null {
  return makeCanvas(
    512,
    96,
    (ctx, w, h) => {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 6;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.fillStyle = fg;
      ctx.font = 'bold 32px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text.toUpperCase(), w * 0.5, h * 0.52);
    },
    { clampS: true, clampT: true, anisotropy: aniso }
  );
}

// High-res 512x512 Lush Organic Delta Grass (zero Minecraft blocks!)
export function makeGrassTexture(aniso = 4): THREE.CanvasTexture | null {
  const rand = seededRand(9103);
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      // Rich natural tropical meadow base
      ctx.fillStyle = '#568d43';
      ctx.fillRect(0, 0, w, h);

      // Soft organic soil, clover & sunlit meadow radial washes
      for (let i = 0; i < 65; i++) {
        const cx = rand() * w;
        const cy = rand() * h;
        const r = 28 + rand() * 72;
        const pick = rand();
        const col =
          pick < 0.36
            ? 'rgba(116, 166, 78, 0.28)'
            : pick < 0.68
            ? 'rgba(66, 118, 49, 0.26)'
            : pick < 0.88
            ? 'rgba(154, 152, 82, 0.16)'
            : 'rgba(122, 108, 72, 0.14)';
        for (const ox of [-w, 0, w]) {
          for (const oy of [-h, 0, h]) {
            const px = cx + ox;
            const py = cy + oy;
            if (px + r < 0 || px - r > w || py + r < 0 || py - r > h) continue;
            const g = ctx.createRadialGradient(px, py, 2, px, py, r);
            g.addColorStop(0, col);
            g.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(px, py, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Thousands of soft fine organic grass blade strokes
      ctx.lineCap = 'round';
      const bladePalette = ['#477a37', '#5a9644', '#6ba84f', '#7cb85a', '#4f823b', '#88ba60'];
      for (let i = 0; i < 5200; i++) {
        const x = rand() * w;
        const y = rand() * h;
        const len = 5 + rand() * 11;
        const ang = -Math.PI * 0.5 + (rand() - 0.5) * 0.9;
        ctx.strokeStyle = bladePalette[Math.floor(rand() * bladePalette.length)];
        ctx.globalAlpha = 0.28 + rand() * 0.42;
        ctx.lineWidth = 1.0 + rand() * 1.4;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Delicate clover/wild grass specks
      for (let i = 0; i < 220; i++) {
        ctx.fillStyle = rand() > 0.2 ? 'rgba(155, 200, 96, 0.26)' : 'rgba(244, 240, 198, 0.28)';
        ctx.beginPath();
        ctx.arc(rand() * w, rand() * h, 1.2 + rand() * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    { repeatX: 26, repeatY: 26, anisotropy: aniso }
  );
}

export function makePaddyTexture(variant: 'green' | 'gold' | 'fresh', aniso = 4): THREE.CanvasTexture | null {
  const rand = seededRand(variant === 'gold' ? 301 : variant === 'fresh' ? 302 : 303);
  const base = variant === 'gold' ? '#b8a846' : variant === 'fresh' ? '#66ae44' : '#438439';
  const hi = variant === 'gold' ? '#d4c35e' : variant === 'fresh' ? '#84c95c' : '#5ca34d';
  const lo = variant === 'gold' ? '#928334' : variant === 'fresh' ? '#4d8f34' : '#31682b';
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 20) {
        const g = ctx.createLinearGradient(0, y, 0, y + 20);
        g.addColorStop(0, lo);
        g.addColorStop(0.5, hi);
        g.addColorStop(1, lo);
        ctx.fillStyle = g;
        ctx.fillRect(0, y, w, 20);
      }
      // Fine organic stalk strokes
      ctx.lineCap = 'round';
      for (let i = 0; i < 2400; i++) {
        const x = rand() * w;
        const y = rand() * h;
        ctx.strokeStyle = rand() > 0.5 ? hi : lo;
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (rand() - 0.5) * 3, y - 6 - rand() * 6);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      // Soft mud bund border
      ctx.strokeStyle = '#756243';
      ctx.lineWidth = 14;
      ctx.strokeRect(7, 7, w - 14, h - 14);
      ctx.strokeStyle = 'rgba(182, 160, 120, 0.45)';
      ctx.lineWidth = 4;
      ctx.strokeRect(12, 12, w - 24, h - 24);
    },
    { repeatX: 2, repeatY: 2, anisotropy: aniso }
  );
}

// High-res 512x512 Deep-Blue to Coastal-Turquoise Water (no crude curved lines!)
export function makeWaterColorTexture(aniso = 4): THREE.CanvasTexture | null {
  const rand = seededRand(5521);
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0.0, '#0d5e8a');
      grad.addColorStop(0.32, '#14749c');
      grad.addColorStop(0.62, '#1c85a6');
      grad.addColorStop(0.84, '#136e96');
      grad.addColorStop(1.0, '#0d5e8a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Soft undulating submerged depth & teal caustic patches
      for (let i = 0; i < 90; i++) {
        const cx = rand() * w;
        const cy = rand() * h;
        const rx = 26 + rand() * 58;
        const ry = 10 + rand() * 24;
        const isLight = rand() > 0.44;
        const col = isLight ? 'rgba(64, 172, 198, 0.16)' : 'rgba(6, 58, 92, 0.22)';
        for (const ox of [-w, 0, w]) {
          for (const oy of [-h, 0, h]) {
            const px = cx + ox;
            const py = cy + oy;
            if (px + rx < 0 || px - rx > w || py + ry < 0 || py - ry > h) continue;
            ctx.save();
            ctx.translate(px, py);
            ctx.scale(1, ry / rx);
            const rg = ctx.createRadialGradient(0, 0, 2, 0, 0, rx);
            rg.addColorStop(0, col);
            rg.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = rg;
            ctx.beginPath();
            ctx.arc(0, 0, rx, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      // Soft horizontal wave swell bands (seamlessly tileable)
      for (let y = 0; y < h; y += 8) {
        const wave = Math.sin((y / h) * Math.PI * 16);
        const alpha = wave > 0 ? wave * 0.08 : -wave * 0.06;
        ctx.fillStyle = wave > 0 ? `rgba(170, 232, 248, ${alpha})` : `rgba(4, 42, 72, ${alpha})`;
        ctx.fillRect(0, y, w, 6);
      }
    },
    { repeatX: 7, repeatY: 16, anisotropy: aniso }
  );
}

// Smooth 512x512 greyscale bump map for soft shimmering wave ripples
export function makeWaterBumpTexture(aniso = 4): THREE.CanvasTexture | null {
  const rand = seededRand(6677);
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 240; i++) {
        const cx = rand() * w;
        const cy = rand() * h;
        const rx = 20 + rand() * 44;
        const ry = 5 + rand() * 12;
        const bright = rand() > 0.48;
        const col = bright ? 'rgba(235,235,235,0.22)' : 'rgba(28,28,28,0.22)';
        for (const ox of [-w, 0, w]) {
          for (const oy of [-h, 0, h]) {
            const px = cx + ox;
            const py = cy + oy;
            if (px + rx < 0 || px - rx > w || py + ry < 0 || py - ry > h) continue;
            ctx.save();
            ctx.translate(px, py);
            ctx.scale(1, ry / rx);
            const rg = ctx.createRadialGradient(0, 0, 1, 0, 0, rx);
            rg.addColorStop(0, col);
            rg.addColorStop(1, 'rgba(128,128,128,0)');
            ctx.fillStyle = rg;
            ctx.beginPath();
            ctx.arc(0, 0, rx, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }
    },
    { repeatX: 9, repeatY: 20, anisotropy: aniso, srgb: false }
  );
}

// Delicate secondary drifting wave highlight / sparkle overlay
export function makeWaterSparkleTexture(aniso = 4): THREE.CanvasTexture | null {
  const rand = seededRand(7788);
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < 160; i++) {
        const cx = rand() * w;
        const cy = rand() * h;
        const rx = 8 + rand() * 24;
        const ry = 1.6 + rand() * 3.0;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);
        const rg = ctx.createRadialGradient(0, 0, 0.5, 0, 0, rx);
        rg.addColorStop(0, 'rgba(232, 250, 255, 0.36)');
        rg.addColorStop(0.55, 'rgba(186, 236, 252, 0.14)');
        rg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    },
    { repeatX: 10, repeatY: 22, anisotropy: aniso }
  );
}

// Soft organic shoreline foam ribbon along embankments & beach edge
export function makeFoamStripTexture(aniso = 4): THREE.CanvasTexture | null {
  const rand = seededRand(4409);
  return makeCanvas(
    128,
    512,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const base = ctx.createLinearGradient(0, 0, w, 0);
      base.addColorStop(0.0, 'rgba(255,255,255,0.0)');
      base.addColorStop(0.28, 'rgba(225,246,252,0.48)');
      base.addColorStop(0.5, 'rgba(248,253,255,0.72)');
      base.addColorStop(0.76, 'rgba(206,238,248,0.22)');
      base.addColorStop(1.0, 'rgba(255,255,255,0.0)');
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 120; i++) {
        const y = rand() * h;
        const x = 16 + rand() * 84;
        const r = 6 + rand() * 18;
        const rg = ctx.createRadialGradient(x, y, 1, x, y, r);
        rg.addColorStop(0, 'rgba(255,255,255,0.52)');
        rg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    { repeatX: 1, repeatY: 16, clampS: true, anisotropy: aniso }
  );
}

// Smooth 512x512 Weathered Asphalt & Brick Lane (zero chunky grain!)
export function makeRoadTexture(
  width: number,
  length: number,
  hasCenterLine: boolean,
  surface: 'asphalt' | 'brick' = 'asphalt',
  aniso = 4
): THREE.CanvasTexture | null {
  const rand = seededRand(surface === 'brick' ? 1201 : Math.round(width * 100 + length));
  const repeatY = Math.max(1, Math.round(length / 22));
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      if (surface === 'brick') {
        ctx.fillStyle = '#a0785a';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 24) {
          const offset = (y / 24) % 2 === 0 ? 0 : 24;
          for (let x = -24; x < w + 24; x += 48) {
            ctx.fillStyle = rand() > 0.45 ? '#b38664' : '#946d50';
            ctx.fillRect(x + offset + 2, y + 2, 44, 20);
          }
        }
        // Soft dusty edges
        const eL = ctx.createLinearGradient(0, 0, 38, 0);
        eL.addColorStop(0, '#787e5f');
        eL.addColorStop(1, 'rgba(120,126,95,0)');
        ctx.fillStyle = eL;
        ctx.fillRect(0, 0, 38, h);
        const eR = ctx.createLinearGradient(w - 38, 0, w, 0);
        eR.addColorStop(0, 'rgba(120,126,95,0)');
        eR.addColorStop(1, '#787e5f');
        ctx.fillStyle = eR;
        ctx.fillRect(w - 38, 0, 38, h);
        return;
      }

      // Rich smooth dark-grey coastal asphalt
      ctx.fillStyle = '#474d56';
      ctx.fillRect(0, 0, w, h);

      // Soft wheel-wear tracks
      for (const tx of [w * 0.28, w * 0.72]) {
        const tg = ctx.createLinearGradient(tx - 58, 0, tx + 58, 0);
        tg.addColorStop(0, 'rgba(110, 118, 128, 0)');
        tg.addColorStop(0.5, 'rgba(112, 120, 130, 0.20)');
        tg.addColorStop(1, 'rgba(110, 118, 128, 0)');
        ctx.fillStyle = tg;
        ctx.fillRect(tx - 58, 0, 116, h);
      }

      // Subtle weathered tonal patches
      for (let i = 0; i < 42; i++) {
        const px = rand() * w;
        const py = rand() * h;
        const r = 24 + rand() * 56;
        const tone = rand() > 0.5 ? 'rgba(92,98,108,0.12)' : 'rgba(42,46,52,0.12)';
        const rg = ctx.createRadialGradient(px, py, 2, px, py, r);
        rg.addColorStop(0, tone);
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Fine mineral aggregate speckle (sub-pixel smooth once mipmapped!)
      for (let i = 0; i < 6500; i++) {
        const v = 58 + Math.floor(rand() * 44);
        ctx.fillStyle = `rgba(${v},${v + 2},${v + 5},0.35)`;
        ctx.fillRect(rand() * w, rand() * h, 1.5, 1.5);
      }

      // Subtle dark tar hairline seams
      ctx.strokeStyle = 'rgba(28, 31, 36, 0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w * 0.18, h * 0.14);
      ctx.bezierCurveTo(w * 0.30, h * 0.22, w * 0.34, h * 0.34, w * 0.44, h * 0.38);
      ctx.moveTo(w * 0.66, h * 0.62);
      ctx.bezierCurveTo(w * 0.72, h * 0.70, w * 0.76, h * 0.80, w * 0.84, h * 0.86);
      ctx.stroke();

      // Clean subtle concrete shoulder edge darkening (no heavy white crossing stripes!)
      const edgeL = ctx.createLinearGradient(0, 0, 26, 0);
      edgeL.addColorStop(0, 'rgba(138, 140, 134, 0.55)');
      edgeL.addColorStop(1, 'rgba(138, 140, 134, 0)');
      ctx.fillStyle = edgeL;
      ctx.fillRect(0, 0, 26, h);
      const edgeR = ctx.createLinearGradient(w - 26, 0, w, 0);
      edgeR.addColorStop(0, 'rgba(138, 140, 134, 0)');
      edgeR.addColorStop(1, 'rgba(138, 140, 134, 0.55)');
      ctx.fillStyle = edgeR;
      ctx.fillRect(w - 26, 0, 26, h);

      // Crisp clean center dashed line (matches concept image!)
      if (hasCenterLine) {
        ctx.fillStyle = width >= 13 ? 'rgba(248, 250, 252, 0.88)' : 'rgba(241, 245, 249, 0.78)';
        ctx.fillRect(w * 0.5 - 4.5, 26, 9, 148);
        ctx.fillRect(w * 0.5 - 4.5, 282, 9, 148);
      }
    },
    { repeatX: 1, repeatY, anisotropy: aniso }
  );
}

// Clean intersection apron asphalt pad (covers overlapping road edges seamlessly!)
export function makeIntersectionTexture(aniso = 4): THREE.CanvasTexture | null {
  const rand = seededRand(1819);
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#474d56';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 30; i++) {
        const px = rand() * w;
        const py = rand() * h;
        const r = 26 + rand() * 58;
        const rg = ctx.createRadialGradient(px, py, 2, px, py, r);
        rg.addColorStop(0, rand() > 0.5 ? 'rgba(95,102,112,0.14)' : 'rgba(42,46,52,0.14)');
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 5000; i++) {
        const v = 58 + Math.floor(rand() * 44);
        ctx.fillStyle = `rgba(${v},${v + 2},${v + 5},0.35)`;
        ctx.fillRect(rand() * w, rand() * h, 1.5, 1.5);
      }
    },
    { repeatX: 1, repeatY: 1, anisotropy: aniso }
  );
}

export function makeSidewalkTexture(aniso = 4): THREE.CanvasTexture | null {
  const rand = seededRand(2425);
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#bfc2bd';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 40; i++) {
        const px = rand() * w;
        const py = rand() * h;
        const r = 20 + rand() * 50;
        const rg = ctx.createRadialGradient(px, py, 2, px, py, r);
        rg.addColorStop(0, rand() > 0.5 ? 'rgba(146,144,132,0.18)' : 'rgba(222,224,220,0.18)');
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
      // Clean concrete paving joints
      ctx.strokeStyle = 'rgba(104, 108, 104, 0.45)';
      ctx.lineWidth = 3;
      for (let y = 0; y <= h; y += 128) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let x = 0; x <= w; x += 128) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      // Fine sand grain
      for (let i = 0; i < 2400; i++) {
        const v = 148 + Math.floor(rand() * 58);
        ctx.fillStyle = `rgba(${v},${v},${v - 4},0.25)`;
        ctx.fillRect(rand() * w, rand() * h, 1.5, 1.5);
      }
    },
    { repeatX: 1, repeatY: 6, anisotropy: aniso }
  );
}

// Weathered 512x512 planked timber deck for piers/docks
export function makeWoodDeckTexture(aniso = 4): THREE.CanvasTexture | null {
  const rand = seededRand(8312);
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#8b6a48';
      ctx.fillRect(0, 0, w, h);
      const planks = 12;
      const ph = h / planks;
      for (let i = 0; i < planks; i++) {
        const y = i * ph;
        const shade = (rand() - 0.5) * 28;
        const r = Math.round(138 + shade);
        const g = Math.round(104 + shade * 0.78);
        const b = Math.round(70 + shade * 0.6);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(0, y + 1.5, w, ph - 3);

        // Wood grain streaks
        for (let s = 0; s < 14; s++) {
          ctx.strokeStyle = rand() > 0.45 ? 'rgba(68,46,24,0.22)' : 'rgba(198,168,128,0.16)';
          ctx.lineWidth = 1.2 + rand() * 1.4;
          const gy = y + 4 + rand() * (ph - 8);
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.bezierCurveTo(w * 0.3, gy + (rand() - 0.5) * 5, w * 0.7, gy + (rand() - 0.5) * 5, w, gy);
          ctx.stroke();
        }
        // Dark seam shadow between planks
        ctx.fillStyle = 'rgba(38, 26, 16, 0.72)';
        ctx.fillRect(0, y, w, 2.5);
        // Subtle nail heads near edges
        ctx.fillStyle = '#3b2d22';
        for (const nx of [46, w * 0.5, w - 46]) {
          ctx.beginPath();
          ctx.arc(nx, y + ph * 0.3, 2.5, 0, Math.PI * 2);
          ctx.arc(nx, y + ph * 0.7, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    },
    { repeatX: 2, repeatY: 1, anisotropy: aniso }
  );
}

export function makePalmBarkTexture(aniso = 4): THREE.CanvasTexture | null {
  const rand = seededRand(5101);
  return makeCanvas(
    256,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#856549';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 16) {
        ctx.fillStyle = (y / 16) % 2 === 0 ? '#694e36' : '#967659';
        ctx.fillRect(0, y, w, 6);
        ctx.fillStyle = 'rgba(225,205,178,0.16)';
        ctx.fillRect(0, y + 6, w, 2.5);
      }
      for (let i = 0; i < 420; i++) {
        ctx.fillStyle = rand() > 0.5 ? 'rgba(48,34,22,0.18)' : 'rgba(204,184,154,0.14)';
        ctx.fillRect(rand() * w, rand() * h, 2, 12 + rand() * 14);
      }
    },
    { repeatX: 1, repeatY: 3, anisotropy: aniso }
  );
}

export function makeTreeBarkTexture(aniso = 4): THREE.CanvasTexture | null {
  const rand = seededRand(5102);
  return makeCanvas(
    256,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#5a4332';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 160; i++) {
        const x = rand() * w;
        ctx.strokeStyle = rand() > 0.4 ? 'rgba(40,28,18,0.45)' : 'rgba(128,104,78,0.28)';
        ctx.lineWidth = 2 + rand() * 4;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + (rand() - 0.5) * 18, h * 0.35, x + (rand() - 0.5) * 18, h * 0.7, x, h);
        ctx.stroke();
      }
    },
    { repeatX: 1, repeatY: 2, anisotropy: aniso }
  );
}

// Alpha-cutout feathered tropical coconut palm frond leaflets!
export function makePalmFrondTexture(aniso = 4): THREE.CanvasTexture | null {
  return makeCanvas(
    256,
    512,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      // Central sunlit frond rib
      ctx.strokeStyle = '#6da143';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h);
      ctx.lineTo(w * 0.5, 10);
      ctx.stroke();

      // Separated feathered palm leaflets (pinnae) tapering toward tip
      const pairs = 28;
      for (let i = 0; i < pairs; i++) {
        const t = i / (pairs - 1);
        const y = h - 18 - t * (h - 36);
        const span = Math.sin(Math.pow(t, 0.65) * Math.PI) * (w * 0.46) + 12;
        const droop = -24 + t * 8;
        for (const side of [-1, 1]) {
          const g = ctx.createLinearGradient(w * 0.5, y, w * 0.5 + side * span, y + droop);
          g.addColorStop(0.0, i % 2 === 0 ? '#2b6e2e' : '#357e35');
          g.addColorStop(0.6, i % 2 === 0 ? '#3f913d' : '#4ba044');
          g.addColorStop(1.0, '#6bb550');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(w * 0.5, y + 3);
          ctx.quadraticCurveTo(
            w * 0.5 + side * span * 0.55,
            y - 6 + droop * 0.4,
            w * 0.5 + side * span,
            y + droop
          );
          ctx.quadraticCurveTo(
            w * 0.5 + side * span * 0.52,
            y + 7 + droop * 0.55,
            w * 0.5,
            y - 5
          );
          ctx.closePath();
          ctx.fill();
        }
      }
    },
    { clampS: true, clampT: true, anisotropy: aniso }
  );
}

// Alpha-cutout lush multi-shade banyan / mango leaf-cluster canopy (zero spheres!)
export function makeLeafClusterTexture(aniso = 4): THREE.CanvasTexture | null {
  const rand = seededRand(6111);
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const colors = ['#1f4f25', '#2a662e', '#367c36', '#469240', '#5aa648', '#74bd55'];
      // Draw hundreds of overlapping elliptical leaves forming an organic irregular cluster
      for (let i = 0; i < 420; i++) {
        const ang = rand() * Math.PI * 2;
        const rad = Math.pow(rand(), 0.58) * (w * 0.41);
        const lx = w * 0.5 + Math.cos(ang) * rad;
        const ly = h * 0.52 + Math.sin(ang) * rad * 0.86;
        const leafLen = 18 + rand() * 24;
        const leafW = 8 + rand() * 11;
        // Brighter leaves near upper-left sunlit side
        const heightBias = 1 - ly / h;
        const ci = Math.min(colors.length - 1, Math.max(0, Math.floor(heightBias * 4 + rand() * 2.5)));
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(rand() * Math.PI * 2);
        ctx.fillStyle = colors[ci];
        ctx.beginPath();
        ctx.ellipse(0, 0, leafLen, leafW, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    },
    { clampS: true, clampT: true, anisotropy: aniso }
  );
}

export function makeCorrugatedTexture(baseHex: string, hasLouvers = false, aniso = 4): THREE.CanvasTexture | null {
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 24) {
        ctx.fillStyle = 'rgba(0,0,0,0.08)';
        ctx.fillRect(x, 0, 8, h);
        ctx.fillStyle = 'rgba(255,255,255,0.10)';
        ctx.fillRect(x + 8, 0, 6, h);
      }
      if (hasLouvers) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(56, 76, 168, 104);
        ctx.fillRect(288, 76, 168, 104);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 6;
        for (let ly = 92; ly < 176; ly += 16) {
          ctx.beginPath();
          ctx.moveTo(60, ly);
          ctx.lineTo(220, ly);
          ctx.moveTo(292, ly);
          ctx.lineTo(452, ly);
          ctx.stroke();
        }
        ctx.fillStyle = '#475569';
        ctx.fillRect(192, 312, 128, 200);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 8;
        ctx.strokeRect(192, 312, 128, 200);
      }
    },
    { repeatX: 1, repeatY: 1, anisotropy: aniso }
  );
}

// High-res 512x512 Bangladeshi Coastal Town Building Facades (zero blank beige walls!)
export function makeBuildingFacadeTexture(
  style: 'town' | 'bazaar' | 'civic' | 'police' | 'house' | 'hut',
  baseHex: string,
  aniso = 4
): THREE.CanvasTexture | null {
  const rand = seededRand(style.charCodeAt(0) * 977 + baseHex.charCodeAt(1) * 31);
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      // Base plaster / painted masonry
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, w, h);

      // Subtle monsoon plaster weathering streaks from rooflines & ledges
      for (let i = 0; i < 42; i++) {
        const sx = rand() * w;
        const sw = 10 + rand() * 34;
        const sh = 60 + rand() * 240;
        const sy = rand() * (h * 0.5);
        const sg = ctx.createLinearGradient(0, sy, 0, sy + sh);
        sg.addColorStop(0, 'rgba(62, 58, 48, 0.16)');
        sg.addColorStop(1, 'rgba(62, 58, 48, 0)');
        ctx.fillStyle = sg;
        ctx.fillRect(sx, sy, sw, sh);
      }

      if (style === 'hut') {
        // Vertical corrugated tin / bamboo weave wall
        for (let x = 0; x < w; x += 20) {
          ctx.fillStyle = x % 40 === 0 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
          ctx.fillRect(x, 0, 10, h);
        }
        // Timber corner posts & door
        ctx.fillStyle = '#5c4028';
        ctx.fillRect(0, 0, 22, h);
        ctx.fillRect(w - 22, 0, 22, h);
        ctx.fillRect(190, 230, 132, 282);
        ctx.strokeStyle = '#3d2817';
        ctx.lineWidth = 6;
        ctx.strokeRect(190, 230, 132, 282);
        // Side timber shutter windows
        for (const wx of [62, 368]) {
          ctx.fillStyle = '#3b2e22';
          ctx.fillRect(wx, 200, 84, 96);
          ctx.fillStyle = '#8b6a46';
          ctx.fillRect(wx + 8, 208, 32, 80);
          ctx.fillRect(wx + 44, 208, 32, 80);
        }
        return;
      }

      // Ground-floor dark plinth damp band
      const plinthG = ctx.createLinearGradient(0, h - 72, 0, h);
      plinthG.addColorStop(0, 'rgba(55, 52, 46, 0)');
      plinthG.addColorStop(1, 'rgba(52, 48, 42, 0.34)');
      ctx.fillStyle = plinthG;
      ctx.fillRect(0, h - 72, w, 72);

      // Horizontal concrete floor slab bands & cornices
      const floors = style === 'house' ? 2 : style === 'bazaar' ? 2 : 3;
      const fh = h / floors;
      for (let f = 0; f < floors; f++) {
        const topY = f * fh;
        // Concrete floor cornice shadow
        ctx.fillStyle = 'rgba(0,0,0,0.18)';
        ctx.fillRect(0, topY, w, 12);
        ctx.fillStyle = 'rgba(240, 240, 236, 0.35)';
        ctx.fillRect(0, topY + 12, w, 6);

        const isGroundFloor = f === floors - 1;
        if (isGroundFloor && (style === 'bazaar' || style === 'town')) {
          // Ground-floor corrugated metal shop shutter doors!
          const shops = 3;
          const sw = w / shops;
          const shopSigns = ['#b91c1c', '#0369a1', '#047857', '#b45309'];
          for (let s = 0; s < shops; s++) {
            const sx = s * sw + 18;
            const sy = topY + 62;
            const dw = sw - 36;
            const dh = fh - 64;
            // Painted shop lintel signboard strip
            ctx.fillStyle = shopSigns[(s + f + style.length) % shopSigns.length];
            ctx.fillRect(sx - 6, sy - 30, dw + 12, 26);
            ctx.fillStyle = 'rgba(255,250,220,0.85)';
            ctx.fillRect(sx + 8, sy - 20, dw - 16, 6);
            // Rolling metal shutter door
            ctx.fillStyle = s === 1 ? '#29323d' : '#4a5562';
            ctx.fillRect(sx, sy, dw, dh);
            ctx.fillStyle = s === 1 ? 'rgba(250,204,130,0.22)' : 'rgba(255,255,255,0.08)';
            for (let ry = sy + 8; ry < sy + dh; ry += 12) {
              ctx.fillRect(sx + 4, ry, dw - 8, 4);
            }
            ctx.strokeStyle = '#1f2937';
            ctx.lineWidth = 4;
            ctx.strokeRect(sx, sy, dw, dh);
          }
          continue;
        }

        // Recessed upper/civic tinted glass windows with frames, sills & security grilles
        const cols = style === 'civic' || style === 'police' ? 4 : 3;
        const cw = w / cols;
        for (let c = 0; c < cols; c++) {
          const ww = style === 'civic' ? 68 : 82;
          const wh = Math.min(fh * 0.56, 98);
          const wx = c * cw + (cw - ww) * 0.5;
          const wy = topY + (fh - wh) * 0.48;

          // Recessed window concrete surround frame + overhang sunshade lintel
          ctx.fillStyle = 'rgba(0,0,0,0.26)';
          ctx.fillRect(wx - 8, wy - 12, ww + 16, 12);
          ctx.fillStyle = 'rgba(230, 232, 226, 0.72)';
          ctx.fillRect(wx - 6, wy - 6, ww + 12, wh + 14);
          // Sill
          ctx.fillStyle = '#9ca3af';
          ctx.fillRect(wx - 10, wy + wh + 6, ww + 20, 8);

          // Dark glass pane + subtle sky/interior reflection gradient
          const gg = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
          const lit = rand() > 0.76;
          if (lit) {
            gg.addColorStop(0, '#475569');
            gg.addColorStop(1, '#c8a96e');
          } else {
            gg.addColorStop(0, '#1e3144');
            gg.addColorStop(0.5, '#2b4760');
            gg.addColorStop(1, '#1a2736');
          }
          ctx.fillStyle = gg;
          ctx.fillRect(wx, wy, ww, wh);

          // Diagonal glass sheen
          ctx.fillStyle = 'rgba(186, 230, 253, 0.16)';
          ctx.beginPath();
          ctx.moveTo(wx, wy + wh * 0.6);
          ctx.lineTo(wx + ww * 0.6, wy);
          ctx.lineTo(wx + ww, wy);
          ctx.lineTo(wx, wy + wh);
          ctx.closePath();
          ctx.fill();

          // Window mullions & security grille bars
          ctx.strokeStyle = '#d1d5db';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(wx + ww * 0.5, wy);
          ctx.lineTo(wx + ww * 0.5, wy + wh);
          ctx.moveTo(wx, wy + wh * 0.5);
          ctx.lineTo(wx + ww, wy + wh * 0.5);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(30, 41, 59, 0.55)';
          ctx.lineWidth = 1.6;
          for (let gx = wx + 14; gx < wx + ww; gx += 16) {
            ctx.beginPath();
            ctx.moveTo(gx, wy);
            ctx.lineTo(gx, wy + wh);
            ctx.stroke();
          }
        }
      }

      if (style === 'police') {
        ctx.fillStyle = '#1e3a8a';
        ctx.fillRect(0, h * 0.31, w, 24);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(0, h * 0.31 + 24, w, 16);
      }
    },
    { repeatX: 1, repeatY: 1, anisotropy: aniso }
  );
}

export function makeNetTexture(aniso = 4): THREE.CanvasTexture | null {
  return makeCanvas(
    256,
    256,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(255,255,255,0.82)';
      ctx.lineWidth = 4;
      for (let i = 0; i <= w; i += 24) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, h);
        ctx.moveTo(0, i);
        ctx.lineTo(w, i);
        ctx.stroke();
      }
    },
    { anisotropy: aniso }
  );
}

export function makeHelipadTexture(aniso = 4): THREE.CanvasTexture | null {
  return makeCanvas(
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = '#4b5563';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 200, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 260px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('H', w / 2, h / 2 + 12);
    },
    { clampS: true, clampT: true, anisotropy: aniso }
  );
}

export function makeFootballFieldTexture(aniso = 4): THREE.CanvasTexture | null {
  return makeCanvas(
    512,
    768,
    (ctx, w, h) => {
      for (let i = 0; i < 10; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#2b8a3e' : '#38a44f';
        ctx.fillRect(0, (i * h) / 10, w, h / 10);
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.92)';
      ctx.lineWidth = 8;
      ctx.strokeRect(24, 24, w - 48, h - 48);
      ctx.beginPath();
      ctx.moveTo(24, h / 2);
      ctx.lineTo(w - 24, h / 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeRect(w * 0.25, 24, w * 0.5, 96);
      ctx.strokeRect(w * 0.25, h - 120, w * 0.5, 96);
    },
    { clampS: true, clampT: true, anisotropy: aniso }
  );
}
