import * as THREE from 'three';
import type { LandmarkDef, MapConfig } from '../maps/types';
import type { ShadowMode, TimeOfDayMode, WeatherMode } from '../types/settings';
import { createSkySystem } from './skySystem';
import {
  makeBuildingFacadeTexture,
  makeCorrugatedTexture,
  makeFoamStripTexture,
  makeFootballFieldTexture,
  makeGrassTexture,
  makeHelipadTexture,
  makeIntersectionTexture,
  makeLeafClusterTexture,
  makeNetTexture,
  makePaddyTexture,
  makePalmBarkTexture,
  makePalmFrondTexture,
  makeRoadTexture,
  makeSidewalkTexture,
  makeSignTexture,
  makeTreeBarkTexture,
  makeWaterBumpTexture,
  makeWaterColorTexture,
  makeWaterSparkleTexture,
  makeWoodDeckTexture
} from './worldTextures';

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
  ambientBoats: { mesh: THREE.Group; baseX: number; baseZ: number; speed: number; range: number; phase: number; isMoored?: boolean }[];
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

function makeCurvedFrondGeometry(): THREE.BufferGeometry {
  // Smooth arched drooping coconut palm frond blade shaped for alpha-cutout pinnae texture
  const segments = 8;
  const len = 5.3;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const z = t * len;
    const y = Math.sin(t * Math.PI * 0.64) * 0.92 - t * t * 1.95;
    const halfW = 0.85 + Math.sin(t * Math.PI) * 0.42;
    positions.push(-halfW, y - 0.16 * t, z);
    uvs.push(0, t);
    positions.push(0, y + 0.08, z);
    uvs.push(0.5, t);
    positions.push(halfW, y - 0.16 * t, z);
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

function makeCountryBoatMesh(hullColor: string, canopyColor: string, woodMat: THREE.Material): THREE.Group {
  const b = new THREE.Group();
  // Tapered curved wooden country boat hull (extruded profile along X then rotated)
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-4.4, 0.55);
  hullShape.quadraticCurveTo(-3.4, -0.35, -1.8, -0.42);
  hullShape.lineTo(1.8, -0.42);
  hullShape.quadraticCurveTo(3.4, -0.35, 4.6, 0.72);
  hullShape.lineTo(3.8, 0.85);
  hullShape.quadraticCurveTo(2.4, 0.48, 0, 0.44);
  hullShape.quadraticCurveTo(-2.4, 0.48, -3.7, 0.76);
  hullShape.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 2.0,
    bevelEnabled: true,
    bevelSize: 0.14,
    bevelThickness: 0.18,
    bevelSegments: 2,
    curveSegments: 8
  });
  hullGeo.translate(0, 0, -1.0);
  hullGeo.rotateY(-Math.PI / 2);
  const hullMat = new THREE.MeshStandardMaterial({ color: hullColor, roughness: 0.76, metalness: 0.04 });
  const hull = new THREE.Mesh(hullGeo, hullMat);
  hull.position.y = 0.25;
  b.add(hull);

  // Dark inner hull shadow deck + timber cross benches
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.12, 5.4), woodMat);
  deck.position.set(0, 0.48, 0);
  b.add(deck);

  // Red/teal painted sheer stripe along sides
  const stripeMat = new THREE.MeshStandardMaterial({ color: '#0f766e', roughness: 0.6 });
  for (const s of [-1, 1]) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 5.6), stripeMat);
    stripe.position.set(s * 1.12, 0.56, 0);
    b.add(stripe);
  }

  // Arched bamboo / canvas canopy roof with slim side posts
  const roofMat = new THREE.MeshStandardMaterial({ color: canopyColor, roughness: 0.85, side: THREE.DoubleSide });
  const roof = new THREE.Mesh(
    new THREE.CylinderGeometry(1.22, 1.22, 3.8, 12, 1, true, 0, Math.PI),
    roofMat
  );
  roof.rotation.z = Math.PI / 2;
  roof.rotation.y = Math.PI / 2;
  roof.position.set(0, 1.18, -0.2);
  b.add(roof);

  // Canopy side support stanchions
  const postGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.85, 6);
  for (const s of [-1, 1]) {
    for (const pz of [-1.7, 0.0, 1.3]) {
      const post = new THREE.Mesh(postGeo, woodMat);
      post.position.set(s * 0.98, 0.88, pz);
      b.add(post);
    }
  }
  return b;
}

