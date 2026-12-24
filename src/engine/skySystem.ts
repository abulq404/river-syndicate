import * as THREE from 'three';
import type { ShadowMode, TimeOfDayMode, WeatherMode } from '../types/settings';

export type SkyPresetKey = 'day' | 'sunset' | 'night' | 'monsoon';

export interface CloudSpriteEntry {
  sprite: THREE.Sprite;
  offsetX: number;
  offsetZ: number;
  y: number;
  speed: number;
  layer: 'horizon' | 'low' | 'high';
  baseScaleX: number;
  baseScaleY: number;
  driftPhase: number;
}

export interface SkySystem {
  skyMesh: THREE.Mesh;
  sunOrb: THREE.Mesh;
  cloudSprites: CloudSpriteEntry[];
  sunLight: THREE.DirectionalLight;
  hemiLight: THREE.HemisphereLight;
  update: (
    dt: number,
    elapsed: number,
    timeMode: TimeOfDayMode,
    weather: WeatherMode,
    shadowMode: ShadowMode,
    focusX: number,
    focusZ: number
  ) => {
    timeLabel: string;
    isNight: boolean;
    isSunset: boolean;
    wet: boolean;
    lightningFlash: boolean;
    sunInt: number;
    skyHex: string;
    fogHex: string;
  };
}

