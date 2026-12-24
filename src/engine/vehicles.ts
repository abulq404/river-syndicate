import * as THREE from 'three';
import { VEHICLE_STATS, type VehicleType } from '../types/game';

export interface VehicleRig {
  root: THREE.Group;
  chassis: THREE.Group;
  wheels: THREE.Mesh[];
  frontWheelPivots: THREE.Group[];
  headlightCones: THREE.Mesh[];
  sirenRed?: THREE.Mesh;
  sirenBlue?: THREE.Mesh;
  damageSmoke: THREE.Mesh;
  engineFlames: THREE.Group;
  engineFireLight: THREE.PointLight;
  driverAnchor: THREE.Group;
  blobShadow: THREE.Mesh;
  paintMaterials: THREE.MeshStandardMaterial[];
  applyImpactJolt: (pitchImpulse: number, rollImpulse: number) => void;
  updateVisuals: (
    dt: number,
    elapsed: number,
    speed: number,
    steer: number,
    hpRatio: number,
    isNight: boolean,
    sirenOn: boolean
  ) => void;
}

// ============================================================
// Cached Procedural Textures (100% WebView-safe, Node-safe)
// ============================================================
let cachedContactShadowTex: THREE.CanvasTexture | null = null;
let cachedHeadlightBeamTex: THREE.CanvasTexture | null = null;
let cachedBusSideTexLeft: THREE.CanvasTexture | null = null;
let cachedBusSideTexRight: THREE.CanvasTexture | null = null;