export function buildBorhanuddinWorld(
  scene: THREE.Scene,
  map: MapConfig,
  initialShadowMode: ShadowMode,
  maxAnisotropy = 4
): WorldHandles {
  const aniso = Math.min(8, Math.max(1, maxAnisotropy));
  const group = new THREE.Group();
  const colliders: ColliderBox[] = [];
  const waterMeshes: THREE.Mesh[] = [];
  const streetlampMaterials: THREE.MeshBasicMaterial[] = [];
  const ambientBoats: WorldHandles['ambientBoats'] = [];
  const palmCrowns: WorldHandles['palmCrowns'] = [];
  const clouds: WorldHandles['clouds'] = [];
  const roadMaterials: THREE.MeshStandardMaterial[] = [];
  const stackPlumes: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];

  // Rich Atmospheric Sky System (Day, Sunset, Night, Monsoon — zero custom GLSL!)
  const skySystem = createSkySystem(scene, initialShadowMode);
  const { skyMesh, sunOrb, sunLight, hemiLight } = skySystem;

  // =========================================================================
  // 100% FLAT ALLUVIAL DELTA ISLAND (ZERO HILLS, ZERO MOUNTAINS!)
  // =========================================================================
  const islandMinX = map.water.tetuliaMaxX;
  const islandMaxX = map.water.meghnaMinX;
  const islandWidth = islandMaxX - islandMinX;
  const islandDepth = map.worldHalfSize * 1.95;
  const grassTex = makeGrassTexture(aniso);

  const groundGeo = new THREE.PlaneGeometry(islandWidth, islandDepth, 40, 48);
  groundGeo.rotateX(-Math.PI / 2);
  const gPos = groundGeo.attributes.position as THREE.BufferAttribute;
  const gColors = new Float32Array(gPos.count * 3);
  const flatGreen = new THREE.Color('#ddecd4');
  const sandyBank = new THREE.Color('#d2c09a');
  const canalBed = new THREE.Color('#1d6370');
  const tmpCol = new THREE.Color();

  for (let i = 0; i < gPos.count; i++) {
    const lx = gPos.getX(i) + (islandMinX + islandMaxX) * 0.5;
    const lz = gPos.getZ(i);
    const cz = map.water.canalCenterZ(lx);
    const distCanal = Math.abs(lz - cz);
    const edgeWest = lx - islandMinX;
    const edgeEast = islandMaxX - lx;

    let y = 0;
    tmpCol.copy(flatGreen);

    if (distCanal < map.water.canalHalfWidth + 5) {
      const t = Math.max(0, Math.min(1, (distCanal - map.water.canalHalfWidth) / 5));
      y = -1.9 * (1 - t);
      tmpCol.copy(canalBed).lerp(sandyBank, t);
    } else if (edgeWest < 12) {
      const t = edgeWest / 12;
      y = -1.35 * (1 - t);
      tmpCol.copy(sandyBank).lerp(flatGreen, Math.pow(t, 0.72));
    } else if (edgeEast < 12) {
      const t = edgeEast / 12;
      y = -1.35 * (1 - t);
      tmpCol.copy(sandyBank).lerp(flatGreen, Math.pow(t, 0.72));
    }

    gPos.setY(i, y);
    gColors[i * 3] = tmpCol.r;
    gColors[i * 3 + 1] = tmpCol.g;
    gColors[i * 3 + 2] = tmpCol.b;
  }
  groundGeo.setAttribute('color', new THREE.BufferAttribute(gColors, 3));
  groundGeo.computeVertexNormals();

  const groundMat = new THREE.MeshStandardMaterial({
    ...(grassTex ? { map: grassTex } : { color: '#5b9246' }),
    vertexColors: true,
    roughness: 0.92,
    metalness: 0.01
  });
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.position.set((islandMinX + islandMaxX) * 0.5, 0, 0);
  groundMesh.receiveShadow = true;
  group.add(groundMesh);

  // Paddy Field Plots (Smooth Organic Rows)
  const paddyTexCache = {
    green: makePaddyTexture('green', aniso),
    gold: makePaddyTexture('gold', aniso),
    fresh: makePaddyTexture('fresh', aniso)
  };
  for (const plot of map.paddyPlots) {
    const pt = paddyTexCache[plot.variant];
    const pm = new THREE.Mesh(
      new THREE.PlaneGeometry(plot.width, plot.depth),
      new THREE.MeshStandardMaterial({
        ...(pt ? { map: pt } : { color: '#5b9844' }),
        roughness: 0.92
      })
    );
    pm.rotation.x = -Math.PI / 2;
    pm.position.set(plot.x, 0.025, plot.z);
    pm.receiveShadow = true;
    group.add(pm);
  }

  // =========================================================================
  // REALISTIC DEEP-BLUE TO TURQUOISE WATER (NO HARSH WHITE SPECULAR BLOB!)
  // =========================================================================
  const waterColorTex = makeWaterColorTexture(aniso);
  const waterBumpTex = makeWaterBumpTexture(aniso);
  const waterSparkleTex = makeWaterSparkleTexture(aniso);
  const foamTex = makeFoamStripTexture(aniso);

  const waterMat = new THREE.MeshStandardMaterial({
    ...(waterColorTex ? { map: waterColorTex } : { color: '#14749c' }),
    ...(waterBumpTex ? { bumpMap: waterBumpTex, bumpScale: 0.22 } : {}),
    color: '#1b86a8',
    roughness: 0.28,
    metalness: 0.15,
    transparent: true,
    opacity: 0.94
  });

  const sparkleMat = new THREE.MeshBasicMaterial({
    ...(waterSparkleTex ? { map: waterSparkleTex } : {}),
    color: '#dcf4fc',
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });

  const foamMat = new THREE.MeshBasicMaterial({
    ...(foamTex ? { map: foamTex } : { color: '#e6f7fc' }),
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });

  const pondBankMat = new THREE.MeshStandardMaterial({ color: '#b8a682', roughness: 0.9 });
  for (const pond of map.ponds) {
    const bank = new THREE.Mesh(
      new THREE.PlaneGeometry(pond.width + 4.5, pond.depth + 4.5),
      pondBankMat
    );
    bank.rotation.x = -Math.PI / 2;
    bank.position.set(pond.x, 0.02, pond.z);
    group.add(bank);

    const water = new THREE.Mesh(new THREE.PlaneGeometry(pond.width, pond.depth), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.set(pond.x, 0.045, pond.z);
    group.add(water);
  }

  // Concrete River Embankment + Animated White Shoreline Foam Strips
  const bankMat = new THREE.MeshStandardMaterial({ color: '#b9bec2', roughness: 0.86 });
  const westEmbankment = new THREE.Mesh(new THREE.BoxGeometry(5.8, 1.85, 580), bankMat);
  westEmbankment.position.set(islandMinX + 2.9, -0.66, -15);
  westEmbankment.receiveShadow = true;
  group.add(westEmbankment);

  const eastEmbankment = new THREE.Mesh(new THREE.BoxGeometry(5.8, 1.85, 580), bankMat);
  eastEmbankment.position.set(islandMaxX - 2.9, -0.66, -15);
  eastEmbankment.receiveShadow = true;
  group.add(eastEmbankment);

  // Soft shoreline foam strips hugging both river banks
  const foamStrips: THREE.Mesh[] = [];
  for (const fx of [islandMinX - 1.4, islandMaxX + 1.4]) {
    const foam = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 600), foamMat);
    foam.rotation.x = -Math.PI / 2;
    foam.position.set(fx, map.waterLevel + 0.04, -15);
    group.add(foam);
    foamStrips.push(foam);
  }

  // Animated Tetulia River, Meghna River, and Deula Khal Canal (+ subtle sparkle layer)
  const addWaterPlane = (w: number, d: number, x: number, z: number) => {
    const geo = new THREE.PlaneGeometry(w, d, 10, 14);
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, waterMat);
    mesh.position.set(x, map.waterLevel, z);
    mesh.receiveShadow = true;
    group.add(mesh);
    waterMeshes.push(mesh);

    if (waterSparkleTex) {
      const spMesh = new THREE.Mesh(geo, sparkleMat);
      spMesh.position.set(x, map.waterLevel + 0.03, z);
      group.add(spMesh);
    }
  };
  addWaterPlane(360, map.worldHalfSize * 2.6, islandMinX - 180, 0);
  addWaterPlane(360, map.worldHalfSize * 2.6, islandMaxX + 180, 0);
  addWaterPlane(islandWidth + 60, 46, (islandMinX + islandMaxX) * 0.5, 44);

  // =========================================================================
  // DETAILED 3D WOODEN BOAT PIERS (Mirzakalu Port, Gangapur Ghat, Tetulia)
  // =========================================================================
  const woodDeckTex = makeWoodDeckTexture(aniso);
  const pierDeckMat = new THREE.MeshStandardMaterial({
    ...(woodDeckTex ? { map: woodDeckTex } : { color: '#8f6d4a' }),
    roughness: 0.88,
    metalness: 0.02
  });
  const pierTimberMat = new THREE.MeshStandardMaterial({ color: '#6b4e34', roughness: 0.9 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: '#b7986c', roughness: 0.92 });

  const buildPier = (startX: number, z: number, lengthX: number) => {
    const absLen = Math.abs(lengthX);
    const dir = lengthX >= 0 ? 1 : -1;
    const widthZ = 8.4;
    const deckY = 0.28;
    const pierG = new THREE.Group();

    // Main planked timber deck
    const deck = new THREE.Mesh(new THREE.BoxGeometry(absLen, 0.34, widthZ), pierDeckMat);
    deck.position.set(startX + lengthX * 0.5, deckY, z);
    deck.castShadow = initialShadowMode === 'soft';
    deck.receiveShadow = true;
    pierG.add(deck);

    // Longitudinal under-deck stringers
    for (const oz of [-widthZ * 0.42, 0, widthZ * 0.42]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(absLen, 0.28, 0.34), pierTimberMat);
      beam.position.set(startX + lengthX * 0.5, deckY - 0.28, z + oz);
      pierG.add(beam);
    }

    // Pilings, diagonal X-bracing, railing posts, horizontal rails & rope mooring bollards
    const bays = Math.max(4, Math.round(absLen / 6.5));
    const railH = 1.05;
    for (let s = 0; s <= bays; s++) {
      const t = s / bays;
      const px = startX + lengthX * t;
      for (const sideZ of [-1, 1]) {
        const pz = z + sideZ * (widthZ * 0.44);
        // Heavy vertical wooden support piling extending deep into water + above deck as post
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 4.4, 8), pierTimberMat);
        post.position.set(px, -0.58 + railH * 0.45, pz);
        pierG.add(post);

        // Rope mooring coil wrapped around outer bollard posts
        if (s === bays || s === Math.floor(bays * 0.5)) {
          const bollardCap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.26, 0.24, 8), pierTimberMat);
          bollardCap.position.set(px, deckY + 1.05, pz);
          pierG.add(bollardCap);
          const coil = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.055, 6, 12), ropeMat);
          coil.rotation.x = Math.PI * 0.5;
          coil.position.set(px, deckY + 0.55, pz);
          pierG.add(coil);
        }
      }

      // Under-deck transverse crossbeam
      const cross = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, widthZ * 0.94), pierTimberMat);
      cross.position.set(px, deckY - 0.36, z);
      pierG.add(cross);

      // Diagonal timber cross-brace between left/right pilings
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.2, widthZ * 0.95), pierTimberMat);
      brace.position.set(px, -0.45, z);
      brace.rotation.x = 0.28;
      pierG.add(brace);
    }

    // Horizontal side safety handrails
    for (const sideZ of [-1, 1]) {
      const pz = z + sideZ * (widthZ * 0.44);
      for (const ry of [deckY + 0.52, deckY + 0.96]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(absLen, 0.12, 0.14), pierTimberMat);
        rail.position.set(startX + lengthX * 0.5, ry, pz);
        pierG.add(rail);
      }
    }

    // Wooden boarding steps descending cleanly from pier end side down to water level
    const stepX = startX + lengthX - dir * 3.8;
    const stepCount = 5;
    for (let st = 0; st < stepCount; st++) {
      const sy = deckY - 0.18 - st * 0.26;
      const sz = z + widthZ * 0.5 + 0.35 + st * 0.48;
      const plank = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 0.52), pierDeckMat);
      plank.position.set(stepX, sy, sz);
      pierG.add(plank);
    }
    // Step side stringers
    for (const sx of [-1.65, 1.65]) {
      const str = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 3.0), pierTimberMat);
      str.position.set(stepX + sx, deckY - 0.68, z + widthZ * 0.5 + 1.3);
      str.rotation.x = 0.49;
      pierG.add(str);
    }

    group.add(pierG);

    // Moored local wooden country boat gently bobbing right alongside pier!
    const mooredBoat = makeCountryBoatMesh(
      dir > 0 ? '#5b3922' : '#3d3328',
      dir > 0 ? '#9c622b' : '#7c4a26',
      pierTimberMat
    );
    const mbx = startX + lengthX * 0.72;
    const mbz = z - (widthZ * 0.5 + 2.4);
    mooredBoat.position.set(mbx, map.waterLevel + 0.12, mbz);
    mooredBoat.rotation.y = Math.PI * 0.5;
    group.add(mooredBoat);
    ambientBoats.push({
      mesh: mooredBoat,
      baseX: mbx,
      baseZ: mbz,
      speed: 0.9,
      range: 0.35,
      phase: z * 0.05,
      isMoored: true
    });
  };

  buildPier(islandMinX + 4, 18, -32);
  buildPier(islandMinX + 4, -130, -26);
  buildPier(islandMaxX - 4, 22, 34);
  buildPier(islandMaxX - 4, -48, 28);

  // Ambient cruising country boats out on Tetulia & Meghna rivers
  for (let i = 0; i < 6; i++) {
    const isWest = i < 3;
    const bx = isWest ? islandMinX - 58 - i * 32 : islandMaxX + 58 + (i - 3) * 36;
    const bz = -180 + (i % 3) * 165;
    const boat = makeCountryBoatMesh(
      i % 2 === 0 ? '#6b4226' : '#253c52',
      i % 2 === 0 ? '#92400e' : '#7c5328',
      pierTimberMat
    );
    boat.position.set(bx, map.waterLevel + 0.12, bz);
    group.add(boat);
    ambientBoats.push({
      mesh: boat,
      baseX: bx,
      baseZ: bz,
      speed: 0.22 + (i % 3) * 0.06,
      range: 46 + (i % 2) * 28,
      phase: i * 1.15
    });
  }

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

  // =========================================================================
  // SMOOTH ASPHALT ROADS, CLEAN INTERSECTION PADS, SIDEWALKS, GRATES & POLES
  // =========================================================================
  const lampPoleMat = new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.5, roughness: 0.4 });
  const lampBulbMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });
  streetlampMaterials.push(lampBulbMat);
  const sidewalkTex = makeSidewalkTexture(aniso);
  const sidewalkMat = new THREE.MeshStandardMaterial({
    ...(sidewalkTex ? { map: sidewalkTex } : { color: '#bfc2bd' }),
    roughness: 0.86
  });
  const curbMat = new THREE.MeshStandardMaterial({ color: '#cfd2cd', roughness: 0.78 });
  const grateMat = new THREE.MeshStandardMaterial({ color: '#2e343d', metalness: 0.65, roughness: 0.5 });
  const crosswalkMat = new THREE.MeshBasicMaterial({ color: '#f1f5f9' });
  const utilPoleMat = new THREE.MeshStandardMaterial({ color: '#787e84', roughness: 0.78 });
  const utilWireMat = new THREE.LineBasicMaterial({ color: '#1f2937', transparent: true, opacity: 0.68 });
  const utilInsulMat = new THREE.MeshStandardMaterial({ color: '#bae6fd', roughness: 0.28 });
  const utilPoleGeo = new THREE.CylinderGeometry(0.11, 0.18, 8.8, 7);
  const utilInsulGeo = new THREE.CylinderGeometry(0.08, 0.1, 0.3, 6);
  const lampPoleGeo = new THREE.CylinderGeometry(0.11, 0.15, 6.2, 7);
  const lampBulbGeo = new THREE.SphereGeometry(0.28, 7, 6);
  const interTex = makeIntersectionTexture(aniso);
  const interMat = new THREE.MeshStandardMaterial({
    ...(interTex ? { map: interTex } : { color: '#474d56' }),
    roughness: 0.78,
    metalness: 0.06
  });
  roadMaterials.push(interMat);

  interface AxisSeg {
    isVert: boolean;
    coord: number; // x if vert, z if horiz
    min: number;
    max: number;
    width: number;
  }
  const asphaltSegs: AxisSeg[] = [];

  map.roads.forEach((road) => {
    const isBrick = road.surface === 'brick';
    const roadY = isBrick ? 0.072 : road.width >= 13 ? 0.092 : 0.082;
    for (let i = 0; i < road.points.length - 1; i++) {
      const a = road.points[i];
      const b = road.points[i + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz);
      const tex = makeRoadTexture(road.width, len, road.hasCenterLine, road.surface ?? 'asphalt', aniso);
      const rMat = new THREE.MeshStandardMaterial({
        ...(tex ? { map: tex } : { color: isBrick ? '#a0785a' : '#474d56' }),
        roughness: isBrick ? 0.94 : 0.78,
        metalness: isBrick ? 0.02 : 0.06
      });
      roadMaterials.push(rMat);

      const rMesh = new THREE.Mesh(new THREE.PlaneGeometry(road.width, len), rMat);
      rMesh.rotation.x = -Math.PI / 2;
      rMesh.rotation.z = Math.atan2(dx, dz);
      rMesh.position.set((a.x + b.x) * 0.5, roadY, (a.z + b.z) * 0.5);
      rMesh.receiveShadow = true;
      group.add(rMesh);

      if (!isBrick && (Math.abs(dx) < 1 || Math.abs(dz) < 1)) {
        const isVert = Math.abs(dx) < 1;
        asphaltSegs.push({
          isVert,
          coord: isVert ? (a.x + b.x) * 0.5 : (a.z + b.z) * 0.5,
          min: isVert ? Math.min(a.z, b.z) : Math.min(a.x, b.x),
          max: isVert ? Math.max(a.z, b.z) : Math.max(a.x, b.x),
          width: road.width
        });
      }

      // Raised beveled concrete sidewalks & drainage grates (skipping canal & intersections!)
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
            const sx = lx + nx * side * (road.width * 0.5 + 1.45);
            const sz = lz + nz * side * (road.width * 0.5 + 1.45);
            if (isInsideExclusion(sx, sz, 1)) continue;
            const sw = new THREE.Mesh(
              new THREE.BoxGeometry(Math.abs(dx) < 1 ? 2.6 : segLen - 1, 0.18, Math.abs(dx) < 1 ? segLen - 1 : 2.6),
              sidewalkMat
            );
            sw.position.set(sx, 0.09, sz);
            sw.receiveShadow = true;
            group.add(sw);

            const curbX = lx + nx * side * (road.width * 0.5 + 0.18);
            const curbZ = lz + nz * side * (road.width * 0.5 + 0.18);
            const curb = new THREE.Mesh(
              new THREE.BoxGeometry(Math.abs(dx) < 1 ? 0.34 : segLen - 0.5, 0.25, Math.abs(dx) < 1 ? segLen - 0.5 : 0.34),
              curbMat
            );
            curb.position.set(curbX, 0.125, curbZ);
            curb.receiveShadow = true;
            group.add(curb);

            // Recessed roadside storm drainage grates every second segment
            if (k % 2 === 0) {
              const gx = lx + nx * side * (road.width * 0.5 - 0.42);
              const gz = lz + nz * side * (road.width * 0.5 - 0.42);
              const grate = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.04, 1.15), grateMat);
              grate.position.set(gx, roadY + 0.015, gz);
              group.add(grate);
            }
          }
        }
      }

      // Streetlamps + Roadside Electric Poles with sagging overhead wires
      if (road.hasStreetlamps) {
        const count = Math.floor(len / 56);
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
          const px = lx + nx * side * (road.width * 0.5 + 2.1);
          const pz = lz + nz * side * (road.width * 0.5 + 2.1);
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

          const ux = lx + nx * (road.width * 0.5 + 3.15);
          const uz = lz + nz * (road.width * 0.5 + 3.15);
          if (!isInsideExclusion(ux, uz, 1.5)) {
            const uPole = new THREE.Mesh(utilPoleGeo, utilPoleMat);
            uPole.position.set(ux, 4.4, uz);
            group.add(uPole);
            const crossArm = new THREE.Mesh(
              new THREE.BoxGeometry(Math.abs(dx) < 1 ? 2.4 : 0.22, 0.22, Math.abs(dx) < 1 ? 0.22 : 2.4),
              utilPoleMat
            );
            crossArm.position.set(ux, 8.35, uz);
            group.add(crossArm);
            for (const ioff of [-0.95, 0, 0.95]) {
              const ins = new THREE.Mesh(utilInsulGeo, utilInsulMat);
              ins.position.set(
                ux + (Math.abs(dx) < 1 ? ioff : 0),
                8.55,
                uz + (Math.abs(dx) < 1 ? 0 : ioff)
              );
              group.add(ins);
            }
            if (prevWireTop && Math.hypot(ux - prevWireTop.x, uz - prevWireTop.z) < 75) {
              for (const ioff of [-0.95, 0, 0.95]) {
                const ox = Math.abs(dx) < 1 ? ioff : 0;
                const oz = Math.abs(dx) < 1 ? 0 : ioff;
                const pts: THREE.Vector3[] = [];
                for (let s = 0; s <= 6; s++) {
                  const st = s / 6;
                  const sag = Math.sin(st * Math.PI) * 1.15;
                  pts.push(
                    new THREE.Vector3(
                      THREE.MathUtils.lerp(prevWireTop.x + ox, ux + ox, st),
                      8.6 - sag,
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

  // Seamless dark-asphalt intersection apron pads (eliminates crossing curb/line z-fighting!)
  const placedIntersections = new Set<string>();
  for (const v of asphaltSegs) {
    if (!v.isVert) continue;
    for (const h of asphaltSegs) {
      if (h.isVert) continue;
      if (v.coord >= h.min - 1 && v.coord <= h.max + 1 && h.coord >= v.min - 1 && h.coord <= v.max + 1) {
        const key = `${Math.round(v.coord)},${Math.round(h.coord)}`;
        if (placedIntersections.has(key)) continue;
        placedIntersections.add(key);
        const pad = new THREE.Mesh(
          new THREE.PlaneGeometry(v.width + 0.6, h.width + 0.6),
          interMat
        );
        pad.rotation.x = -Math.PI / 2;
        pad.position.set(v.coord, 0.101, h.coord);
        pad.receiveShadow = true;
        group.add(pad);
      }
    }
  }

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
      stripe.position.set(cw.x + s * 1.1, 0.11, cw.z);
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
    const roadTex = makeRoadTexture(br.width - 2, br.length, true, 'asphalt', aniso);
    const deckMat = new THREE.MeshStandardMaterial({
      ...(roadTex ? { map: roadTex } : { color: '#474d56' }),
      roughness: 0.78
    });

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

    const brSignTex = makeSignTexture(br.name, '#0f172a', '#fde047', aniso);
    const signBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(11.5, 2.0),
      new THREE.MeshBasicMaterial({
        ...(brSignTex ? { map: brSignTex } : { color: '#0f172a' }),
        side: THREE.DoubleSide
      })
    );
    signBoard.position.set(0, br.deckHeight + 5.6, flatLen * 0.48);
    bGroup.add(signBoard);

    group.add(bGroup);
  });

  // Football Fields
  const netTex = makeNetTexture(aniso);
  const netMat = new THREE.MeshBasicMaterial({
    ...(netTex ? { map: netTex } : { color: '#ffffff' }),
    transparent: true,
    side: THREE.DoubleSide,
    opacity: 0.86
  });
  const goalMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.4 });
  const benchMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.6 });
  const fenceMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.5 });
  const sharedFieldTex = makeFootballFieldTexture(aniso);

  for (const ff of map.footballFields) {
    const fieldMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(ff.width, ff.length),
      new THREE.MeshStandardMaterial({
        ...(sharedFieldTex ? { map: sharedFieldTex } : { color: '#2b8a3e' }),
        roughness: 0.88
      })
    );
    fieldMesh.rotation.x = -Math.PI / 2;
    fieldMesh.position.set(ff.x, 0.05, ff.z);
    fieldMesh.receiveShadow = true;
    group.add(fieldMesh);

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
      const backNet = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 2.8), netMat);
      backNet.position.set(ff.x, 1.4, gz + dir * 1.4);
      group.add(backNet);
    });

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
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.9, ff.length + 4), fenceMat);
      rail.position.set(ff.x + sx * (ff.width * 0.5 + 2.4), 0.45, ff.z);
      group.add(rail);
    }

    if (ff.hasBleachers) {
      for (let tier = 0; tier < 2; tier++) {
        const bench = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.45 + tier * 0.45, 16), benchMat);
        bench.position.set(ff.x - ff.width * 0.5 - 4.2 - tier * 1.2, 0.22 + tier * 0.22, ff.z);
        group.add(bench);
      }
    }
  }

  // Shahbazpur Gas Field Flare Stack & Bhola 225 MW Gas Power Plant perimeter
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

  const wallMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.85 });
  const addFenceWall = (x: number, z: number, w: number, d: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 2.8, d), wallMat);
    m.position.set(x, 1.4, z);
    group.add(m);
  };
  addFenceWall(52, -268, 138, 0.9);
  addFenceWall(121, -234, 0.9, 68);
  addFenceWall(-18, -234, 0.9, 68);
  addFenceWall(8, -200, 52, 0.9);
  addFenceWall(86, -200, 68, 0.9);

  const pipeMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', metalness: 0.65, roughness: 0.35 });
  for (let py = 3.2; py <= 4.4; py += 1.2) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 62, 8), pipeMat);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(82, py, -232);
    group.add(pipe);
  }

  // =========================================================================
  // DETAILED COASTAL TOWN BUILDINGS (balconies, water tanks, shutters, awnings!)
  // =========================================================================
  const balconyMat = new THREE.MeshStandardMaterial({ color: '#c4c7c2', roughness: 0.82 });
  const railDarkMat = new THREE.MeshStandardMaterial({ color: '#374151', metalness: 0.5, roughness: 0.5 });
  const waterTankBlueMat = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.38, metalness: 0.1 });
  const antennaMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.72, roughness: 0.35 });
  const facadeCache = new Map<string, THREE.CanvasTexture | null>();
  const getFacadeTex = (style: 'town' | 'bazaar' | 'civic' | 'police' | 'house' | 'hut', hex: string) => {
    const key = `${style}:${hex}`;
    if (!facadeCache.has(key)) facadeCache.set(key, makeBuildingFacadeTexture(style, hex, aniso));
    return facadeCache.get(key) ?? null;
  };
  const awningColors = ['#dc2626', '#0284c7', '#059669', '#d97706', '#b91c1c'];

  let garageRing: THREE.Mesh | null = null;
  const helipadTex = makeHelipadTexture(aniso);

  const buildLandmark = (lm: LandmarkDef) => {
    const g = new THREE.Group();
    g.position.set(lm.x, 0, lm.z);
    g.rotation.y = lm.rotationY ?? 0;

    if (lm.style === 'helipad') {
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width, 0.25, lm.depth),
        new THREE.MeshStandardMaterial({
          ...(helipadTex ? { map: helipadTex } : { color: '#4b5563' }),
          roughness: 0.8
        })
      );
      pad.position.y = 0.08;
      pad.receiveShadow = true;
      g.add(pad);
      group.add(g);
      return;
    }

    if (lm.style === 'hrsg_stack') {
      // Gas-based Bhola 225 MW Combined Cycle HRSG Exhaust Stack (preserved!)
      const stack = new THREE.Mesh(
        new THREE.CylinderGeometry(lm.width * 0.42, lm.width * 0.52, lm.height, 16),
        new THREE.MeshStandardMaterial({ color: '#f1f5f9', metalness: 0.55, roughness: 0.35 })
      );
      stack.position.y = lm.height * 0.5;
      stack.castShadow = initialShadowMode === 'soft';
      g.add(stack);

      const redBandMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.45 });
      for (const bandY of [lm.height - 3.0, lm.height - 9.0]) {
        const band = new THREE.Mesh(
          new THREE.CylinderGeometry(lm.width * 0.44, lm.width * 0.46, 3.0, 16),
          redBandMat
        );
        band.position.y = bandY;
        g.add(band);
      }

      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 8, 8),
        new THREE.MeshBasicMaterial({ color: '#ff3b3b' })
      );
      beacon.position.y = lm.height + 0.6;
      g.add(beacon);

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
        stackPlumes.push({ mesh: puff, baseY: lm.height + 1.4, phase: pi * 0.33 + lm.x * 0.01 });
      }

      const bTex = makeCorrugatedTexture('#94a3b8', true, aniso);
      const boiler = new THREE.Mesh(
        new THREE.BoxGeometry(7.2, 11.5, 9.5),
        new THREE.MeshStandardMaterial({
          ...(bTex ? { map: bTex } : { color: '#94a3b8' }),
          roughness: 0.55
        })
      );
      boiler.position.set(0, 5.75, -5.2);
      g.add(boiler);
    } else if (lm.style === 'fin_fan') {
      const fTex = makeCorrugatedTexture('#b0b8c2', false, aniso);
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width, lm.height, lm.depth),
        new THREE.MeshStandardMaterial({
          ...(fTex ? { map: fTex } : { color: '#b0b8c2' }),
          roughness: 0.55,
          metalness: 0.35
        })
      );
      frame.position.y = lm.height * 0.5;
      g.add(frame);
      const grilleMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.6 });
      for (let fx = -lm.width * 0.35; fx <= lm.width * 0.35; fx += lm.width * 0.35) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.0, 0.9, 14), grilleMat);
        ring.position.set(fx, lm.height + 0.45, 0);
        g.add(ring);
      }
    } else if (lm.style === 'turbine_hall') {
      const tTex = makeCorrugatedTexture(lm.color, true, aniso);
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width, lm.height, lm.depth),
        new THREE.MeshStandardMaterial({
          ...(tTex ? { map: tTex } : { color: lm.color }),
          roughness: 0.52,
          metalness: 0.25
        })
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
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width, 0.22, lm.depth),
        new THREE.MeshStandardMaterial({ color: '#9ca3af', roughness: 0.9 })
      );
      pad.position.y = 0.1;
      g.add(pad);
      const transMat = new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.55, roughness: 0.4 });
      for (const tz of [-10, 0, 10]) {
        const tr = new THREE.Mesh(new THREE.BoxGeometry(5.5, 4.8, 4.2), transMat);
        tr.position.set(-5, 2.4, tz);
        g.add(tr);
      }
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
      // Every town building gets a crisp 512x512 facade texture — ZERO blank beige walls!
      const facadeStyle: 'town' | 'bazaar' | 'civic' | 'police' | 'house' | 'hut' =
        lm.style === 'police_station'
          ? 'police'
          : lm.style === 'college'
          ? 'civic'
          : lm.style === 'bazaar'
          ? 'bazaar'
          : lm.style === 'hut'
          ? 'hut'
          : lm.style === 'house'
          ? 'house'
          : 'town';
      const facadeTex = getFacadeTex(facadeStyle, lm.color);
      const wallMat = new THREE.MeshStandardMaterial({
        ...(facadeTex ? { map: facadeTex } : { color: lm.color }),
        roughness: 0.78,
        metalness: 0.02
      });
      const body = new THREE.Mesh(new THREE.BoxGeometry(lm.width, lm.height, lm.depth), wallMat);
      body.position.y = lm.height * 0.5;
      body.castShadow = initialShadowMode === 'soft';
      body.receiveShadow = true;
      g.add(body);

      const roofColor = lm.roofColor ?? '#767a7d';
      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(lm.width + 0.85, 0.65, lm.depth + 0.85),
        new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.78 })
      );
      roof.position.y = lm.height + 0.32;
      g.add(roof);

      // Rooftop parapet wall + blue water tank + TV/telecom antenna on flat-roof buildings
      if (lm.style !== 'mosque' && lm.style !== 'temple' && lm.style !== 'hut') {
        const paraH = 0.75;
        for (const sz of [-1, 1]) {
          const p = new THREE.Mesh(new THREE.BoxGeometry(lm.width + 0.8, paraH, 0.32), balconyMat);
          p.position.set(0, lm.height + 0.65 + paraH * 0.5, sz * (lm.depth * 0.5 + 0.25));
          g.add(p);
        }
        for (const sx of [-1, 1]) {
          const p = new THREE.Mesh(new THREE.BoxGeometry(0.32, paraH, lm.depth + 0.8), balconyMat);
          p.position.set(sx * (lm.width * 0.5 + 0.25), lm.height + 0.65 + paraH * 0.5, 0);
          g.add(p);
        }

        // Authentic Bangladeshi blue plastic rooftop water tank
        if (lm.height >= 6.5) {
          const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.55, 12), waterTankBlueMat);
          tank.position.set(-lm.width * 0.24, lm.height + 1.45, -lm.depth * 0.2);
          g.add(tank);
          const tankCap = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.76, 0.22, 12), waterTankBlueMat);
          tankCap.position.set(-lm.width * 0.24, lm.height + 2.3, -lm.depth * 0.2);
          g.add(tankCap);
        }

        // Rooftop concrete stairwell box & telecom antenna on taller town buildings
        if (lm.height >= 9.0 && (lm.style === 'modern' || lm.style === 'college')) {
          const stair = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.3, 3.2), balconyMat);
          stair.position.set(lm.width * 0.22, lm.height + 1.8, lm.depth * 0.14);
          g.add(stair);
          const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 4.6, 6), antennaMat);
          mast.position.set(lm.width * 0.28, lm.height + 5.0, lm.depth * 0.14);
          g.add(mast);
          const dish = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.0, 0.4), antennaMat);
          dish.position.set(lm.width * 0.28, lm.height + 6.4, lm.depth * 0.14);
          g.add(dish);
        }

        // Projecting concrete balconies with thin railings on multi-story facades
        if (lm.height >= 8.0 && (lm.style === 'modern' || lm.style === 'house' || lm.style === 'college')) {
          const bLevels = lm.height >= 12 ? [lm.height * 0.4, lm.height * 0.72] : [lm.height * 0.56];
          for (const by of bLevels) {
            const slab = new THREE.Mesh(new THREE.BoxGeometry(lm.width * 0.52, 0.22, 1.35), balconyMat);
            slab.position.set(0, by, lm.depth * 0.5 + 0.65);
            g.add(slab);
            const rail = new THREE.Mesh(new THREE.BoxGeometry(lm.width * 0.52, 0.82, 0.08), railDarkMat);
            rail.position.set(0, by + 0.48, lm.depth * 0.5 + 1.28);
            g.add(rail);
          }
        }
      }

      // Landmark-specific architectural crowns & shopfront awnings
      if (lm.style === 'mosque') {
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(Math.min(lm.width, lm.depth) * 0.28, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
          new THREE.MeshStandardMaterial({ color: '#059669', roughness: 0.42 })
        );
        dome.position.y = lm.height + 0.6;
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
          new THREE.BoxGeometry(lm.width + 0.4, 1.3, lm.depth + 0.4),
          new THREE.MeshStandardMaterial({ color: '#1e3a8a' })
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
      } else if (lm.style === 'bazaar' || lm.style === 'modern') {
        const awColor = lm.roofColor ?? awningColors[Math.abs(Math.round(lm.x + lm.z)) % awningColors.length];
        const awning = new THREE.Mesh(
          new THREE.BoxGeometry(lm.width + 0.4, 0.18, 2.7),
          new THREE.MeshStandardMaterial({ color: awColor, roughness: 0.68 })
        );
        awning.position.set(0, 3.05, lm.depth * 0.5 + 1.2);
        awning.rotation.x = 0.22;
        g.add(awning);
        for (const ax of [-lm.width * 0.4, lm.width * 0.4]) {
          const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.9, 6), railDarkMat);
          strut.position.set(ax, 1.45, lm.depth * 0.5 + 2.3);
          g.add(strut);
        }
      }
    }

    if (lm.shortLabel) {
      const signTex = makeSignTexture(
        lm.shortLabel,
        lm.style === 'police_station' ? '#1e3a8a' : lm.style === 'garage' ? '#0891b2' : '#0f172a',
        '#fef08a',
        aniso
      );
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(Math.min(18, Math.max(10, lm.width * 0.85)), 2.5),
        new THREE.MeshBasicMaterial({
          ...(signTex ? { map: signTex } : { color: '#0f172a' }),
          side: THREE.DoubleSide
        })
      );
      sign.position.set(0, lm.height + 3.0, lm.depth * 0.5 + 0.45);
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

  // =========================================================================
  // REALISTIC MULTI-LAYERED TROPICAL TREES (ZERO SPHERICAL BLOBS!)
  // =========================================================================
  const palmBarkTex = makePalmBarkTexture(aniso);
  const treeBarkTex = makeTreeBarkTexture(aniso);
  const palmFrondTex = makePalmFrondTexture(aniso);
  const leafClusterTex = makeLeafClusterTexture(aniso);

  const palmTrunkMat = new THREE.MeshStandardMaterial({
    ...(palmBarkTex ? { map: palmBarkTex } : { color: '#8a684c' }),
    roughness: 0.92
  });
  const banyanBarkMat = new THREE.MeshStandardMaterial({
    ...(treeBarkTex ? { map: treeBarkTex } : { color: '#5a4332' }),
    roughness: 0.94
  });
  const frondMatA = new THREE.MeshStandardMaterial({
    ...(palmFrondTex ? { map: palmFrondTex, alphaTest: 0.42 } : { color: '#38853a' }),
    roughness: 0.68,
    side: THREE.DoubleSide
  });
  const frondMatB = new THREE.MeshStandardMaterial({
    ...(palmFrondTex ? { map: palmFrondTex, alphaTest: 0.42 } : { color: '#4c9e44' }),
    color: '#d8f0c8',
    roughness: 0.72,
    side: THREE.DoubleSide
  });
  const leafMatSun = new THREE.MeshStandardMaterial({
    ...(leafClusterTex ? { map: leafClusterTex, alphaTest: 0.36 } : { color: '#4f9c42' }),
    color: '#eef8dc',
    roughness: 0.76,
    side: THREE.DoubleSide
  });
  const leafMatMid = new THREE.MeshStandardMaterial({
    ...(leafClusterTex ? { map: leafClusterTex, alphaTest: 0.36 } : { color: '#367c35' }),
    color: '#d2e8cc',
    roughness: 0.80,
    side: THREE.DoubleSide
  });
  const leafMatShade = new THREE.MeshStandardMaterial({
    ...(leafClusterTex ? { map: leafClusterTex, alphaTest: 0.36 } : { color: '#245828' }),
    color: '#a6c9a6',
    roughness: 0.84,
    side: THREE.DoubleSide
  });
  const coconutMat = new THREE.MeshStandardMaterial({ color: '#6b4a26', roughness: 0.68 });
  const coconutGeo = new THREE.SphereGeometry(0.24, 6, 5);
  const curvedFrondGeo = makeCurvedFrondGeometry();
  const leafCardGeo = new THREE.PlaneGeometry(5.6, 4.6);

  const buildCoconutPalm = (tx: number, tz: number, h: number, leanAngle: number, leanDir: number, phase: number) => {
    const tree = new THREE.Group();
    tree.position.set(tx, 0, tz);

    // Curved segmented trunk matching real coastal coconut & betel-nut palms
    const segs = 5;
    let curX = 0;
    let curY = 0;
    let curZ = 0;
    const segH = h / segs;
    for (let s = 0; s < segs; s++) {
      const t0 = s / segs;
      const t1 = (s + 1) / segs;
      const bend = Math.sin(t1 * Math.PI * 0.55) * leanAngle * 1.45;
      const rBot = THREE.MathUtils.lerp(0.42, 0.17, t0);
      const rTop = THREE.MathUtils.lerp(0.42, 0.17, t1);
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, segH * 1.08, 8), palmTrunkMat);
      const nx = Math.cos(leanDir) * bend;
      const nz = Math.sin(leanDir) * bend;
      seg.position.set((curX + nx) * 0.5, curY + segH * 0.5, (curZ + nz) * 0.5);
      const tilt = (bend - Math.sin(t0 * Math.PI * 0.55) * leanAngle * 1.45) / segH;
      seg.rotation.z = -Math.cos(leanDir) * tilt * 0.55;
      seg.rotation.x = Math.sin(leanDir) * tilt * 0.55;
      seg.castShadow = initialShadowMode === 'soft';
      tree.add(seg);
      curX = nx;
      curY += segH;
      curZ = nz;
    }

    const crown = new THREE.Group();
    crown.position.set(curX, curY, curZ);

    // Coconut cluster tucked beneath crown
    for (let cn = 0; cn < 4; cn++) {
      const nut = new THREE.Mesh(coconutGeo, coconutMat);
      const ca = (cn * Math.PI * 2) / 4;
      nut.position.set(Math.cos(ca) * 0.34, -0.32, Math.sin(ca) * 0.34);
      crown.add(nut);
    }

    // 9 outer arching feathered fronds
    for (let f = 0; f < 9; f++) {
      const frond = new THREE.Mesh(curvedFrondGeo, f % 2 === 0 ? frondMatA : frondMatB);
      frond.rotation.y = (f * Math.PI * 2) / 9;
      frond.rotation.x = 0.08 + (f % 2) * 0.14;
      crown.add(frond);
    }
    // 5 younger upper ascending fronds
    for (let f = 0; f < 5; f++) {
      const topFrond = new THREE.Mesh(curvedFrondGeo, frondMatB);
      topFrond.scale.set(0.76, 0.80, 0.72);
      topFrond.rotation.y = (f * Math.PI * 2) / 5 + 0.32;
      topFrond.rotation.x = -0.36;
      crown.add(topFrond);
    }

    tree.add(crown);
    group.add(tree);
    palmCrowns.push({ group: crown, phase });
  };

  const buildBanyanTree = (tx: number, tz: number, h: number, scale: number) => {
    const tree = new THREE.Group();
    tree.position.set(tx, 0, tz);

    // Fluted gnarled main trunk
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42 * scale, 0.72 * scale, h, 8),
      banyanBarkMat
    );
    trunk.position.y = h * 0.5;
    trunk.castShadow = initialShadowMode === 'soft';
    tree.add(trunk);

    // Subtle aerial hanging banyan prop roots around broad trees
    for (let ar = 0; ar < 4; ar++) {
      const aa = (ar * Math.PI * 2) / 4 + 0.4;
      const root = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055 * scale, 0.09 * scale, h * 0.92, 5),
        banyanBarkMat
      );
      root.position.set(Math.cos(aa) * 1.45 * scale, h * 0.46, Math.sin(aa) * 1.45 * scale);
      root.rotation.z = Math.cos(aa) * 0.08;
      root.rotation.x = Math.sin(aa) * 0.08;
      tree.add(root);
    }

    // 4 visible angled primary branches spreading from upper trunk
    const branchTips: [number, number, number][] = [];
    for (let b = 0; b < 4; b++) {
      const ba = (b * Math.PI * 2) / 4 + (tx * 0.13);
      const bLen = (2.8 + (b % 2) * 0.7) * scale;
      const br = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14 * scale, 0.28 * scale, bLen, 6),
        banyanBarkMat
      );
      const mx = Math.cos(ba) * bLen * 0.42;
      const mz = Math.sin(ba) * bLen * 0.42;
      br.position.set(mx, h * 0.92 + bLen * 0.28, mz);
      br.rotation.z = -Math.cos(ba) * 0.72;
      br.rotation.x = Math.sin(ba) * 0.72;
      tree.add(br);
      branchTips.push([Math.cos(ba) * bLen * 0.72, h * 0.96 + bLen * 0.52, Math.sin(ba) * bLen * 0.72]);
    }

    // Multi-layered crossed alpha-cutout leaf cluster cards (irregular natural canopy — ZERO spheres!)
    const mats = [leafMatShade, leafMatMid, leafMatSun];
    for (let i = 0; i < branchTips.length; i++) {
      const [bx, by, bz] = branchTips[i];
      for (let c = 0; c < 3; c++) {
        const card = new THREE.Mesh(leafCardGeo, mats[Math.min(2, c)]);
        card.scale.set(
          (0.95 + (i % 2) * 0.18) * scale,
          (0.82 + (c % 2) * 0.16) * scale,
          1
        );
        card.position.set(bx, by + (c - 1) * 0.75 * scale, bz);
        card.rotation.y = (c * Math.PI) / 3 + i * 0.45;
        card.rotation.x = c === 2 ? -0.58 : -0.18 + (c % 2) * 0.34;
        tree.add(card);
      }
    }
    // Crown center sunlit upper leaf tuft cards
    for (let c = 0; c < 3; c++) {
      const cap = new THREE.Mesh(leafCardGeo, leafMatSun);
      cap.scale.set(1.18 * scale, 0.95 * scale, 1);
      cap.position.set(0, h + 2.55 * scale + c * 0.25, 0);
      cap.rotation.y = (c * Math.PI) / 3 + 0.2;
      cap.rotation.x = c === 1 ? -Math.PI * 0.42 : -0.35;
      tree.add(cap);
    }
    group.add(tree);
  };

  const isClearForTree = (x: number, z: number): boolean => {
    if (x < islandMinX + 10 || x > islandMaxX - 10) return false;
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

  // Curated waterfront coconut palms framing Tetulia & Meghna embankments (matches concept image!)
  for (let pz = -260; pz <= 240; pz += 38) {
    for (const px of [islandMinX + 8.5, islandMaxX - 8.5]) {
      if (isClearForTree(px, pz)) {
        buildCoconutPalm(
          px,
          pz,
          9.5 + (Math.abs(pz) % 4) * 1.1,
          0.95,
          px < 0 ? Math.PI : 0,
          pz * 0.07
        );
      }
    }
  }

  let placedTrees = 0;
  let seed = 2026;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let tries = 0; tries < 950 && placedTrees < 132; tries++) {
    const tx = islandMinX + 16 + rand() * (islandWidth - 32);
    const tz = -335 + rand() * 655;
    if (!isClearForTree(tx, tz)) continue;

    if (rand() > 0.42) {
      buildCoconutPalm(
        tx,
        tz,
        9.0 + rand() * 4.8,
        0.5 + rand() * 0.75,
        rand() * Math.PI * 2,
        rand() * Math.PI * 2
      );
    } else {
      buildBanyanTree(tx, tz, 4.6 + rand() * 1.8, 0.85 + rand() * 0.45);
    }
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
    return 0;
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
      // Smooth dual-layer drifting wave animation (zero glare spike!)
      if (waterColorTex) {
        waterColorTex.offset.y = (elapsed * 0.032) % 1;
        waterColorTex.offset.x = Math.sin(elapsed * 0.22) * 0.035;
      }
      if (waterBumpTex) {
        waterBumpTex.offset.y = (-elapsed * 0.024) % 1;
        waterBumpTex.offset.x = Math.cos(elapsed * 0.18) * 0.04;
      }
      if (waterSparkleTex) {
        waterSparkleTex.offset.y = (elapsed * 0.05) % 1;
        waterSparkleTex.offset.x = (-elapsed * 0.018) % 1;
      }
      if (foamTex) {
        foamTex.offset.y = (elapsed * 0.06) % 1;
      }
      for (let i = 0; i < foamStrips.length; i++) {
        const fs = foamStrips[i];
        fs.position.x = (i === 0 ? islandMinX - 1.3 : islandMaxX + 1.3) + Math.sin(elapsed * 1.4 + i) * 0.26;
      }

      const windAmp = weather === 'monsoon' ? 0.14 : 0.055;
      for (const pc of palmCrowns) {
        pc.group.rotation.z = Math.sin(elapsed * 1.9 + pc.phase) * windAmp;
        pc.group.rotation.x = Math.cos(elapsed * 1.5 + pc.phase) * windAmp * 0.6;
      }

      for (const b of ambientBoats) {
        if (b.isMoored) {
          b.mesh.position.y = map.waterLevel + 0.12 + Math.sin(elapsed * 1.8 + b.phase) * 0.08;
          b.mesh.rotation.z = Math.sin(elapsed * 1.6 + b.phase) * 0.045;
          b.mesh.rotation.x = Math.cos(elapsed * 1.2 + b.phase) * 0.02;
        } else {
          b.mesh.position.z = b.baseZ + Math.sin(elapsed * b.speed + b.phase) * b.range;
          b.mesh.position.y = map.waterLevel + 0.12 + Math.sin(elapsed * 2.1 + b.phase) * 0.06;
          b.mesh.rotation.z = Math.sin(elapsed * 1.8 + b.phase) * 0.04;
        }
      }

      if (garageRing) {
        const s = 1 + Math.sin(elapsed * 4.0) * 0.09;
        garageRing.scale.set(s, s, 1);
      }
      if (flareFlame) {
        const f = 0.85 + Math.sin(elapsed * 18) * 0.25;
        flareFlame.scale.set(f, 0.9 + Math.cos(elapsed * 15) * 0.22, f);
      }
      for (const sp of stackPlumes) {
        const cycle = (elapsed * 0.16 + sp.phase) % 1;
        sp.mesh.position.y = sp.baseY + cycle * 14.0;
        sp.mesh.position.x = cycle * 3.8;
        const sc = 0.75 + cycle * 1.65;
        sp.mesh.scale.set(sc, sc * 0.85, sc);
      }

      const skyState = skySystem.update(dt, elapsed, timeMode, weather, shadowMode, focusX, focusZ);
      const { timeLabel, isNight, isSunset, wet, lightningFlash } = skyState;

      // Tint water subtly at sunset/night so ocean matches sky mood naturally
      waterMat.color.set(isNight ? '#0a3d5c' : isSunset ? '#246f8c' : wet ? '#1c637d' : '#1b86a8');
      sparkleMat.opacity = isNight ? 0.12 : isSunset ? 0.36 : wet ? 0.16 : 0.44;
      sparkleMat.color.set(isSunset ? '#ffe0b5' : isNight ? '#7cb6e8' : '#dcf4fc');
      foamMat.opacity = isNight ? 0.28 : 0.62;

      let weatherLabel = 'CLEAR';
      for (const rm of roadMaterials) {
        rm.roughness = wet ? 0.34 : 0.78;
        rm.metalness = wet ? 0.24 : 0.06;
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
