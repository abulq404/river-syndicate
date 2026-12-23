import * as THREE from 'three';
import type { LandmarkDef, MapConfig } from '../maps/types';
import type { ShadowMode, TimeOfDayMode, WeatherMode } from '../types/settings';
import { createSkySystem } from './skySystem';

export interface ColliderBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  height: number;
  isProtected?: boolean;
}

export interface WorldHandles {
  group: THREE.Group;
  colliders: ColliderBox[];
  waterMeshes: THREE.Mesh[];
  streetlampMaterials: THREE.MeshBasicMaterial[];
  garageRing: THREE.Mesh | null;
  flareFlame: THREE.Mesh | null;
  ambientBoats: { mesh: THREE.Group; baseX: number; baseZ: number; speed: number; range: number; phase: number }[];
  palmCrowns: { group: THREE.Group; phase: number }[];
  clouds: { group: THREE.Group; speed: number; baseZ: number }[];
  roadMaterials: THREE.MeshStandardMaterial[];
  rainPoints: THREE.Points | null;
  sunLight: THREE.DirectionalLight;
  hemiLight: THREE.HemisphereLight;
  skyMesh: THREE.Mesh;
  sunOrb: THREE.Mesh;
  getGroundHeight: (x: number, z: number) => number;
  isWaterAt: (x: number, z: number) => boolean;
  isOnBridge: (x: number, z: number) => boolean;
  update: (
    dt: number,
    elapsed: number,
    timeMode: TimeOfDayMode,
    weather: WeatherMode,
    shadowMode: ShadowMode,
    focusX: number,
    focusZ: number
  ) => { timeLabel: string; weatherLabel: string; isNight: boolean; lightningFlash: boolean };
}

function makeCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.floor(width));
  canvas.height = Math.max(1, Math.floor(height));
  const ctx = canvas.getContext('2d');
  if (ctx) {
    draw(ctx, canvas.width, canvas.height);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSignTexture(text: string, bg: string, fg: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 96);
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 504, 88);
  ctx.fillStyle = fg;
  ctx.font = 'bold 32px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text.toUpperCase(), 256, 50);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGrassTexture(): THREE.CanvasTexture {
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#5c9449';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 820; i++) {
        const s = Math.random();
        ctx.fillStyle = s > 0.66 ? '#6ca456' : s > 0.33 ? '#4f853e' : '#77ad5c';
        ctx.fillRect(Math.random() * w, Math.random() * h, 4 + Math.random() * 10, 4 + Math.random() * 10);
      }
      // Subtle warm meadow variation
      ctx.fillStyle = 'rgba(182, 168, 92, 0.16)';
      for (let i = 0; i < 24; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 10 + Math.random() * 20, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    22,
    22
  );
}

function makePaddyTexture(variant: 'green' | 'gold' | 'fresh'): THREE.CanvasTexture {
  const base = variant === 'gold' ? '#b8a94a' : variant === 'fresh' ? '#6db34a' : '#4a8c3f';
  const rowA = variant === 'gold' ? '#c8ba58' : variant === 'fresh' ? '#7ec459' : '#589d4c';
  const rowB = variant === 'gold' ? '#9c8f3b' : variant === 'fresh' ? '#5ea03e' : '#3e7735';
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 16) {
        ctx.fillStyle = (y / 16) % 2 === 0 ? rowA : rowB;
        ctx.fillRect(0, y, w, 9);
      }
      // Raised mud ridge border
      ctx.strokeStyle = '#7a6845';
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, w - 8, h - 8);
    },
    2,
    2
  );
}

function makeWaterTexture(): THREE.CanvasTexture {
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#197996');
      grad.addColorStop(0.5, '#2296b5');
      grad.addColorStop(1, '#166c87');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(225, 248, 255, 0.34)';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 48; i++) {
        const y = Math.random() * h;
        const x = Math.random() * w;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + 20, y - 5, x + 42, y);
        ctx.stroke();
      }
    },
    8,
    14
  );
}

function makeRoadTexture(
  width: number,
  length: number,
  hasCenterLine: boolean,
  surface: 'asphalt' | 'brick' = 'asphalt'
): THREE.CanvasTexture {
  const repeatY = Math.max(1, Math.round(length / 18));
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      if (surface === 'brick') {
        // Dusty tan brick village lane
        ctx.fillStyle = '#a07a5c';
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 16) {
          const offset = (y / 16) % 2 === 0 ? 0 : 16;
          for (let x = -16; x < w + 16; x += 32) {
            ctx.fillStyle = (x + y) % 3 === 0 ? '#b28765' : '#967052';
            ctx.fillRect(x + offset + 1, y + 1, 30, 14);
          }
        }
        ctx.fillStyle = '#7c8266';
        ctx.fillRect(0, 0, 14, h);
        ctx.fillRect(w - 14, 0, 14, h);
        return;
      }

      // Rich multi-tone weathered charcoal asphalt (never crushed black)
      ctx.fillStyle = '#40464f';
      ctx.fillRect(0, 0, w, h);

      // Subtle tire-wear lighter tracks
      ctx.fillStyle = '#4e5560';
      ctx.fillRect(54, 0, 42, h);
      ctx.fillRect(160, 0, 42, h);

      // Subtle dark tar repair seams
      ctx.strokeStyle = 'rgba(30, 34, 40, 0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(42, 34);
      ctx.lineTo(106, 68);
      ctx.moveTo(188, 148);
      ctx.lineTo(148, 208);
      ctx.stroke();

      // Fine mineral aggregate speckle grain
      for (let i = 0; i < 950; i++) {
        const v = 54 + Math.floor(Math.random() * 48);
        ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
        ctx.fillRect(Math.random() * w, Math.random() * h, 2.2, 2.2);
      }

      // Warm concrete/dust side shoulders + crisp curb lip
      ctx.fillStyle = '#8b8d87';
      ctx.fillRect(0, 0, 14, h);
      ctx.fillRect(w - 14, 0, 14, h);
      ctx.fillStyle = '#cbd0d4';
      ctx.fillRect(10, 0, 4, h);
      ctx.fillRect(w - 14, 0, 4, h);

      // Crisp white edge lines
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(20, 0, 6, h);
      ctx.fillRect(w - 26, 0, 6, h);

      if (hasCenterLine) {
        ctx.fillStyle = width >= 13 ? '#facc15' : '#f1f5f9';
        ctx.fillRect(w / 2 - 4, 20, 8, 94);
        ctx.fillRect(w / 2 - 4, 148, 8, 94);
      }
    },
    1,
    repeatY
  );
}

function makePalmBarkTexture(): THREE.CanvasTexture {
  return makeCanvasTexture(
    128,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#75533a';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 14) {
        ctx.fillStyle = y % 28 === 0 ? '#5c3f2b' : '#896346';
        ctx.fillRect(0, y, w, 5);
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(0, y + 5, w, 2);
      }
    },
    1,
    3
  );
}