function createCanvas(w: number, h: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function getContactShadowTexture(): THREE.CanvasTexture | null {
  if (cachedContactShadowTex) return cachedContactShadowTex;
  const c = createCanvas(256, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  ctx.clearRect(0, 0, 256, 256);
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 120);
  grad.addColorStop(0.0, 'rgba(5, 8, 14, 0.56)');
  grad.addColorStop(0.42, 'rgba(5, 8, 14, 0.34)');
  grad.addColorStop(0.72, 'rgba(5, 8, 14, 0.11)');
  grad.addColorStop(1.0, 'rgba(5, 8, 14, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  cachedContactShadowTex = new THREE.CanvasTexture(c);
  cachedContactShadowTex.needsUpdate = true;
  return cachedContactShadowTex;
}

function getHeadlightBeamTexture(): THREE.CanvasTexture | null {
  if (cachedHeadlightBeamTex) return cachedHeadlightBeamTex;
  const c = createCanvas(128, 256);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  ctx.clearRect(0, 0, 128, 256);
  const grad = ctx.createLinearGradient(64, 0, 64, 256);
  grad.addColorStop(0.0, 'rgba(255, 250, 224, 0.55)');
  grad.addColorStop(0.32, 'rgba(254, 240, 175, 0.22)');
  grad.addColorStop(1.0, 'rgba(254, 240, 138, 0.0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(48, 0);
  ctx.lineTo(80, 0);
  ctx.lineTo(126, 256);
  ctx.lineTo(2, 256);
  ctx.closePath();
  ctx.fill();
  cachedHeadlightBeamTex = new THREE.CanvasTexture(c);
  cachedHeadlightBeamTex.needsUpdate = true;
  return cachedHeadlightBeamTex;
}

function makeBusSideTexture(flipX: boolean): THREE.CanvasTexture | null {
  const c = createCanvas(1024, 384);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (!ctx) return null;

  ctx.save();
  if (flipX) {
    ctx.translate(1024, 0);
    ctx.scale(-1, 1);
  }

  // Rich azure blue coach body base matching reference sheet
  const bg = ctx.createLinearGradient(0, 0, 0, 384);
  bg.addColorStop(0, '#1e88e5');
  bg.addColorStop(0.55, '#1976d2');
  bg.addColorStop(1, '#155fa0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 384);

  // Upper bright yellow roof-edge trim ribbon
  ctx.fillStyle = '#f5ca2a';
  ctx.fillRect(0, 0, 1024, 28);

  // Iconic sweeping golden-yellow curved diagonal swooshes rising toward rear (left side = rear in unflipped UV)
  ctx.fillStyle = '#f5ca2a';
  ctx.beginPath();
  ctx.moveTo(0, 118);
  ctx.bezierCurveTo(210, 185, 360, 290, 560, 360);
  ctx.lineTo(445, 360);
  ctx.bezierCurveTo(295, 300, 165, 225, 0, 180);
  ctx.closePath();
  ctx.fill();

  // Secondary thinner bright yellow swoosh accent
  ctx.beginPath();
  ctx.moveTo(0, 205);
  ctx.bezierCurveTo(185, 250, 345, 305, 690, 342);
  ctx.lineTo(690, 355);
  ctx.bezierCurveTo(340, 325, 180, 275, 0, 232);
  ctx.closePath();
  ctx.fill();

  // Lower yellow side pinstripe near front
  ctx.beginPath();
  ctx.moveTo(580, 336);
  ctx.quadraticCurveTo(790, 328, 1024, 265);
  ctx.lineTo(1024, 284);
  ctx.quadraticCurveTo(790, 345, 580, 350);
  ctx.closePath();
  ctx.fill();

  // Luggage bay vertical seam lines
  ctx.strokeStyle = 'rgba(10, 36, 72, 0.35)';
  ctx.lineWidth = 3;
  for (const sx of [320, 480, 640, 800]) {
    ctx.beginPath();
    ctx.moveTo(sx, 215);
    ctx.lineTo(sx, 362);
    ctx.stroke();
  }

  // Rear engine vent louvers
  ctx.fillStyle = '#0e3c6b';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(36, 236 + i * 16, 128, 8);
  }

  // Front boarding door seam (right side = front in unflipped UV)
  ctx.strokeStyle = 'rgba(8, 28, 56, 0.5)';
  ctx.lineWidth = 4;
  ctx.strokeRect(866, 180, 92, 185);

  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function getBusSideTexture(side: 'left' | 'right'): THREE.CanvasTexture | null {
  if (side === 'left') {
    if (!cachedBusSideTexLeft) cachedBusSideTexLeft = makeBusSideTexture(true);
    return cachedBusSideTexLeft;
  }
  if (!cachedBusSideTexRight) cachedBusSideTexRight = makeBusSideTexture(false);
  return cachedBusSideTexRight;
}

// Extrude helper: 2D shape in XY (+X = front -> +Z world, +Y = up -> +Y world)
// Center extruded width symmetrically across world X via translate & rotateY(-PI/2)
function makeExtrudedProfile(
  shape: THREE.Shape,
  width: number,
  bevelSize = 0.08,
  bevelThickness = 0.08,
  bevelSegments = 3,
  curveSegments = 14
): THREE.BufferGeometry {
  const depth = Math.max(0.02, width - bevelThickness * 2);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevelSize > 0 && bevelThickness > 0,
    bevelSize,
    bevelThickness,
    bevelSegments,
    curveSegments
  });
  geo.translate(0, 0, -depth * 0.5);
  geo.rotateY(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

// Helper to orient cylinders along X axle directly in BufferGeometry
// so wheel.rotation.x += ... spins accurately forward around the world X axle!
function makeAxleCylinder(
  rTop: number,
  rBot: number,
  width: number,
  radialSegments = 20
): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(rTop, rBot, width, radialSegments);
  geo.rotateZ(Math.PI / 2);
  return geo;
}

function makeAxleTorus(radius: number, tube: number, radialSeg = 10, tubularSeg = 22): THREE.BufferGeometry {
  const geo = new THREE.TorusGeometry(radius, tube, radialSeg, tubularSeg);
  geo.rotateY(Math.PI / 2);
  return geo;
}

export function createVehicle(type: VehicleType, overrideColor?: string): VehicleRig {
  const stats = VEHICLE_STATS[type];
  const root = new THREE.Group();
  const chassis = new THREE.Group();
  root.add(chassis);

  const wheels: THREE.Mesh[] = [];
  const frontWheelPivots: THREE.Group[] = [];
  const headlightCones: THREE.Mesh[] = [];
  const paintMaterials: THREE.MeshStandardMaterial[] = [];

  // Shared modern automotive PBR materials
  const tireMat = new THREE.MeshStandardMaterial({ color: '#171a20', roughness: 0.88, metalness: 0.06 });
  const trimBlackMat = new THREE.MeshStandardMaterial({ color: '#14181f', roughness: 0.62, metalness: 0.16 });
  const darkWellMat = new THREE.MeshStandardMaterial({ color: '#0c0f14', roughness: 0.92, metalness: 0.02 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: '#d8e0e8', metalness: 0.86, roughness: 0.22 });
  const silverRimMat = new THREE.MeshStandardMaterial({ color: '#cfd6df', metalness: 0.78, roughness: 0.28 });
  const gunmetalRimMat = new THREE.MeshStandardMaterial({ color: '#525b68', metalness: 0.76, roughness: 0.32 });
  const orangeRimMat = new THREE.MeshStandardMaterial({ color: '#ea6c1e', metalness: 0.58, roughness: 0.3 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#0e1726',
    metalness: 0.38,
    roughness: 0.12,
    transparent: true,
    opacity: 0.86
  });
  const ledHeadMat = new THREE.MeshBasicMaterial({ color: '#fffbe6' });
  const tailRedMat = new THREE.MeshBasicMaterial({ color: '#e11d48' });
  const fogMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });

  const addDetailedWheel = (
    x: number,
    y: number,
    z: number,
    radius: number,
    width: number,
    isFront: boolean,
    opts?: { rimMat?: THREE.Material; spokes?: number; discBrake?: boolean; chunky?: boolean }
  ) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);

    const spinMesh = new THREE.Mesh(
      makeAxleCylinder(radius * 0.96, radius * 0.96, width * 0.86, 20),
      tireMat
    );
    spinMesh.castShadow = true;

    // Rounded tire sidewall shoulders via twin toruses so tires look genuinely curved (not sharp cylinders!)
    const shoulderOffset = width * 0.28;
    const tube = Math.max(0.032, width * (opts?.chunky ? 0.26 : 0.22));
    const torGeo = makeAxleTorus(radius - tube * 0.86, tube, 10, 22);
    const shL = new THREE.Mesh(torGeo, tireMat);
    shL.position.x = -shoulderOffset;
    const shR = new THREE.Mesh(torGeo, tireMat);
    shR.position.x = shoulderOffset;
    spinMesh.add(shL, shR);

    // Recessed inner wheel barrel
    const rimRadius = radius * (opts?.chunky ? 0.54 : 0.64);
    const barrel = new THREE.Mesh(
      makeAxleCylinder(rimRadius, rimRadius, width * 0.92, 16),
      darkWellMat
    );
    spinMesh.add(barrel);

    // Outer metallic alloy rim lip + multi-spoke alloy star on both sides
    const rMat = opts?.rimMat ?? silverRimMat;
    const spokes = opts?.spokes ?? 5;
    const rimLipGeo = makeAxleTorus(rimRadius * 0.96, radius * 0.048, 8, 18);
    const spokeGeo = new THREE.BoxGeometry(0.036, rimRadius * 0.88, radius * 0.095);
    for (const side of [-1, 1]) {
      const fx = side * (width * 0.44);
      const lip = new THREE.Mesh(rimLipGeo, rMat);
      lip.position.x = fx;
      spinMesh.add(lip);

      const hub = new THREE.Mesh(makeAxleCylinder(radius * 0.14, radius * 0.14, 0.05, 12), rMat);
      hub.position.x = fx;
      spinMesh.add(hub);

      for (let s = 0; s < spokes; s++) {
        const ang = (s / spokes) * Math.PI * 2;
        const sp = new THREE.Mesh(spokeGeo, rMat);
        sp.position.set(fx, Math.sin(ang) * rimRadius * 0.44, Math.cos(ang) * rimRadius * 0.44);
        sp.rotation.x = -ang;
        spinMesh.add(sp);
      }

      if (opts?.discBrake && side === 1) {
        const disc = new THREE.Mesh(
          makeAxleTorus(rimRadius * 0.62, 0.024, 6, 16),
          chromeMat
        );
        disc.position.x = width * 0.49;
        spinMesh.add(disc);
      }
    }

    pivot.add(spinMesh);
    root.add(pivot);
    wheels.push(spinMesh);
    if (isFront) frontWheelPivots.push(pivot);
  };

  // Soft Sunset/Night-only forward ground headlight beam fan (zero harsh cones!)
  const beamTex = getHeadlightBeamTexture();
  const addHeadlightBeam = (x: number, y: number, z: number, width: number, length: number) => {
    const beam = new THREE.Mesh(
      new THREE.PlaneGeometry(width, length),
      new THREE.MeshBasicMaterial({
        color: '#fef3c7',
        map: beamTex ?? undefined,
        transparent: true,
        opacity: beamTex ? 0.42 : 0.12,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    // Lay flat just above road sloping slightly forward (+Z)
    beam.rotation.x = Math.PI / 2;
    beam.rotation.z = Math.PI; // Flip UV wide end forward along +Z
    beam.position.set(x, Math.max(0.08, y * 0.16), z + length * 0.5);
    beam.visible = false;
    chassis.add(beam);
    headlightCones.push(beam);
  };

  const addWheelArch = (x: number, y: number, z: number, radius: number, tube: number, mat: THREE.Material) => {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 8, 16, Math.PI), mat);
    arch.rotation.y = Math.PI / 2;
    arch.position.set(x, y, z);
    chassis.add(arch);
  };

  const addLedHeadlightPair = (halfX: number, y: number, z: number, w = 0.42, h = 0.16, tiltY = 0.2, beamLen = 7.5) => {
    for (const side of [-1, 1]) {
      const housing = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, h + 0.04, 0.16), trimBlackMat);
      housing.position.set(side * halfX, y, z - 0.03);
      housing.rotation.y = side * tiltY;
      chassis.add(housing);

      const lens = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.08), ledHeadMat);
      lens.position.set(side * halfX, y, z + 0.03);
      lens.rotation.y = side * tiltY;
      chassis.add(lens);
    }
    addHeadlightBeam(-halfX * 0.85, y, z + 0.05, 1.55, beamLen);
    addHeadlightBeam(halfX * 0.85, y, z + 0.05, 1.55, beamLen);
  };

  const addTaillightPair = (halfX: number, y: number, z: number, w = 0.36, h = 0.15) => {
    for (const side of [-1, 1]) {
      const tail = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.09), tailRedMat);
      tail.position.set(side * halfX, y, z);
      chassis.add(tail);
    }
  };

  const addSideMirrors = (halfX: number, y: number, z: number, mat: THREE.Material) => {
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.08), trimBlackMat);
      arm.position.set(side * (halfX - 0.04), y, z);
      chassis.add(arm);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), mat);
      cap.scale.set(1.2, 0.72, 0.8);
      cap.position.set(side * (halfX + 0.08), y + 0.01, z - 0.01);
      chassis.add(cap);
    }
  };

  let sirenRed: THREE.Mesh | undefined;
  let sirenBlue: THREE.Mesh | undefined;

  // ============================================================
  // 1. POLICE PATROL PICKUP (Sleek Navy-Blue & White Double-Cab)
  // ============================================================
  if (type === 'police') {
    const navyMat = new THREE.MeshStandardMaterial({
      color: overrideColor ?? '#1a366b',
      metalness: 0.48,
      roughness: 0.24
    });
    const whiteDoorMat = new THREE.MeshStandardMaterial({
      color: '#f4f7fb',
      metalness: 0.22,
      roughness: 0.28
    });
    paintMaterials.push(navyMat);

    // Lower curved pickup body profile (+X -> +Z front)
    const lowerShape = new THREE.Shape();
    lowerShape.moveTo(-2.32, 0.56);
    lowerShape.lineTo(-2.36, 1.18);
    lowerShape.lineTo(-0.52, 1.24);
    lowerShape.lineTo(1.22, 1.24);
    lowerShape.quadraticCurveTo(2.05, 1.2, 2.34, 0.94);
    lowerShape.quadraticCurveTo(2.42, 0.74, 2.34, 0.52);
    lowerShape.lineTo(1.88, 0.50);
    lowerShape.quadraticCurveTo(1.48, 0.96, 1.06, 0.50);
    lowerShape.lineTo(-1.04, 0.50);
    lowerShape.quadraticCurveTo(-1.46, 0.96, -1.88, 0.50);
    lowerShape.closePath();

    const lowerMesh = new THREE.Mesh(makeExtrudedProfile(lowerShape, 2.08, 0.09, 0.09, 3), navyMat);
    lowerMesh.castShadow = true;
    lowerMesh.receiveShadow = true;
    chassis.add(lowerMesh);

    // Sloped double-cab greenhouse & curved roof
    const cabShape = new THREE.Shape();
    cabShape.moveTo(-0.62, 1.2);
    cabShape.lineTo(-0.58, 1.84);
    cabShape.quadraticCurveTo(-0.46, 1.94, -0.25, 1.95);
    cabShape.lineTo(0.54, 1.94);
    cabShape.quadraticCurveTo(0.76, 1.92, 0.92, 1.72);
    cabShape.lineTo(1.36, 1.22);
    cabShape.closePath();

    const cabMesh = new THREE.Mesh(makeExtrudedProfile(cabShape, 1.86, 0.08, 0.08, 3), navyMat);
    cabMesh.castShadow = true;
    chassis.add(cabMesh);

    // White patrol side door panels (matching reference livery!)
    for (const side of [-1, 1]) {
      const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.68, 1.74), whiteDoorMat);
      doorPanel.position.set(side * 1.04, 0.9, 0.25);
      chassis.add(doorPanel);

      const upperDoor = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 1.62), whiteDoorMat);
      upperDoor.position.set(side * 1.01, 1.22, 0.26);
      chassis.add(upperDoor);

      // Subtle chrome door handles
      for (const hz of [0.55, -0.28]) {
        const h = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.045, 0.16), chromeMat);
        h.position.set(side * 1.06, 1.12, hz);
        chassis.add(h);
      }
      // Side glass recessed flush
      const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 1.38), glassMat);
      sideGlass.position.set(side * 0.915, 1.56, 0.24);
      chassis.add(sideGlass);
      const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.48, 0.1), trimBlackMat);
      bPillar.position.set(side * 0.92, 1.56, 0.24);
      chassis.add(bPillar);

      // Running boards
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 1.92), trimBlackMat);
      board.position.set(side * 1.02, 0.43, 0.08);
      chassis.add(board);

      // Sculpted silver-white fender flares over wheel arches
      addWheelArch(side * 1.02, 0.50, 1.46, 0.52, 0.075, whiteDoorMat);
      addWheelArch(side * 1.02, 0.50, -1.46, 0.52, 0.075, whiteDoorMat);

      // Dark wheel well cavities
      for (const wz of [1.46, -1.46]) {
        const well = new THREE.Mesh(makeAxleCylinder(0.49, 0.49, 0.36, 14), darkWellMat);
        well.position.set(side * 0.86, 0.49, wz);
        chassis.add(well);
      }
    }

    // Sloped front & rear tinted glass windshields
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.62, 0.07), glassMat);
    windshield.position.set(0, 1.58, 1.06);
    windshield.rotation.x = -0.58;
    chassis.add(windshield);

    const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.48, 0.06), glassMat);
    rearGlass.position.set(0, 1.58, -0.60);
    rearGlass.rotation.x = 0.08;
    chassis.add(rearGlass);

    // Open rear cargo bed liner + rear tailgate cap
    const bedFloor = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.16, 1.62), darkWellMat);
    bedFloor.position.set(0, 1.17, -1.48);
    chassis.add(bedFloor);

    // Black tubular rear sports roll bar matching reference
    for (const side of [-1, 1]) {
      const hoopCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.8, 1.24, -0.78),
        new THREE.Vector3(side * 0.78, 1.88, -0.86),
        new THREE.Vector3(side * 0.82, 1.24, -1.62)
      ]);
      chassis.add(new THREE.Mesh(new THREE.TubeGeometry(hoopCurve, 12, 0.055, 8, false), trimBlackMat));
    }
    const rollTop = new THREE.Mesh(makeAxleCylinder(0.055, 0.055, 1.56, 8), trimBlackMat);
    rollTop.position.set(0, 1.88, -0.86);
    chassis.add(rollTop);

    // Chrome multi-slat radiator grille & sculpted bumper
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.28, 0.12), trimBlackMat);
    grille.position.set(0, 0.96, 2.36);
    chassis.add(grille);
    for (let i = 0; i < 3; i++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.038, 0.14), chromeMat);
      bar.position.set(0, 0.88 + i * 0.085, 2.38);
      chassis.add(bar);
    }
    const badge = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.015, 6, 14), chromeMat);
    badge.position.set(0, 0.96, 2.45);
    chassis.add(badge);

    // Black tubular front bullbar nudge loop
    const bullCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.62, 0.56, 2.46),
      new THREE.Vector3(-0.52, 0.98, 2.52),
      new THREE.Vector3(0.52, 0.98, 2.52),
      new THREE.Vector3(0.62, 0.56, 2.46)
    ]);
    chassis.add(new THREE.Mesh(new THREE.TubeGeometry(bullCurve, 14, 0.048, 8, false), trimBlackMat));
    for (const side of [-1, 1]) {
      const fog = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.06, 10), fogMat);
      fog.rotation.x = Math.PI / 2;
      fog.position.set(side * 0.82, 0.68, 2.38);
      chassis.add(fog);
    }

    // Translucent glowing red-and-blue 3D roof lightbar on chrome mounts
    const lbFootL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.24), chromeMat);
    lbFootL.position.set(-0.56, 1.98, 0.16);
    const lbFootR = lbFootL.clone();
    lbFootR.position.x = 0.56;
    chassis.add(lbFootL, lbFootR);

    const lbCenter = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.34), trimBlackMat);
    lbCenter.position.set(0, 2.07, 0.16);
    chassis.add(lbCenter);

    sirenBlue = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.11, 0.42, 6, 10),
      new THREE.MeshBasicMaterial({ color: '#3b82f6', transparent: true, opacity: 0.92 })
    );
    sirenBlue.rotation.z = Math.PI / 2;
    sirenBlue.scale.set(1, 1, 1.45);
    sirenBlue.position.set(-0.42, 2.08, 0.16);
    chassis.add(sirenBlue);

    sirenRed = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.11, 0.42, 6, 10),
      new THREE.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.92 })
    );
    sirenRed.rotation.z = Math.PI / 2;
    sirenRed.scale.set(1, 1, 1.45);
    sirenRed.position.set(0.42, 2.08, 0.16);
    chassis.add(sirenRed);

    addSideMirrors(1.0, 1.42, 0.86, chromeMat);
    addLedHeadlightPair(0.76, 0.96, 2.34, 0.42, 0.16, 0.22, 8.5);
    addTaillightPair(0.92, 0.98, -2.35, 0.22, 0.34);

    addDetailedWheel(-0.98, 0.42, 1.46, 0.42, 0.3, true, { spokes: 6, chunky: true });
    addDetailedWheel(0.98, 0.42, 1.46, 0.42, 0.3, true, { spokes: 6, chunky: true });
    addDetailedWheel(-0.98, 0.42, -1.46, 0.42, 0.3, false, { spokes: 6, chunky: true });
    addDetailedWheel(0.98, 0.42, -1.46, 0.42, 0.3, false, { spokes: 6, chunky: true });
  }

  // ============================================================
  // 2. BANGLADESHI CNG AUTO-RICKSHAW (Curved Green & Yellow Canopy)
  // ============================================================
  else if (type === 'cng') {
    const greenMat = new THREE.MeshStandardMaterial({
      color: overrideColor ?? '#157f47',
      metalness: 0.28,
      roughness: 0.32
    });
    const yellowMat = new THREE.MeshStandardMaterial({
      color: '#f2cb42',
      metalness: 0.05,
      roughness: 0.72
    });
    const seatMat = new THREE.MeshStandardMaterial({ color: '#1b1f26', roughness: 0.82 });
    paintMaterials.push(greenMat);

    // Compact rounded lower green metal body with open side passenger entry cutouts
    const floorPan = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.16, 2.15), greenMat);
    floorPan.position.set(0, 0.38, -0.18);
    floorPan.castShadow = true;
    chassis.add(floorPan);

    // Rounded bulbous front fairing/nose shell
    const noseShape = new THREE.Shape();
    noseShape.moveTo(0.45, 0.42);
    noseShape.lineTo(1.22, 0.42);
    noseShape.quadraticCurveTo(1.56, 0.56, 1.54, 0.96);
    noseShape.quadraticCurveTo(1.42, 1.24, 0.98, 1.26);
    noseShape.lineTo(0.48, 1.22);
    noseShape.closePath();

    const noseMesh = new THREE.Mesh(makeExtrudedProfile(noseShape, 1.28, 0.11, 0.11, 4), greenMat);
    noseMesh.castShadow = true;
    chassis.add(noseMesh);

    // Curved rear rounded quarter body housing engine & passenger seat
    const rearShape = new THREE.Shape();
    rearShape.moveTo(-1.46, 0.42);
    rearShape.lineTo(-0.34, 0.42);
    rearShape.lineTo(-0.28, 0.82);
    rearShape.quadraticCurveTo(-0.46, 1.06, -0.78, 1.08);
    rearShape.lineTo(-1.38, 1.08);
    rearShape.quadraticCurveTo(-1.54, 0.98, -1.52, 0.62);
    rearShape.closePath();

    const rearMesh = new THREE.Mesh(makeExtrudedProfile(rearShape, 1.54, 0.08, 0.08, 3), greenMat);
    rearMesh.castShadow = true;
    chassis.add(rearMesh);

    // Yellow rounded upper cowl trim band around front windshield base
    const yellowBand = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 0.68), yellowMat);
    yellowBand.position.set(0, 1.18, 1.02);
    chassis.add(yellowBand);

    // Soft curved yellow canvas canopy roof (matching reference!)
    const canopyShape = new THREE.Shape();
    canopyShape.moveTo(-1.42, 1.72);
    canopyShape.quadraticCurveTo(-1.48, 1.98, -1.16, 2.02);
    canopyShape.lineTo(0.76, 2.02);
    canopyShape.quadraticCurveTo(1.06, 2.0, 1.12, 1.84);
    canopyShape.lineTo(-1.42, 1.72);
    canopyShape.closePath();
    const canopyMesh = new THREE.Mesh(makeExtrudedProfile(canopyShape, 1.52, 0.09, 0.09, 4), yellowMat);
    canopyMesh.castShadow = true;
    chassis.add(canopyMesh);

    // Rear yellow canvas drape curving down behind passenger backrest
    const backDrape = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.72, 0.18), yellowMat);
    backDrape.position.set(0, 1.42, -1.34);
    backDrape.rotation.x = 0.08;
    chassis.add(backDrape);

    // Soft yellow side upper flaps (leaving iconic open entry cutout below!)
    for (const side of [-1, 1]) {
      const flap = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 1.24), yellowMat);
      flap.position.set(side * 0.73, 1.74, -0.78);
      chassis.add(flap);

      // Slim dark tubular steel roof pillars
      const frontPillar = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.64, 1.16, 1.18),
        new THREE.Vector3(side * 0.68, 1.88, 0.96)
      ]);
      chassis.add(new THREE.Mesh(new THREE.TubeGeometry(frontPillar, 6, 0.032, 6, false), trimBlackMat));

      const midPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.92, 6), trimBlackMat);
      midPillar.position.set(side * 0.72, 1.42, -0.34);
      chassis.add(midPillar);

      // Curved rear wheel fender arch
      addWheelArch(side * 0.77, 0.34, -0.96, 0.38, 0.06, greenMat);

      // Tiny black side mirror
      const mr = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.15, 0.04), trimBlackMat);
      mr.position.set(side * 0.76, 1.48, 1.06);
      chassis.add(mr);
    }

    // Large curved dark-framed front glass windshield + wiper!
    const wsFrame = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.72, 0.06), trimBlackMat);
    wsFrame.position.set(0, 1.54, 1.08);
    wsFrame.rotation.x = -0.22;
    chassis.add(wsFrame);
    const wsGlass = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.58, 0.075), glassMat);
    wsGlass.position.set(0, 1.54, 1.09);
    wsGlass.rotation.x = -0.22;
    chassis.add(wsGlass);
    const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.44, 0.03), trimBlackMat);
    wiper.position.set(0.06, 1.48, 1.14);
    wiper.rotation.x = -0.22;
    wiper.rotation.z = -0.45;
    chassis.add(wiper);

    // Recessed black dual-round headlight pod on front nose
    const pod = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.24, 0.14), trimBlackMat);
    pod.position.set(0, 0.94, 1.54);
    chassis.add(pod);
    for (const side of [-1, 1]) {
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 12), ledHeadMat);
      lamp.rotation.x = Math.PI / 2;
      lamp.position.set(side * 0.3, 0.94, 1.59);
      chassis.add(lamp);
    }
    addHeadlightBeam(0, 0.85, 1.62, 1.9, 6.2);

    // Curved front fender & steering fork over single front wheel
    const frontFender = new THREE.Mesh(
      new THREE.TorusGeometry(0.35, 0.085, 8, 14, Math.PI * 0.9),
      greenMat
    );
    frontFender.rotation.y = Math.PI / 2;
    frontFender.position.set(0, 0.34, 1.24);
    chassis.add(frontFender);
    for (const side of [-1, 1]) {
      const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.56, 6), trimBlackMat);
      fork.position.set(side * 0.14, 0.54, 1.24);
      fork.rotation.x = -0.18;
      chassis.add(fork);
    }

    // Visible dark interior seats (front driver seat + rear passenger bench!)
    const driverSeat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.42), seatMat);
    driverSeat.position.set(0, 0.62, 0.44);
    const driverBack = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.38, 0.1), seatMat);
    driverBack.position.set(0, 0.84, 0.25);
    const rearBench = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.18, 0.54), seatMat);
    rearBench.position.set(0, 0.72, -0.78);
    const rearBack = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.52, 0.14), seatMat);
    rearBack.position.set(0, 1.02, -1.1);
    chassis.add(driverSeat, driverBack, rearBench, rearBack);

    addTaillightPair(0.56, 0.78, -1.52, 0.18, 0.12);

    // 3 authentic CNG wheels (1 front steering + 2 rear)
    addDetailedWheel(0, 0.29, 1.24, 0.29, 0.18, true, { spokes: 5 });
    addDetailedWheel(-0.74, 0.29, -0.96, 0.29, 0.2, false, { spokes: 5 });
    addDetailedWheel(0.74, 0.29, -0.96, 0.29, 0.2, false, { spokes: 5 });
  }

  // ============================================================
  // 3. INTERCITY HIGHWAY BUS (Sleek Blue & Yellow Touring Coach)
  // ============================================================
  else if (type === 'bus') {
    const busBlueMat = new THREE.MeshStandardMaterial({
      color: overrideColor ?? '#1c7ed6',
      metalness: 0.35,
      roughness: 0.26
    });
    const busYellowMat = new THREE.MeshStandardMaterial({
      color: '#f5ca2a',
      metalness: 0.15,
      roughness: 0.34
    });
    paintMaterials.push(busBlueMat);

    // Sleek beveled aerodynamic coach hull profile
    const busShape = new THREE.Shape();
    busShape.moveTo(-4.65, 0.54);
    busShape.lineTo(-4.72, 2.75);
    busShape.quadraticCurveTo(-4.7, 3.08, -4.3, 3.12);
    busShape.lineTo(3.95, 3.12);
    busShape.quadraticCurveTo(4.56, 3.04, 4.72, 2.38);
    busShape.lineTo(4.78, 0.92);
    busShape.quadraticCurveTo(4.76, 0.56, 4.35, 0.54);
    busShape.lineTo(3.54, 0.54);
    busShape.quadraticCurveTo(2.98, 1.18, 2.42, 0.54);
    busShape.lineTo(-2.22, 0.54);
    busShape.quadraticCurveTo(-2.82, 1.18, -3.42, 0.54);
    busShape.closePath();

    const hull = new THREE.Mesh(makeExtrudedProfile(busShape, 2.66, 0.11, 0.11, 3, 18), busBlueMat);
    hull.castShadow = true;
    hull.receiveShadow = true;
    chassis.add(hull);

    // Iconic Blue & Yellow Swoosh Livery side panels
    const texL = getBusSideTexture('left');
    const texR = getBusSideTexture('right');
    const sideMatL = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: texL ?? undefined,
      roughness: 0.28,
      metalness: 0.28
    });
    const sideMatR = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: texR ?? undefined,
      roughness: 0.28,
      metalness: 0.28
    });
    if (!texL) sideMatL.color.set('#1c7ed6');
    if (!texR) sideMatR.color.set('#1c7ed6');

    const panelGeo = new THREE.PlaneGeometry(8.9, 1.24);
    const leftPanel = new THREE.Mesh(panelGeo, sideMatL);
    leftPanel.rotation.y = -Math.PI / 2;
    leftPanel.position.set(-1.345, 1.24, -0.05);
    chassis.add(leftPanel);

    const rightPanel = new THREE.Mesh(panelGeo, sideMatR);
    rightPanel.rotation.y = Math.PI / 2;
    rightPanel.position.set(1.345, 1.24, -0.05);
    chassis.add(rightPanel);

    // Bright yellow rounded crown roof matching reference!
    const roofCap = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.18, 8.2), busYellowMat);
    roofCap.position.set(0, 3.16, -0.22);
    chassis.add(roofCap);

    // Sculpted raised yellow AC pod with dark intake louvers
    const acPod = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.24, 3.2), busYellowMat);
    acPod.position.set(0, 3.32, 0.45);
    chassis.add(acPod);
    const acVent = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.08, 1.4), trimBlackMat);
    acVent.position.set(0, 3.44, 0.65);
    chassis.add(acVent);

    const rearPod = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 1.2), busBlueMat);
    rearPod.position.set(0, 3.3, -3.15);
    chassis.add(rearPod);

    // Giant curved wrap-around panoramic front windshield
    const frontWind = new THREE.Mesh(new THREE.BoxGeometry(2.44, 1.38, 0.12), glassMat);
    frontWind.position.set(0, 2.26, 4.68);
    frontWind.rotation.x = -0.14;
    chassis.add(frontWind);

    // Long flush dark-tinted passenger window strip with subtle mullions + silver C-pillar boomerang
    for (const side of [-1, 1]) {
      const winStrip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.96, 7.65), glassMat);
      winStrip.position.set(side * 1.335, 2.38, -0.45);
      chassis.add(winStrip);

      // Mullion dividers along windows
      for (const mz of [2.5, 1.3, 0.1, -1.1, -2.3, -3.5]) {
        const div = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.98, 0.08), trimBlackMat);
        div.position.set(side * 1.338, 2.38, mz);
        chassis.add(div);
      }

      // Silver boomerang trim behind front door matching reference
      const boomCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 1.355, 2.86, 2.88),
        new THREE.Vector3(side * 1.355, 2.15, 2.58),
        new THREE.Vector3(side * 1.355, 1.88, 3.55)
      ]);
      chassis.add(new THREE.Mesh(new THREE.TubeGeometry(boomCurve, 10, 0.065, 6, false), chromeMat));

      // Iconic blue cantilevered protruding bus side mirrors!
      const mCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 1.18, 2.88, 4.46),
        new THREE.Vector3(side * 1.56, 2.88, 4.92),
        new THREE.Vector3(side * 1.62, 2.58, 4.96)
      ]);
      chassis.add(new THREE.Mesh(new THREE.TubeGeometry(mCurve, 10, 0.068, 8, false), busBlueMat));
      const mHead = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.16), trimBlackMat);
      mHead.position.set(side * 1.62, 2.42, 4.96);
      chassis.add(mHead);

      // Dark wheel well recesses
      for (const wz of [2.98, -2.82]) {
        const well = new THREE.Mesh(makeAxleCylinder(0.58, 0.58, 0.44, 14), darkWellMat);
        well.position.set(side * 1.16, 0.56, wz);
        chassis.add(well);
      }
    }

    // Yellow curved front smile grille stripe above bumper
    const frontSmile = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.14, 0.12), busYellowMat);
    frontSmile.position.set(0, 1.16, 4.78);
    chassis.add(frontSmile);
    const frontPlate = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.16, 0.1), trimBlackMat);
    frontPlate.position.set(0, 0.84, 4.8);
    chassis.add(frontPlate);

    addLedHeadlightPair(0.95, 1.08, 4.76, 0.48, 0.18, 0.22, 10.5);
    addTaillightPair(1.05, 1.15, -4.74, 0.24, 0.44);

    addDetailedWheel(-1.26, 0.52, 2.98, 0.52, 0.36, true, { spokes: 6 });
    addDetailedWheel(1.26, 0.52, 2.98, 0.52, 0.36, true, { spokes: 6 });
    addDetailedWheel(-1.26, 0.52, -2.82, 0.52, 0.38, false, { spokes: 6 });
    addDetailedWheel(1.26, 0.52, -2.82, 0.52, 0.38, false, { spokes: 6 });
  }

  // ============================================================
  // 4. SPORTS SEDAN (Glossy Metallic Red Aerodynamic Fastback)
  // ============================================================
  else if (type === 'sports') {
    const redMat = new THREE.MeshStandardMaterial({
      color: overrideColor ?? '#be1e2d',
      metalness: 0.68,
      roughness: 0.18
    });
    paintMaterials.push(redMat);

    // Sculpted low-slung fastback sedan body profile
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.18, 0.42);
    bodyShape.lineTo(-2.22, 0.94);
    bodyShape.quadraticCurveTo(-2.12, 1.02, -1.78, 1.04);
    bodyShape.lineTo(-1.12, 1.06);
    bodyShape.lineTo(0.86, 1.02);
    bodyShape.quadraticCurveTo(1.88, 0.96, 2.24, 0.68);
    bodyShape.quadraticCurveTo(2.3, 0.52, 2.18, 0.34);
    bodyShape.lineTo(1.74, 0.32);
    bodyShape.quadraticCurveTo(1.36, 0.78, 0.96, 0.32);
    bodyShape.lineTo(-0.96, 0.32);
    bodyShape.quadraticCurveTo(-1.36, 0.78, -1.76, 0.32);
    bodyShape.closePath();

    const bodyMesh = new THREE.Mesh(makeExtrudedProfile(bodyShape, 1.98, 0.1, 0.1, 3, 18), redMat);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    chassis.add(bodyMesh);

    // Swept fastback cabin & curved roofline
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-1.58, 0.98);
    roofShape.quadraticCurveTo(-0.78, 1.44, -0.05, 1.46);
    roofShape.quadraticCurveTo(0.42, 1.44, 0.62, 1.32);
    roofShape.lineTo(1.06, 0.96);
    roofShape.closePath();

    const roofMesh = new THREE.Mesh(makeExtrudedProfile(roofShape, 1.66, 0.08, 0.08, 3, 16), redMat);
    roofMesh.castShadow = true;
    chassis.add(roofMesh);

    // Recessed glossy dark-tinted windows (windshield, fastback rear, side arcs)
    const ws = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.58, 0.06), glassMat);
    ws.position.set(0, 1.18, 0.84);
    ws.rotation.x = -0.84;
    chassis.add(ws);

    const rw = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.66, 0.06), glassMat);
    rw.position.set(0, 1.2, -1.14);
    rw.rotation.x = 0.92;
    chassis.add(rw);

    for (const side of [-1, 1]) {
      const sGlass = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 1.62), glassMat);
      sGlass.position.set(side * 0.835, 1.18, -0.16);
      chassis.add(sGlass);
      const bPil = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.09), trimBlackMat);
      bPil.position.set(side * 0.84, 1.18, -0.14);
      chassis.add(bPil);

      // Dark wheel well recesses
      for (const wz of [1.35, -1.35]) {
        const well = new THREE.Mesh(makeAxleCylinder(0.42, 0.42, 0.34, 14), darkWellMat);
        well.position.set(side * 0.82, 0.39, wz);
        chassis.add(well);
      }
    }

    // Shark-fin roof antenna
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 4), redMat);
    fin.position.set(0, 1.52, -0.78);
    fin.rotation.x = -0.35;
    fin.scale.set(0.55, 1, 1.6);
    chassis.add(fin);

    // Sculpted body-colored rear wing spoiler on twin struts
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.065, 0.32), redMat);
    wing.position.set(0, 1.18, -1.96);
    chassis.add(wing);
    for (const side of [-1, 1]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.18), redMat);
      strut.position.set(side * 0.58, 1.07, -1.94);
      chassis.add(strut);
      // Twin chrome exhaust tips
      const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 10), chromeMat);
      ex.rotation.x = Math.PI / 2;
      ex.position.set(side * 0.52, 0.44, -2.22);
      chassis.add(ex);
    }

    // Sporty front black honeycomb grille with chrome bezel ring + lower splitter
    const grilleRim = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.24, 0.12), chromeMat);
    grilleRim.position.set(0, 0.62, 2.24);
    chassis.add(grilleRim);
    const grilleCore = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.19, 0.14), trimBlackMat);
    grilleCore.position.set(0, 0.62, 2.25);
    chassis.add(grilleCore);
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.11, 0.24), trimBlackMat);
    splitter.position.set(0, 0.38, 2.2);
    chassis.add(splitter);

    addSideMirrors(0.94, 1.04, 0.6, redMat);
    addLedHeadlightPair(0.68, 0.68, 2.18, 0.44, 0.13, 0.28, 9.0);
    addTaillightPair(0.68, 0.78, -2.22, 0.48, 0.13);

    addDetailedWheel(-0.92, 0.36, 1.35, 0.36, 0.26, true, { rimMat: gunmetalRimMat, spokes: 5 });
    addDetailedWheel(0.92, 0.36, 1.35, 0.36, 0.26, true, { rimMat: gunmetalRimMat, spokes: 5 });
    addDetailedWheel(-0.92, 0.36, -1.35, 0.36, 0.28, false, { rimMat: gunmetalRimMat, spokes: 5 });
    addDetailedWheel(0.92, 0.36, -1.35, 0.36, 0.28, false, { rimMat: gunmetalRimMat, spokes: 5 });
  }

  // ============================================================
  // 5. 4x4 UTILITY PICKUP TRUCK (Metallic Silver Double-Cab)
  // ============================================================
  else if (type === 'pickup') {
    const silverMat = new THREE.MeshStandardMaterial({
      color: overrideColor ?? '#b9c3ce',
      metalness: 0.62,
      roughness: 0.24
    });
    paintMaterials.push(silverMat);

    // Sculpted double-cab pickup body profile matching reference
    const lowerShape = new THREE.Shape();
    lowerShape.moveTo(-2.42, 0.58);
    lowerShape.lineTo(-2.46, 1.24);
    lowerShape.lineTo(-0.56, 1.28);
    lowerShape.lineTo(1.26, 1.28);
    lowerShape.quadraticCurveTo(2.16, 1.24, 2.46, 0.96);
    lowerShape.quadraticCurveTo(2.54, 0.74, 2.44, 0.52);
    lowerShape.lineTo(1.98, 0.50);
    lowerShape.quadraticCurveTo(1.56, 1.0, 1.12, 0.50);
    lowerShape.lineTo(-1.12, 0.50);
    lowerShape.quadraticCurveTo(-1.56, 1.0, -2.02, 0.50);
    lowerShape.closePath();

    const lowerMesh = new THREE.Mesh(makeExtrudedProfile(lowerShape, 2.16, 0.09, 0.09, 3), silverMat);
    lowerMesh.castShadow = true;
    lowerMesh.receiveShadow = true;
    chassis.add(lowerMesh);

    // Curved double-cab greenhouse
    const cabShape = new THREE.Shape();
    cabShape.moveTo(-0.62, 1.24);
    cabShape.lineTo(-0.58, 1.9);
    cabShape.quadraticCurveTo(-0.44, 2.0, -0.2, 2.02);
    cabShape.lineTo(0.56, 2.0);
    cabShape.quadraticCurveTo(0.8, 1.96, 0.96, 1.76);
    cabShape.lineTo(1.4, 1.26);
    cabShape.closePath();

    const cabMesh = new THREE.Mesh(makeExtrudedProfile(cabShape, 1.94, 0.08, 0.08, 3), silverMat);
    cabMesh.castShadow = true;
    chassis.add(cabMesh);

    const ws = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.64, 0.07), glassMat);
    ws.position.set(0, 1.62, 1.1);
    ws.rotation.x = -0.56;
    chassis.add(ws);

    const rw = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.5, 0.06), glassMat);
    rw.position.set(0, 1.62, -0.6);
    chassis.add(rw);

    // Open dark-lined rear cargo bed
    const bedLiner = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.16, 1.72), darkWellMat);
    bedLiner.position.set(0, 1.21, -1.56);
    chassis.add(bedLiner);

    for (const side of [-1, 1]) {
      const sGlass = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.46, 1.44), glassMat);
      sGlass.position.set(side * 0.955, 1.6, 0.25);
      chassis.add(sGlass);
      const bPil = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.48, 0.1), trimBlackMat);
      bPil.position.set(side * 0.96, 1.6, 0.25);
      chassis.add(bPil);

      // Matte black flared off-road wheel-well arches matching reference!
      addWheelArch(side * 1.07, 0.52, 1.56, 0.56, 0.09, trimBlackMat);
      addWheelArch(side * 1.07, 0.52, -1.56, 0.56, 0.09, trimBlackMat);

      // Running boards
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 1.98), trimBlackMat);
      board.position.set(side * 1.05, 0.44, 0.08);
      chassis.add(board);

      for (const wz of [1.56, -1.56]) {
        const well = new THREE.Mesh(makeAxleCylinder(0.52, 0.52, 0.4, 14), darkWellMat);
        well.position.set(side * 0.88, 0.51, wz);
        chassis.add(well);
      }

      const fog = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 10), fogMat);
      fog.rotation.x = Math.PI / 2;
      fog.position.set(side * 0.86, 0.72, 2.48);
      chassis.add(fog);
    }

    // Multi-bar chrome front radiator grille + skid plate
    const gBox = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.3, 0.12), trimBlackMat);
    gBox.position.set(0, 1.0, 2.48);
    chassis.add(gBox);
    for (let i = 0; i < 3; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.04, 0.14), chromeMat);
      slat.position.set(0, 0.91 + i * 0.09, 2.5);
      chassis.add(slat);
    }
    const skid = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.16, 0.14), silverMat);
    skid.position.set(0, 0.52, 2.44);
    chassis.add(skid);

    addSideMirrors(1.04, 1.46, 0.88, chromeMat);
    addLedHeadlightPair(0.8, 1.0, 2.46, 0.44, 0.17, 0.22, 8.8);
    addTaillightPair(0.96, 1.02, -2.45, 0.22, 0.36);

    addDetailedWheel(-1.02, 0.46, 1.56, 0.46, 0.34, true, { rimMat: gunmetalRimMat, spokes: 6, chunky: true });
    addDetailedWheel(1.02, 0.46, 1.56, 0.46, 0.34, true, { rimMat: gunmetalRimMat, spokes: 6, chunky: true });
    addDetailedWheel(-1.02, 0.46, -1.56, 0.46, 0.34, false, { rimMat: gunmetalRimMat, spokes: 6, chunky: true });
    addDetailedWheel(1.02, 0.46, -1.56, 0.46, 0.34, false, { rimMat: gunmetalRimMat, spokes: 6, chunky: true });
  }

  // ============================================================
  // 6. STREET SPORTS MOTORCYCLE (Contoured Black & Orange)
  // ============================================================
  else if (type === 'bike') {
    const orangeMat = new THREE.MeshStandardMaterial({
      color: overrideColor ?? '#f26b1d',
      metalness: 0.48,
      roughness: 0.24
    });
    const blackBodyMat = new THREE.MeshStandardMaterial({
      color: '#181c22',
      metalness: 0.52,
      roughness: 0.26
    });
    const seatMat = new THREE.MeshStandardMaterial({ color: '#111419', roughness: 0.82 });
    paintMaterials.push(orangeMat, blackBodyMat);

    // Sculpted side fairing silhouette (+X -> +Z front)
    const fairShape = new THREE.Shape();
    fairShape.moveTo(-0.34, 0.44);
    fairShape.lineTo(0.32, 0.40);
    fairShape.quadraticCurveTo(0.76, 0.62, 0.88, 1.02);
    fairShape.lineTo(0.56, 1.18);
    fairShape.quadraticCurveTo(0.28, 0.96, 0.02, 0.72);
    fairShape.closePath();

    const fairing = new THREE.Mesh(makeExtrudedProfile(fairShape, 0.42, 0.045, 0.045, 3), orangeMat);
    fairing.castShadow = true;
    chassis.add(fairing);

    // Dark side intake recess fairing panels
    for (const side of [-1, 1]) {
      const accent = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.28, 0.68), blackBodyMat);
      accent.position.set(side * 0.215, 0.72, 0.26);
      accent.rotation.x = 0.28;
      chassis.add(accent);
    }

    // Sculpted glossy black fuel tank
    const tankShape = new THREE.Shape();
    tankShape.moveTo(-0.22, 0.84);
    tankShape.quadraticCurveTo(0.08, 1.18, 0.36, 1.1);
    tankShape.lineTo(0.46, 0.88);
    tankShape.lineTo(-0.2, 0.8);
    tankShape.closePath();
    const tank = new THREE.Mesh(makeExtrudedProfile(tankShape, 0.36, 0.055, 0.055, 3), blackBodyMat);
    tank.castShadow = true;
    chassis.add(tank);

    // Exposed engine block + silver rear swingarm
    const engine = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 0.56), trimBlackMat);
    engine.position.set(0, 0.56, 0.02);
    chassis.add(engine);
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.08, 0.74), silverRimMat);
      arm.position.set(side * 0.145, 0.4, -0.44);
      arm.rotation.x = 0.14;
      chassis.add(arm);
    }

    // Stepped rider/pillion black seats + upswept pointed orange-and-black tail
    const riderSeat = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.42), seatMat);
    riderSeat.position.set(0, 0.84, -0.26);
    chassis.add(riderSeat);
    const tailShape = new THREE.Shape();
    tailShape.moveTo(-1.04, 1.06);
    tailShape.lineTo(-0.42, 0.82);
    tailShape.lineTo(-0.34, 0.94);
    tailShape.quadraticCurveTo(-0.78, 1.12, -1.04, 1.1);
    tailShape.closePath();
    const tail = new THREE.Mesh(makeExtrudedProfile(tailShape, 0.24, 0.03, 0.03, 2), blackBodyMat);
    chassis.add(tail);

    const pillion = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.34), orangeMat);
    pillion.rotation.x = -0.26;
    pillion.position.set(0, 0.98, -0.62);
    chassis.add(pillion);

    // Rear fender plate arm + red tail lamp
    const plateArm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, 0.05), trimBlackMat);
    plateArm.position.set(0, 0.86, -1.02);
    plateArm.rotation.x = 0.6;
    chassis.add(plateArm);
    const tailLed = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.06), tailRedMat);
    tailLed.position.set(0, 1.04, -1.05);
    chassis.add(tailLed);

    // Tinted bubble windscreen & front dual sharp LED headlights
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 0.04), glassMat);
    screen.position.set(0, 1.19, 0.62);
    screen.rotation.x = -0.78;
    chassis.add(screen);
    addLedHeadlightPair(0.12, 0.96, 0.84, 0.14, 0.09, 0.22, 7.2);

    // Inverted telescopic front forks + orange fender hugger + clip-on handlebars + mirrors
    for (const side of [-1, 1]) {
      const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.72, 8), chromeMat);
      fork.position.set(side * 0.12, 0.66, 0.64);
      fork.rotation.x = -0.34;
      chassis.add(fork);

      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.24, 6), trimBlackMat);
      bar.rotation.z = Math.PI / 2;
      bar.position.set(side * 0.24, 1.06, 0.44);
      chassis.add(bar);

      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.16, 0.025), trimBlackMat);
      stalk.position.set(side * 0.26, 1.24, 0.66);
      stalk.rotation.z = side * -0.45;
      chassis.add(stalk);
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.07, 0.04), trimBlackMat);
      mir.position.set(side * 0.34, 1.32, 0.66);
      chassis.add(mir);
    }

    const fFender = new THREE.Mesh(
      new THREE.TorusGeometry(0.34, 0.068, 8, 12, Math.PI * 0.55),
      orangeMat
    );
    fFender.rotation.y = Math.PI / 2;
    fFender.rotation.x = -0.3;
    fFender.position.set(0, 0.36, 0.74);
    chassis.add(fFender);

    // Angled silver-titanium sport exhaust muffler
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.042, 0.64, 10), chromeMat);
    pipe.rotation.x = Math.PI * 0.4;
    pipe.position.set(0.22, 0.48, -0.52);
    chassis.add(pipe);

    // Orange multi-spoke sport wheels with perforated brake discs!
    addDetailedWheel(0, 0.34, 0.74, 0.34, 0.14, true, {
      rimMat: orangeRimMat,
      spokes: 6,
      discBrake: true
    });
    addDetailedWheel(0, 0.34, -0.74, 0.34, 0.17, false, {
      rimMat: orangeRimMat,
      spokes: 6,
      discBrake: true
    });
  }

  // ============================================================
  // 7. SPEEDBOAT (Sculpted Modern Curved Hull)
  // ============================================================
  else {
    const hullMat = new THREE.MeshStandardMaterial({
      color: overrideColor ?? '#f8fafc',
      roughness: 0.24,
      metalness: 0.28
    });
    const stripeMat = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.36 });
    paintMaterials.push(hullMat);

    const hullShape = new THREE.Shape();
    hullShape.moveTo(-2.55, 0.0);
    hullShape.lineTo(1.85, 0.0);
    hullShape.quadraticCurveTo(2.75, 0.24, 2.95, 0.76);
    hullShape.lineTo(-2.58, 0.86);
    hullShape.closePath();

    const hull = new THREE.Mesh(makeExtrudedProfile(hullShape, 2.18, 0.12, 0.12, 3), hullMat);
    chassis.add(hull);

    const deckStripe = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.18, 4.9), stripeMat);
    deckStripe.position.set(0, 0.62, -0.1);
    chassis.add(deckStripe);

    const screen = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.56, 0.1), glassMat);
    screen.position.set(0, 1.15, 0.82);
    screen.rotation.x = -0.45;
    chassis.add(screen);

    const motor = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.92, 0.62), trimBlackMat);
    motor.position.set(0, 0.66, -2.72);
    chassis.add(motor);
  }

  // Damage smoke / fire puff (kept for compatibility with gameEngine progressive damage)
  const damageSmoke = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 8, 8),
    new THREE.MeshBasicMaterial({ color: '#374151', transparent: true, opacity: 0.44 })
  );
  damageSmoke.position.set(0, 1.32, stats.halfLength * 0.56);
  damageSmoke.visible = false;
  chassis.add(damageSmoke);

  // 3D Flickering Orange-Yellow Engine Flames + Glowing Fire PointLight (<15% HP Ignition)
  const engineFlames = new THREE.Group();
  engineFlames.position.set(0, type === 'bike' ? 0.72 : 1.02, stats.halfLength * (type === 'bike' ? 0.18 : 0.56));
  const flameOuterMat = new THREE.MeshBasicMaterial({ color: '#f97316', transparent: true, opacity: 0.92, depthWrite: false });
  const flameInnerMat = new THREE.MeshBasicMaterial({ color: '#facc15', transparent: true, opacity: 0.95, depthWrite: false });
  const flameCoreMat = new THREE.MeshBasicMaterial({ color: '#fff7c2', transparent: true, opacity: 0.9, depthWrite: false });
  const f1 = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.35, 8), flameOuterMat);
  f1.position.set(0, 0.55, 0);
  const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.0, 7), flameInnerMat);
  f2.position.set(-0.22, 0.45, 0.12);
  const f3 = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.85, 7), flameCoreMat);
  f3.position.set(0.2, 0.4, -0.08);
  engineFlames.add(f1, f2, f3);
  engineFlames.visible = false;
  chassis.add(engineFlames);

  const engineFireLight = new THREE.PointLight('#ff7b1c', 0, 14, 1.6);
  engineFireLight.position.set(0, 1.55, stats.halfLength * 0.55);
  chassis.add(engineFireLight);

  // Seat anchor for visible rider/driver
  const driverAnchor = new THREE.Group();
  driverAnchor.position.set(0, stats.seatHeight, 0);
  chassis.add(driverAnchor);

  // CLEAN SOFT OVAL CONTACT SHADOW directly under wheelbase at y = 0.03
  // (Replaces the ugly hard-edged black rectangle / giant circle!)
  const shadowTex = getContactShadowTexture();
  const shadowW = type === 'bike' ? 1.15 : stats.halfWidth * 2.12;
  const shadowL = type === 'bike' ? 2.45 : stats.halfLength * 2.12;
  const blobShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(shadowW, shadowL),
    new THREE.MeshBasicMaterial({
      color: '#000000',
      map: shadowTex ?? undefined,
      transparent: true,
      opacity: stats.isWater ? 0.22 : shadowTex ? 0.68 : 0.28,
      depthWrite: false
    })
  );
  blobShadow.rotation.x = -Math.PI / 2;
  blobShadow.position.y = 0.03;
  root.add(blobShadow);

  let joltPitch = 0;
  let joltRoll = 0;
  let isCharred = false;

  return {
    root,
    chassis,
    wheels,
    frontWheelPivots,
    headlightCones,
    sirenRed,
    sirenBlue,
    damageSmoke,
    engineFlames,
    engineFireLight,
    driverAnchor,
    blobShadow,
    paintMaterials,
    applyImpactJolt(pitchImpulse, rollImpulse) {
      joltPitch = THREE.MathUtils.clamp(joltPitch + pitchImpulse, -0.26, 0.26);
      joltRoll = THREE.MathUtils.clamp(joltRoll + rollImpulse, -0.26, 0.26);
    },
    updateVisuals(dt, elapsed, speed, steer, hpRatio, isNight, sirenOn) {
      // Decay impact suspension jolt
      joltPitch *= Math.max(0, 1 - dt * 8.5);
      joltRoll *= Math.max(0, 1 - dt * 8.5);

      // Spin tires smoothly forward around true X axle & steer front pivots
      const wheelRate = type === 'bus' ? 1.85 : type === 'bike' ? 2.85 : 2.35;
      for (const w of wheels) {
        w.rotation.x += speed * dt * wheelRate;
      }
      for (const fp of frontWheelPivots) {
        fp.rotation.y = steer * (type === 'cng' ? 0.48 : 0.42);
      }

      // Suspension bounce / lean + crash jolt
      if (type === 'bike') {
        chassis.rotation.x = joltPitch;
        chassis.rotation.z = THREE.MathUtils.lerp(
          chassis.rotation.z,
          -steer * Math.min(1, Math.abs(speed) / 14) * 0.36 + joltRoll,
          Math.min(1, dt * 8)
        );
      } else if (type === 'boat') {
        chassis.rotation.x =
          -Math.min(0.14, Math.abs(speed) * 0.004) + Math.sin(elapsed * 2.6) * 0.03 + joltPitch;
        chassis.rotation.z = Math.sin(elapsed * 1.9) * 0.035 - steer * 0.14 + joltRoll;
      } else {
        chassis.rotation.x = joltPitch;
        chassis.rotation.z =
          THREE.MathUtils.lerp(
            chassis.rotation.z,
            steer * Math.min(1, Math.abs(speed) / 18) * 0.055,
            Math.min(1, dt * 8)
          ) + joltRoll;
        chassis.position.y = Math.abs(speed) > 1 ? Math.sin(elapsed * 24) * 0.014 : 0;
      }

      // Subtle forward headlight beams ONLY at Sunset / Night
      for (const cone of headlightCones) {
        cone.visible = isNight && hpRatio > 0;
      }

      // Flashing police lightbar (vivid translucent blue/red strobe)
      if (sirenRed && sirenBlue) {
        const flash = Math.floor(elapsed * 10) % 2 === 0;
        const rm = sirenRed.material as THREE.MeshBasicMaterial;
        const bm = sirenBlue.material as THREE.MeshBasicMaterial;
        if (sirenOn && hpRatio > 0) {
          rm.color.set(flash ? '#ff2a2a' : '#580d0d');
          bm.color.set(flash ? '#0f2557' : '#38bdf8');
          rm.opacity = flash ? 0.98 : 0.6;
          bm.opacity = flash ? 0.6 : 0.98;
        } else {
          rm.color.set('#dc2626');
          bm.color.set('#2563eb');
          rm.opacity = 0.85;
          bm.opacity = 0.85;
        }
      }

      // Thoroughly charred, soot-darkened burned-out wreck at 0 HP
      if (hpRatio <= 0 && !isCharred) {
        isCharred = true;
        for (const m of paintMaterials) {
          m.color.set('#1a1f26');
          m.roughness = 0.96;
          m.metalness = 0.08;
        }
        chassis.traverse((obj) => {
          if (obj === damageSmoke || obj === engineFlames || obj.parent === engineFlames) return;
          const mesh = obj as THREE.Mesh;
          if (!mesh.isMesh || !mesh.material) return;
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          const nextMats = mats.map((orig) => {
            if ((orig as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
              const cloned = orig.clone() as THREE.MeshStandardMaterial;
              cloned.color.set('#22272e');
              cloned.roughness = 0.95;
              cloned.metalness = 0.06;
              return cloned;
            }
            if ((orig as THREE.MeshBasicMaterial).isMeshBasicMaterial && headlightCones.indexOf(mesh) === -1) {
              const bm = orig as THREE.MeshBasicMaterial;
              if (bm.transparent && bm.opacity < 0.9) return orig;
              const cloned = orig.clone() as THREE.MeshBasicMaterial;
              cloned.color.set('#1b1f24');
              return cloned;
            }
            return orig;
          });
          mesh.material = Array.isArray(mesh.material) ? nextMats : nextMats[0];
        });
      }

      if (hpRatio <= 0) {
        // Settle slightly tilted on scorched flat tires
        chassis.rotation.z = type === 'bike' ? 0.55 : 0.045;
        chassis.position.y = type === 'bike' ? -0.14 : -0.05;
      }

      // 3D flickering orange-yellow engine flames & fire point light below 15% HP
      const isBurning = hpRatio > 0 && hpRatio < 0.15;
      engineFlames.visible = isBurning;
      if (isBurning) {
        const flick = 0.85 + Math.sin(elapsed * 26) * 0.28 + Math.cos(elapsed * 37) * 0.16;
        engineFlames.scale.set(0.92 + Math.sin(elapsed * 21) * 0.14, flick, 0.92 + Math.cos(elapsed * 19) * 0.14);
        engineFlames.rotation.y = Math.sin(elapsed * 14) * 0.22;
        engineFireLight.intensity = 2.6 + Math.sin(elapsed * 32) * 1.1;
      } else if (hpRatio <= 0) {
        engineFireLight.intensity = 0.35 + Math.sin(elapsed * 8) * 0.15; // Faint cooling ember glow
      } else {
        engineFireLight.intensity = 0;
      }

      // Subtle inner core smoke glow for damaged/wrecked cars (particle plumes do heavy lifting)
      if (hpRatio < 0.6) {
        damageSmoke.visible = hpRatio <= 0 || hpRatio < 0.35;
        const wreck = hpRatio <= 0;
        const s = (wreck ? 0.72 : 0.58) + Math.sin(elapsed * 10) * 0.12;
        damageSmoke.scale.set(s, s * 1.15, s);
        damageSmoke.position.y = 1.25 + Math.sin(elapsed * 7) * 0.16;
        (damageSmoke.material as THREE.MeshBasicMaterial).color.set(
          wreck ? '#20262e' : '#2a3038'
        );
      } else {
        damageSmoke.visible = false;
      }
    }
  };
}
