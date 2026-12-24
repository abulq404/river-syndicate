import * as THREE from 'three';
import type { CharacterRole, WeaponId } from '../types/game';
import { tryLoadExternalCharacter, type LoadedExternalCharacter } from './externalModelLoader';

export type CharacterAnimState = 'idle' | 'walk' | 'run' | 'aim' | 'panic' | 'sit' | 'die';

export interface ArticulatedCharacter {
  root: THREE.Group;
  body: THREE.Group;
  head: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  gunMesh: THREE.Group;
  muzzleFlash: THREE.Mesh;
  blobShadow: THREE.Mesh;
  enemyMarker: THREE.Mesh | null;
  updateAnim: (
    dt: number,
    elapsed: number,
    state: CharacterAnimState,
    recoil: number,
    hasWeapon: boolean,
    weaponId?: WeaponId
  ) => void;
  triggerRagdoll: (vx: number, vy: number, vz: number, spin?: number, faceDownBias?: number) => void;
  impulseRagdoll: (dvx: number, dvy: number, dvz: number, dSpin?: number) => void;
  updateRagdoll: (dt: number, groundY: number) => { x: number; z: number; settled: boolean; age: number };
  resetRagdoll: () => void;
  setCorpseOpacity: (alpha: number) => void;
  isRagdollActive: () => boolean;
}

type CivilianOutfitStyle = 'shirt' | 'polo' | 'panjabi' | 'lungi';

interface CivilianPalette {
  shirt: string;
  accent: string;
  pants: string;
  skin: string;
  hair: string;
  hat: string | null;
  outfit: CivilianOutfitStyle;
  footwear: 'sneaker' | 'sandal';
  plaidColor?: string;
}

const CIVILIAN_PALETTES: CivilianPalette[] = [
  // Exact turnaround sheet bottom row: blue-grey subtle plaid short-sleeve button shirt + khaki trousers
  { shirt: '#5b6f86', accent: '#3f5166', pants: '#7e785c', skin: '#c88f5d', hair: '#161210', hat: null, outfit: 'shirt', footwear: 'sneaker', plaidColor: '#485a6f' },
  { shirt: '#f8fafc', accent: '#0f766e', pants: '#1e293b', skin: '#bc804d', hair: '#141110', hat: '#e2e8f0', outfit: 'panjabi', footwear: 'sandal' },
  { shirt: '#16a34a', accent: '#15803d', pants: '#1d4ed8', skin: '#b97c48', hair: '#111010', hat: null, outfit: 'lungi', plaidColor: '#0f4c5c', footwear: 'sandal' },
  { shirt: '#d97706', accent: '#92400e', pants: '#475569', skin: '#d49a6a', hair: '#201812', hat: '#1e293b', outfit: 'shirt', footwear: 'sneaker' },
  { shirt: '#2563eb', accent: '#1d4ed8', pants: '#334155', skin: '#c98e5b', hair: '#181412', hat: '#eab308', outfit: 'polo', footwear: 'sneaker' },
  { shirt: '#e2e8f0', accent: '#334155', pants: '#374151', skin: '#c18653', hair: '#161311', hat: null, outfit: 'lungi', plaidColor: '#7c2d12', footwear: 'sandal' },
  { shirt: '#0d9488', accent: '#115e59', pants: '#1f2937', skin: '#d29969', hair: '#1f1916', hat: null, outfit: 'panjabi', footwear: 'sandal' },
  { shirt: '#4f46e5', accent: '#3730a3', pants: '#3a4250', skin: '#b87b47', hair: '#12100e', hat: null, outfit: 'shirt', footwear: 'sneaker', plaidColor: '#3730a3' }
];

// Shared texture caches for fast mobile WebGL performance
const faceTexCache = new Map<string, THREE.CanvasTexture>();
const clothTexCache = new Map<string, THREE.CanvasTexture>();
const pantsTexCache = new Map<string, THREE.CanvasTexture>();
const skinTexCache = new Map<string, THREE.CanvasTexture>();
let sharedFabricBumpTex: THREE.CanvasTexture | null = null;

function getFabricBumpTexture(): THREE.CanvasTexture {
  if (sharedFabricBumpTex) return sharedFabricBumpTex;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? '#909090' : '#707070';
    ctx.fillRect(0, y, 128, 2);
  }
  for (let x = 0; x < 128; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)';
    ctx.fillRect(x, 0, 2, 128);
  }
  // Subtle diagonal drape creases
  ctx.strokeStyle = 'rgba(0,0,0,0.14)';
  ctx.lineWidth = 3;
  for (let i = -32; i < 160; i += 34) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.quadraticCurveTo(i + 18, 64, i - 6, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  sharedFabricBumpTex = tex;
  return tex;
}

function makeSkinTexture(skinHex: string): THREE.CanvasTexture {
  const cached = skinTexCache.get(skinHex);
  if (cached) return cached;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = skinHex;
  ctx.fillRect(0, 0, 128, 128);
  // Subtle organic skin micro-variation (avoid flat plastic tone)
  for (let i = 0; i < 320; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,232,208,0.05)' : 'rgba(70,34,14,0.055)';
    ctx.fillRect((i * 37) % 128, (i * 53) % 128, 4, 4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  skinTexCache.set(skinHex, tex);
  return tex;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  rx: number,
  ry: number,
  rw: number,
  rh: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(rx + r, ry);
  ctx.lineTo(rx + rw - r, ry);
  ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + r);
  ctx.lineTo(rx + rw, ry + rh - r);
  ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - r, ry + rh);
  ctx.lineTo(rx + r, ry + rh);
  ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - r);
  ctx.lineTo(rx, ry + r);
  ctx.quadraticCurveTo(rx, ry, rx + r, ry);
  ctx.closePath();
}

type FacialHairStyle = 'none' | 'stubble' | 'beard' | 'mustache';