function makeCurvedFrondGeometry(): THREE.BufferGeometry {
  // Smooth arched drooping coconut palm frond blade (zero flat rectangular box look!)
  const segments = 7;
  const len = 4.9;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const z = t * len;
    const y = Math.sin(t * Math.PI * 0.68) * 0.72 - t * t * 1.65;
    const halfW = Math.sin(Math.pow(t, 0.72) * Math.PI) * 0.62 + 0.04;
    // Slight V-fold ridge along frond center spine
    positions.push(-halfW, y - 0.14 * t, z);
    uvs.push(0, t);
    positions.push(0, y + 0.08, z);
    uvs.push(0.5, t);
    positions.push(halfW, y - 0.14 * t, z);
    uvs.push(1, t);
  }
  for (let i = 0; i < segments; i++) {
    const row = i * 3;
    const next = (i + 1) * 3;
    indices.push(row, next, row + 1);
    indices.push(row + 1, next, next + 1);
    indices.push(row + 1, next + 1, row + 2);
    indices.push(row + 2, next + 1, next + 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function makeCorrugatedTexture(baseHex: string, hasLouvers = false): THREE.CanvasTexture {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, w, h);
    // Crisp vertical corrugated metal ribs
    for (let x = 0; x < w; x += 12) {
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fillRect(x, 0, 4, h);
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.fillRect(x + 4, 0, 3, h);
    }
    if (hasLouvers) {
      ctx.fillStyle = '#334155';
      ctx.fillRect(28, 38, 84, 52);
      ctx.fillRect(144, 38, 84, 52);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      for (let ly = 46; ly < 88; ly += 8) {
        ctx.beginPath();
        ctx.moveTo(30, ly);
        ctx.lineTo(110, ly);
        ctx.moveTo(146, ly);
        ctx.lineTo(226, ly);
        ctx.stroke();
      }
      // Industrial service bay doors
      ctx.fillStyle = '#475569';
      ctx.fillRect(96, 156, 64, 100);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 4;
      ctx.strokeRect(96, 156, 64, 100);
    }
  });
}

function makeWindowWallTexture(baseColor: string): THREE.CanvasTexture {
  return makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(0,0,0,0.07)';
    for (let y = 0; y < h; y += 32) {
      ctx.fillRect(0, y, w, 2);
    }
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const x = 18 + c * 58;
        const y = 24 + r * 58;
        ctx.fillStyle = '#243447';
        ctx.fillRect(x, y, 28, 32);
        ctx.fillStyle = Math.random() > 0.3 ? 'rgba(125, 211, 252, 0.48)' : 'rgba(253, 230, 138, 0.5)';
        ctx.fillRect(x + 3, y + 3, 22, 26);
      }
    }
  });
}

function makeNetTexture(): THREE.CanvasTexture {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.78)';
    ctx.lineWidth = 3;
    for (let i = 0; i <= w; i += 16) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, h);
      ctx.moveTo(0, i);
      ctx.lineTo(w, i);
      ctx.stroke();
    }
  });
}