function safeCreateCanvas(w: number, h: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function makeSkyDomeTexture(
  stops: { pos: number; color: string }[],
  horizonMist?: string
): THREE.CanvasTexture | null {
  const c = safeCreateCanvas(64, 512);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    for (const s of stops) {
      grad.addColorStop(s.pos, s.color);
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 512);

    if (horizonMist) {
      // Soft atmospheric horizon haze band right around equator (y = 256)
      const mist = ctx.createLinearGradient(0, 224, 0, 290);
      mist.addColorStop(0.0, 'rgba(255,255,255,0)');
      mist.addColorStop(0.46, horizonMist);
      mist.addColorStop(0.58, horizonMist);
      mist.addColorStop(1.0, 'rgba(255,255,255,0)');
      ctx.fillStyle = mist;
      ctx.fillRect(0, 224, 64, 66);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

function makeRadialGlowTexture(
  innerColor: string,
  midColor: string,
  outerColor: string,
  size = 256
): THREE.CanvasTexture | null {
  const c = safeCreateCanvas(size, size);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (ctx) {
    const half = size * 0.5;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0.0, innerColor);
    grad.addColorStop(0.24, midColor);
    grad.addColorStop(0.62, outerColor);
    grad.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSunSurfaceTexture(): THREE.CanvasTexture | null {
  const c = safeCreateCanvas(128, 128);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0.0, '#ffffff');
    g.addColorStop(0.55, '#fff6cc');
    g.addColorStop(0.85, '#ffd478');
    g.addColorStop(1.0, '#ffb347');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMoonTexture(): THREE.CanvasTexture | null {
  const c = safeCreateCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#e0e8f4';
    ctx.fillRect(0, 0, 256, 256);

    const sphereGrad = ctx.createRadialGradient(110, 108, 22, 128, 128, 148);
    sphereGrad.addColorStop(0.0, 'rgba(252, 254, 255, 0.65)');
    sphereGrad.addColorStop(0.68, 'rgba(188, 204, 226, 0.14)');
    sphereGrad.addColorStop(1.0, 'rgba(72, 88, 118, 0.48)');
    ctx.fillStyle = sphereGrad;
    ctx.fillRect(0, 0, 256, 256);

    const maria: [number, number, number, number, number][] = [
      [88, 92, 42, 34, 0.25],
      [148, 86, 36, 28, 0.21],
      [112, 142, 38, 26, 0.18],
      [166, 134, 28, 22, 0.24],
      [74, 152, 24, 18, 0.16]
    ];
    for (const [mx, my, rx, ry, alpha] of maria) {
      const mg = ctx.createRadialGradient(mx, my, 2, mx, my, rx);
      mg.addColorStop(0.0, `rgba(88, 104, 130, ${alpha})`);
      mg.addColorStop(1.0, 'rgba(88, 104, 130, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.ellipse(mx, my, rx, ry, 0.25, 0, Math.PI * 2);
      ctx.fill();
    }

    const craters: [number, number, number][] = [
      [126, 110, 13],
      [158, 156, 11],
      [86, 122, 9],
      [104, 178, 8],
      [172, 106, 7],
      [68, 84, 6],
      [142, 66, 6],
      [122, 194, 11],
      [190, 142, 6],
      [56, 136, 7]
    ];
    for (const [cx, cy, cr] of craters) {
      ctx.fillStyle = 'rgba(66, 80, 106, 0.28)';
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(244, 248, 255, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx - 1.2, cy - 1.2, cr, Math.PI * 0.85, Math.PI * 1.9);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStarSpriteTexture(): THREE.CanvasTexture | null {
  const c = safeCreateCanvas(64, 64);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0.0, 'rgba(255,255,255,1)');
    g.addColorStop(0.28, 'rgba(232,242,255,0.85)');
    g.addColorStop(0.62, 'rgba(180,210,255,0.22)');
    g.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCumulusCloudTexture(variant: number): THREE.CanvasTexture | null {
  const c = safeCreateCanvas(512, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 256);

    const drawEllipticalPuff = (
      px: number,
      py: number,
      rx: number,
      ry: number,
      inner: string,
      mid: string,
      outer: string,
      midStop = 0.58
    ) => {
      const grad = ctx.createRadialGradient(px, py, rx * 0.06, px, py, rx);
      grad.addColorStop(0.0, inner);
      grad.addColorStop(midStop, mid);
      grad.addColorStop(1.0, outer);
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(1, ry / rx);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const puffSets: [number, number, number, number][][] = [
      // 0: Towering dramatic coastal cumulus bank (matches concept art!)
      [
        [98, 174, 74, 42],
        [156, 152, 86, 56],
        [222, 118, 96, 72],
        [296, 102, 104, 80],
        [362, 134, 88, 62],
        [418, 168, 72, 42],
        [256, 180, 176, 40]
      ],
      // 1: Wide sunlit flat-bottomed fair-weather cumulus
      [
        [92, 168, 68, 40],
        [158, 140, 88, 62],
        [244, 128, 98, 70],
        [330, 138, 90, 62],
        [406, 166, 74, 42],
        [256, 182, 182, 38]
      ],
      // 2: Tall sculpted twin-peak delta thunderhead puff
      [
        [114, 172, 72, 42],
        [176, 128, 86, 70],
        [240, 150, 74, 52],
        [312, 104, 96, 78],
        [386, 152, 82, 54],
        [428, 176, 58, 34],
        [264, 184, 178, 36]
      ],
      // 3: Soft airy wispy cloud band
      [
        [102, 148, 82, 34],
        [194, 134, 102, 44],
        [296, 130, 108, 44],
        [394, 146, 86, 36]
      ]
    ];

    const puffs = puffSets[variant % puffSets.length];

    // 1. Soft cool slate-blue flat underside shadow base
    for (const [px, py, rx, ry] of puffs) {
      drawEllipticalPuff(
        px,
        py + ry * 0.34,
        rx * 1.04,
        ry * 0.88,
        'rgba(138, 165, 198, 0.72)',
        'rgba(162, 186, 214, 0.38)',
        'rgba(162, 186, 214, 0)',
        0.52
      );
    }

    // 2. Dense soft cumulus body volume
    for (const [px, py, rx, ry] of puffs) {
      drawEllipticalPuff(
        px,
        py,
        rx,
        ry,
        'rgba(246, 250, 255, 0.96)',
        'rgba(228, 238, 248, 0.68)',
        'rgba(228, 238, 248, 0)',
        0.60
      );
    }

    // 3. Secondary billowing sunlit mid-upper domes
    for (const [px, py, rx, ry] of puffs) {
      drawEllipticalPuff(
        px - rx * 0.08,
        py - ry * 0.24,
        rx * 0.78,
        ry * 0.74,
        'rgba(255, 255, 255, 0.98)',
        'rgba(252, 250, 244, 0.54)',
        'rgba(255, 255, 255, 0)',
        0.56
      );
    }

    // 4. Crisp bright cream-white top sun rim highlights
    for (const [px, py, rx, ry] of puffs) {
      drawEllipticalPuff(
        px - rx * 0.14,
        py - ry * 0.42,
        rx * 0.56,
        ry * 0.48,
        'rgba(255, 255, 252, 0.95)',
        'rgba(255, 252, 242, 0.32)',
        'rgba(255, 255, 255, 0)',
        0.5
      );
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  return tex;
}

function buildStarDome(
  count: number,
  radius: number,
  size: number,
  seedStart: number,
  starTex: THREE.CanvasTexture | null
): { points: THREE.Points; material: THREE.PointsMaterial } {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  let seed = seedStart;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const palette = [
    new THREE.Color('#ffffff'),
    new THREE.Color('#dbeafe'),
    new THREE.Color('#fef3c7'),
    new THREE.Color('#e0e7ff')
  ];
  for (let i = 0; i < count; i++) {
    const theta = rand() * Math.PI * 2;
    const u = 0.08 + rand() * 0.92;
    const phi = Math.acos(u);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi);
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

    const tint = palette[Math.floor(rand() * palette.length)];
    const brightness = 0.65 + rand() * 0.35;
    colors[i * 3] = tint.r * brightness;
    colors[i * 3 + 1] = tint.g * brightness;
    colors[i * 3 + 2] = tint.b * brightness;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    ...(starTex ? { map: starTex } : {}),
    size,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  return { points, material: mat };
}

export function createSkySystem(scene: THREE.Scene, initialShadowMode: ShadowMode): SkySystem {
  const hemiLight = new THREE.HemisphereLight(0xc2e2ff, 0x627d4e, 1.24);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff3d4, 1.92);
  sunLight.position.set(140, 190, 95);
  sunLight.castShadow = initialShadowMode === 'soft';
  sunLight.shadow.mapSize.width = 1024;
  sunLight.shadow.mapSize.height = 1024;
  sunLight.shadow.camera.near = 20;
  sunLight.shadow.camera.far = 420;
  const sd = 145;
  sunLight.shadow.camera.left = -sd;
  sunLight.shadow.camera.right = sd;
  sunLight.shadow.camera.top = sd;
  sunLight.shadow.camera.bottom = -sd;
  sunLight.shadow.bias = -0.0004;
  sunLight.shadow.normalBias = 0.04;
  scene.add(sunLight);
  scene.add(sunLight.target);

  // Bright luminous azure daytime sky matching coastal concept image
  const skyTextures: Record<SkyPresetKey, THREE.CanvasTexture | null> = {
    day: makeSkyDomeTexture(
      [
        { pos: 0.0, color: '#1a63c4' },
        { pos: 0.22, color: '#398ce0' },
        { pos: 0.38, color: '#72b7f0' },
        { pos: 0.49, color: '#c4e4fa' },
        { pos: 0.56, color: '#e2f2fc' },
        { pos: 1.0, color: '#9cc8e6' }
      ],
      'rgba(232, 246, 255, 0.34)'
    ),
    sunset: makeSkyDomeTexture(
      [
        { pos: 0.0, color: '#1f2e5e' },
        { pos: 0.20, color: '#45487c' },
        { pos: 0.36, color: '#b8626e' },
        { pos: 0.46, color: '#f08a56' },
        { pos: 0.53, color: '#fac47c' },
        { pos: 0.62, color: '#d48e64' },
        { pos: 1.0, color: '#6b4d4f' }
      ],
      'rgba(255, 200, 128, 0.38)'
    ),
    night: makeSkyDomeTexture(
      [
        { pos: 0.0, color: '#030816' },
        { pos: 0.26, color: '#08152e' },
        { pos: 0.43, color: '#13294d' },
        { pos: 0.52, color: '#213d68' },
        { pos: 0.62, color: '#132642' },
        { pos: 1.0, color: '#091426' }
      ],
      'rgba(82, 124, 174, 0.24)'
    ),
    monsoon: makeSkyDomeTexture(
      [
        { pos: 0.0, color: '#2c3a4b' },
        { pos: 0.30, color: '#4a5f73' },
        { pos: 0.48, color: '#788b9f' },
        { pos: 0.62, color: '#687b8d' },
        { pos: 1.0, color: '#405060' }
      ],
      'rgba(150, 168, 186, 0.28)'
    )
  };

  let currentSkyKey: SkyPresetKey = 'day';
  const skyMat = new THREE.MeshBasicMaterial({
    ...(skyTextures.day ? { map: skyTextures.day } : { color: '#499be8' }),
    side: THREE.BackSide,
    fog: false,
    depthWrite: false
  });
  const skyMesh = new THREE.Mesh(new THREE.SphereGeometry(860, 32, 20), skyMat);
  skyMesh.renderOrder = -20;
  skyMesh.frustumCulled = false;
  scene.add(skyMesh);

  // Two-layer twinkling Starfield
  const starTex = makeStarSpriteTexture();
  const starsA = buildStarDome(720, 760, 13, 4109, starTex);
  const starsB = buildStarDome(480, 748, 18, 8821, starTex);
  starsA.points.renderOrder = -15;
  starsB.points.renderOrder = -14;
  scene.add(starsA.points);
  scene.add(starsB.points);

  // Warm Glowing Sun + layered additive halos
  const sunTex = makeSunSurfaceTexture();
  const sunMat = new THREE.MeshBasicMaterial({
    ...(sunTex ? { map: sunTex } : {}),
    color: '#fffbe6',
    fog: false,
    transparent: true,
    opacity: 1,
    depthWrite: false
  });
  const sunOrb = new THREE.Mesh(new THREE.SphereGeometry(24, 20, 16), sunMat);
  sunOrb.renderOrder = -12;
  scene.add(sunOrb);

  const sunCoronaTex = makeRadialGlowTexture(
    'rgba(255,252,232,0.92)',
    'rgba(255,220,130,0.44)',
    'rgba(255,175,80,0.08)'
  );
  const sunCoronaMat = new THREE.SpriteMaterial({
    ...(sunCoronaTex ? { map: sunCoronaTex } : {}),
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false
  });
  const sunCorona = new THREE.Sprite(sunCoronaMat);
  sunCorona.scale.set(160, 160, 1);
  sunCorona.renderOrder = -11;
  scene.add(sunCorona);

  const sunHaloTex = makeRadialGlowTexture(
    'rgba(255,244,200,0.52)',
    'rgba(255,204,128,0.22)',
    'rgba(255,148,74,0.04)'
  );
  const sunHaloMat = new THREE.SpriteMaterial({
    ...(sunHaloTex ? { map: sunHaloTex } : {}),
    transparent: true,
    opacity: 0.68,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false
  });
  const sunHalo = new THREE.Sprite(sunHaloMat);
  sunHalo.scale.set(360, 360, 1);
  sunHalo.renderOrder = -11;
  scene.add(sunHalo);

  // Detailed Cratered Moon + soft moonlight halo
  const moonTex = makeMoonTexture();
  const moonMat = new THREE.MeshBasicMaterial({
    ...(moonTex ? { map: moonTex } : {}),
    color: '#f2f6fd',
    fog: false,
    transparent: true,
    opacity: 0,
    depthWrite: false
  });
  const moonOrb = new THREE.Mesh(new THREE.SphereGeometry(22, 20, 16), moonMat);
  moonOrb.renderOrder = -12;
  moonOrb.visible = false;
  scene.add(moonOrb);

  const moonHaloTex = makeRadialGlowTexture(
    'rgba(220,235,255,0.68)',
    'rgba(150,185,235,0.26)',
    'rgba(90,130,200,0.04)'
  );
  const moonHaloMat = new THREE.SpriteMaterial({
    ...(moonHaloTex ? { map: moonHaloTex } : {}),
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false
  });
  const moonHalo = new THREE.Sprite(moonHaloMat);
  moonHalo.scale.set(175, 175, 1);
  moonHalo.renderOrder = -11;
  moonHalo.visible = false;
  scene.add(moonHalo);

  // 4 high-resolution sculpted cumulus textures
  const cloudTexList = [
    makeCumulusCloudTexture(0),
    makeCumulusCloudTexture(1),
    makeCumulusCloudTexture(2),
    makeCumulusCloudTexture(3)
  ];
  const cloudSprites: CloudSpriteEntry[] = [];

  let cSeed = 7331;
  const cRand = () => {
    cSeed = (cSeed * 16807) % 2147483647;
    return (cSeed - 1) / 2147483646;
  };

  const pushCloud = (
    layer: 'horizon' | 'low' | 'high',
    texIdx: number,
    offsetX: number,
    offsetZ: number,
    y: number,
    scaleX: number,
    aspect: number,
    speed: number
  ) => {
    const tex = cloudTexList[texIdx % cloudTexList.length];
    const mat = new THREE.SpriteMaterial({
      ...(tex ? { map: tex } : {}),
      color: '#ffffff',
      transparent: true,
      opacity: layer === 'horizon' ? 0.94 : layer === 'low' ? 0.90 : 0.72,
      depthWrite: false,
      fog: false
    });
    const sprite = new THREE.Sprite(mat);
    const scaleY = scaleX * aspect;
    sprite.scale.set(scaleX, scaleY, 1);
    sprite.position.set(offsetX, y, offsetZ);
    sprite.renderOrder = layer === 'high' ? -10 : layer === 'low' ? -9 : -8;
    scene.add(sprite);
    cloudSprites.push({
      sprite,
      offsetX,
      offsetZ,
      y,
      speed,
      layer,
      baseScaleX: scaleX,
      baseScaleY: scaleY,
      driftPhase: cRand() * Math.PI * 2
    });
  };

  // Layer 1: 16 large coastal cumulus cloud banks right above horizon (y = 42..86 at r = 380..540)
  // Clearly visible right behind palm trees and town buildings from LIVE 3rd-person camera!
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2 + (cRand() - 0.5) * 0.22;
    const radius = 380 + cRand() * 140;
    const ox = Math.cos(angle) * radius;
    const oz = Math.sin(angle) * radius;
    const y = 44 + cRand() * 44;
    const sx = 195 + cRand() * 135;
    pushCloud('horizon', i % 3, ox, oz, y, sx, 0.46 + cRand() * 0.1, 2.2 + cRand() * 1.8);
  }

  // Layer 2: 12 bright mid-altitude billowing cumulus clouds (y = 96..148 at r = 240..460)
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + (cRand() - 0.5) * 0.28;
    const radius = 250 + cRand() * 210;
    const ox = Math.cos(angle) * radius;
    const oz = Math.sin(angle) * radius;
    const y = 96 + cRand() * 52;
    const sx = 165 + cRand() * 115;
    pushCloud('low', (i + 1) % 3, ox, oz, y, sx, 0.48 + cRand() * 0.08, 3.4 + cRand() * 2.6);
  }

  // Layer 3: 10 high wispy fair-weather clouds (y = 175..235)
  for (let i = 0; i < 10; i++) {
    const ox = (cRand() - 0.5) * 860;
    const oz = (cRand() - 0.5) * 860;
    const y = 175 + cRand() * 60;
    const sx = 180 + cRand() * 110;
    pushCloud('high', 3, ox, oz, y, sx, 0.34, 1.8 + cRand() * 1.5);
  }

  let thunderTimer = 7 + Math.random() * 10;
  let flashRemaining = 0;

  return {
    skyMesh,
    sunOrb,
    cloudSprites,
    sunLight,
    hemiLight,
    update(dt, elapsed, timeMode, weather, shadowMode, focusX, focusZ) {
      skyMesh.position.set(focusX, 0, focusZ);
      starsA.points.position.set(focusX, 0, focusZ);
      starsB.points.position.set(focusX, 0, focusZ);

      let phase = 0.25;
      let timeLabel = 'DAY';
      if (timeMode === 'day') {
        phase = 0.25;
        timeLabel = 'DAY';
      } else if (timeMode === 'sunset') {
        phase = 0.64;
        timeLabel = 'SUNSET';
      } else if (timeMode === 'night') {
        phase = 0.92;
        timeLabel = 'NIGHT';
      } else {
        phase = (elapsed * 0.008 + 0.24) % 1;
        timeLabel = phase < 0.48 ? 'DAY' : phase < 0.74 ? 'SUNSET' : 'NIGHT';
      }

      const isNight = phase >= 0.74 || phase < 0.06;
      const isSunset = phase >= 0.48 && phase < 0.74;
      const wet = weather === 'rain' || weather === 'monsoon';

      let skyHex = '#59a6e8';
      let sunHex = '#fff4d4';
      let sunInt = 1.92;
      let hemiInt = 1.24;
      let fogHex = '#cfe8fa';

      if (isSunset) {
        skyHex = '#e69463';
        sunHex = '#ffba70';
        sunInt = 1.72;
        hemiInt = 1.04;
        fogHex = '#eab689';

        const sunX = focusX - 490;
        const sunY = 88;
        const sunZ = focusZ - 260;
        sunOrb.visible = !wet;
        sunCorona.visible = !wet;
        sunHalo.visible = !wet;
        sunOrb.position.set(sunX, sunY, sunZ);
        sunCorona.position.set(sunX, sunY, sunZ);
        sunHalo.position.set(sunX, sunY, sunZ);
        sunMat.color.set('#ffd08a');
        sunMat.opacity = 1.0;
        sunCoronaMat.color.set('#ffb067');
        sunCoronaMat.opacity = 0.95;
        sunHaloMat.color.set('#ff8f52');
        sunHaloMat.opacity = 0.82;
        sunHalo.scale.set(440, 440, 1);

        moonOrb.visible = false;
        moonHalo.visible = false;
        starsA.material.opacity = 0.14;
        starsB.material.opacity = 0.1;
      } else if (isNight) {
        skyHex = '#0c1c36';
        sunHex = '#b7d2f8';
        sunInt = 0.92;
        hemiInt = 0.78;
        fogHex = '#152a4a';

        sunOrb.visible = false;
        sunCorona.visible = false;
        sunHalo.visible = false;

        const moonX = focusX + 340;
        const moonY = 235;
        const moonZ = focusZ - 320;
        moonOrb.visible = !wet;
        moonHalo.visible = !wet;
        moonOrb.position.set(moonX, moonY, moonZ);
        moonHalo.position.set(moonX, moonY, moonZ);
        moonMat.opacity = wet ? 0.15 : 1.0;
        moonHaloMat.opacity = wet ? 0.08 : 0.78;

        const twA = wet ? 0.0 : 0.72 + Math.sin(elapsed * 1.9) * 0.18;
        const twB = wet ? 0.0 : 0.62 + Math.sin(elapsed * 2.7 + 1.4) * 0.24;
        starsA.material.opacity = twA;
        starsB.material.opacity = twB;
      } else {
        // Warm visible daylight sun positioned forward-right above riverfront horizon
        const sunX = focusX + 310;
        const sunY = 285;
        const sunZ = focusZ - 360;
        sunOrb.visible = !wet;
        sunCorona.visible = !wet;
        sunHalo.visible = !wet;
        sunOrb.position.set(sunX, sunY, sunZ);
        sunCorona.position.set(sunX, sunY, sunZ);
        sunHalo.position.set(sunX, sunY, sunZ);
        sunMat.color.set('#fffbe8');
        sunMat.opacity = 1.0;
        sunCoronaMat.color.set('#fff2bd');
        sunCoronaMat.opacity = 0.9;
        sunHaloMat.color.set('#ffe7a8');
        sunHaloMat.opacity = 0.52;
        sunHalo.scale.set(340, 340, 1);

        moonOrb.visible = false;
        moonHalo.visible = false;
        starsA.material.opacity = 0;
        starsB.material.opacity = 0;
      }

      let lightningFlash = false;
      if (wet) {
        skyHex = isNight ? '#0e1b2f' : '#657a8f';
        fogHex = isNight ? '#132238' : '#7b8ea0';
        sunInt *= weather === 'monsoon' ? 0.65 : 0.78;
        if (weather === 'monsoon') {
          thunderTimer -= dt;
          if (thunderTimer <= 0) {
            thunderTimer = 6 + Math.random() * 11;
            flashRemaining = 0.16;
            lightningFlash = true;
          }
          if (flashRemaining > 0) {
            flashRemaining -= dt;
            sunInt += 3.0;
            skyHex = '#cbd5e1';
          }
        }
      }

      const nextSkyKey: SkyPresetKey = wet
        ? 'monsoon'
        : isNight
        ? 'night'
        : isSunset
        ? 'sunset'
        : 'day';
      if (nextSkyKey !== currentSkyKey) {
        currentSkyKey = nextSkyKey;
        const nextTex = skyTextures[nextSkyKey];
        if (nextTex) {
          skyMat.map = nextTex;
          skyMat.needsUpdate = true;
        }
      }
      skyMat.color.set(flashRemaining > 0 ? '#e2e8f0' : '#ffffff');

      // Drifting sunlit cumulus cloud tinting & wrapping
      const horizonColor = wet
        ? isNight ? '#2a394e' : '#74879c'
        : isNight
        ? '#456288'
        : isSunset
        ? '#ffc48f'
        : '#ffffff';
      const lowColor = wet
        ? isNight ? '#2f3f56' : '#8092a6'
        : isNight
        ? '#53729b'
        : isSunset
        ? '#ffb380'
        : '#ffffff';
      const highColor = wet
        ? isNight ? '#38485e' : '#94a3b8'
        : isNight
        ? '#6885ad'
        : isSunset
        ? '#f5957e'
        : '#f8fcff';
      const windMult = weather === 'monsoon' ? 2.1 : weather === 'rain' ? 1.4 : 1.0;

      for (const c of cloudSprites) {
        c.offsetX += c.speed * windMult * dt;
        const limit = c.layer === 'horizon' ? 620 : 540;
        if (c.offsetX > limit) c.offsetX = -limit;
        c.sprite.position.set(
          focusX + c.offsetX,
          c.y + Math.sin(elapsed * 0.25 + c.driftPhase) * 1.4,
          focusZ + c.offsetZ
        );
        const sm = c.sprite.material as THREE.SpriteMaterial;
        sm.color.set(
          c.layer === 'horizon' ? horizonColor : c.layer === 'low' ? lowColor : highColor
        );
        sm.opacity = wet
          ? isNight ? 0.44 : 0.82
          : isNight
          ? c.layer === 'horizon' ? 0.36 : 0.26
          : isSunset
          ? c.layer === 'horizon' ? 0.94 : 0.82
          : c.layer === 'horizon' ? 0.94 : c.layer === 'low' ? 0.90 : 0.72;
      }

      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.set(fogHex);
      }

      sunLight.color.set(sunHex);
      sunLight.intensity = sunInt;
      sunLight.castShadow = shadowMode === 'soft';
      sunLight.position.set(
        focusX + (isSunset ? -135 : isNight ? 105 : 92),
        isSunset ? 56 : isNight ? 128 : 148,
        focusZ + (isSunset ? -72 : isNight ? -92 : -62)
      );
      sunLight.target.position.set(focusX, 0, focusZ);
      hemiLight.color.set(isNight ? '#4c6fa3' : isSunset ? '#ffcfb0' : '#c2e2ff');
      hemiLight.groundColor.set(isNight ? '#1b2838' : isSunset ? '#6b5344' : '#627d4e');
      hemiLight.intensity = hemiInt;

      return { timeLabel, isNight, isSunset, wet, lightningFlash, sunInt, skyHex, fogHex };
    }
  };
}
