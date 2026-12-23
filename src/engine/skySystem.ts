import * as THREE from 'three';
import type { ShadowMode, TimeOfDayMode, WeatherMode } from '../types/settings';

export type SkyPresetKey = 'day' | 'sunset' | 'night' | 'monsoon';

export interface CloudSpriteEntry {
  sprite: THREE.Sprite;
  offsetX: number;
  offsetZ: number;
  y: number;
  speed: number;
  layer: 'low' | 'high';
  baseScaleX: number;
  baseScaleY: number;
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

function makeSkyDomeTexture(stops: { pos: number; color: string }[], horizonMist?: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 512;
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
      const mist = ctx.createLinearGradient(0, 212, 0, 296);
      mist.addColorStop(0.0, 'rgba(255,255,255,0)');
      mist.addColorStop(0.45, horizonMist);
      mist.addColorStop(0.58, horizonMist);
      mist.addColorStop(1.0, 'rgba(255,255,255,0)');
      ctx.fillStyle = mist;
      ctx.fillRect(0, 212, 64, 84);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function makeRadialGlowTexture(
  innerColor: string,
  midColor: string,
  outerColor: string,
  size = 256
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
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

function makeSunSurfaceTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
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

function makeMoonTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#d7e0ec';
    ctx.fillRect(0, 0, 256, 256);

    // Subtle sunlit spherical limb shading
    const sphereGrad = ctx.createRadialGradient(112, 112, 24, 128, 128, 148);
    sphereGrad.addColorStop(0.0, 'rgba(248, 251, 255, 0.55)');
    sphereGrad.addColorStop(0.68, 'rgba(185, 200, 222, 0.12)');
    sphereGrad.addColorStop(1.0, 'rgba(72, 88, 116, 0.45)');
    ctx.fillStyle = sphereGrad;
    ctx.fillRect(0, 0, 256, 256);

    // Soft lunar maria (dark basalt plains)
    const maria: [number, number, number, number, number][] = [
      [88, 92, 42, 34, 0.24],
      [148, 86, 36, 28, 0.2],
      [112, 142, 38, 26, 0.16],
      [166, 134, 28, 22, 0.22],
      [74, 152, 24, 18, 0.15]
    ];
    for (const [mx, my, rx, ry, alpha] of maria) {
      const mg = ctx.createRadialGradient(mx, my, 2, mx, my, rx);
      mg.addColorStop(0.0, `rgba(92, 108, 132, ${alpha})`);
      mg.addColorStop(1.0, 'rgba(92, 108, 132, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.ellipse(mx, my, rx, ry, 0.25, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp micro craters with faint lit rims & shadow bowls
    const craters: [number, number, number][] = [
      [126, 110, 12],
      [158, 156, 10],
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
      ctx.fillStyle = 'rgba(70, 84, 108, 0.25)';
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(244, 248, 255, 0.36)';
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

function makeStarSpriteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0.0, 'rgba(255,255,255,1)');
    g.addColorStop(0.28, 'rgba(232,242,255,0.82)');
    g.addColorStop(0.62, 'rgba(180,210,255,0.2)');
    g.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCumulusCloudTexture(variant: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 256, 128);

    const puffSets: [number, number, number, number][][] = [
      // Wide flat-bottomed delta cumulus
      [
        [68, 76, 38, 26],
        [106, 62, 46, 34],
        [148, 56, 48, 36],
        [188, 74, 38, 26],
        [128, 78, 72, 22]
      ],
      // Tall billowing sunlit cumulus
      [
        [72, 78, 36, 24],
        [104, 60, 42, 32],
        [134, 48, 46, 36],
        [168, 64, 40, 28],
        [194, 78, 32, 22],
        [128, 82, 74, 20]
      ],
      // Wispy stretched fair-weather cloud
      [
        [58, 72, 40, 20],
        [104, 64, 52, 24],
        [152, 62, 50, 24],
        [198, 72, 38, 18]
      ]
    ];

    const puffs = puffSets[variant % puffSets.length];

    // 1. Soft cool grey-blue cloud underside shadow puffs
    for (const [px, py, rx, ry] of puffs) {
      const sg = ctx.createRadialGradient(px, py + ry * 0.34, rx * 0.1, px, py + ry * 0.32, rx);
      sg.addColorStop(0.0, 'rgba(148, 168, 198, 0.52)');
      sg.addColorStop(0.58, 'rgba(165, 184, 212, 0.24)');
      sg.addColorStop(1.0, 'rgba(165, 184, 212, 0)');
      ctx.save();
      ctx.translate(px, py + ry * 0.24);
      ctx.scale(1, ry / rx);
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Soft mid-body volume puffs
    for (const [px, py, rx, ry] of puffs) {
      const mg = ctx.createRadialGradient(px, py, rx * 0.08, px, py, rx);
      mg.addColorStop(0.0, 'rgba(244, 248, 255, 0.86)');
      mg.addColorStop(0.55, 'rgba(232, 239, 248, 0.52)');
      mg.addColorStop(1.0, 'rgba(232, 239, 248, 0)');
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(1, ry / rx);
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 3. Crisp bright sunlit top billow highlights
    for (const [px, py, rx, ry] of puffs) {
      const hy = py - ry * 0.28;
      const hr = rx * 0.72;
      const hg = ctx.createRadialGradient(px - rx * 0.08, hy, 2, px, hy, hr);
      hg.addColorStop(0.0, 'rgba(255, 255, 255, 0.92)');
      hg.addColorStop(0.6, 'rgba(255, 252, 246, 0.36)');
      hg.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
      ctx.save();
      ctx.translate(px, hy);
      ctx.scale(1, (ry * 0.76) / hr);
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.arc(0, 0, hr, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildStarDome(
  count: number,
  radius: number,
  size: number,
  seedStart: number,
  starTex: THREE.CanvasTexture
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
    new THREE.Color('#dbeafe'), // pale cool blue
    new THREE.Color('#fef3c7'), // soft warm cream
    new THREE.Color('#e0e7ff')  // faint lavender-white
  ];
  for (let i = 0; i < count; i++) {
    const theta = rand() * Math.PI * 2;
    // Concentrate above horizon (phi in [0.06, 1.44] radians)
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
    map: starTex,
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
  // Balanced hemisphere + directional sunlight
  const hemiLight = new THREE.HemisphereLight(0xbadcff, 0x6b7f55, 1.2);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff4da, 1.95);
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

  // High-resolution procedural gradient Sky Dome (100% WebView-safe MeshBasicMaterial)
  const skyTextures: Record<SkyPresetKey, THREE.CanvasTexture> = {
    day: makeSkyDomeTexture(
      [
        { pos: 0.0, color: '#1b5eb0' },
        { pos: 0.24, color: '#3b82d6' },
        { pos: 0.41, color: '#79b7eb' },
        { pos: 0.50, color: '#cfe6f7' },
        { pos: 0.58, color: '#dbeefa' },
        { pos: 1.0, color: '#9fc5de' }
      ],
      'rgba(226, 243, 255, 0.32)'
    ),
    sunset: makeSkyDomeTexture(
      [
        { pos: 0.0, color: '#21305c' },
        { pos: 0.22, color: '#454878' },
        { pos: 0.38, color: '#b4626a' },
        { pos: 0.47, color: '#ee8858' },
        { pos: 0.53, color: '#f9c27d' },
        { pos: 0.62, color: '#d48e66' },
        { pos: 1.0, color: '#6b4d4f' }
      ],
      'rgba(255, 198, 128, 0.36)'
    ),
    night: makeSkyDomeTexture(
      [
        { pos: 0.0, color: '#030815' },
        { pos: 0.26, color: '#071329' },
        { pos: 0.43, color: '#112546' },
        { pos: 0.52, color: '#1f3961' },
        { pos: 0.62, color: '#12243f' },
        { pos: 1.0, color: '#081222' }
      ],
      'rgba(78, 118, 168, 0.22)'
    ),
    monsoon: makeSkyDomeTexture(
      [
        { pos: 0.0, color: '#2d3b4c' },
        { pos: 0.30, color: '#4d6073' },
        { pos: 0.48, color: '#788a9d' },
        { pos: 0.62, color: '#687b8c' },
        { pos: 1.0, color: '#415160' }
      ],
      'rgba(148, 166, 184, 0.25)'
    )
  };

  let currentSkyKey: SkyPresetKey = 'day';
  const skyMat = new THREE.MeshBasicMaterial({
    map: skyTextures.day,
    side: THREE.BackSide,
    fog: false,
    depthWrite: false
  });
  const skyMesh = new THREE.Mesh(new THREE.SphereGeometry(860, 32, 20), skyMat);
  skyMesh.renderOrder = -20;
  skyMesh.frustumCulled = false;
  scene.add(skyMesh);

  // Two-layer twinkling Starfield (WebView-safe THREE.Points + radial glow sprite)
  const starTex = makeStarSpriteTexture();
  const starsA = buildStarDome(680, 760, 12.5, 4109, starTex);
  const starsB = buildStarDome(460, 748, 17.5, 8821, starTex);
  starsA.points.renderOrder = -15;
  starsB.points.renderOrder = -14;
  scene.add(starsA.points);
  scene.add(starsB.points);

  // Realistic Sun disc + layered additive radial glow halos
  const sunTex = makeSunSurfaceTexture();
  const sunMat = new THREE.MeshBasicMaterial({
    map: sunTex,
    color: '#fffbe6',
    fog: false,
    transparent: true,
    opacity: 1,
    depthWrite: false
  });
  const sunOrb = new THREE.Mesh(new THREE.SphereGeometry(22, 20, 16), sunMat);
  sunOrb.renderOrder = -12;
  scene.add(sunOrb);

  const sunCoronaMat = new THREE.SpriteMaterial({
    map: makeRadialGlowTexture('rgba(255,252,232,0.92)', 'rgba(255,220,130,0.42)', 'rgba(255,175,80,0.08)'),
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false
  });
  const sunCorona = new THREE.Sprite(sunCoronaMat);
  sunCorona.scale.set(145, 145, 1);
  sunCorona.renderOrder = -11;
  scene.add(sunCorona);

  const sunHaloMat = new THREE.SpriteMaterial({
    map: makeRadialGlowTexture('rgba(255,244,200,0.5)', 'rgba(255,204,128,0.22)', 'rgba(255,148,74,0.04)'),
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false
  });
  const sunHalo = new THREE.Sprite(sunHaloMat);
  sunHalo.scale.set(340, 340, 1);
  sunHalo.renderOrder = -11;
  scene.add(sunHalo);

  // Realistic Lunar disc + soft silver-blue moonlight halo
  const moonTex = makeMoonTexture();
  const moonMat = new THREE.MeshBasicMaterial({
    map: moonTex,
    color: '#f0f5fc',
    fog: false,
    transparent: true,
    opacity: 0,
    depthWrite: false
  });
  const moonOrb = new THREE.Mesh(new THREE.SphereGeometry(20, 20, 16), moonMat);
  moonOrb.renderOrder = -12;
  moonOrb.visible = false;
  scene.add(moonOrb);

  const moonHaloMat = new THREE.SpriteMaterial({
    map: makeRadialGlowTexture('rgba(220,235,255,0.65)', 'rgba(150,185,235,0.25)', 'rgba(90,130,200,0.04)'),
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false
  });
  const moonHalo = new THREE.Sprite(moonHaloMat);
  moonHalo.scale.set(165, 165, 1);
  moonHalo.renderOrder = -11;
  moonHalo.visible = false;
  scene.add(moonHalo);

  // Soft multi-puff cumulus cloud textures (2 layers: lower sunlit cumulus + high wisps)
  const cloudTexList = [
    makeCumulusCloudTexture(0),
    makeCumulusCloudTexture(1),
    makeCumulusCloudTexture(2)
  ];
  const cloudSprites: CloudSpriteEntry[] = [];
  const lowCloudMat = new THREE.SpriteMaterial({
    map: cloudTexList[0],
    color: '#ffffff',
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    fog: false
  });
  const highCloudMat = new THREE.SpriteMaterial({
    map: cloudTexList[2],
    color: '#f8fafc',
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    fog: false
  });

  // Deterministic placement so clouds always look balanced on initial menu load
  let cSeed = 7331;
  const cRand = () => {
    cSeed = (cSeed * 16807) % 2147483647;
    return (cSeed - 1) / 2147483646;
  };

  for (let i = 0; i < 26; i++) {
    const isHigh = i >= 16;
    const baseMat = isHigh
      ? highCloudMat.clone()
      : lowCloudMat.clone();
    baseMat.map = cloudTexList[isHigh ? 2 : i % 2];
    const sprite = new THREE.Sprite(baseMat);
    const baseScaleX = isHigh ? 130 + cRand() * 90 : 110 + cRand() * 85;
    const baseScaleY = baseScaleX * (isHigh ? 0.36 : 0.48);
    sprite.scale.set(baseScaleX, baseScaleY, 1);
    const offsetX = (cRand() - 0.5) * 920;
    const offsetZ = (cRand() - 0.5) * 920;
    const y = isHigh ? 185 + cRand() * 48 : 118 + cRand() * 42;
    sprite.position.set(offsetX, y, offsetZ);
    sprite.renderOrder = isHigh ? -9 : -8;
    scene.add(sprite);
    cloudSprites.push({
      sprite,
      offsetX,
      offsetZ,
      y,
      speed: isHigh ? 2.1 + cRand() * 2.0 : 3.8 + cRand() * 3.4,
      layer: isHigh ? 'high' : 'low',
      baseScaleX,
      baseScaleY
    });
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
      // Keep sky dome & starfield centered around camera focus so nothing ever clips out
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

      let skyHex = '#6fb0e8';
      let sunHex = '#fff5d8';
      let sunInt = 1.98;
      let hemiInt = 1.24;
      let fogHex = '#cde5f7';

      // Celestial positioning along clean sky arc
      if (isSunset) {
        skyHex = '#e69463';
        sunHex = '#ffba70';
        sunInt = 1.72;
        hemiInt = 1.04;
        fogHex = '#e7b184';

        // Low golden sun setting over western Tetulia River (-X)
        const sunX = focusX - 490;
        const sunY = 92;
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
        sunHalo.scale.set(420, 420, 1);

        moonOrb.visible = false;
        moonHalo.visible = false;
        starsA.material.opacity = 0.14;
        starsB.material.opacity = 0.1;
      } else if (isNight) {
        skyHex = '#0c1c36';
        sunHex = '#b7d2f8';
        sunInt = 0.92;
        hemiInt = 0.76; // Keep Borhanuddin roads and grass clearly readable at night
        fogHex = '#152a4a';

        sunOrb.visible = false;
        sunCorona.visible = false;
        sunHalo.visible = false;

        // Crisp Moon high over eastern Meghna side (+X)
        const moonX = focusX + 340;
        const moonY = 265;
        const moonZ = focusZ - 320;
        moonOrb.visible = !wet;
        moonHalo.visible = !wet;
        moonOrb.position.set(moonX, moonY, moonZ);
        moonHalo.position.set(moonX, moonY, moonZ);
        moonMat.opacity = wet ? 0.15 : 1.0;
        moonHaloMat.opacity = wet ? 0.08 : 0.78;

        // Gentle twinkling animation across two star layers
        const twA = wet ? 0.0 : 0.72 + Math.sin(elapsed * 1.9) * 0.18;
        const twB = wet ? 0.0 : 0.62 + Math.sin(elapsed * 2.7 + 1.4) * 0.24;
        starsA.material.opacity = twA;
        starsB.material.opacity = twB;
      } else {
        // High bright tropical daylight sun
        const sunX = focusX + 260;
        const sunY = 390;
        const sunZ = focusZ - 290;
        sunOrb.visible = !wet;
        sunCorona.visible = !wet;
        sunHalo.visible = !wet;
        sunOrb.position.set(sunX, sunY, sunZ);
        sunCorona.position.set(sunX, sunY, sunZ);
        sunHalo.position.set(sunX, sunY, sunZ);
        sunMat.color.set('#fffbe8');
        sunMat.opacity = 1.0;
        sunCoronaMat.color.set('#fff2bd');
        sunCoronaMat.opacity = 0.88;
        sunHaloMat.color.set('#ffe7a8');
        sunHaloMat.opacity = 0.52;
        sunHalo.scale.set(320, 320, 1);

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
        skyMat.map = skyTextures[nextSkyKey];
        skyMat.needsUpdate = true;
      }
      skyMat.color.set(flashRemaining > 0 ? '#e2e8f0' : '#ffffff');

      // Update drifting translucent multi-puff clouds anchored relative to focus
      const cloudLowColor = wet
        ? isNight ? '#2c3a4f' : '#7c8ea3'
        : isNight
        ? '#4f6d94'
        : isSunset
        ? '#ffbe92'
        : '#ffffff';
      const cloudHighColor = wet
        ? isNight ? '#36465c' : '#94a3b8'
        : isNight
        ? '#6784ab'
        : isSunset
        ? '#f49984'
        : '#f8fafc';
      const lowOpacity = wet ? (isNight ? 0.42 : 0.78) : isNight ? 0.34 : isSunset ? 0.88 : 0.86;
      const highOpacity = wet ? 0.52 : isNight ? 0.24 : isSunset ? 0.68 : 0.62;
      const windMult = weather === 'monsoon' ? 2.1 : weather === 'rain' ? 1.4 : 1.0;

      for (const c of cloudSprites) {
        c.offsetX += c.speed * windMult * dt;
        if (c.offsetX > 460) c.offsetX = -460;
        c.sprite.position.set(focusX + c.offsetX, c.y, focusZ + c.offsetZ);
        const sm = c.sprite.material as THREE.SpriteMaterial;
        sm.color.set(c.layer === 'low' ? cloudLowColor : cloudHighColor);
        sm.opacity = c.layer === 'low' ? lowOpacity : highOpacity;
      }

      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.set(fogHex);
      }

      // Smoothly sync DirectionalLight sun angle & color with celestial arc
      sunLight.color.set(sunHex);
      sunLight.intensity = sunInt;
      sunLight.castShadow = shadowMode === 'soft';
      sunLight.position.set(
        focusX + (isSunset ? -135 : isNight ? 105 : 88),
        isSunset ? 56 : isNight ? 128 : 148,
        focusZ + (isSunset ? -72 : isNight ? -92 : -62)
      );
      sunLight.target.position.set(focusX, 0, focusZ);
      hemiLight.color.set(isNight ? '#4c6fa3' : isSunset ? '#ffcfb0' : '#badcff');
      hemiLight.groundColor.set(isNight ? '#1b2838' : isSunset ? '#6b5344' : '#6b7f55');
      hemiLight.intensity = hemiInt;

      return { timeLabel, isNight, isSunset, wet, lightningFlash, sunInt, skyHex, fogHex };
    }
  };
}