export function buildBorhanuddinWorld(
  scene: THREE.Scene,
  map: MapConfig,
  initialShadowMode: ShadowMode
): WorldHandles {
  const group = new THREE.Group();
  const colliders: ColliderBox[] = [];
  const waterMeshes: THREE.Mesh[] = [];
  const streetlampMaterials: THREE.MeshBasicMaterial[] = [];
  const ambientBoats: WorldHandles['ambientBoats'] = [];
  const palmCrowns: WorldHandles['palmCrowns'] = [];
  const clouds: WorldHandles['clouds'] = [];
  const roadMaterials: THREE.MeshStandardMaterial[] = [];
  const stackPlumes: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];

  // Rich Atmospheric Sky System (Day, Sunset, Night, Monsoon — zero custom GLSL shaders!)
  const skySystem = createSkySystem(scene, initialShadowMode);
  const { skyMesh, sunOrb, sunLight, hemiLight } = skySystem;

  // =========================================================================
  // 100% FLAT ALLUVIAL DELTA ISLAND (ZERO HILLS, ZERO MOUNTAINS, ZERO BUMPS!)
  // =========================================================================
  const islandMinX = map.water.tetuliaMaxX;
  const islandMaxX = map.water.meghnaMinX;
  const islandWidth = islandMaxX - islandMinX;
  const islandDepth = map.worldHalfSize * 1.95;
  const grassTex = makeGrassTexture();

  const groundGeo = new THREE.PlaneGeometry(islandWidth, islandDepth, 40, 48);
  groundGeo.rotateX(-Math.PI / 2);
  const gPos = groundGeo.attributes.position as THREE.BufferAttribute;
  const gColors = new Float32Array(gPos.count * 3);
  const flatGreen = new THREE.Color('#d9e8d2');
  const sandyBank = new THREE.Color('#c9b58e');
  const canalBed = new THREE.Color('#2c6b70');
  const tmpCol = new THREE.Color();

  for (let i = 0; i < gPos.count; i++) {
    const lx = gPos.getX(i) + (islandMinX + islandMaxX) * 0.5;
    const lz = gPos.getZ(i);
    const cz = map.water.canalCenterZ(lx);
    const distCanal = Math.abs(lz - cz);
    const edgeWest = lx - islandMinX;
    const edgeEast = islandMaxX - lx;

    let y = 0; // Strictly flat delta plain!
    tmpCol.copy(flatGreen);

    if (distCanal < map.water.canalHalfWidth + 5) {
      const t = Math.max(0, Math.min(1, (distCanal - map.water.canalHalfWidth) / 5));
      y = -1.9 * (1 - t); // Only canal bed dips cleanly under water
      tmpCol.copy(canalBed).lerp(sandyBank, t);
    } else if (edgeWest < 10) {
      const t = edgeWest / 10;
      y = -1.3 * (1 - t); // Gentle flat sandy embankment sloping into Tetulia River
      tmpCol.copy(sandyBank).lerp(flatGreen, t);
    } else if (edgeEast < 10) {
      const t = edgeEast / 10;
      y = -1.3 * (1 - t); // Gentle flat sandy embankment sloping into Meghna River
      tmpCol.copy(sandyBank).lerp(flatGreen, t);
    }

    gPos.setY(i, y);
    gColors[i * 3] = tmpCol.r;
    gColors[i * 3 + 1] = tmpCol.g;
    gColors[i * 3 + 2] = tmpCol.b;
  }
  groundGeo.setAttribute('color', new THREE.BufferAttribute(gColors, 3));
  groundGeo.computeVertexNormals();

  const groundMat = new THREE.MeshStandardMaterial({
    map: grassTex,
    vertexColors: true,
    roughness: 0.9,
    metalness: 0.02
  });
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.position.set((islandMinX + islandMaxX) * 0.5, 0, 0);
  groundMesh.receiveShadow = true;
  group.add(groundMesh);

  // Paddy Field Plots (Warm Greens & Golden Harvest Plots)
  const paddyTexCache = {
    green: makePaddyTexture('green'),
    gold: makePaddyTexture('gold'),
    fresh: makePaddyTexture('fresh')
  };
  for (const plot of map.paddyPlots) {
    const pm = new THREE.Mesh(
      new THREE.PlaneGeometry(plot.width, plot.depth),
      new THREE.MeshStandardMaterial({ map: paddyTexCache[plot.variant], roughness: 0.92 })
    );
    pm.rotation.x = -Math.PI / 2;
    pm.position.set(plot.x, 0.025, plot.z);
    pm.receiveShadow = true;
    group.add(pm);
  }

  // Reflective Village Ponds
  const waterTex = makeWaterTexture();
  const waterMat = new THREE.MeshStandardMaterial({
    map: waterTex,
    color: '#2596b8',
    roughness: 0.16,
    metalness: 0.32,
    transparent: true,
    opacity: 0.92
  });
  const pondBankMat = new THREE.MeshStandardMaterial({ color: '#b5a27b', roughness: 0.9 });
  for (const pond of map.ponds) {
    const bank = new THREE.Mesh(
      new THREE.PlaneGeometry(pond.width + 4.5, pond.depth + 4.5),
      pondBankMat
    );
    bank.rotation.x = -Math.PI / 2;
    bank.position.set(pond.x, 0.02, pond.z);
    group.add(bank);

    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(pond.width, pond.depth),
      waterMat
    );
    water.rotation.x = -Math.PI / 2;
    water.position.set(pond.x, 0.04, pond.z);
    group.add(water);
  }

  // River Embankment concrete strips
  const bankMat = new THREE.MeshStandardMaterial({ color: '#b5bac0', roughness: 0.85 });
  const westEmbankment = new THREE.Mesh(new THREE.BoxGeometry(6, 1.8, 560), bankMat);
  westEmbankment.position.set(islandMinX + 3, -0.7, -15);
  westEmbankment.receiveShadow = true;
  group.add(westEmbankment);

  const eastEmbankment = new THREE.Mesh(new THREE.BoxGeometry(6, 1.8, 560), bankMat);
  eastEmbankment.position.set(islandMaxX - 3, -0.7, -15);
  eastEmbankment.receiveShadow = true;
  group.add(eastEmbankment);

  // Animated Tetulia River, Meghna River, and Deula Khal Canal
  const addWaterPlane = (w: number, d: number, x: number, z: number) => {
    const geo = new THREE.PlaneGeometry(w, d, 8, 12);
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, waterMat);
    mesh.position.set(x, map.waterLevel, z);
    mesh.receiveShadow = true;
    group.add(mesh);
    waterMeshes.push(mesh);
  };
  addWaterPlane(360, map.worldHalfSize * 2.6, islandMinX - 180, 0);
  addWaterPlane(360, map.worldHalfSize * 2.6, islandMaxX + 180, 0);
  addWaterPlane(islandWidth + 60, 46, (islandMinX + islandMaxX) * 0.5, 44);

  // Ambient wooden boats on rivers
  const buildCountryBoat = (color: string) => {
    const b = new THREE.Group();
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.9, 8.2),
      new THREE.MeshStandardMaterial({ color, roughness: 0.78 })
    );
    hull.position.y = 0.25;
    b.add(hull);
    const roof = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.35, 4.0, 10, 1, false, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: '#92400e', roughness: 0.85 })
    );
    roof.rotation.z = Math.PI / 2;
    roof.rotation.y = Math.PI / 2;
    roof.position.set(0, 0.9, -0.3);
    b.add(roof);
    return b;
  };
  for (let i = 0; i < 6; i++) {
    const isWest = i < 3;
    const bx = isWest ? islandMinX - 45 - i * 32 : islandMaxX + 45 + (i - 3) * 36;
    const bz = -180 + (i % 3) * 165;
    const boat = buildCountryBoat(i % 2 === 0 ? '#6b4226' : '#253549');
    boat.position.set(bx, map.waterLevel + 0.14, bz);
    group.add(boat);
    ambientBoats.push({
      mesh: boat,
      baseX: bx,
      baseZ: bz,
      speed: 0.22 + Math.random() * 0.18,
      range: 45 + Math.random() * 35,
      phase: Math.random() * Math.PI * 2
    });
  }

  // Boat Ghats (Wooden Jetties)
  const pierMat = new THREE.MeshStandardMaterial({ color: '#8a6747', roughness: 0.88 });
  const buildPier = (x: number, z: number, lengthX: number) => {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(lengthX), 0.45, 9), pierMat);
    deck.position.set(x + lengthX * 0.5, 0.18, z);
    deck.receiveShadow = true;
    group.add(deck);
    for (let s = 0; s < 4; s++) {
      const px = x + lengthX * ((s + 0.5) / 4);
      for (const pz of [z - 3.6, z + 3.6]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 3.0, 8), pierMat);
        post.position.set(px, -0.7, pz);
        group.add(post);
      }
    }
  };
  buildPier(islandMinX + 4, 18, -32);
  buildPier(islandMinX + 4, -130, -26);
  buildPier(islandMaxX - 4, 22, 34);
  buildPier(islandMaxX - 4, -48, 28);

  // Exclusion zone helper
  const isInsideExclusion = (x: number, z: number, margin = 0): boolean => {
    for (const ex of map.exclusionZones) {
      if (
        x >= ex.minX - margin &&
        x <= ex.maxX + margin &&
        z >= ex.minZ - margin &&
        z <= ex.maxZ + margin
      ) {
        return true;
      }
    }
    return false;
  };

  // Roads Network + Raised Light Concrete Sidewalks + Crosswalks + Streetlamps
  const lampPoleMat = new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.5, roughness: 0.4 });
  const lampBulbMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
  streetlampMaterials.push(lampBulbMat);
  const sidewalkMat = new THREE.MeshStandardMaterial({ color: '#a7acb2', roughness: 0.85 });
  const curbMat = new THREE.MeshStandardMaterial({ color: '#c4c9cf', roughness: 0.72 });
  const crosswalkMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
  const utilPoleMat = new THREE.MeshStandardMaterial({ color: '#6b7280', roughness: 0.72 });
  const utilWireMat = new THREE.LineBasicMaterial({ color: '#1f2937', transparent: true, opacity: 0.72 });
  const utilInsulMat = new THREE.MeshStandardMaterial({ color: '#bae6fd', roughness: 0.28 });
  const utilPoleGeo = new THREE.CylinderGeometry(0.11, 0.19, 8.6, 7);
  const utilInsulGeo = new THREE.CylinderGeometry(0.08, 0.1, 0.3, 6);
  const lampPoleGeo = new THREE.CylinderGeometry(0.11, 0.15, 6.2, 7);
  const lampBulbGeo = new THREE.SphereGeometry(0.28, 7, 6);

  map.roads.forEach((road) => {
    for (let i = 0; i < road.points.length - 1; i++) {
      const a = road.points[i];
      const b = road.points[i + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      const tex = makeRoadTexture(road.width, len, road.hasCenterLine, road.surface ?? 'asphalt');
      tex.anisotropy = 2;
      const rMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: road.surface === 'brick' ? 0.94 : 0.78,
        metalness: road.surface === 'brick' ? 0.02 : 0.08
      });
      roadMaterials.push(rMat);

      const rMesh = new THREE.Mesh(new THREE.PlaneGeometry(road.width, len), rMat);
      rMesh.rotation.x = -Math.PI / 2;
      rMesh.rotation.z = Math.atan2(dx, dz);
      rMesh.position.set((a.x + b.x) * 0.5, 0.08, (a.z + b.z) * 0.5);
      rMesh.receiveShadow = true;
      group.add(rMesh);

      // Raised light concrete sidewalks along main asphalt roads (skipping canal & exclusion zones)
      if (road.hasSidewalks) {
        const nx = -dz / len;
        const nz = dx / len;
        const segLen = 28;
        const segCount = Math.floor(len / segLen);
        for (let k = 0; k < segCount; k++) {
          const t = (k + 0.5) / segCount;
          const lx = a.x + dx * t;
          const lz = a.z + dz * t;
          if (Math.abs(lz - map.water.canalCenterZ(lx)) < map.water.canalHalfWidth + 6) continue;
          for (const side of [-1, 1]) {
            const sx = lx + nx * side * (road.width * 0.5 + 1.4);
            const sz = lz + nz * side * (road.width * 0.5 + 1.4);
            if (isInsideExclusion(sx, sz, 1)) continue;
            const sw = new THREE.Mesh(
              new THREE.BoxGeometry(Math.abs(dx) < 1 ? 2.4 : segLen - 1, 0.16, Math.abs(dx) < 1 ? segLen - 1 : 2.4),
              sidewalkMat
            );
            sw.position.set(sx, 0.08, sz);
            sw.receiveShadow = true;
            group.add(sw);
            // Crisp beveled concrete curb lip bordering the asphalt edge
            const curbX = lx + nx * side * (road.width * 0.5 + 0.18);
            const curbZ = lz + nz * side * (road.width * 0.5 + 0.18);
            const curb = new THREE.Mesh(
              new THREE.BoxGeometry(Math.abs(dx) < 1 ? 0.34 : segLen - 0.5, 0.24, Math.abs(dx) < 1 ? segLen - 0.5 : 0.34),
              curbMat
            );
            curb.position.set(curbX, 0.12, curbZ);
            curb.receiveShadow = true;
            group.add(curb);
          }
        }
      }

      // Streetlamps + Roadside Concrete Utility Poles & Sagging Overhead Wires
      if (road.hasStreetlamps) {
        const count = Math.floor(len / 58);
        const nx = -dz / len;
        const nz = dx / len;
        let prevWireTop: { x: number; z: number } | null = null;
        for (let k = 1; k < count; k++) {
          const t = k / count;
          const lx = a.x + dx * t;
          const lz = a.z + dz * t;
          if (Math.abs(lz - map.water.canalCenterZ(lx)) < map.water.canalHalfWidth + 6) {
            prevWireTop = null;
            continue;
          }
          const side = k % 2 === 0 ? 1 : -1;
          const px = lx + nx * side * (road.width * 0.5 + 2.0);
          const pz = lz + nz * side * (road.width * 0.5 + 2.0);
          if (isInsideExclusion(px, pz, 1)) {
            prevWireTop = null;
            continue;
          }
          const pole = new THREE.Mesh(lampPoleGeo, lampPoleMat);
          pole.position.set(px, 3.1, pz);
          group.add(pole);
          const bulb = new THREE.Mesh(lampBulbGeo, lampBulbMat);
          bulb.position.set(px - nx * side * 0.65, 6.1, pz - nz * side * 0.65);
          group.add(bulb);

          // Concrete utility pole with cross-arm & sagging overhead wires along one corridor side
          const ux = lx + nx * (road.width * 0.5 + 3.2);
          const uz = lz + nz * (road.width * 0.5 + 3.2);
          if (!isInsideExclusion(ux, uz, 1.5)) {
            const uPole = new THREE.Mesh(utilPoleGeo, utilPoleMat);
            uPole.position.set(ux, 4.3, uz);
            group.add(uPole);
            const crossArm = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(dx) < 1 ? 2.2 : 0.2, 0.2, Math.abs(dx) < 1 ? 0.2 : 2.2), utilPoleMat);
            crossArm.position.set(ux, 8.15, uz);
            group.add(crossArm);
            for (const ioff of [-0.85, 0.85]) {
              const ins = new THREE.Mesh(utilInsulGeo, utilInsulMat);
              ins.position.set(
                ux + (Math.abs(dx) < 1 ? ioff : 0),
                8.35,
                uz + (Math.abs(dx) < 1 ? 0 : ioff)
              );
              group.add(ins);
            }
            if (prevWireTop && Math.hypot(ux - prevWireTop.x, uz - prevWireTop.z) < 75) {
              for (const ioff of [-0.85, 0.85]) {
                const ox = Math.abs(dx) < 1 ? ioff : 0;
                const oz = Math.abs(dx) < 1 ? 0 : ioff;
                const pts: THREE.Vector3[] = [];
                for (let s = 0; s <= 6; s++) {
                  const st = s / 6;
                  const sag = Math.sin(st * Math.PI) * 1.15;
                  pts.push(
                    new THREE.Vector3(
                      THREE.MathUtils.lerp(prevWireTop.x + ox, ux + ox, st),
                      8.4 - sag,
                      THREE.MathUtils.lerp(prevWireTop.z + oz, uz + oz, st)
                    )
                  );
                }
                group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), utilWireMat));
              }
            }
            prevWireTop = { x: ux, z: uz };
          } else {
            prevWireTop = null;
          }
        }
      }
    }
  });

  // Crisp Zebra Crosswalks at key Borhanuddin intersections
  const crosswalkSpots = [
    { x: -40, z: -61, rot: 0 },
    { x: -40, z: -83, rot: 0 },
    { x: -40, z: -174, rot: 0 },
    { x: -40, z: 109, rot: 0 },
    { x: 122, z: -61, rot: 0 },
    { x: 122, z: 109, rot: 0 }
  ];
  for (const cw of crosswalkSpots) {
    for (let s = -4; s <= 4; s += 2) {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 3.6), crosswalkMat);
      stripe.rotation.x = -Math.PI / 2;
      stripe.rotation.z = cw.rot;
      stripe.position.set(cw.x + s * 1.1, 0.1, cw.z);
      group.add(stripe);
    }
  }

  // Bridges (Deula Talukder Hat Bridge & Kheyaghat Bridge)
  const bridgeConcrete = new THREE.MeshStandardMaterial({ color: '#b8bec5', roughness: 0.72 });
  const bridgeRailMat = new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.45 });
  const trussMat = new THREE.MeshStandardMaterial({ color: '#0284c7', metalness: 0.55, roughness: 0.42 });

  map.bridges.forEach((br) => {
    const bGroup = new THREE.Group();
    bGroup.position.set(br.x, 0, br.z);
    bGroup.rotation.y = br.rotationY;

    const flatLen = br.length * 0.52;
    const rampLen = br.length * 0.24;
    const roadTex = makeRoadTexture(br.width - 2, br.length, true, 'asphalt');
    const deckMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.78 });

    const centerDeck = new THREE.Mesh(new THREE.BoxGeometry(br.width, 0.7, flatLen), bridgeConcrete);
    centerDeck.position.y = br.deckHeight - 0.35;
    centerDeck.receiveShadow = true;
    bGroup.add(centerDeck);
    const centerTop = new THREE.Mesh(new THREE.PlaneGeometry(br.width - 2, flatLen), deckMat);
    centerTop.rotation.x = -Math.PI / 2;
    centerTop.position.y = br.deckHeight + 0.04;
    centerTop.receiveShadow = true;
    bGroup.add(centerTop);

    const slopeAngle = Math.atan2(br.deckHeight, rampLen);
    const slopeLen = Math.hypot(rampLen, br.deckHeight);
    [-1, 1].forEach((dir) => {
      const ramp = new THREE.Mesh(new THREE.BoxGeometry(br.width, 0.65, slopeLen), bridgeConcrete);
      ramp.position.set(0, br.deckHeight * 0.5 - 0.22, dir * (flatLen * 0.5 + rampLen * 0.5));
      ramp.rotation.x = dir * slopeAngle;
      ramp.receiveShadow = true;
      bGroup.add(ramp);
    });

    for (const pz of [-flatLen * 0.38, 0, flatLen * 0.38]) {
      for (const px of [-br.width * 0.36, br.width * 0.36]) {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, br.deckHeight + 3.0, 10), bridgeConcrete);
        pillar.position.set(px, (br.deckHeight - 3.0) * 0.5, pz);
        bGroup.add(pillar);
      }
    }

    for (const px of [-br.width * 0.48, br.width * 0.48]) {
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 1.15, flatLen),
        br.style === 'truss' ? trussMat : bridgeRailMat
      );
      rail.position.set(px, br.deckHeight + 0.6, 0);
      bGroup.add(rail);

      if (br.style === 'truss') {
        const topBeam = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, flatLen), trussMat);
        topBeam.position.set(px, br.deckHeight + 4.4, 0);
        bGroup.add(topBeam);
        for (let z = -flatLen * 0.45; z <= flatLen * 0.45; z += 7) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.4, 0.45), trussMat);
          post.position.set(px, br.deckHeight + 2.2, z);
          bGroup.add(post);
        }
      }
    }

    const signBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(11.5, 2.0),
      new THREE.MeshBasicMaterial({ map: makeSignTexture(br.name, '#0f172a', '#fde047'), side: THREE.DoubleSide })
    );
    signBoard.position.set(0, br.deckHeight + 5.6, flatLen * 0.48);
    bGroup.add(signBoard);

    group.add(bGroup);
  });

  // =========================================================================
  // 3 CLEAN, OBSTRUCTION-FREE FOOTBALL FIELDS (with nets, flags & bleachers!)
  // =========================================================================
  const netTex = makeNetTexture();
  const netMat = new THREE.MeshBasicMaterial({
    map: netTex,
    transparent: true,
    side: THREE.DoubleSide,
    opacity: 0.85
  });
  const goalMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.4 });
  const benchMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.6 });
  const fenceMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.5 });

  for (const ff of map.footballFields) {
    const fieldTex = makeCanvasTexture(256, 384, (ctx, w, h) => {
      for (let i = 0; i < 10; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#2b8a3e' : '#37a14d';
        ctx.fillRect(0, (i * h) / 10, w, h / 10);
      }
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 5;
      ctx.strokeRect(12, 12, w - 24, h - 24);
      ctx.beginPath();
      ctx.moveTo(12, h / 2);
      ctx.lineTo(w - 12, h / 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeRect(w * 0.25, 12, w * 0.5, 48);
      ctx.strokeRect(w * 0.25, h - 60, w * 0.5, 48);
    });
    const fieldMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(ff.width, ff.length),
      new THREE.MeshStandardMaterial({ map: fieldTex, roughness: 0.88 })
    );
    fieldMesh.rotation.x = -Math.PI / 2;
    fieldMesh.position.set(ff.x, 0.05, ff.z);
    fieldMesh.receiveShadow = true;
    group.add(fieldMesh);

    // Goalposts with nets
    [-1, 1].forEach((dir) => {
      const gz = ff.z + dir * (ff.length * 0.5 - 1.5);
      for (const gx of [ff.x - 4.2, ff.x + 4.2]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.8, 8), goalMat);
        p.position.set(gx, 1.4, gz);
        group.add(p);
      }
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 8.5, 8), goalMat);
      bar.rotation.z = Math.PI / 2;
      bar.position.set(ff.x, 2.8, gz);
      group.add(bar);
      // Goal back net
      const backNet = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 2.8), netMat);
      backNet.position.set(ff.x, 1.4, gz + dir * 1.4);
      group.add(backNet);
    });

    // Corner flags
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const fx = ff.x + sx * (ff.width * 0.5 - 1.2);
        const fz = ff.z + sz * (ff.length * 0.5 - 1.2);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6), goalMat);
        pole.position.set(fx, 0.8, fz);
        group.add(pole);
        const flag = new THREE.Mesh(
          new THREE.PlaneGeometry(0.65, 0.4),
          new THREE.MeshBasicMaterial({ color: '#facc15', side: THREE.DoubleSide })
        );
        flag.position.set(fx + 0.3, 1.4, fz);
        group.add(flag);
      }
    }

    // Perimeter low boundary fence posts outside touchlines
    for (const sx of [-1, 1]) {
      const fx = ff.x + sx * (ff.width * 0.5 + 2.4);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.9, ff.length + 4), fenceMat);
      rail.position.set(fx, 0.45, ff.z);
      group.add(rail);
    }

    // Spectator seating benches outside western touchline
    if (ff.hasBleachers) {
      for (let tier = 0; tier < 2; tier++) {
        const bench = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.45 + tier * 0.45, 16), benchMat);
        bench.position.set(ff.x - ff.width * 0.5 - 4.2 - tier * 1.2, 0.22 + tier * 0.22, ff.z);
        group.add(bench);
      }
    }
  }

  // Gas Field Flare Stack (Shahbazpur Gas Field)
  const gf = map.gasFlare;
  const flarePole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.72, gf.height, 10),
    new THREE.MeshStandardMaterial({ color: '#94a3b8', metalness: 0.7, roughness: 0.35 })
  );
  flarePole.position.set(gf.x, gf.height * 0.5, gf.z);
  group.add(flarePole);
  const flareFlame = new THREE.Mesh(
    new THREE.ConeGeometry(2.0, 5.8, 10),
    new THREE.MeshBasicMaterial({ color: '#fb923c' })
  );
  flareFlame.position.set(gf.x, gf.height + 2.6, gf.z);
  group.add(flareFlame);

  // Power Plant concrete perimeter security wall
  const wallMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.85 });
  const addFenceWall = (x: number, z: number, w: number, d: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 2.8, d), wallMat);
    m.position.set(x, 1.4, z);
    group.add(m);
  };
  addFenceWall(52, -268, 138, 0.9); // North wall
  addFenceWall(121, -234, 0.9, 68); // East wall
  addFenceWall(-18, -234, 0.9, 68); // West wall
  addFenceWall(8, -200, 52, 0.9);   // South wall west of gate
  addFenceWall(86, -200, 68, 0.9);  // South wall east of gate

  // Pipe rack connecting gas tanks to HRSG stacks
  const pipeMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.65, roughness: 0.35 });
  for (let py = 3.2; py <= 4.4; py += 1.2) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 62, 8), pipeMat);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(82, py, -232);
    group.add(pipe);
  }

  // Build All Landmarks & Buildings
  let garageRing: THREE.Mesh | null = null;
  const buildLandmark = (lm: LandmarkDef) => {
    const g = new THREE.Group();
    g.position.set(lm.x, 0, lm.z);
    g.rotation.y = lm.rotationY ?? 0;

    if (lm.style === 'helipad') {
      const padTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
        ctx.fillStyle = '#475569';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 102, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 138px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('H', w / 2, h / 2 + 6);
      });
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width, 0.25, lm.depth),
        new THREE.MeshStandardMaterial({ map: padTex, roughness: 0.8 })
      );
      pad.position.y = 0.08;
      pad.receiveShadow = true;
      g.add(pad);
      group.add(g);
      return;
    }

    if (lm.style === 'hrsg_stack') {
      // Tall slim cylindrical steel HRSG Exhaust Stack with red/white aviation stripes!
      const stack = new THREE.Mesh(
        new THREE.CylinderGeometry(lm.width * 0.42, lm.width * 0.52, lm.height, 16),
        new THREE.MeshStandardMaterial({ color: '#f1f5f9', metalness: 0.55, roughness: 0.35 })
      );
      stack.position.y = lm.height * 0.5;
      stack.castShadow = initialShadowMode === 'soft';
      g.add(stack);

      // Red & white aviation warning bands near the top
      const redBandMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.45 });
      for (const bandY of [lm.height - 3.0, lm.height - 9.0]) {
        const band = new THREE.Mesh(
          new THREE.CylinderGeometry(lm.width * 0.44, lm.width * 0.46, 3.0, 16),
          redBandMat
        );
        band.position.y = bandY;
        g.add(band);
      }

      // Red aircraft beacon light at summit
      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 8, 8),
        new THREE.MeshBasicMaterial({ color: '#ff3b3b' })
      );
      beacon.position.y = lm.height + 0.6;
      g.add(beacon);

      // Subtle rising clean gas-turbine HRSG exhaust steam puffs
      const plumeMat = new THREE.MeshBasicMaterial({
        color: '#e2e8f0',
        transparent: true,
        opacity: 0.34,
        depthWrite: false
      });
      for (let pi = 0; pi < 3; pi++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(1.4 + pi * 0.55, 10, 8), plumeMat);
        puff.position.set(0, lm.height + 1.5 + pi * 3.0, 0);
        g.add(puff);
        stackPlumes.push({ mesh: puff, baseY: lm.height + 1.4, phase: pi * 0.33 + (lm.x * 0.01) });
      }

      // Rectangular HRSG boiler housing at stack base
      const boiler = new THREE.Mesh(
        new THREE.BoxGeometry(7.2, 11.5, 9.5),
        new THREE.MeshStandardMaterial({ map: makeCorrugatedTexture('#94a3b8', true), roughness: 0.55 })
      );
      boiler.position.set(0, 5.75, -5.2);
      g.add(boiler);
    } else if (lm.style === 'fin_fan') {
      // Flat rectangular Air-Cooled Condenser / Fin-Fan Radiator Bank
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width, lm.height, lm.depth),
        new THREE.MeshStandardMaterial({ map: makeCorrugatedTexture('#b0b8c2', false), roughness: 0.55, metalness: 0.35 })
      );
      frame.position.y = lm.height * 0.5;
      g.add(frame);
      // Fan grille shrouds across top deck
      const grilleMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.6 });
      for (let fx = -lm.width * 0.35; fx <= lm.width * 0.35; fx += lm.width * 0.35) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.0, 0.9, 14), grilleMat);
        ring.position.set(fx, lm.height + 0.45, 0);
        g.add(ring);
      }
    } else if (lm.style === 'turbine_hall') {
      // Steel-clad Gas/Steam Turbine Generator Hall with corrugated walls & louver vents
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width, lm.height, lm.depth),
        new THREE.MeshStandardMaterial({ map: makeCorrugatedTexture(lm.color, true), roughness: 0.52, metalness: 0.25 })
      );
      wall.position.y = lm.height * 0.5;
      wall.castShadow = initialShadowMode === 'soft';
      wall.receiveShadow = true;
      g.add(wall);

      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width + 1.2, 0.9, lm.depth + 1.2),
        new THREE.MeshStandardMaterial({ color: lm.roofColor ?? '#3b6d9c', roughness: 0.48, metalness: 0.3 })
      );
      roof.position.y = lm.height + 0.45;
      g.add(roof);
    } else if (lm.style === 'switchyard') {
      // Gravel concrete substation pad
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width, 0.22, lm.depth),
        new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.9 })
      );
      pad.position.y = 0.1;
      g.add(pad);

      // Transformer units
      const transMat = new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.55, roughness: 0.4 });
      for (const tz of [-10, 0, 10]) {
        const tr = new THREE.Mesh(new THREE.BoxGeometry(5.5, 4.8, 4.2), transMat);
        tr.position.set(-5, 2.4, tz);
        g.add(tr);
      }

      // Lattice steel transmission pylons & insulators
      const pylonMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.72, roughness: 0.35 });
      const insulMat = new THREE.MeshStandardMaterial({ color: '#0ea5e9', roughness: 0.25 });
      for (const tz of [-11, 11]) {
        const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.8, lm.height, 4), pylonMat);
        tower.position.set(6, lm.height * 0.5, tz);
        g.add(tower);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.45, 0.45), pylonMat);
        arm.position.set(6, lm.height - 2.6, tz);
        g.add(arm);
        for (const ix of [-3.5, 0, 3.5]) {
          const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.2, 6), insulMat);
          ins.position.set(6 + ix, lm.height - 3.3, tz);
          g.add(ins);
        }
      }
      // Overhead power cables
      const wireMat = new THREE.LineBasicMaterial({ color: '#1e293b' });
      for (const ix of [-3.5, 0, 3.5]) {
        const wireGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(6 + ix, lm.height - 3.8, -11),
          new THREE.Vector3(6 + ix, lm.height - 4.8, 0),
          new THREE.Vector3(6 + ix, lm.height - 3.8, 11)
        ]);
        g.add(new THREE.Line(wireGeo, wireMat));
      }
    } else if (lm.style === 'fuel_tank') {
      const tank = new THREE.Mesh(
        new THREE.CylinderGeometry(lm.width * 0.48, lm.width * 0.48, lm.height, 18),
        new THREE.MeshStandardMaterial({ color: lm.color, metalness: 0.35, roughness: 0.38 })
      );
      tank.position.y = lm.height * 0.5;
      g.add(tank);
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(lm.width * 0.49, lm.width * 0.49, 1.2, 18),
        new THREE.MeshStandardMaterial({ color: '#0284c7' })
      );
      band.position.y = lm.height * 0.72;
      g.add(band);
      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(lm.width * 0.48, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5),
        new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.45 })
      );
      cap.position.y = lm.height;
      g.add(cap);
    } else if (lm.style === 'gatehouse') {
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width, lm.height, lm.depth),
        new THREE.MeshStandardMaterial({ color: lm.color, roughness: 0.7 })
      );
      body.position.y = lm.height * 0.5;
      g.add(body);
      const canopy = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width + 6, 0.55, lm.depth + 3),
        new THREE.MeshStandardMaterial({ color: lm.roofColor ?? '#0284c7' })
      );
      canopy.position.y = lm.height + 0.28;
      g.add(canopy);
    } else {
      const useWin = lm.style === 'modern' || lm.style === 'college' || lm.style === 'police_station';
      const wallMat = new THREE.MeshStandardMaterial({
        map: useWin ? makeWindowWallTexture(lm.color) : undefined,
        color: useWin ? '#ffffff' : lm.color,
        roughness: 0.76
      });
      const body = new THREE.Mesh(new THREE.BoxGeometry(lm.width, lm.height, lm.depth), wallMat);
      body.position.y = lm.height * 0.5;
      body.castShadow = initialShadowMode === 'soft';
      body.receiveShadow = true;
      g.add(body);

      const roofColor = lm.roofColor ?? '#64748b';
      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width + 1.0, 0.85, lm.depth + 1.0),
        new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.68 })
      );
      roof.position.y = lm.height + 0.42;
      g.add(roof);

      if (lm.style === 'mosque') {
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(Math.min(lm.width, lm.depth) * 0.28, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
          new THREE.MeshStandardMaterial({ color: '#059669', roughness: 0.42 })
        );
        dome.position.y = lm.height + 0.8;
        g.add(dome);
        const minaret = new THREE.Mesh(
          new THREE.CylinderGeometry(0.65, 0.9, lm.height + 10, 12),
          new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.55 })
        );
        minaret.position.set(lm.width * 0.45, (lm.height + 10) * 0.5, lm.depth * 0.4);
        g.add(minaret);
      } else if (lm.style === 'temple') {
        const spire1 = new THREE.Mesh(
          new THREE.ConeGeometry(lm.width * 0.36, 7.5, 4),
          new THREE.MeshStandardMaterial({ color: '#ea580c', roughness: 0.55 })
        );
        spire1.rotation.y = Math.PI * 0.25;
        spire1.position.y = lm.height + 4.4;
        g.add(spire1);
        const spire2 = new THREE.Mesh(
          new THREE.ConeGeometry(lm.width * 0.16, 4.5, 4),
          new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.4 })
        );
        spire2.rotation.y = Math.PI * 0.25;
        spire2.position.y = lm.height + 9.2;
        g.add(spire2);
      } else if (lm.style === 'police_station') {
        const stripe = new THREE.Mesh(
          new THREE.BoxGeometry(lm.width + 0.4, 1.4, lm.depth + 0.4),
          new THREE.MeshStandardMaterial({ color: '#dc2626' })
        );
        stripe.position.y = lm.height * 0.65;
        g.add(stripe);
      } else if (lm.style === 'garage') {
        const bayDoor = new THREE.Mesh(
          new THREE.BoxGeometry(0.5, 5.0, 8.2),
          new THREE.MeshBasicMaterial({ color: '#0891b2' })
        );
        bayDoor.position.set(lm.width * 0.5 + 0.1, 2.5, 0);
        g.add(bayDoor);
      } else if (lm.style === 'bazaar') {
        const awning = new THREE.Mesh(
          new THREE.BoxGeometry(lm.width + 0.8, 0.25, 3.0),
          new THREE.MeshStandardMaterial({ color: lm.roofColor ?? '#dc2626', roughness: 0.68 })
        );
        awning.position.set(0, 3.1, lm.depth * 0.5 + 1.3);
        awning.rotation.x = 0.22;
        g.add(awning);
      }
    }

    if (lm.shortLabel) {
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(Math.min(18, Math.max(10, lm.width * 0.85)), 2.5),
        new THREE.MeshBasicMaterial({
          map: makeSignTexture(
            lm.shortLabel,
            lm.style === 'police_station' ? '#1e3a8a' : lm.style === 'garage' ? '#0891b2' : '#0f172a',
            '#fef08a'
          ),
          side: THREE.DoubleSide
        })
      );
      sign.position.set(0, lm.height + 2.8, lm.depth * 0.5 + 0.45);
      g.add(sign);
    }

    group.add(g);

    if (lm.collides !== false) {
      colliders.push({
        minX: lm.x - lm.width * 0.5,
        maxX: lm.x + lm.width * 0.5,
        minZ: lm.z - lm.depth * 0.5,
        maxZ: lm.z + lm.depth * 0.5,
        height: lm.height,
        isProtected: lm.isProtectedCivic
      });
    }
  };

  map.landmarks.forEach(buildLandmark);

  // Talukder Hat Garage Drive-In Beacon Ring
  if (map.garages.length > 0) {
    const gr = map.garages[0];
    garageRing = new THREE.Mesh(
      new THREE.RingGeometry(4.2, 5.4, 28),
      new THREE.MeshBasicMaterial({
        color: '#22d3ee',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.88
      })
    );
    garageRing.rotation.x = -Math.PI / 2;
    garageRing.position.set(gr.x, 0.16, gr.z);
    group.add(garageRing);
  }

  // Swaying Coconut Palms & Rain Trees (strictly outside ALL exclusion zones, roads & water!)
  const palmBarkTex = makePalmBarkTexture();
  const trunkMat = new THREE.MeshStandardMaterial({ map: palmBarkTex, color: '#8f694c', roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: '#2b7d39', roughness: 0.68, side: THREE.DoubleSide });
  const leafTipMat = new THREE.MeshStandardMaterial({ color: '#3f9644', roughness: 0.72, side: THREE.DoubleSide });
  const canopyMat = new THREE.MeshStandardMaterial({ color: '#3a8839', roughness: 0.78 });
  const canopyHighlightMat = new THREE.MeshStandardMaterial({ color: '#4da348', roughness: 0.8 });
  const coconutMat = new THREE.MeshStandardMaterial({ color: '#6b4a26', roughness: 0.65 });
  const coconutGeo = new THREE.SphereGeometry(0.24, 6, 5);
  const curvedFrondGeo = makeCurvedFrondGeometry();

  const isClearForTree = (x: number, z: number): boolean => {
    if (x < islandMinX + 12 || x > islandMaxX - 12) return false;
    if (Math.abs(z - map.water.canalCenterZ(x)) < map.water.canalHalfWidth + 9) return false;
    if (isInsideExclusion(x, z, 4)) return false;
    for (const r of map.roads) {
      for (let i = 0; i < r.points.length - 1; i++) {
        const a = r.points[i];
        const b = r.points[i + 1];
        if (Math.abs(a.x - b.x) < 1) {
          if (Math.abs(x - a.x) < r.width * 0.8 + 3 && z >= Math.min(a.z, b.z) - 4 && z <= Math.max(a.z, b.z) + 4) return false;
        } else {
          if (Math.abs(z - a.z) < r.width * 0.8 + 3 && x >= Math.min(a.x, b.x) - 4 && x <= Math.max(a.x, b.x) + 4) return false;
        }
      }
    }
    for (const c of colliders) {
      if (x > c.minX - 6 && x < c.maxX + 6 && z > c.minZ - 6 && z < c.maxZ + 6) return false;
    }
    return true;
  };

  let placedTrees = 0;
  let seed = 2026;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let tries = 0; tries < 900 && placedTrees < 128; tries++) {
    const tx = islandMinX + 16 + rand() * (islandWidth - 32);
    const tz = -335 + rand() * 655;
    if (!isClearForTree(tx, tz)) continue;

    const tree = new THREE.Group();
    tree.position.set(tx, 0, tz);
    if (rand() > 0.42) {
      const h = 8.5 + rand() * 4.5;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.42, h, 8), trunkMat);
      trunk.position.y = h * 0.5;
      trunk.rotation.z = (rand() - 0.5) * 0.14;
      trunk.castShadow = initialShadowMode === 'soft';
      tree.add(trunk);

      const crown = new THREE.Group();
      crown.position.y = h;
      // Coconut cluster tucked beneath palm crown
      for (let cn = 0; cn < 3; cn++) {
        const nut = new THREE.Mesh(coconutGeo, coconutMat);
        const ca = (cn * Math.PI * 2) / 3;
        nut.position.set(Math.cos(ca) * 0.34, -0.35, Math.sin(ca) * 0.34);
        crown.add(nut);
      }
      // Lush outer drooping fronds (8 arched curved blades)
      for (let f = 0; f < 8; f++) {
        const frond = new THREE.Mesh(curvedFrondGeo, f % 2 === 0 ? leafMat : leafTipMat);
        frond.rotation.y = (f * Math.PI * 2) / 8;
        frond.rotation.x = 0.08;
        crown.add(frond);
      }
      // Younger upper arched fronds for full silhouette
      for (let f = 0; f < 4; f++) {
        const topFrond = new THREE.Mesh(curvedFrondGeo, leafTipMat);
        topFrond.scale.set(0.76, 0.78, 0.72);
        topFrond.rotation.y = (f * Math.PI * 2) / 4 + 0.39;
        topFrond.rotation.x = -0.38;
        crown.add(topFrond);
      }
      tree.add(crown);
      palmCrowns.push({ group: crown, phase: rand() * Math.PI * 2 });
    } else {
      const h = 5.4 + rand() * 2.8;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.48, h, 8), trunkMat);
      trunk.position.y = h * 0.5;
      trunk.castShadow = initialShadowMode === 'soft';
      tree.add(trunk);
      const r = 3.4 + rand() * 1.4;
      const crown = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), canopyMat);
      crown.scale.set(1.25, 0.65, 1.25);
      crown.position.y = h + 1.1;
      crown.castShadow = initialShadowMode === 'soft';
      tree.add(crown);
      // Secondary sunlit upper foliage puff (zero extra rand() calls!)
      const tuft = new THREE.Mesh(new THREE.SphereGeometry(r * 0.68, 10, 8), canopyHighlightMat);
      tuft.scale.set(1.18, 0.7, 1.12);
      tuft.position.set(r * 0.3, h + 1.9, -r * 0.18);
      tree.add(tuft);
    }
    group.add(tree);
    placedTrees++;
  }

  // Dynamic Rain / Monsoon Particle System
  const rainCount = 900;
  const rainPos = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i++) {
    rainPos[i * 3] = (Math.random() - 0.5) * 120;
    rainPos[i * 3 + 1] = Math.random() * 44;
    rainPos[i * 3 + 2] = (Math.random() - 0.5) * 120;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.PointsMaterial({
    color: '#bae6fd',
    size: 0.42,
    transparent: true,
    opacity: 0.68,
    depthWrite: false
  });
  const rainPoints = new THREE.Points(rainGeo, rainMat);
  rainPoints.visible = false;
  scene.add(rainPoints);

  scene.add(group);

  const isOnBridge = (x: number, z: number): boolean => {
    for (const br of map.bridges) {
      if (Math.abs(x - br.x) <= br.width * 0.5 + 0.5 && Math.abs(z - br.z) <= br.length * 0.5 + 1.5) {
        return true;
      }
    }
    return false;
  };

  const getGroundHeight = (x: number, z: number): number => {
    for (const br of map.bridges) {
      if (Math.abs(x - br.x) <= br.width * 0.5 + 0.5 && Math.abs(z - br.z) <= br.length * 0.5 + 1.0) {
        const az = Math.abs(z - br.z);
        const flatHalf = br.length * 0.26;
        if (az <= flatHalf) return br.deckHeight;
        const rampHalf = br.length * 0.24;
        const t = Math.max(0, Math.min(1, 1 - (az - flatHalf) / rampHalf));
        return br.deckHeight * t;
      }
    }
    return 0; // 100% flat alluvial delta!
  };

  const isWaterAt = (x: number, z: number): boolean => {
    if (isOnBridge(x, z)) return false;
    if (x < map.water.tetuliaMaxX + 2 || x > map.water.meghnaMinX - 2) return true;
    if (Math.abs(z - map.water.canalCenterZ(x)) < map.water.canalHalfWidth - 1.5) return true;
    for (const pond of map.ponds) {
      if (Math.abs(x - pond.x) < pond.width * 0.46 && Math.abs(z - pond.z) < pond.depth * 0.46) {
        return true;
      }
    }
    return false;
  };

  return {
    group,
    colliders,
    waterMeshes,
    streetlampMaterials,
    garageRing,
    flareFlame,
    ambientBoats,
    palmCrowns,
    clouds,
    roadMaterials,
    rainPoints,
    sunLight,
    hemiLight,
    skyMesh,
    sunOrb,
    getGroundHeight,
    isWaterAt,
    isOnBridge,
    update(dt, elapsed, timeMode, weather, shadowMode, focusX, focusZ) {
      waterTex.offset.y = (elapsed * 0.045) % 1;
      waterTex.offset.x = Math.sin(elapsed * 0.28) * 0.05;

      // Swaying palm crowns in delta breeze
      const windAmp = weather === 'monsoon' ? 0.14 : 0.055;
      for (const pc of palmCrowns) {
        pc.group.rotation.z = Math.sin(elapsed * 1.9 + pc.phase) * windAmp;
        pc.group.rotation.x = Math.cos(elapsed * 1.5 + pc.phase) * windAmp * 0.6;
      }

      for (const b of ambientBoats) {
        b.mesh.position.z = b.baseZ + Math.sin(elapsed * b.speed + b.phase) * b.range;
        b.mesh.rotation.z = Math.sin(elapsed * 1.8 + b.phase) * 0.04;
      }

      if (garageRing) {
        const s = 1 + Math.sin(elapsed * 4.0) * 0.09;
        garageRing.scale.set(s, s, 1);
      }
      if (flareFlame) {
        const f = 0.85 + Math.sin(elapsed * 18) * 0.25;
        flareFlame.scale.set(f, 0.9 + Math.cos(elapsed * 15) * 0.22, f);
      }
      // Subtle animated steam/heat puffs rising from slim HRSG exhaust stacks
      for (const sp of stackPlumes) {
        const cycle = (elapsed * 0.16 + sp.phase) % 1;
        sp.mesh.position.y = sp.baseY + cycle * 14.0;
        sp.mesh.position.x = cycle * 3.8;
        const sc = 0.75 + cycle * 1.65;
        sp.mesh.scale.set(sc, sc * 0.85, sc);
      }

      const skyState = skySystem.update(dt, elapsed, timeMode, weather, shadowMode, focusX, focusZ);
      const { timeLabel, isNight, isSunset, wet, lightningFlash } = skyState;

      let weatherLabel = 'CLEAR';
      for (const rm of roadMaterials) {
        rm.roughness = wet ? 0.34 : 0.78;
        rm.metalness = wet ? 0.25 : 0.08;
      }

      if (wet) {
        weatherLabel = weather === 'monsoon' ? 'MONSOON' : 'RAIN';
        rainPoints.visible = true;
        rainPoints.position.set(focusX, 0, focusZ);
        const rp = rainPoints.geometry.attributes.position as THREE.BufferAttribute;
        const fallSpeed = weather === 'monsoon' ? 68 : 48;
        for (let i = 0; i < rp.count; i++) {
          let y = rp.getY(i) - fallSpeed * dt;
          if (y < 0) y = 44;
          rp.setY(i, y);
        }
        rp.needsUpdate = true;
        (rainPoints.material as THREE.PointsMaterial).opacity = weather === 'monsoon' ? 0.84 : 0.52;
      } else {
        rainPoints.visible = false;
      }

      lampBulbMat.color.set(isNight || isSunset || weather === 'monsoon' ? '#fde047' : '#cbd5e1');

      return { timeLabel, weatherLabel, isNight, lightningFlash };
    }
  };
}