function makeFaceTexture(
  skinHex: string,
  hairHex: string,
  facialHair: FacialHairStyle,
  hasBandana: boolean
): THREE.CanvasTexture {
  const key = `v2_${skinHex}_${hairHex}_${facialHair}_${hasBandana}`;
  const cached = faceTexCache.get(key);
  if (cached) return cached;

  // Crisp 512x512 equirectangular face map.
  // Mapped onto SphereGeometry rotated y = -Math.PI/2 so u=0.5 (x=256) sits strictly on +Z (FRONT).
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = skinHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle organic skin micro-variation (pores & natural tone)
  for (let i = 0; i < 620; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,232,208,0.045)' : 'rgba(62,30,14,0.045)';
    ctx.fillRect((i * 71) % 512, (i * 97) % 512, 4, 4);
  }

  // Warm forehead, cheek, and jaw contour shading around FRONT face (x=256, y=256)
  const rad = ctx.createRadialGradient(256, 250, 26, 256, 258, 178);
  rad.addColorStop(0.0, 'rgba(255, 232, 206, 0.22)');
  rad.addColorStop(0.65, 'rgba(182, 114, 70, 0.08)');
  rad.addColorStop(1.0, 'rgba(64, 30, 14, 0.28)');
  ctx.fillStyle = rad;
  ctx.fillRect(0, 0, 512, 512);

  // Hair wrapping cleanly around crown (top) and BACK of head down the nape!
  // On SphereGeometry, back is near x=0..118 and x=394..512.
  ctx.fillStyle = hairHex;
  // Crown hair above forehead
  ctx.fillRect(0, 0, 512, 152);
  // Natural front forehead hairline curve (shows clear forehead in front x=188..324)
  ctx.beginPath();
  ctx.moveTo(0, 140);
  ctx.lineTo(132, 148);
  ctx.quadraticCurveTo(176, 156, 198, 196);
  ctx.quadraticCurveTo(256, 156, 314, 196);
  ctx.quadraticCurveTo(336, 156, 380, 148);
  ctx.lineTo(512, 140);
  ctx.lineTo(512, 0);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.fill();

  // Back of head hair descending down the nape (so rear view reads unmistakably as back of head!)
  ctx.beginPath();
  ctx.moveTo(0, 130);
  ctx.lineTo(108, 148);
  ctx.quadraticCurveTo(118, 260, 96, 344);
  ctx.lineTo(0, 368);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(512, 130);
  ctx.lineTo(404, 148);
  ctx.quadraticCurveTo(394, 260, 416, 344);
  ctx.lineTo(512, 368);
  ctx.closePath();
  ctx.fill();

  // Subtle sideburns near ears
  ctx.fillStyle = hairHex;
  ctx.globalAlpha = 0.85;
  ctx.fillRect(156, 224, 12, 74);
  ctx.fillRect(344, 224, 12, 74);
  ctx.globalAlpha = 1.0;

  // Soft cheekbone warmth & slight under-eye hollow contour
  for (const cx of [206, 306]) {
    const cheek = ctx.createRadialGradient(cx, 286, 6, cx, 286, 32);
    cheek.addColorStop(0.0, 'rgba(182, 78, 56, 0.16)');
    cheek.addColorStop(1.0, 'rgba(182, 78, 56, 0)');
    ctx.fillStyle = cheek;
    ctx.beginPath();
    ctx.arc(cx, 286, 32, 0, Math.PI * 2);
    ctx.fill();
  }

  // Facial hair options (matched to turnaround reference sheet)
  if (!hasBandana && facialHair !== 'none') {
    if (facialHair === 'beard' || facialHair === 'stubble') {
      const alpha = facialHair === 'beard' ? 0.42 : 0.22;
      const stGrad = ctx.createRadialGradient(256, 354, 18, 256, 352, 76);
      stGrad.addColorStop(0.0, `rgba(24, 18, 15, ${alpha})`);
      stGrad.addColorStop(0.75, `rgba(24, 18, 15, ${alpha * 0.58})`);
      stGrad.addColorStop(1.0, 'rgba(24, 18, 15, 0)');
      ctx.fillStyle = stGrad;
      ctx.beginPath();
      ctx.ellipse(256, 356, 68, 58, 0, 0, Math.PI * 2);
      ctx.fill();

      // Fine natural stubble texture dots
      ctx.fillStyle = `rgba(20, 15, 12, ${facialHair === 'beard' ? 0.45 : 0.24})`;
      const dotCount = facialHair === 'beard' ? 320 : 180;
      for (let i = 0; i < dotCount; i++) {
        const bx = 202 + ((i * 29) % 108);
        const by = 322 + ((i * 23) % 72);
        const dx = (bx - 256) / 58;
        const dy = (by - 356) / 48;
        if (dx * dx + dy * dy <= 1.05) {
          ctx.fillRect(bx, by, 2.2, 2.6);
        }
      }
      // Subtle trimmed mustache on boss beard
      if (facialHair === 'beard') {
        ctx.fillStyle = 'rgba(22, 16, 14, 0.58)';
        ctx.beginPath();
        ctx.ellipse(256, 326, 20, 7, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (facialHair === 'mustache') {
      // Neat authoritative police officer mustache (middle row of reference!)
      ctx.fillStyle = '#181310';
      ctx.beginPath();
      ctx.moveTo(234, 330);
      ctx.quadraticCurveTo(246, 317, 256, 321);
      ctx.quadraticCurveTo(266, 317, 278, 330);
      ctx.quadraticCurveTo(267, 335, 256, 331);
      ctx.quadraticCurveTo(245, 335, 234, 330);
      ctx.closePath();
      ctx.fill();
      // Subtle jaw shadow
      const jg = ctx.createRadialGradient(256, 362, 10, 256, 362, 52);
      jg.addColorStop(0.0, 'rgba(24, 18, 15, 0.16)');
      jg.addColorStop(1.0, 'rgba(24, 18, 15, 0)');
      ctx.fillStyle = jg;
      ctx.beginPath();
      ctx.ellipse(256, 362, 52, 34, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Subtle eye-socket ambient shading
  for (const ex of [230, 282]) {
    const sg = ctx.createRadialGradient(ex, 248, 6, ex, 248, 28);
    sg.addColorStop(0.0, 'rgba(72, 38, 20, 0.24)');
    sg.addColorStop(1.0, 'rgba(72, 38, 20, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(ex, 248, 28, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crisp natural sculpted eyebrows (equirectangularly balanced)
  ctx.strokeStyle = hairHex;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(212, 226);
  ctx.quadraticCurveTo(228, 215, 244, 224);
  ctx.moveTo(268, 224);
  ctx.quadraticCurveTo(284, 215, 300, 226);
  ctx.stroke();

  // Clear realistic eyes (white sclera, dark brown iris, pupil, lash contour, catchlight)
  // Note: equirectangular sphere compresses vertical relative to horizontal (~2:1 height needed for round iris!)
  const drawEye = (ex: number) => {
    const ey = 250;
    // Upper eyelid crease
    ctx.strokeStyle = 'rgba(58, 28, 14, 0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(ex - 15, ey - 10);
    ctx.quadraticCurveTo(ex, ey - 20, ex + 15, ey - 10);
    ctx.stroke();

    // Crisp white sclera
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(ex, ey, 12.5, 11.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Warm dark brown iris
    ctx.fillStyle = '#331e11';
    ctx.beginPath();
    ctx.ellipse(ex, ey, 5.8, 10.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dark pupil
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.ellipse(ex, ey, 2.9, 5.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Crisp specular eye catchlight
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex + 2.2, ey - 3.6, 1.8, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Upper & lower lash contour
    ctx.strokeStyle = '#18110d';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(ex, ey, 12.8, 11.8, 0, Math.PI * 1.06, Math.PI * 1.94);
    ctx.stroke();
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(ex, ey, 12.5, 11.5, 0, Math.PI * 0.12, Math.PI * 0.88);
    ctx.stroke();
  };
  drawEye(230);
  drawEye(282);

  // Subtle nose bridge highlights & nostril shadows (paired with 3D sculpted nose!)
  ctx.fillStyle = 'rgba(255, 236, 214, 0.22)';
  ctx.fillRect(253, 250, 6, 46);
  ctx.strokeStyle = 'rgba(72, 36, 16, 0.36)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(246, 304);
  ctx.quadraticCurveTo(256, 314, 266, 304);
  ctx.stroke();
  // Soft nostrils
  ctx.fillStyle = 'rgba(54, 24, 12, 0.56)';
  ctx.beginPath();
  ctx.ellipse(249, 305, 3.6, 4.4, 0, 0, Math.PI * 2);
  ctx.ellipse(263, 305, 3.6, 4.4, 0, 0, Math.PI * 2);
  ctx.fill();

  if (hasBandana) {
    // Rival syndicate dark crimson lower-face bandana with crisp weave folds
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.moveTo(154, 296);
    ctx.quadraticCurveTo(256, 316, 358, 296);
    ctx.lineTo(358, 456);
    ctx.lineTo(154, 456);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.28)';
    ctx.lineWidth = 3;
    for (let x = 188; x <= 324; x += 34) {
      ctx.beginPath();
      ctx.moveTo(x, 322);
      ctx.lineTo(x + 17, 348);
      ctx.lineTo(x, 374);
      ctx.lineTo(x - 17, 348);
      ctx.closePath();
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(20, 6, 6, 0.42)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(174, 336);
    ctx.quadraticCurveTo(256, 358, 338, 336);
    ctx.moveTo(182, 376);
    ctx.quadraticCurveTo(256, 398, 330, 376);
    ctx.stroke();
  } else {
    // Natural sculpted lips with subtle cupid's bow & parting shadow
    ctx.fillStyle = 'rgba(148, 72, 62, 0.62)';
    ctx.beginPath();
    ctx.ellipse(256, 345, 22, 10.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(68, 28, 22, 0.72)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(234, 344);
    ctx.quadraticCurveTo(256, 351, 278, 344);
    ctx.stroke();
    // Soft lower-lip highlight
    ctx.fillStyle = 'rgba(255, 220, 208, 0.22)';
    ctx.beginPath();
    ctx.ellipse(256, 350, 11, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  faceTexCache.set(key, tex);
  return tex;
}

function makeClothingTexture(
  baseHex: string,
  role: CharacterRole,
  accentHex: string,
  outfitStyle: CivilianOutfitStyle = 'shirt',
  plaidHex?: string
): THREE.CanvasTexture {
  const key = `v2_${role}_${baseHex}_${accentHex}_${outfitStyle}_${plaidHex ?? 'none'}`;
  const cached = clothTexCache.get(key);
  if (cached) return cached;

  // Crisp 512x512 map wrapped on torso LatheGeometry rotated y = Math.PI:
  // u = 0.5 (x=256) sits strictly on FRONT (+Z)!
  // u = 0.35..0.49 sits on screen-LEFT (wearer's RIGHT chest).
  // u = 0.51..0.65 sits on screen-RIGHT (wearer's LEFT chest).
  // u = 0.0 / 1.0 (x=0..110 and x=402..512) sits strictly on BACK (-Z)!
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle woven fabric / plaid pattern
  if (plaidHex && role === 'civilian' && outfitStyle === 'shirt') {
    ctx.strokeStyle = plaidHex;
    ctx.lineWidth = 4;
    for (let x = 0; x < 512; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y < 512; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    for (let i = 14; i < 512; i += 28) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    for (let y = 0; y < 512; y += 6) {
      ctx.fillRect(0, y, 512, 1.5);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.04)';
    for (let x = 0; x < 512; x += 8) {
      ctx.fillRect(x, 0, 1.5, 512);
    }
  }

  // Subtle vertical ambient shading
  const shadeGrad = ctx.createLinearGradient(0, 0, 0, 512);
  shadeGrad.addColorStop(0.0, 'rgba(0,0,0,0.18)');
  shadeGrad.addColorStop(0.26, 'rgba(255,255,255,0.08)');
  shadeGrad.addColorStop(0.75, 'rgba(0,0,0,0.05)');
  shadeGrad.addColorStop(1.0, 'rgba(0,0,0,0.24)');
  ctx.fillStyle = shadeGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Soft waist creases
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 4;
  for (const cy of [336, 376, 418]) {
    ctx.beginPath();
    ctx.moveTo(64, cy);
    ctx.quadraticCurveTo(256, cy + 12, 448, cy - 4);
    ctx.stroke();
  }

  if (role === 'player') {
    // TOP ROW TURNAROUND: Open dark brown leather jacket over olive-brown collared inner shirt
    // Smooth dark brown leather back yoke seam (on x=0..96 and x=416..512)
    ctx.strokeStyle = 'rgba(24, 14, 10, 0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 138);
    ctx.lineTo(120, 138);
    ctx.moveTo(392, 138);
    ctx.lineTo(512, 138);
    ctx.stroke();

    // Subtle leather grain speckles
    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,230,200,0.04)' : 'rgba(18,10,6,0.08)';
      ctx.fillRect((i * 59) % 512, (i * 83) % 512, 6, 4);
    }

    // Open jacket center showing OLIVE-BROWN collared inner shirt (strictly on FRONT x=256!)
    ctx.fillStyle = '#5a5238';
    ctx.fillRect(216, 0, 80, 512);
    // Inner shirt V-neck open skin triangle
    ctx.fillStyle = '#c88f5d';
    ctx.beginPath();
    ctx.moveTo(234, 0);
    ctx.lineTo(278, 0);
    ctx.lineTo(256, 86);
    ctx.closePath();
    ctx.fill();
    // Inner shirt button placket
    ctx.fillStyle = '#47402b';
    ctx.fillRect(249, 80, 14, 432);
    ctx.fillStyle = '#b9ad84';
    for (let by = 112; by < 460; by += 56) {
      ctx.beginPath();
      ctx.arc(256, by, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Jacket front open lapels & zipper tracks
    ctx.fillStyle = '#332219';
    ctx.fillRect(202, 0, 16, 512);
    ctx.fillRect(294, 0, 16, 512);
    ctx.strokeStyle = '#9ca3af';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(216, 0);
    ctx.lineTo(216, 512);
    ctx.moveTo(296, 0);
    ctx.lineTo(296, 512);
    ctx.stroke();

    // Distressed leather chest pockets with flap seam
    ctx.strokeStyle = 'rgba(20, 12, 8, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(148, 178, 44, 64);
    ctx.strokeRect(320, 178, 44, 64);
    ctx.fillStyle = '#3a281d';
    ctx.fillRect(148, 178, 44, 16);
    ctx.fillRect(320, 178, 44, 16);
  } else if (role === 'police') {
    // MIDDLE ROW TURNAROUND: Navy-slate blue collared uniform shirt under dark tactical vest!
    // Front shirt button placket (above vest)
    ctx.fillStyle = '#253954';
    ctx.fillRect(246, 0, 20, 118);
    ctx.fillStyle = '#e2e8f0';
    for (const by of [28, 62, 94]) {
      ctx.beginPath();
      ctx.arc(256, by, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // FRONT tactical vest carrier (centered strictly at x=256)
    ctx.fillStyle = '#1b232e';
    drawRoundedRect(ctx, 164, 96, 184, 344, 16);
    ctx.fill();
    ctx.strokeStyle = '#2c3849';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Shoulder vest straps wrapping front-to-back
    ctx.fillStyle = '#131a24';
    ctx.fillRect(184, 0, 32, 118);
    ctx.fillRect(296, 0, 32, 118);

    // Subtle FRONT MOLLE webbing + center zip
    ctx.fillStyle = '#283445';
    for (let wy = 196; wy <= 340; wy += 32) {
      ctx.fillRect(174, wy, 164, 14);
    }
    // Nameplate on screen-LEFT (wearer's RIGHT chest, x=178..244)
    ctx.fillStyle = '#090f18';
    ctx.fillRect(178, 134, 68, 28);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.strokeRect(178, 134, 68, 28);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('POLICE', 212, 153);

    // Gold shield badge on screen-RIGHT (wearer's LEFT chest, x=286)
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(294, 122);
    ctx.lineTo(316, 130);
    ctx.lineTo(312, 156);
    ctx.lineTo(294, 172);
    ctx.lineTo(276, 156);
    ctx.lineTo(272, 130);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Dark front utility pouches (visually distinct from flatter back vest!)
    ctx.fillStyle = '#101620';
    drawRoundedRect(ctx, 174, 290, 48, 86, 8);
    ctx.fill();
    drawRoundedRect(ctx, 232, 290, 48, 86, 8);
    ctx.fill();
    drawRoundedRect(ctx, 290, 290, 48, 86, 8);
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.strokeRect(178, 304, 40, 24);
    ctx.strokeRect(236, 304, 40, 24);
    ctx.strokeRect(294, 304, 40, 24);

    // Flatter BACK tactical MOLLE panel (strictly on BACK u=0/1 edges!)
    ctx.fillStyle = '#1b232e';
    ctx.fillRect(0, 102, 92, 336);
    ctx.fillRect(420, 102, 92, 336);
    ctx.fillStyle = '#283445';
    for (let wy = 160; wy <= 380; wy += 36) {
      ctx.fillRect(0, wy, 86, 14);
      ctx.fillRect(426, wy, 86, 14);
    }
  } else if (role === 'rival') {
    // Open crimson/charcoal rival street jacket over contrasting dark inner tee
    ctx.fillStyle = '#1e2024';
    ctx.fillRect(218, 0, 76, 512);
    // Open skin V-neck
    ctx.fillStyle = '#c0824f';
    ctx.beginPath();
    ctx.moveTo(234, 0);
    ctx.lineTo(278, 0);
    ctx.lineTo(256, 72);
    ctx.closePath();
    ctx.fill();
    // Jacket lapels & metallic zip tracks
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(218, 0);
    ctx.lineTo(218, 512);
    ctx.moveTo(294, 0);
    ctx.lineTo(294, 512);
    ctx.stroke();
    // Bold racing stripe on back yoke / shoulders
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 140, 130, 36);
    ctx.fillRect(382, 140, 130, 36);
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 4;
    ctx.strokeRect(156, 290, 40, 62);
    ctx.strokeRect(316, 290, 40, 62);
  } else if (outfitStyle === 'panjabi') {
    // Embroidered Bangladeshi Panjabi front placket & mandarin collar band (clean plain back!)
    ctx.fillStyle = accentHex;
    ctx.fillRect(238, 0, 36, 210);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.strokeRect(242, 6, 28, 198);
    ctx.fillStyle = '#f8fafc';
    for (const by of [44, 84, 124, 164]) {
      ctx.beginPath();
      ctx.arc(256, by, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (outfitStyle === 'polo') {
    // Sporty polo placket & chest stripe (plain back)
    ctx.fillStyle = accentHex;
    ctx.fillRect(240, 0, 32, 146);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(140, 178, 232, 22);
    ctx.fillStyle = '#f8fafc';
    for (const by of [48, 92]) {
      ctx.beginPath();
      ctx.arc(256, by, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // BOTTOM ROW TURNAROUND: Casual collared button-up shirt with front placket & chest pocket vs clean back yoke
    ctx.fillStyle = accentHex;
    ctx.fillRect(244, 0, 24, 512);
    // Crisp front chest pocket on wearer's LEFT chest
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(288, 152, 54, 62);
    ctx.strokeStyle = 'rgba(255,255,255,0.26)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(288, 152, 54, 62);
    // Open collar skin notch
    ctx.fillStyle = '#c88f5d';
    ctx.beginPath();
    ctx.moveTo(234, 0);
    ctx.lineTo(278, 0);
    ctx.lineTo(256, 54);
    ctx.closePath();
    ctx.fill();
    // Crisp buttons along front placket
    ctx.fillStyle = '#f1f5f9';
    for (let by = 78; by < 460; by += 58) {
      ctx.beginPath();
      ctx.arc(256, by, 4.0, 0, Math.PI * 2);
      ctx.fill();
    }
    // Subtle back yoke seam (clean back!)
    ctx.strokeStyle = 'rgba(0,0,0,0.2)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 118);
    ctx.lineTo(96, 118);
    ctx.moveTo(416, 118);
    ctx.lineTo(512, 118);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  clothTexCache.set(key, tex);
  return tex;
}

function makePantsOrLungiTexture(
  baseHex: string,
  plaidHex?: string
): THREE.CanvasTexture {
  const key = `${baseHex}_${plaidHex ?? 'plain'}`;
  const cached = pantsTexCache.get(key);
  if (cached) return cached;

  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  if (plaidHex) {
    // Classic South Asian checkered cotton lungi pattern
    ctx.fillStyle = plaidHex;
    for (let y = 0; y < 256; y += 32) {
      ctx.fillRect(0, y, 256, 12);
    }
    for (let x = 0; x < 256; x += 32) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.36)';
      ctx.fillRect(x, 0, 10, 256);
    }
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 2;
    for (let i = 16; i < 256; i += 32) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(256, i);
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();
    }
  } else {
    // Denim/twill grain & vertical trouser crease
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    for (let x = 0; x < 256; x += 4) {
      ctx.fillRect(x, 0, 1.5, 256);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(62, 0, 6, 256);
    ctx.fillRect(190, 0, 6, 256);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  pantsTexCache.set(key, tex);
  return tex;
}

function makeTorsoGeometry(): THREE.LatheGeometry {
  // Smooth anatomically contoured torso: waist -> ribcage -> chest -> broad shoulders -> neck base
  const pts = [
    new THREE.Vector2(0.01, -0.02),
    new THREE.Vector2(0.19, 0.02),
    new THREE.Vector2(0.195, 0.16), // slim natural waist
    new THREE.Vector2(0.225, 0.34), // ribcage flare
    new THREE.Vector2(0.255, 0.46), // chest fullness
    new THREE.Vector2(0.275, 0.56), // broad shoulders
    new THREE.Vector2(0.19, 0.63),
    new THREE.Vector2(0.095, 0.665),
    new THREE.Vector2(0.01, 0.68)
  ];
  const geo = new THREE.LatheGeometry(pts, 18);
  geo.scale(1.1, 1.0, 0.72);
  geo.computeVertexNormals();
  return geo;
}

function makeLimbLathe(topR: number, midR: number, botR: number, length: number): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.01, -length),
    new THREE.Vector2(botR, -length + 0.035),
    new THREE.Vector2(botR * 1.04, -length * 0.72),
    new THREE.Vector2(midR, -length * 0.42),
    new THREE.Vector2(topR, -0.03),
    new THREE.Vector2(0.01, 0.01)
  ];
  const geo = new THREE.LatheGeometry(pts, 14);
  geo.computeVertexNormals();
  return geo;
}

function makeLungiSkirtGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.21, 0.02),
    new THREE.Vector2(0.225, -0.14),
    new THREE.Vector2(0.235, -0.34),
    new THREE.Vector2(0.245, -0.58),
    new THREE.Vector2(0.25, -0.68)
  ];
  const geo = new THREE.LatheGeometry(pts, 18);
  geo.scale(1.06, 1.0, 0.86);
  geo.computeVertexNormals();
  return geo;
}

function makePanjabiSkirtGeometry(): THREE.LatheGeometry {
  const pts = [
    new THREE.Vector2(0.20, 0.08),
    new THREE.Vector2(0.225, -0.06),
    new THREE.Vector2(0.24, -0.22),
    new THREE.Vector2(0.25, -0.36)
  ];
  const geo = new THREE.LatheGeometry(pts, 16);
  geo.scale(1.08, 1.0, 0.78);
  geo.computeVertexNormals();
  return geo;
}

// Shared sculpted geometries
const SHARED_TORSO_GEO = makeTorsoGeometry();
const SHARED_UPPER_ARM_GEO = makeLimbLathe(0.092, 0.082, 0.069, 0.31);
const SHARED_FOREARM_GEO = makeLimbLathe(0.071, 0.064, 0.049, 0.27);
const SHARED_THIGH_GEO = makeLimbLathe(0.122, 0.11, 0.086, 0.41);
const SHARED_CALF_GEO = makeLimbLathe(0.088, 0.086, 0.058, 0.38);
const SHARED_LUNGI_GEO = makeLungiSkirtGeometry();
const SHARED_PANJABI_SKIRT_GEO = makePanjabiSkirtGeometry();

function buildWeaponRig(metalMat: THREE.MeshStandardMaterial, darkPolymer: THREE.MeshStandardMaterial, woodMat: THREE.MeshStandardMaterial) {
  const gunMesh = new THREE.Group();
  // Local orientation: weapon points along +Z when arm hangs straight down? No — gunMesh sits at hand end
  // inside rightElbowPivot, rotated so grip sits in hand and barrel points forward (+Z in local forearm space when forearm aims forward).

  const pistolGroup = new THREE.Group();
  const pSlide = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.062, 0.24), metalMat);
  pSlide.position.set(0, 0.032, 0.08);
  pistolGroup.add(pSlide);
  const pGrip = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.09, 6, 8), darkPolymer);
  pGrip.rotation.x = 0.26;
  pGrip.position.set(0, -0.04, -0.01);
  pistolGroup.add(pGrip);
  const pBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.08, 8), metalMat);
  pBarrel.rotation.x = Math.PI / 2;
  pBarrel.position.set(0, 0.04, 0.21);
  pistolGroup.add(pBarrel);
  gunMesh.add(pistolGroup);

  const smgGroup = new THREE.Group();
  const sBody = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.095, 0.36), darkPolymer);
  sBody.position.set(0, 0.035, 0.14);
  smgGroup.add(sBody);
  const sBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.2, 8), metalMat);
  sBarrel.rotation.x = Math.PI / 2;
  sBarrel.position.set(0, 0.048, 0.38);
  smgGroup.add(sBarrel);
  const sMag = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.16, 0.05), metalMat);
  sMag.rotation.x = -0.18;
  sMag.position.set(0, -0.06, 0.15);
  smgGroup.add(sMag);
  const sFore = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.095, 8), darkPolymer);
  sFore.position.set(0, -0.04, 0.27);
  smgGroup.add(sFore);
  const sGrip = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.095, 6, 8), darkPolymer);
  sGrip.rotation.x = 0.28;
  sGrip.position.set(0, -0.04, 0.0);
  smgGroup.add(sGrip);
  const sOptic = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.035, 0.075), metalMat);
  sOptic.position.set(0, 0.1, 0.12);
  smgGroup.add(sOptic);
  gunMesh.add(smgGroup);

  const shotgunGroup = new THREE.Group();
  const shReceiver = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.088, 0.3), metalMat);
  shReceiver.position.set(0, 0.03, 0.1);
  shotgunGroup.add(shReceiver);
  const shBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.56, 10), metalMat);
  shBarrel.rotation.x = Math.PI / 2;
  shBarrel.position.set(0, 0.055, 0.44);
  shotgunGroup.add(shBarrel);
  const shTube = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.42, 8), metalMat);
  shTube.rotation.x = Math.PI / 2;
  shTube.position.set(0, 0.02, 0.37);
  shotgunGroup.add(shTube);
  const shPump = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.03, 0.18, 10), woodMat);
  shPump.rotation.x = Math.PI / 2;
  shPump.position.set(0, 0.015, 0.34);
  shotgunGroup.add(shPump);
  const shStock = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 0.28), woodMat);
  shStock.rotation.x = 0.16;
  shStock.position.set(0, 0.0, -0.14);
  shotgunGroup.add(shStock);
  gunMesh.add(shotgunGroup);

  const arGroup = new THREE.Group();
  const aReceiver = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.092, 0.36), metalMat);
  aReceiver.position.set(0, 0.038, 0.12);
  arGroup.add(aReceiver);
  const aHandguard = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.28, 10), darkPolymer);
  aHandguard.rotation.x = Math.PI / 2;
  aHandguard.position.set(0, 0.044, 0.42);
  arGroup.add(aHandguard);
  const aBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.22, 8), metalMat);
  aBarrel.rotation.x = Math.PI / 2;
  aBarrel.position.set(0, 0.044, 0.63);
  arGroup.add(aBarrel);
  const aMag = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.165, 0.062), metalMat);
  aMag.rotation.x = 0.22;
  aMag.position.set(0, -0.07, 0.18);
  arGroup.add(aMag);
  const aStock = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.1, 0.24), darkPolymer);
  aStock.position.set(0, 0.02, -0.18);
  arGroup.add(aStock);
  const aGrip = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.095, 6, 8), darkPolymer);
  aGrip.rotation.x = 0.28;
  aGrip.position.set(0, -0.04, 0.0);
  arGroup.add(aGrip);
  const aFore = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.07, 6, 8), darkPolymer);
  aFore.position.set(0, -0.02, 0.37);
  arGroup.add(aFore);
  const aSight = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.042, 0.11), metalMat);
  aSight.position.set(0, 0.105, 0.13);
  arGroup.add(aSight);
  gunMesh.add(arGroup);

  const models: Record<WeaponId, THREE.Group> = {
    fist: pistolGroup,
    pistol: pistolGroup,
    smg: smgGroup,
    shotgun: shotgunGroup,
    ar: arGroup,
    grenade: pistolGroup
  };

  const muzzleOffsets: Record<WeaponId, number> = {
    fist: 0.24,
    pistol: 0.28,
    smg: 0.51,
    shotgun: 0.75,
    ar: 0.76,
    grenade: 0.28
  };

  // Multi-petal star muzzle flash
  const muzzleFlash = new THREE.Mesh(
    new THREE.ConeGeometry(0.11, 0.32, 6),
    new THREE.MeshBasicMaterial({
      color: '#fef08a',
      transparent: true,
      opacity: 0.94,
      depthWrite: false
    })
  );
  muzzleFlash.rotation.x = Math.PI / 2;
  muzzleFlash.position.set(0, 0.042, 0.28);
  const flashHalo = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 8, 8),
    new THREE.MeshBasicMaterial({
      color: '#fb923c',
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    })
  );
  flashHalo.position.set(0, -0.08, 0);
  muzzleFlash.add(flashHalo);
  muzzleFlash.visible = false;
  gunMesh.add(muzzleFlash);

  const setActiveWeapon = (id: WeaponId) => {
    pistolGroup.visible = id === 'pistol' || id === 'grenade';
    smgGroup.visible = id === 'smg';
    shotgunGroup.visible = id === 'shotgun';
    arGroup.visible = id === 'ar';
    muzzleFlash.position.z = muzzleOffsets[id] ?? 0.28;
  };
  setActiveWeapon('pistol');

  return { gunMesh, muzzleFlash, setActiveWeapon, models };
}

export function createCharacter(role: CharacterRole, variantIndex = 0): ArticulatedCharacter {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.position.y = 0.90;
  root.add(body);

  // Upper body pivot at waist for athletic sprint lean, hip-shoulder twist, and aim stance
  const upperBody = new THREE.Group();
  upperBody.position.y = 0.04;
  body.add(upperBody);

  let shirtColor = '#473327';
  let accentColor = '#5a5238';
  let pantsColor = '#283952';
  let skinColor = '#c88f5c';
  let hairColor = '#161210';
  let capColor: string | null = null;
  let hasBandana = false;
  let facialHair: FacialHairStyle = 'stubble';
  let outfitStyle: CivilianOutfitStyle = 'shirt';
  let plaidColor: string | undefined;
  let footwear: 'boot' | 'sneaker' | 'sandal' = 'boot';
  let defaultWeapon: WeaponId = 'pistol';

  if (role === 'player') {
    // Top row turnaround: Open dark brown leather jacket, olive-brown inner shirt, NO sunglasses!
    shirtColor = '#4a3529';
    accentColor = '#5a5238';
    pantsColor = '#293c56';
    skinColor = '#cc915e';
    hairColor = '#14100e';
    facialHair = 'beard';
    footwear = 'boot';
    defaultWeapon = 'pistol';
  } else if (role === 'police') {
    // Middle row turnaround: Navy-slate blue uniform shirt, dark tactical vest, mustache, peaked cap
    shirtColor = '#3a5577';
    accentColor = '#1b232e';
    pantsColor = '#162235';
    skinColor = '#be824f';
    hairColor = '#12100f';
    capColor = '#162336';
    facialHair = variantIndex % 2 === 0 ? 'mustache' : 'stubble';
    footwear = 'boot';
    defaultWeapon = variantIndex % 3 === 0 ? 'smg' : 'pistol';
  } else if (role === 'rival') {
    // Distinct dark crimson/charcoal open jackets with clear faces (half wear crimson bandana)
    shirtColor = variantIndex % 2 === 0 ? '#7c1f24' : '#262930';
    accentColor = variantIndex % 2 === 0 ? '#1f2937' : '#991b1b';
    pantsColor = '#20242c';
    skinColor = '#c0824f';
    hairColor = '#141110';
    hasBandana = variantIndex % 2 === 1;
    facialHair = hasBandana ? 'none' : 'stubble';
    footwear = 'boot';
    defaultWeapon = variantIndex % 3 === 0 ? 'shotgun' : variantIndex % 3 === 1 ? 'ar' : 'smg';
  } else {
    const p = CIVILIAN_PALETTES[variantIndex % CIVILIAN_PALETTES.length];
    shirtColor = p.shirt;
    accentColor = p.accent;
    pantsColor = p.pants;
    skinColor = p.skin;
    hairColor = p.hair;
    capColor = p.hat;
    outfitStyle = p.outfit;
    plaidColor = p.plaidColor;
    footwear = p.footwear;
    facialHair = variantIndex % 3 === 0 ? 'stubble' : variantIndex % 3 === 1 ? 'none' : 'mustache';
  }

  const bumpTex = getFabricBumpTexture();
  const shirtMat = new THREE.MeshStandardMaterial({
    map: makeClothingTexture(shirtColor, role, accentColor, outfitStyle, plaidColor),
    bumpMap: bumpTex,
    bumpScale: 0.016,
    roughness: role === 'player' ? 0.56 : 0.78,
    metalness: role === 'player' ? 0.12 : 0.04
  });
  const sleeveMat = new THREE.MeshStandardMaterial({
    color: shirtColor,
    bumpMap: bumpTex,
    bumpScale: 0.012,
    roughness: role === 'player' ? 0.58 : 0.8,
    metalness: role === 'player' ? 0.1 : 0.03
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    map: makePantsOrLungiTexture(pantsColor, outfitStyle === 'lungi' ? plaidColor : undefined),
    bumpMap: bumpTex,
    bumpScale: 0.015,
    roughness: 0.84,
    metalness: 0.03
  });
  const skinMat = new THREE.MeshStandardMaterial({
    map: makeSkinTexture(skinColor),
    roughness: 0.62,
    metalness: 0.02
  });
  const faceMat = new THREE.MeshStandardMaterial({
    map: makeFaceTexture(skinColor, hairColor, facialHair, hasBandana),
    roughness: 0.56,
    metalness: 0.02
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: hairColor,
    roughness: 0.74
  });
  const shoeMat = new THREE.MeshStandardMaterial({
    color:
      role === 'player'
        ? '#3b281e'
        : footwear === 'sneaker'
        ? '#3c4149'
        : footwear === 'sandal'
        ? '#6b4226'
        : '#14171e',
    roughness: footwear === 'boot' ? 0.44 : 0.68,
    metalness: footwear === 'boot' ? 0.16 : 0.04
  });
  const soleMat = new THREE.MeshStandardMaterial({
    color: footwear === 'sneaker' ? '#cbd5e1' : '#262930',
    roughness: 0.82
  });

  // Sculpted Torso attached to upperBody.
  // CRITICAL: Rotate LatheGeometry by Math.PI so texture center u=0.5 faces STRICTLY +Z (FRONT)!
  const torso = new THREE.Mesh(SHARED_TORSO_GEO, shirtMat);
  torso.rotation.y = Math.PI;
  torso.castShadow = true;
  torso.receiveShadow = true;
  upperBody.add(torso);

  // Sculpted folded shirt collar
  if (role === 'police' || role === 'player' || outfitStyle !== 'polo') {
    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(0.11, 0.028, 8, 16),
      role === 'player' ? new THREE.MeshStandardMaterial({ color: '#1a1a1c', roughness: 0.55 }) : sleeveMat
    );
    collar.rotation.x = Math.PI * 0.48;
    collar.position.set(0, 0.655, 0.0);
    upperBody.add(collar);
  }

  // Pelvis anchored to body root
  const pelvis = new THREE.Mesh(new THREE.SphereGeometry(0.205, 16, 12), pantsMat);
  pelvis.scale.set(1.06, 0.74, 0.78);
  pelvis.position.y = -0.04;
  pelvis.castShadow = true;
  body.add(pelvis);

  // Optional draped Panjabi tunic skirt or Lungi wrap
  if (role === 'civilian' && outfitStyle === 'panjabi') {
    const skirt = new THREE.Mesh(SHARED_PANJABI_SKIRT_GEO, shirtMat);
    skirt.position.y = -0.02;
    skirt.castShadow = true;
    body.add(skirt);
  } else if (role === 'civilian' && outfitStyle === 'lungi') {
    const lungi = new THREE.Mesh(SHARED_LUNGI_GEO, pantsMat);
    lungi.position.y = -0.01;
    lungi.castShadow = true;
    body.add(lungi);
  }

  // Sculpted leather/duty belt & buckle
  const belt = new THREE.Mesh(
    new THREE.TorusGeometry(0.2, 0.03, 8, 18),
    new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.42 })
  );
  belt.rotation.x = Math.PI / 2;
  belt.scale.set(1.08, 0.8, 1);
  belt.position.y = 0.035;
  body.add(belt);

  const buckle = new THREE.Mesh(
    new THREE.BoxGeometry(0.068, 0.042, 0.024),
    new THREE.MeshStandardMaterial({ color: '#facc15', metalness: 0.82, roughness: 0.25 })
  );
  buckle.position.set(0, 0.035, 0.172);
  body.add(buckle);

  // Role-specific sculpted accessories (ALL aligned strictly with +Z forward!)
  if (role === 'player') {
    // Thin gold chain resting neatly at open olive inner shirt collar
    const chain = new THREE.Mesh(
      new THREE.TorusGeometry(0.088, 0.009, 8, 18),
      new THREE.MeshStandardMaterial({ color: '#eab308', metalness: 0.92, roughness: 0.18 })
    );
    chain.rotation.x = 0.48;
    chain.position.set(0, 0.59, 0.105);
    upperBody.add(chain);

    const holster = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.042, 0.13, 6, 10),
      new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.45 })
    );
    holster.position.set(0.235, -0.09, 0.03);
    body.add(holster);
  } else if (role === 'police') {
    // Duty utility belt pouches + holster + distinct 3D FRONT tactical vest pouches
    const pouchMat = new THREE.MeshStandardMaterial({ color: '#0f1621', roughness: 0.52 });
    const holster = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.14, 6, 10), pouchMat);
    holster.position.set(0.235, -0.08, 0.02);
    body.add(holster);
    for (const [px, pz] of [[-0.22, 0.04], [-0.14, -0.14], [0.14, -0.14]]) {
      const pouch = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.06, 5, 8), pouchMat);
      pouch.position.set(px, 0.02, pz);
      body.add(pouch);
    }
    // Raised 3D front magazine pouches on vest (+Z) so front vs flatter back is unmistakable
    for (const fx of [-0.09, 0, 0.09]) {
      const magPouch = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.105, 0.042), pouchMat);
      magPouch.position.set(fx, 0.25, 0.2);
      upperBody.add(magPouch);
    }
    // 3D Shoulder epaulets
    const epauletMat = new THREE.MeshStandardMaterial({ color: '#122138', roughness: 0.5 });
    for (const side of [-1, 1]) {
      const ep = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.08, 5, 8), epauletMat);
      ep.rotation.z = Math.PI / 2 - side * 0.22;
      ep.position.set(side * 0.215, 0.625, 0);
      upperBody.add(ep);
    }
    // Shoulder radio antenna
    const ant = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.012, 0.15, 6),
      new THREE.MeshStandardMaterial({ color: '#0b1120', roughness: 0.4 })
    );
    ant.position.set(-0.15, 0.66, 0.09);
    upperBody.add(ant);
    // Raised metallic chest badge on wearer's LEFT chest (+X, +Z)
    const badge = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.026, 0.018, 6),
      new THREE.MeshStandardMaterial({ color: '#facc15', metalness: 0.85, roughness: 0.2 })
    );
    badge.rotation.x = Math.PI / 2;
    badge.position.set(0.11, 0.45, 0.195);
    upperBody.add(badge);
  } else if (role === 'rival') {
    const scarf = new THREE.Mesh(
      new THREE.TorusGeometry(0.125, 0.044, 8, 16),
      new THREE.MeshStandardMaterial({ color: hasBandana ? '#7f1d1d' : '#b91c1c', roughness: 0.78 })
    );
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 0.625;
    upperBody.add(scarf);
  }

  // Sculpted Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.086, 0.16, 12), skinMat);
  neck.position.y = 0.69;
  upperBody.add(neck);

  // Sculpted Anatomically Proportioned Head Group (+Z = FRONT, -Z = BACK)
  const head = new THREE.Group();
  head.position.y = 0.875;
  upperBody.add(head);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 20), faceMat);
  cranium.scale.set(0.90, 1.07, 0.96);
  cranium.rotation.y = -Math.PI / 2; // Empirically verified: u=0.5 (x=256) strictly faces +Z FRONT!
  cranium.castShadow = true;
  head.add(cranium);

  // Tapered chin / jaw depth
  const jaw = new THREE.Mesh(
    new THREE.SphereGeometry(0.115, 14, 12),
    hasBandana ? new THREE.MeshStandardMaterial({ color: '#7f1d1d', roughness: 0.82 }) : skinMat
  );
  jaw.scale.set(0.92, 0.86, 0.96);
  jaw.position.set(0, -0.098, 0.058);
  head.add(jaw);

  // Gentle 3D brow ridge protruding slightly above eye sockets
  const browRidge = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.135, 5, 8), skinMat);
  browRidge.rotation.z = Math.PI / 2;
  browRidge.scale.set(0.75, 1.0, 0.85);
  browRidge.position.set(0, 0.048, 0.156);
  head.add(browRidge);

  // Distinct 3D sculpted nose bridge & rounded tip (clearly visible in side profile & Drone angle!)
  const noseBridge = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.058, 0.046), skinMat);
  noseBridge.rotation.x = -0.22;
  noseBridge.position.set(0, -0.002, 0.172);
  head.add(noseBridge);
  const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), skinMat);
  noseTip.scale.set(1.02, 0.78, 1.18);
  noseTip.position.set(0, -0.032, 0.194);
  head.add(noseTip);

  // Sculpted left/right ears slightly angled back
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), skinMat);
    ear.scale.set(0.45, 1.08, 0.72);
    ear.position.set(side * 0.164, -0.006, -0.015);
    head.add(ear);
  }

  // Sculpted natural dark hair: crown + fuller rounded nape hair in back (-Z)!
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.189, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hairCap.scale.set(0.92, 1.05, 1.0);
  hairCap.position.set(0, 0.024, -0.022);
  head.add(hairCap);

  const napeHair = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 10), hairMat);
  napeHair.scale.set(1.02, 0.92, 0.78);
  napeHair.position.set(0, -0.028, -0.088);
  head.add(napeHair);

  if (!capColor) {
    // Swept natural hair wave tucked ABOVE forehead so hairline & full face remain unmistakably clear
    const wave = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.145, 6, 10), hairMat);
    wave.rotation.z = Math.PI * 0.45;
    wave.rotation.y = 0.22;
    wave.position.set(0.015, 0.168, 0.068);
    head.add(wave);
    const sideSweep = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.095, 5, 8), hairMat);
    sideSweep.rotation.z = Math.PI * 0.36;
    sideSweep.position.set(-0.078, 0.148, 0.056);
    head.add(sideSweep);
  }

  if (capColor) {
    const capMat = new THREE.MeshStandardMaterial({
      color: capColor,
      roughness: 0.46,
      metalness: role === 'police' ? 0.16 : 0.05
    });
    if (role === 'police') {
      // Authentic peaked police service cap with prominent curved glossy visor protruding forward (+Z!)
      const capCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.224, 0.184, 0.098, 22), capMat);
      capCrown.scale.set(0.96, 1, 1.08);
      capCrown.position.set(0, 0.172, -0.005);
      head.add(capCrown);

      const capRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.184, 0.02, 8, 22),
        new THREE.MeshStandardMaterial({ color: '#090b10', roughness: 0.34 })
      );
      capRim.rotation.x = Math.PI / 2;
      capRim.scale.set(0.96, 1.04, 1);
      capRim.position.set(0, 0.128, 0);
      head.add(capRim);

      // Glossy curved dark visor seated snugly against cap band above eyebrows (DoubleSide!)
      const visor = new THREE.Mesh(
        new THREE.SphereGeometry(0.174, 18, 10, 0, Math.PI, 0, Math.PI * 0.34),
        new THREE.MeshStandardMaterial({
          color: '#070a10',
          roughness: 0.2,
          metalness: 0.28,
          side: THREE.DoubleSide
        })
      );
      visor.rotation.x = Math.PI * 0.5;
      visor.scale.set(1.06, 1.25, 0.28);
      visor.position.set(0, 0.132, 0.055);
      head.add(visor);

      const emblem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.033, 0.026, 0.018, 8),
        new THREE.MeshStandardMaterial({ color: '#facc15', metalness: 0.88, roughness: 0.2 })
      );
      emblem.rotation.x = Math.PI / 2;
      emblem.position.set(0, 0.186, 0.205);
      head.add(emblem);
    } else {
      // Casual civilian cap or prayer tupi
      const capTop = new THREE.Mesh(
        new THREE.SphereGeometry(0.195, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.48),
        capMat
      );
      capTop.scale.set(0.95, 0.92, 1.02);
      capTop.position.set(0, 0.055, 0);
      head.add(capTop);

      if (outfitStyle !== 'panjabi') {
        const visor = new THREE.Mesh(
          new THREE.SphereGeometry(0.16, 14, 8, 0, Math.PI, 0, Math.PI * 0.32),
          new THREE.MeshStandardMaterial({ color: capColor, roughness: 0.55, side: THREE.DoubleSide })
        );
        visor.rotation.x = Math.PI * 0.5;
        visor.scale.set(1.04, 1.18, 0.28);
        visor.position.set(0, 0.104, 0.058);
        head.add(visor);
      }
    }
  }

  // Sculpted Two-Segment Articulated Arms (shoulder -> upper arm -> ELBOW PIVOT -> forearm -> hand)
  const buildArm = (side: -1 | 1) => {
    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.set(side * 0.292, 0.555, 0);

    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.094, 12, 10), sleeveMat);
    shoulder.castShadow = true;
    shoulderPivot.add(shoulder);

    const upper = new THREE.Mesh(SHARED_UPPER_ARM_GEO, sleeveMat);
    upper.castShadow = true;
    shoulderPivot.add(upper);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.set(0, -0.305, 0);

    const forearmUsesSkin = role === 'civilian' && outfitStyle !== 'panjabi';
    const elbowCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 10, 8),
      forearmUsesSkin ? skinMat : sleeveMat
    );
    elbowPivot.add(elbowCap);

    const forearm = new THREE.Mesh(
      SHARED_FOREARM_GEO,
      forearmUsesSkin ? skinMat : sleeveMat
    );
    forearm.castShadow = true;
    elbowPivot.add(forearm);

    // Rolled cuff or jacket wrist rim
    const cuff = new THREE.Mesh(
      new THREE.TorusGeometry(0.052, 0.012, 6, 12),
      forearmUsesSkin ? skinMat : sleeveMat
    );
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.255;
    elbowPivot.add(cuff);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), skinMat);
    hand.scale.set(0.88, 1.15, 0.78);
    hand.position.y = -0.29;
    elbowPivot.add(hand);

    shoulderPivot.add(elbowPivot);
    upperBody.add(shoulderPivot);
    return { shoulderPivot, elbowPivot };
  };

  const leftArmRig = buildArm(-1);
  const rightArmRig = buildArm(1);
  const leftArm = leftArmRig.shoulderPivot;
  const rightArm = rightArmRig.shoulderPivot;

  // Build detailed weapon models inside right elbow hand socket
  const metalMat = new THREE.MeshStandardMaterial({ color: '#1f2937', metalness: 0.82, roughness: 0.28 });
  const darkPolymer = new THREE.MeshStandardMaterial({ color: '#111827', metalness: 0.25, roughness: 0.56 });
  const woodMat = new THREE.MeshStandardMaterial({ color: '#784421', roughness: 0.62 });
  const weaponRig = buildWeaponRig(metalMat, darkPolymer, woodMat);
  const { gunMesh, muzzleFlash } = weaponRig;
  // Mount at right hand socket; when forearm points forward (elbow -90°), rotate +90° X so barrel aligns downrange!
  gunMesh.position.set(0, -0.29, 0.03);
  gunMesh.rotation.x = Math.PI / 2;
  rightArmRig.elbowPivot.add(gunMesh);

  // Sculpted Two-Segment Articulated Legs (hip -> thigh -> KNEE PIVOT -> calf -> boot/sneaker/sandal)
  const buildLeg = (side: -1 | 1) => {
    const hipPivot = new THREE.Group();
    hipPivot.position.set(side * 0.12, -0.04, 0);

    const thigh = new THREE.Mesh(SHARED_THIGH_GEO, pantsMat);
    thigh.castShadow = true;
    hipPivot.add(thigh);

    const kneePivot = new THREE.Group();
    kneePivot.position.set(0, -0.405, 0);

    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.084, 10, 8), pantsMat);
    kneePivot.add(knee);

    const calf = new THREE.Mesh(SHARED_CALF_GEO, pantsMat);
    calf.castShadow = true;
    kneePivot.add(calf);

    if (footwear === 'sandal') {
      const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.145, 6, 10), skinMat);
      foot.rotation.x = Math.PI / 2;
      foot.scale.set(0.94, 1, 0.72);
      foot.position.set(0, -0.395, 0.075);
      kneePivot.add(foot);
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.014, 6, 10, Math.PI), shoeMat);
      strap.position.set(0, -0.382, 0.082);
      kneePivot.add(strap);
      const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.022, 10), soleMat);
      sole.scale.set(0.88, 1, 1.98);
      sole.position.set(0, -0.435, 0.072);
      kneePivot.add(sole);
    } else {
      // Clearly elongated rounded shoe/boot toe pointing forward (+Z) with heel at back (-Z)
      const shoe = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.16, 6, 10), shoeMat);
      shoe.rotation.x = Math.PI / 2;
      shoe.position.set(0, -0.39, 0.082);
      shoe.castShadow = true;
      kneePivot.add(shoe);

      const heel = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.055, 0.075), soleMat);
      heel.position.set(0, -0.415, -0.025);
      kneePivot.add(heel);

      const ankle = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.068, 0.075, 10), shoeMat);
      ankle.position.set(0, -0.355, 0.004);
      kneePivot.add(ankle);

      const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.071, 0.071, 0.028, 10), soleMat);
      sole.scale.set(0.9, 1, 2.08);
      sole.position.set(0, -0.438, 0.078);
      kneePivot.add(sole);
    }

    hipPivot.add(kneePivot);
    body.add(hipPivot);
    return { hipPivot, kneePivot };
  };

  const leftLegRig = buildLeg(-1);
  const rightLegRig = buildLeg(1);
  const leftLeg = leftLegRig.hipPivot;
  const rightLeg = rightLegRig.hipPivot;

  // Contact blob shadow
  const blobShadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.54, 18),
    new THREE.MeshBasicMaterial({
      color: '#000000',
      transparent: true,
      opacity: 0.34,
      depthWrite: false
    })
  );
  blobShadow.rotation.x = -Math.PI / 2;
  blobShadow.position.y = 0.04;
  root.add(blobShadow);

  // Mission enemy marker chevron
  let enemyMarker: THREE.Mesh | null = null;
  if (role === 'rival' || role === 'police') {
    enemyMarker = new THREE.Mesh(
      new THREE.ConeGeometry(0.36, 0.65, 4),
      new THREE.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.92 })
    );
    enemyMarker.rotation.x = Math.PI;
    enemyMarker.position.y = 2.65;
    enemyMarker.visible = false;
    root.add(enemyMarker);
  }

  // Optional external .glb hook (non-blocking silent fallback)
  let externalRig: LoadedExternalCharacter | null = null;
  void tryLoadExternalCharacter(role).then((loaded) => {
    if (!loaded) return;
    externalRig = loaded;
    body.visible = false;
    root.add(loaded.scene);
  });

  // Speed-synced stride & smoothing state
  let walkPhase = Math.random() * Math.PI * 2;
  let lastX = root.position.x;
  let lastZ = root.position.z;
  let hasLastPos = false;
  let measuredSpeed = 0;

  // Elastic multi-jointed spring-damper ragdoll state
  interface SpringJoint {
    val: number;
    vel: number;
    rest: number;
    stiff: number;
    damp: number;
    min: number;
    max: number;
  }
  const makeJoint = (rest: number, stiff: number, damp: number, min: number, max: number): SpringJoint => ({
    val: 0,
    vel: 0,
    rest,
    stiff,
    damp,
    min,
    max
  });

  const stepJoint = (j: SpringJoint, dt: number, gravityKick = 0) => {
    const acc = (j.rest - j.val) * j.stiff - j.vel * j.damp + gravityKick;
    j.vel += acc * dt;
    j.val += j.vel * dt;
    if (j.val < j.min) {
      j.val = j.min;
      j.vel = -j.vel * 0.36;
    } else if (j.val > j.max) {
      j.val = j.max;
      j.vel = -j.vel * 0.36;
    }
  };

  let ragdollActive = false;
  let ragdollAge = 0;
  let ragdollSettled = false;
  let ragdollFaceDown = false;
  let ragVx = 0;
  let ragVy = 0;
  let ragVz = 0;
  let ragSpin = 0;
  let ragPitchVel = 0;
  let ragRollVel = 0;
  let ragPelvisY = 0.88;
  let ragTargetPitch = -Math.PI * 0.5;
  let ragTargetRoll = 0;

  const rJoints = {
    upperX: makeJoint(0, 26, 6.2, -0.75, 0.75),
    upperZ: makeJoint(0, 22, 6.0, -0.55, 0.55),
    headX: makeJoint(0.08, 30, 5.8, -0.8, 0.8),
    headY: makeJoint(0.32, 18, 4.8, -0.95, 0.95),
    lShX: makeJoint(-0.22, 24, 5.2, -2.55, 1.35),
    lShZ: makeJoint(-0.56, 20, 4.9, -1.75, 0.25),
    lElX: makeJoint(-0.38, 28, 5.4, -2.15, -0.05),
    rShX: makeJoint(-0.14, 24, 5.2, -2.55, 1.35),
    rShZ: makeJoint(0.58, 20, 4.9, -0.25, 1.75),
    rElX: makeJoint(-0.32, 28, 5.4, -2.15, -0.05),
    lHipX: makeJoint(-0.08, 22, 5.4, -1.9, 0.95),
    lHipZ: makeJoint(-0.22, 18, 5.2, -0.75, 0.2),
    lKneeX: makeJoint(0.24, 24, 5.5, 0.02, 1.95),
    rHipX: makeJoint(0.05, 22, 5.4, -1.9, 0.95),
    rHipZ: makeJoint(0.26, 18, 5.2, -0.2, 0.75),
    rKneeX: makeJoint(0.18, 24, 5.5, 0.02, 1.95)
  };

  let fadedMaterials: THREE.Material[] | null = null;
  let currentOpacity = 1;

  const ensureFadeMaterials = () => {
    if (fadedMaterials) return fadedMaterials;
    const set = new Set<THREE.Material>();
    body.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => m.clone());
          mesh.material.forEach((m) => set.add(m));
        } else if (mesh.material) {
          // Clone only non-per-character shared materials (e.g. metal/polymer/belt) safely once
          mesh.material = mesh.material.clone();
          set.add(mesh.material);
        }
      }
    });
    fadedMaterials = Array.from(set);
    return fadedMaterials;
  };

  const damp = (cur: number, target: number, rate: number, dt: number) =>
    THREE.MathUtils.lerp(cur, target, Math.min(1, dt * rate));

  const applyRagdollPose = () => {
    body.position.y = ragPelvisY;
    upperBody.rotation.set(rJoints.upperX.val, 0, rJoints.upperZ.val);
    head.rotation.set(rJoints.headX.val, rJoints.headY.val, 0);
    leftArmRig.shoulderPivot.rotation.set(rJoints.lShX.val, 0, rJoints.lShZ.val);
    leftArmRig.elbowPivot.rotation.x = rJoints.lElX.val;
    rightArmRig.shoulderPivot.rotation.set(rJoints.rShX.val, 0, rJoints.rShZ.val);
    rightArmRig.elbowPivot.rotation.x = rJoints.rElX.val;
    leftLegRig.hipPivot.rotation.set(rJoints.lHipX.val, 0, rJoints.lHipZ.val);
    leftLegRig.kneePivot.rotation.x = rJoints.lKneeX.val;
    rightLegRig.hipPivot.rotation.set(rJoints.rHipX.val, 0, rJoints.rHipZ.val);
    rightLegRig.kneePivot.rotation.x = rJoints.rKneeX.val;
  };

  const triggerRagdollFn = (vx: number, vy: number, vz: number, spin = 0, faceDownBias = 0) => {
    ragdollActive = true;
    ragdollAge = 0;
    ragdollSettled = false;
    ragVx = vx;
    ragVy = Math.max(2.6, Math.min(11.5, vy));
    ragVz = vz;
    ragSpin = spin || (Math.random() - 0.5) * 6.5;

    const spd = Math.hypot(vx, vz);
    ragdollFaceDown = faceDownBias > 0 ? true : faceDownBias < 0 ? false : Math.random() < 0.3;
    ragTargetPitch = ragdollFaceDown ? Math.PI * 0.5 : -Math.PI * 0.5;
    ragTargetRoll = (Math.random() - 0.5) * 0.24;
    ragPelvisY = Math.max(0.68, body.position.y);

    // Expressive tumble pitch & roll kick matching reference airborne tucked flop
    ragPitchVel = (ragdollFaceDown ? 7.2 : -8.4) + Math.min(5.0, spd * 0.25) * (ragdollFaceDown ? 1 : -1);
    ragRollVel = (Math.random() - 0.5) * 6.8;

    // Seed natural varied resting pose on grass (never stiff upright or symmetrical!)
    const sign = Math.random() < 0.5 ? 1 : -1;
    rJoints.headY.rest = sign * (0.28 + Math.random() * 0.42);
    rJoints.headX.rest = ragdollFaceDown ? -0.14 : 0.12;
    rJoints.lShX.rest = ragdollFaceDown ? -1.45 : -0.18 - Math.random() * 0.45;
    rJoints.lShZ.rest = -0.58 - Math.random() * 0.46;
    rJoints.lElX.rest = -0.35 - Math.random() * 0.65;
    rJoints.rShX.rest = ragdollFaceDown ? -0.35 : -0.12 - Math.random() * 0.6;
    rJoints.rShZ.rest = 0.52 + Math.random() * 0.48;
    rJoints.rElX.rest = -0.28 - Math.random() * 0.58;
    rJoints.lHipX.rest = ragdollFaceDown ? 0.08 : -0.16 + Math.random() * 0.22;
    rJoints.lHipZ.rest = -0.16 - Math.random() * 0.22;
    rJoints.lKneeX.rest = 0.12 + Math.random() * 0.44;
    rJoints.rHipX.rest = ragdollFaceDown ? 0.05 : -0.04 - Math.random() * 0.18;
    rJoints.rHipZ.rest = 0.18 + Math.random() * 0.22;
    rJoints.rKneeX.rest = 0.08 + Math.random() * 0.34;

    // Seed lively initial joint fling velocities so arms & legs flop flexibly
    rJoints.upperX.val = ragdollFaceDown ? 0.35 : -0.32;
    rJoints.upperX.vel = (ragdollFaceDown ? 4.5 : -5.0);
    rJoints.upperZ.vel = (Math.random() - 0.5) * 6.5;
    rJoints.headX.vel = (Math.random() - 0.5) * 9.0;
    rJoints.headY.vel = (Math.random() - 0.5) * 8.0;
    rJoints.lShX.val = -1.25;
    rJoints.lShX.vel = -8.5 - Math.random() * 4.5;
    rJoints.lShZ.vel = -5.5 - Math.random() * 3.0;
    rJoints.lElX.val = -0.95;
    rJoints.lElX.vel = -7.0;
    rJoints.rShX.val = -1.1;
    rJoints.rShX.vel = -9.2 - Math.random() * 4.0;
    rJoints.rShZ.vel = 5.5 + Math.random() * 3.0;
    rJoints.rElX.val = -0.85;
    rJoints.rElX.vel = -6.5;
    rJoints.lHipX.val = -0.88;
    rJoints.lHipX.vel = -7.2;
    rJoints.lKneeX.val = 1.05;
    rJoints.lKneeX.vel = 6.8;
    rJoints.rHipX.val = -0.58;
    rJoints.rHipX.vel = -6.5;
    rJoints.rKneeX.val = 0.85;
    rJoints.rKneeX.vel = 5.8;

    gunMesh.visible = false;
    muzzleFlash.visible = false;
    if (enemyMarker) enemyMarker.visible = false;
  };

  const impulseRagdollFn = (dvx: number, dvy: number, dvz: number, dSpin = 0) => {
    if (!ragdollActive) {
      triggerRagdollFn(dvx, Math.max(3.2, dvy), dvz, dSpin);
      return;
    }
    ragdollSettled = false;
    ragVx = Math.max(-22, Math.min(22, ragVx + dvx));
    ragVz = Math.max(-22, Math.min(22, ragVz + dvz));
    ragVy = Math.max(ragVy, Math.min(10.5, Math.max(2.0, dvy)));
    ragSpin += dSpin || (Math.random() - 0.5) * 4.8;
    ragPitchVel += (Math.random() - 0.5) * 7.5;
    ragRollVel += (Math.random() - 0.5) * 6.0;

    // Rubbery elastic jiggle across limbs on bump/bullet hit
    rJoints.upperX.vel += (Math.random() - 0.5) * 7.5;
    rJoints.upperZ.vel += (Math.random() - 0.5) * 6.5;
    rJoints.headX.vel += (Math.random() - 0.5) * 9.0;
    rJoints.lShX.vel += -6.0 - Math.random() * 5.0;
    rJoints.rShX.vel += -6.0 - Math.random() * 5.0;
    rJoints.lElX.vel += -4.5 + Math.random() * 9.0;
    rJoints.rElX.vel += -4.5 + Math.random() * 9.0;
    rJoints.lHipX.vel += -5.5 - Math.random() * 4.5;
    rJoints.rHipX.vel += -5.5 - Math.random() * 4.5;
    rJoints.lKneeX.vel += 5.5 + Math.random() * 4.0;
    rJoints.rKneeX.vel += 5.0 + Math.random() * 4.0;
  };

  const updateRagdollFn = (dt: number, groundY: number) => {
    const safeDt = Math.min(0.05, Math.max(0.001, dt));
    ragdollAge += safeDt;

    // Horizontal motion + grass/asphalt friction
    const groundRestY = 0.17;
    const isAirborne = root.position.y > groundY + 0.02 || ragPelvisY > groundRestY + 0.06 || ragVy > 0.12;
    const hDrag = isAirborne ? 1.15 : 5.4;
    const dampFactor = Math.max(0, 1 - safeDt * hDrag);
    root.position.x += ragVx * safeDt;
    root.position.z += ragVz * safeDt;
    ragVx *= dampFactor;
    ragVz *= dampFactor;

    // Gravity + lively ground restitution (~0.45)
    ragVy -= 21.5 * safeDt;
    root.position.y += ragVy * safeDt;
    if (root.position.y < groundY) {
      root.position.y = groundY;
      const impact = -ragVy;
      if (impact > 1.35) {
        ragVy = impact * 0.44;
        // Inject flexible rebound kick into limbs/torso/head on every bounce!
        const k = Math.min(1.4, impact / 6.2);
        rJoints.lShX.vel += (ragdollFaceDown ? 4.2 : -6.8) * k;
        rJoints.rShX.vel += (ragdollFaceDown ? 3.8 : -7.4) * k;
        rJoints.lElX.vel += -4.5 * k;
        rJoints.rElX.vel += -4.2 * k;
        rJoints.lHipX.vel += (ragdollFaceDown ? 3.5 : -6.4) * k;
        rJoints.rHipX.vel += (ragdollFaceDown ? 3.0 : -5.6) * k;
        rJoints.lKneeX.vel += 6.2 * k;
        rJoints.rKneeX.vel += 5.4 * k;
        rJoints.upperX.vel += (ragdollFaceDown ? 3.8 : -4.8) * k;
        rJoints.headX.vel += (Math.random() - 0.5) * 7.5 * k;
        ragPitchVel += (ragTargetPitch - body.rotation.x) * 3.8 * k;
        ragRollVel += (Math.random() - 0.5) * 4.5 * k;
      } else {
        ragVy = 0;
      }
    }

    // Smooth torso settle flat onto ground plane
    const settleRate = isAirborne ? 4.0 : 18.0;
    const pitchAcc = (ragTargetPitch - body.rotation.x) * settleRate - ragPitchVel * (isAirborne ? 2.8 : 5.8);
    ragPitchVel += pitchAcc * safeDt;
    body.rotation.x += ragPitchVel * safeDt;
    if (body.rotation.x < -Math.PI * 0.62) {
      body.rotation.x = -Math.PI * 0.62;
      ragPitchVel = -ragPitchVel * 0.42;
    } else if (body.rotation.x > Math.PI * 0.62) {
      body.rotation.x = Math.PI * 0.62;
      ragPitchVel = -ragPitchVel * 0.42;
    }

    const rollAcc = (ragTargetRoll - body.rotation.z) * settleRate - ragRollVel * (isAirborne ? 3.0 : 6.0);
    ragRollVel += rollAcc * safeDt;
    body.rotation.z += ragRollVel * safeDt;

    root.rotation.y += ragSpin * safeDt;
    ragSpin *= Math.max(0, 1 - safeDt * (isAirborne ? 1.4 : 6.5));

    // Pelvis drops smoothly right onto the grass as body flattens
    const flatRatio = Math.min(1, Math.abs(body.rotation.x) / (Math.PI * 0.5));
    const desiredPelvisY = THREE.MathUtils.lerp(0.84, groundRestY, flatRatio);
    ragPelvisY = damp(ragPelvisY, desiredPelvisY, isAirborne ? 6.5 : 14.0, safeDt);

    // Step all flexible limb springs
    const airSwing = isAirborne ? Math.sin(ragdollAge * 16) * 2.2 : 0;
    stepJoint(rJoints.upperX, safeDt, airSwing * 0.3);
    stepJoint(rJoints.upperZ, safeDt, -airSwing * 0.25);
    stepJoint(rJoints.headX, safeDt);
    stepJoint(rJoints.headY, safeDt);
    stepJoint(rJoints.lShX, safeDt, -airSwing);
    stepJoint(rJoints.lShZ, safeDt);
    stepJoint(rJoints.lElX, safeDt);
    stepJoint(rJoints.rShX, safeDt, airSwing);
    stepJoint(rJoints.rShZ, safeDt);
    stepJoint(rJoints.rElX, safeDt);
    stepJoint(rJoints.lHipX, safeDt, airSwing * 0.7);
    stepJoint(rJoints.lHipZ, safeDt);
    stepJoint(rJoints.lKneeX, safeDt, Math.abs(airSwing) * 0.8);
    stepJoint(rJoints.rHipX, safeDt, -airSwing * 0.7);
    stepJoint(rJoints.rHipZ, safeDt);
    stepJoint(rJoints.rKneeX, safeDt, Math.abs(airSwing) * 0.6);

    applyRagdollPose();

    // Scale/stretch blob shadow subtly to match lying body silhouette
    blobShadow.scale.set(1.3, 1.0 + flatRatio * 1.15, 1.0);
    blobShadow.position.y = Math.max(0.03, groundY - root.position.y + 0.04);

    if (
      !isAirborne &&
      ragdollAge > 1.25 &&
      Math.hypot(ragVx, ragVz) < 0.14 &&
      Math.abs(ragPitchVel) < 0.18 &&
      Math.abs(ragSpin) < 0.18
    ) {
      ragdollSettled = true;
    }

    return {
      x: root.position.x,
      z: root.position.z,
      settled: ragdollSettled,
      age: ragdollAge
    };
  };

  const resetRagdollFn = () => {
    ragdollActive = false;
    ragdollAge = 0;
    ragdollSettled = false;
    ragVx = 0;
    ragVy = 0;
    ragVz = 0;
    ragSpin = 0;
    ragPitchVel = 0;
    ragRollVel = 0;
    ragPelvisY = 0.9;
    body.position.y = 0.9;
    body.rotation.set(0, 0, 0);
    upperBody.rotation.set(0, 0, 0);
    head.rotation.set(0, 0, 0);
    blobShadow.scale.set(1, 1, 1);
    blobShadow.position.y = 0.04;
    if (currentOpacity < 1) {
      setCorpseOpacityFn(1);
    }
  };

  const setCorpseOpacityFn = (alpha: number) => {
    const clamped = Math.max(0, Math.min(1, alpha));
    if (Math.abs(clamped - currentOpacity) < 0.005) return;
    currentOpacity = clamped;
    const mats = ensureFadeMaterials();
    for (const m of mats) {
      m.transparent = clamped < 0.99;
      m.opacity = clamped;
      m.depthWrite = clamped > 0.35;
    }
    const shMat = blobShadow.material as THREE.MeshBasicMaterial;
    shMat.opacity = 0.34 * clamped;
  };

  return {
    root,
    body,
    head,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    gunMesh,
    muzzleFlash,
    blobShadow,
    enemyMarker,
    triggerRagdoll: triggerRagdollFn,
    impulseRagdoll: impulseRagdollFn,
    updateRagdoll: updateRagdollFn,
    resetRagdoll: resetRagdollFn,
    setCorpseOpacity: setCorpseOpacityFn,
    isRagdollActive: () => ragdollActive,
    updateAnim(dt, elapsed, state, recoil, hasWeapon, weaponId) {
      if (enemyMarker && enemyMarker.visible) {
        enemyMarker.position.y = 2.65 + Math.sin(elapsed * 5.2) * 0.16;
        enemyMarker.rotation.y = elapsed * 2.2;
      }

      if (externalRig) {
        externalRig.mixer.update(dt);
        return;
      }

      // When elastic ragdoll is driving this character, skip canned pose blending
      if (ragdollActive) {
        return;
      }

      const activeWeapon: WeaponId = weaponId ?? defaultWeapon;
      const isLongGun = activeWeapon === 'smg' || activeWeapon === 'shotgun' || activeWeapon === 'ar';
      const showWeapon = hasWeapon && activeWeapon !== 'fist' && state !== 'die' && state !== 'sit';
      gunMesh.visible = showWeapon;
      if (showWeapon) {
        weaponRig.setActiveWeapon(activeWeapon);
      }

      // Dynamic star muzzle flash
      if (showWeapon && recoil > 0.58 && activeWeapon !== 'grenade') {
        muzzleFlash.visible = true;
        const sc = 0.72 + recoil * 0.55 + (activeWeapon === 'shotgun' ? 0.55 : activeWeapon === 'ar' ? 0.25 : 0);
        muzzleFlash.scale.set(sc, sc * 1.15, sc);
        muzzleFlash.rotation.z = elapsed * 47.0;
      } else {
        muzzleFlash.visible = false;
      }

      // Track world horizontal speed to eliminate foot skating
      if (!hasLastPos) {
        lastX = root.position.x;
        lastZ = root.position.z;
        hasLastPos = true;
      }
      const dx = root.position.x - lastX;
      const dz = root.position.z - lastZ;
      lastX = root.position.x;
      lastZ = root.position.z;
      const distMoved = Math.hypot(dx, dz);
      const instantSpeed = dt > 0.0005 && distMoved < 4.5 ? distMoved / dt : measuredSpeed;
      measuredSpeed = damp(measuredSpeed, instantSpeed, 12, dt);

      // Non-fatal knockdown tumble wobble (elastic limbs, never stiff statue!)
      if (state === 'die') {
        const wob = Math.sin(elapsed * 18.0) * 0.28;
        body.rotation.x = damp(body.rotation.x, -Math.PI * 0.44 + wob * 0.2, 7.5, dt);
        body.rotation.z = damp(body.rotation.z, wob * 0.35, 7.5, dt);
        body.position.y = damp(body.position.y, 0.24, 8.0, dt);
        upperBody.rotation.set(damp(upperBody.rotation.x, wob * 0.4, 9, dt), 0, damp(upperBody.rotation.z, -wob * 0.3, 9, dt));
        leftArmRig.shoulderPivot.rotation.set(damp(leftArmRig.shoulderPivot.rotation.x, -0.8 + wob, 10, dt), 0, damp(leftArmRig.shoulderPivot.rotation.z, -0.7, 10, dt));
        rightArmRig.shoulderPivot.rotation.set(damp(rightArmRig.shoulderPivot.rotation.x, -0.6 - wob, 10, dt), 0, damp(rightArmRig.shoulderPivot.rotation.z, 0.72, 10, dt));
        leftArmRig.elbowPivot.rotation.x = damp(leftArmRig.elbowPivot.rotation.x, -0.7 + wob * 0.4, 10, dt);
        rightArmRig.elbowPivot.rotation.x = damp(rightArmRig.elbowPivot.rotation.x, -0.65 - wob * 0.4, 10, dt);
        leftLegRig.hipPivot.rotation.set(damp(leftLegRig.hipPivot.rotation.x, -0.5 + wob * 0.5, 10, dt), 0, damp(leftLegRig.hipPivot.rotation.z, -0.25, 10, dt));
        rightLegRig.hipPivot.rotation.set(damp(rightLegRig.hipPivot.rotation.x, -0.25 - wob * 0.5, 10, dt), 0, damp(rightLegRig.hipPivot.rotation.z, 0.28, 10, dt));
        leftLegRig.kneePivot.rotation.x = damp(leftLegRig.kneePivot.rotation.x, 0.7 + Math.abs(wob) * 0.5, 10, dt);
        rightLegRig.kneePivot.rotation.x = damp(rightLegRig.kneePivot.rotation.x, 0.5 + Math.abs(wob) * 0.4, 10, dt);
        return;
      }

      body.rotation.x = damp(body.rotation.x, 0, 12, dt);
      body.rotation.z = damp(body.rotation.z, 0, 12, dt);

      // Seated vehicle driving posture
      if (state === 'sit') {
        body.position.y = damp(body.position.y, 0.50, 14, dt);
        body.rotation.y = damp(body.rotation.y, 0, 10, dt);
        body.rotation.z = damp(body.rotation.z, 0, 10, dt);
        upperBody.rotation.set(
          damp(upperBody.rotation.x, 0.06, 10, dt),
          damp(upperBody.rotation.y, 0, 10, dt),
          damp(upperBody.rotation.z, 0, 10, dt)
        );
        leftLegRig.hipPivot.rotation.x = damp(leftLegRig.hipPivot.rotation.x, -1.42, 12, dt);
        rightLegRig.hipPivot.rotation.x = damp(rightLegRig.hipPivot.rotation.x, -1.42, 12, dt);
        leftLegRig.kneePivot.rotation.x = damp(leftLegRig.kneePivot.rotation.x, 1.38, 12, dt);
        rightLegRig.kneePivot.rotation.x = damp(rightLegRig.kneePivot.rotation.x, 1.38, 12, dt);
        leftArmRig.shoulderPivot.rotation.set(
          damp(leftArmRig.shoulderPivot.rotation.x, -0.82, 12, dt),
          damp(leftArmRig.shoulderPivot.rotation.y, 0.16, 12, dt),
          damp(leftArmRig.shoulderPivot.rotation.z, -0.1, 12, dt)
        );
        rightArmRig.shoulderPivot.rotation.set(
          damp(rightArmRig.shoulderPivot.rotation.x, -0.82, 12, dt),
          damp(rightArmRig.shoulderPivot.rotation.y, -0.16, 12, dt),
          damp(rightArmRig.shoulderPivot.rotation.z, 0.1, 12, dt)
        );
        leftArmRig.elbowPivot.rotation.x = damp(leftArmRig.elbowPivot.rotation.x, -0.62, 12, dt);
        rightArmRig.elbowPivot.rotation.x = damp(rightArmRig.elbowPivot.rotation.x, -0.62, 12, dt);
        return;
      }

      const isMoving = state === 'walk' || state === 'run' || state === 'panic';
      const isFiringNow = showWeapon && recoil > 0.08;

      if (isMoving) {
        const isFast = state === 'run' || state === 'panic';
        // Speed-synced cadence so feet match actual travel speed without skating
        const nominalSpeed = isFast ? 7.6 : 3.4;
        const effSpeed = measuredSpeed > 0.35 ? measuredSpeed : nominalSpeed;
        const strideLength = isFast ? 2.15 : 1.42;
        const phaseRate = THREE.MathUtils.clamp((effSpeed * Math.PI) / strideLength, isFast ? 8.0 : 4.2, 16.5);
        walkPhase += dt * phaseRate;

        const sinP = Math.sin(walkPhase);
        const cosP = Math.cos(walkPhase);
        const hipAmp = isFast ? 0.78 : 0.48;

        // Legs: athletic thigh swing + realistic trailing knee bend on recovery
        leftLegRig.hipPivot.rotation.x = -sinP * hipAmp;
        rightLegRig.hipPivot.rotation.x = sinP * hipAmp;
        const leftKneeBend = Math.max(0.06, (-cosP * 0.55 + 0.52) * (isFast ? 1.18 : 0.68));
        const rightKneeBend = Math.max(0.06, (cosP * 0.55 + 0.52) * (isFast ? 1.18 : 0.68));
        leftLegRig.kneePivot.rotation.x = damp(leftLegRig.kneePivot.rotation.x, leftKneeBend, 18, dt);
        rightLegRig.kneePivot.rotation.x = damp(rightLegRig.kneePivot.rotation.x, rightKneeBend, 18, dt);

        // Hip sway & vertical push-off arc (zero stiff bob)
        const vertBounce = Math.abs(sinP) * (isFast ? 0.068 : 0.036) - (isFast ? 0.025 : 0.01);
        body.position.y = damp(body.position.y, 0.90 + vertBounce, 18, dt);
        body.rotation.y = damp(body.rotation.y, -sinP * (isFast ? 0.075 : 0.045), 14, dt);
        body.rotation.z = damp(body.rotation.z, sinP * (isFast ? 0.04 : 0.02), 14, dt);

        if (state === 'panic') {
          // Panicking civilian sprint with protective bent arms raised
          upperBody.rotation.set(
            damp(upperBody.rotation.x, 0.2, 12, dt),
            damp(upperBody.rotation.y, sinP * 0.14, 14, dt),
            damp(upperBody.rotation.z, -sinP * 0.03, 14, dt)
          );
          leftArmRig.shoulderPivot.rotation.set(-2.1 + sinP * 0.28, 0.18, -0.22);
          rightArmRig.shoulderPivot.rotation.set(-2.1 - sinP * 0.28, -0.18, 0.22);
          leftArmRig.elbowPivot.rotation.x = -1.25;
          rightArmRig.elbowPivot.rotation.x = -1.25;
          head.rotation.set(damp(head.rotation.x, -0.1, 10, dt), Math.sin(elapsed * 7.5) * 0.35, 0);
        } else if (!showWeapon) {
          // UNARMED ATHLETIC SPRINT: forward lean, counter-twist, ~90° bent elbows, opposite arm-leg pump!
          const lean = isFast ? 0.23 : 0.06;
          upperBody.rotation.set(
            damp(upperBody.rotation.x, lean, 12, dt),
            damp(upperBody.rotation.y, sinP * (isFast ? 0.17 : 0.09), 15, dt),
            damp(upperBody.rotation.z, -sinP * 0.03, 14, dt)
          );
          const armAmp = isFast ? 0.86 : 0.45;
          // Left arm pumps forward when right leg swings forward (sinP > 0)
          leftArmRig.shoulderPivot.rotation.set(
            damp(leftArmRig.shoulderPivot.rotation.x, sinP * armAmp, 16, dt),
            damp(leftArmRig.shoulderPivot.rotation.y, 0.12, 12, dt),
            damp(leftArmRig.shoulderPivot.rotation.z, -0.12, 12, dt)
          );
          rightArmRig.shoulderPivot.rotation.set(
            damp(rightArmRig.shoulderPivot.rotation.x, -sinP * armAmp, 16, dt),
            damp(rightArmRig.shoulderPivot.rotation.y, -0.12, 12, dt),
            damp(rightArmRig.shoulderPivot.rotation.z, 0.12, 12, dt)
          );
          // Natural ~88-100° bent elbows while sprinting, softer bend while walking
          const baseElbow = isFast ? -1.56 : -0.45;
          const elbowFlex = isFast ? 0.16 : 0.2;
          leftArmRig.elbowPivot.rotation.x = damp(leftArmRig.elbowPivot.rotation.x, baseElbow + Math.min(0, -sinP) * elbowFlex, 16, dt);
          rightArmRig.elbowPivot.rotation.x = damp(rightArmRig.elbowPivot.rotation.x, baseElbow + Math.min(0, sinP) * elbowFlex, 16, dt);
          // Stabilize head upright looking downrange
          head.rotation.set(damp(head.rotation.x, -lean * 0.72, 12, dt), damp(head.rotation.y, -sinP * 0.05, 10, dt), 0);
        } else if (isLongGun) {
          // ARMED LONG-GUN (SMG / Shotgun / AR) RUN: lower-body sprint + stable upper-body grip & foregrip hold!
          const torsoLean = isFiringNow ? 0.06 : isFast ? 0.14 : 0.05;
          upperBody.rotation.set(
            damp(upperBody.rotation.x, torsoLean - recoil * 0.06, 14, dt),
            damp(upperBody.rotation.y, -0.22 + sinP * 0.03, 14, dt),
            damp(upperBody.rotation.z, 0, 12, dt)
          );
          const raise = isFiringNow ? 0.34 : 0.0;
          // Right hand holds grip tucked into shoulder pocket
          rightArmRig.shoulderPivot.rotation.set(
            damp(rightArmRig.shoulderPivot.rotation.x, -0.32 - raise - recoil * 0.16, 18, dt),
            damp(rightArmRig.shoulderPivot.rotation.y, -0.1, 14, dt),
            damp(rightArmRig.shoulderPivot.rotation.z, 0.08, 14, dt)
          );
          rightArmRig.elbowPivot.rotation.x = damp(rightArmRig.elbowPivot.rotation.x, -1.24 + recoil * 0.12, 18, dt);
          // Left arm sweeps across chest onto foregrip / pump handguard
          leftArmRig.shoulderPivot.rotation.set(
            damp(leftArmRig.shoulderPivot.rotation.x, -0.62 - raise * 0.9 - recoil * 0.1, 18, dt),
            damp(leftArmRig.shoulderPivot.rotation.y, 0.68, 14, dt),
            damp(leftArmRig.shoulderPivot.rotation.z, -0.15, 14, dt)
          );
          leftArmRig.elbowPivot.rotation.x = damp(leftArmRig.elbowPivot.rotation.x, -0.82, 18, dt);
          gunMesh.rotation.x = Math.PI / 2 - recoil * 0.14;
          head.rotation.set(damp(head.rotation.x, -torsoLean * 0.6, 12, dt), damp(head.rotation.y, 0.2, 12, dt), 0);
        } else {
          // ARMED PISTOL RUN: tucked ready carry OR two-handed aim while firing on the move!
          const torsoLean = isFiringNow ? 0.05 : isFast ? 0.15 : 0.05;
          upperBody.rotation.set(
            damp(upperBody.rotation.x, torsoLean - recoil * 0.04, 14, dt),
            damp(upperBody.rotation.y, isFiringNow ? -0.14 : sinP * 0.08, 14, dt),
            damp(upperBody.rotation.z, 0, 12, dt)
          );
          if (isFiringNow) {
            rightArmRig.shoulderPivot.rotation.set(-1.38 - recoil * 0.16, -0.06, 0.04);
            rightArmRig.elbowPivot.rotation.x = damp(rightArmRig.elbowPivot.rotation.x, -0.18 + recoil * 0.1, 20, dt);
            leftArmRig.shoulderPivot.rotation.set(-1.26 - recoil * 0.12, 0.44, -0.08);
            leftArmRig.elbowPivot.rotation.x = damp(leftArmRig.elbowPivot.rotation.x, -0.35, 18, dt);
          } else {
            // Tucked tactical ready carry with bent elbow + natural counter-arm balance
            rightArmRig.shoulderPivot.rotation.set(
              damp(rightArmRig.shoulderPivot.rotation.x, -0.58 + sinP * 0.08, 15, dt),
              damp(rightArmRig.shoulderPivot.rotation.y, -0.12, 14, dt),
              damp(rightArmRig.shoulderPivot.rotation.z, 0.12, 14, dt)
            );
            rightArmRig.elbowPivot.rotation.x = damp(rightArmRig.elbowPivot.rotation.x, -0.96, 15, dt);
            leftArmRig.shoulderPivot.rotation.set(
              damp(leftArmRig.shoulderPivot.rotation.x, sinP * (isFast ? 0.62 : 0.34), 15, dt),
              damp(leftArmRig.shoulderPivot.rotation.y, 0.12, 12, dt),
              damp(leftArmRig.shoulderPivot.rotation.z, -0.12, 12, dt)
            );
            leftArmRig.elbowPivot.rotation.x = damp(leftArmRig.elbowPivot.rotation.x, isFast ? -1.42 : -0.45, 15, dt);
          }
          gunMesh.rotation.x = Math.PI / 2 - recoil * 0.22;
          head.rotation.set(damp(head.rotation.x, -torsoLean * 0.65, 12, dt), damp(head.rotation.y, isFiringNow ? 0.12 : 0, 12, dt), 0);
        }
      } else if (state === 'aim') {
        // Dedicated stationary combat stance
        body.position.y = damp(body.position.y, 0.885, 12, dt);
        body.rotation.y = damp(body.rotation.y, 0, 10, dt);
        body.rotation.z = damp(body.rotation.z, 0, 10, dt);
        leftLegRig.hipPivot.rotation.x = damp(leftLegRig.hipPivot.rotation.x, -0.16, 12, dt);
        rightLegRig.hipPivot.rotation.x = damp(rightLegRig.hipPivot.rotation.x, 0.18, 12, dt);
        leftLegRig.kneePivot.rotation.x = damp(leftLegRig.kneePivot.rotation.x, 0.18, 12, dt);
        rightLegRig.kneePivot.rotation.x = damp(rightLegRig.kneePivot.rotation.x, 0.12, 12, dt);

        if (isLongGun && showWeapon) {
          upperBody.rotation.set(
            damp(upperBody.rotation.x, 0.08 - recoil * 0.07, 14, dt),
            damp(upperBody.rotation.y, -0.28, 12, dt),
            damp(upperBody.rotation.z, 0, 12, dt)
          );
          rightArmRig.shoulderPivot.rotation.set(-0.66 - recoil * 0.16, -0.06, 0.08);
          rightArmRig.elbowPivot.rotation.x = damp(rightArmRig.elbowPivot.rotation.x, -0.92 + recoil * 0.12, 18, dt);
          leftArmRig.shoulderPivot.rotation.set(-0.98 - recoil * 0.1, 0.72, -0.12);
          leftArmRig.elbowPivot.rotation.x = damp(leftArmRig.elbowPivot.rotation.x, -0.62, 18, dt);
          gunMesh.rotation.x = Math.PI / 2 - recoil * 0.14;
          head.rotation.set(0.04, 0.25, 0.06);
        } else {
          // Two-handed Pistol Aim (classic weaver/isosceles grip)
          upperBody.rotation.set(
            damp(upperBody.rotation.x, 0.04 - recoil * 0.05, 14, dt),
            damp(upperBody.rotation.y, -0.15, 12, dt),
            damp(upperBody.rotation.z, 0, 12, dt)
          );
          rightArmRig.shoulderPivot.rotation.set(-1.42 - recoil * 0.18, -0.06, 0.05);
          rightArmRig.elbowPivot.rotation.x = damp(rightArmRig.elbowPivot.rotation.x, -0.16 + recoil * 0.12, 20, dt);
          leftArmRig.shoulderPivot.rotation.set(-1.28 - recoil * 0.14, 0.45, -0.08);
          leftArmRig.elbowPivot.rotation.x = damp(leftArmRig.elbowPivot.rotation.x, -0.34, 18, dt);
          gunMesh.rotation.x = Math.PI / 2 - recoil * 0.24;
          head.rotation.set(0, 0.14, 0);
        }
      } else {
        // Natural Relaxed Idle with gentle breathing & micro look-around
        const breathe = Math.sin(elapsed * 2.1);
        body.position.y = damp(body.position.y, 0.90 + breathe * 0.014, 10, dt);
        body.rotation.y = damp(body.rotation.y, 0, 8, dt);
        body.rotation.z = damp(body.rotation.z, 0, 8, dt);
        upperBody.rotation.set(
          damp(upperBody.rotation.x, 0.02 + breathe * 0.01, 8, dt),
          damp(upperBody.rotation.y, 0, 8, dt),
          damp(upperBody.rotation.z, 0, 8, dt)
        );
        leftLegRig.hipPivot.rotation.x = damp(leftLegRig.hipPivot.rotation.x, 0.02, 10, dt);
        rightLegRig.hipPivot.rotation.x = damp(rightLegRig.hipPivot.rotation.x, -0.02, 10, dt);
        leftLegRig.kneePivot.rotation.x = damp(leftLegRig.kneePivot.rotation.x, 0.04, 10, dt);
        rightLegRig.kneePivot.rotation.x = damp(rightLegRig.kneePivot.rotation.x, 0.04, 10, dt);

        if (showWeapon && isLongGun) {
          // Relaxed low-ready two-hand carry
          rightArmRig.shoulderPivot.rotation.set(damp(rightArmRig.shoulderPivot.rotation.x, -0.18 - recoil * 0.14, 10, dt), -0.08, 0.1);
          rightArmRig.elbowPivot.rotation.x = damp(rightArmRig.elbowPivot.rotation.x, -1.16, 10, dt);
          leftArmRig.shoulderPivot.rotation.set(damp(leftArmRig.shoulderPivot.rotation.x, -0.52, 10, dt), 0.62, -0.14);
          leftArmRig.elbowPivot.rotation.x = damp(leftArmRig.elbowPivot.rotation.x, -0.84, 10, dt);
          gunMesh.rotation.x = Math.PI / 2 - recoil * 0.14;
        } else if (showWeapon) {
          // Relaxed low-ready pistol hold at hip
          rightArmRig.shoulderPivot.rotation.set(damp(rightArmRig.shoulderPivot.rotation.x, -0.34 - recoil * 0.16, 10, dt), -0.06, 0.1);
          rightArmRig.elbowPivot.rotation.x = damp(rightArmRig.elbowPivot.rotation.x, -0.78, 10, dt);
          leftArmRig.shoulderPivot.rotation.set(damp(leftArmRig.shoulderPivot.rotation.x, 0.04 + breathe * 0.025, 10, dt), 0.06, -0.08);
          leftArmRig.elbowPivot.rotation.x = damp(leftArmRig.elbowPivot.rotation.x, -0.22, 10, dt);
          gunMesh.rotation.x = Math.PI / 2 - recoil * 0.22;
        } else {
          leftArmRig.shoulderPivot.rotation.set(damp(leftArmRig.shoulderPivot.rotation.x, breathe * 0.035, 10, dt), 0.05, -0.07);
          rightArmRig.shoulderPivot.rotation.set(damp(rightArmRig.shoulderPivot.rotation.x, -breathe * 0.035, 10, dt), -0.05, 0.07);
          leftArmRig.elbowPivot.rotation.x = damp(leftArmRig.elbowPivot.rotation.x, -0.2, 10, dt);
          rightArmRig.elbowPivot.rotation.x = damp(rightArmRig.elbowPivot.rotation.x, -0.2, 10, dt);
        }
        head.rotation.set(damp(head.rotation.x, 0, 8, dt), Math.sin(elapsed * 0.8) * 0.16, 0);
      }
    }
  };
}
