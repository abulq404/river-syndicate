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

export function createVehicle(type: VehicleType, overrideColor?: string): VehicleRig {
  const stats = VEHICLE_STATS[type];
  const root = new THREE.Group();
  const chassis = new THREE.Group();
  root.add(chassis);

  const wheels: THREE.Mesh[] = [];
  const frontWheelPivots: THREE.Group[] = [];
  const headlightCones: THREE.Mesh[] = [];
  const paintMaterials: THREE.MeshStandardMaterial[] = [];

  const wheelMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.88 });
  const rimMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.7, roughness: 0.3 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    metalness: 0.8,
    roughness: 0.15,
    transparent: true,
    opacity: 0.78
  });

  const addWheel = (x: number, y: number, z: number, radius: number, width: number, isFront: boolean) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 12), wheelMat);
    tire.rotation.z = Math.PI / 2;
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, width + 0.03, 8), rimMat);
    rim.rotation.z = Math.PI / 2;
    tire.add(rim);
    pivot.add(tire);
    root.add(pivot);
    wheels.push(tire);
    if (isFront) frontWheelPivots.push(pivot);
  };

  const addHeadlight = (x: number, y: number, z: number) => {
    const lamp = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.18, 0.08),
      new THREE.MeshBasicMaterial({ color: '#fef9c3' })
    );
    lamp.position.set(x, y, z);
    chassis.add(lamp);

    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(1.7, 9.5, 10, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#fef08a',
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    cone.rotation.x = -Math.PI / 2;
    cone.position.set(x, y - 0.12, z + 4.9);
    chassis.add(cone);
    headlightCones.push(cone);
  };

  let sirenRed: THREE.Mesh | undefined;
  let sirenBlue: THREE.Mesh | undefined;

  if (type === 'cng') {
    // Iconic green-yellow 3-wheeler CNG auto-rickshaw
    const greenMat = new THREE.MeshStandardMaterial({ color: overrideColor ?? '#15803d', roughness: 0.48 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.5 });
    paintMaterials.push(greenMat);

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.65, 3.0), greenMat);
    base.position.set(0, 0.65, 0);
    base.castShadow = true;
    chassis.add(base);

    const nose = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.85, 0.9), greenMat);
    nose.position.set(0, 0.82, 1.25);
    chassis.add(nose);

    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.65, 0.08), glassMat);
    windshield.position.set(0, 1.38, 1.05);
    windshield.rotation.x = -0.18;
    chassis.add(windshield);

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.28, 2.3), yellowMat);
    canopy.position.set(0, 1.72, -0.15);
    chassis.add(canopy);

    for (const px of [-0.72, 0.72]) {
      const postF = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.85, 0.08), yellowMat);
      postF.position.set(px, 1.32, 0.95);
      chassis.add(postF);
      const postB = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.85, 0.08), yellowMat);
      postB.position.set(px, 1.32, -1.2);
      chassis.add(postB);
    }

    addWheel(0, 0.32, 1.25, 0.32, 0.22, true);
    addWheel(-0.85, 0.32, -0.95, 0.32, 0.24, false);
    addWheel(0.85, 0.32, -0.95, 0.32, 0.24, false);
    addHeadlight(0, 0.75, 1.72);
  } else if (type === 'bike') {
    const bikeMat = new THREE.MeshStandardMaterial({
      color: overrideColor ?? '#ef4444',
      metalness: 0.6,
      roughness: 0.3
    });
    paintMaterials.push(bikeMat);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.52, 1.6), bikeMat);
    frame.position.set(0, 0.68, 0);
    chassis.add(frame);

    const fairing = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.58), bikeMat);
    fairing.position.set(0, 0.95, 0.58);
    fairing.rotation.x = 0.28;
    chassis.add(fairing);

    const seat = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.14, 0.8),
      new THREE.MeshStandardMaterial({ color: '#111827' })
    );
    seat.position.set(0, 0.92, -0.25);
    chassis.add(seat);

    const handlebar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.78, 6),
      rimMat
    );
    handlebar.rotation.z = Math.PI / 2;
    handlebar.position.set(0, 1.15, 0.48);
    chassis.add(handlebar);

    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.95, 6), rimMat);
    exhaust.rotation.x = Math.PI * 0.44;
    exhaust.position.set(0.24, 0.52, -0.68);
    chassis.add(exhaust);

    addWheel(0, 0.34, 0.78, 0.34, 0.16, true);
    addWheel(0, 0.34, -0.78, 0.34, 0.18, false);
    addHeadlight(0, 0.94, 0.88);
  } else if (type === 'police') {
    const navyMat = new THREE.MeshStandardMaterial({ color: '#0f2557', roughness: 0.45, metalness: 0.35 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.45 });
    paintMaterials.push(navyMat);

    const body = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.85, 4.7), navyMat);
    body.position.set(0, 0.86, 0);
    body.castShadow = true;
    chassis.add(body);

    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.88, 2.0), whiteMat);
    cab.position.set(0, 1.68, 0.35);
    chassis.add(cab);

    const wind = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.65, 0.08), glassMat);
    wind.position.set(0, 1.72, 1.38);
    wind.rotation.x = -0.18;
    chassis.add(wind);

    // Pickup bed roll bars
    const barMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.6 });
    for (const bx of [-0.88, 0.88]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.65), barMat);
      rail.position.set(bx, 1.62, -1.45);
      chassis.add(rail);
    }

    // Flashing 3D roof lightbar
    const barBase = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.12, 0.34), wheelMat);
    barBase.position.set(0, 2.18, 0.42);
    chassis.add(barBase);
    sirenRed = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.18, 0.3),
      new THREE.MeshBasicMaterial({ color: '#ef4444' })
    );
    sirenRed.position.set(-0.36, 2.26, 0.42);
    chassis.add(sirenRed);
    sirenBlue = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.18, 0.3),
      new THREE.MeshBasicMaterial({ color: '#3b82f6' })
    );
    sirenBlue.position.set(0.36, 2.26, 0.42);
    chassis.add(sirenBlue);

    addWheel(-1.05, 0.42, 1.48, 0.42, 0.3, true);
    addWheel(1.05, 0.42, 1.48, 0.42, 0.3, true);
    addWheel(-1.05, 0.42, -1.48, 0.42, 0.3, false);
    addWheel(1.05, 0.42, -1.48, 0.42, 0.3, false);
    addHeadlight(-0.72, 0.92, 2.38);
    addHeadlight(0.72, 0.92, 2.38);
  } else if (type === 'bus') {
    const busMat = new THREE.MeshStandardMaterial({ color: overrideColor ?? '#0284c7', roughness: 0.5 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.45 });
    paintMaterials.push(busMat);

    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.75, 2.55, 9.4), busMat);
    hull.position.set(0, 1.85, 0);
    hull.castShadow = true;
    chassis.add(hull);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.42, 9.46), stripeMat);
    stripe.position.set(0, 1.25, 0);
    chassis.add(stripe);

    const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.1, 0.1), glassMat);
    windshield.position.set(0, 2.25, 4.72);
    chassis.add(windshield);

    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.9, 8.2), glassMat);
    sideWin.position.set(0, 2.25, -0.1);
    chassis.add(sideWin);

    // Roof luggage rack
    const rack = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.35, 6.2),
      new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.8 })
    );
    rack.position.set(0, 3.25, -0.4);
    chassis.add(rack);

    addWheel(-1.35, 0.54, 3.0, 0.54, 0.38, true);
    addWheel(1.35, 0.54, 3.0, 0.54, 0.38, true);
    addWheel(-1.35, 0.54, -2.9, 0.54, 0.38, false);
    addWheel(1.35, 0.54, -2.9, 0.54, 0.38, false);
    addHeadlight(-0.92, 0.95, 4.74);
    addHeadlight(0.92, 0.95, 4.74);
  } else if (type === 'sports') {
    const paint = new THREE.MeshStandardMaterial({
      color: overrideColor ?? '#ef4444',
      metalness: 0.65,
      roughness: 0.22
    });
    paintMaterials.push(paint);

    const lower = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.58, 4.45), paint);
    lower.position.set(0, 0.62, 0);
    lower.castShadow = true;
    chassis.add(lower);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.55, 2.05), glassMat);
    cabin.position.set(0, 1.15, -0.12);
    chassis.add(cabin);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.1, 1.4), paint);
    roof.position.set(0, 1.44, -0.15);
    chassis.add(roof);

    // Rear spoiler
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.08, 0.38), wheelMat);
    wing.position.set(0, 1.2, -2.06);
    chassis.add(wing);
    for (const wx of [-0.68, 0.68]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.35, 0.18), wheelMat);
      strut.position.set(wx, 1.0, -2.06);
      chassis.add(strut);
    }

    addWheel(-1.02, 0.36, 1.38, 0.36, 0.28, true);
    addWheel(1.02, 0.36, 1.38, 0.36, 0.28, true);
    addWheel(-1.02, 0.36, -1.38, 0.36, 0.3, false);
    addWheel(1.02, 0.36, -1.38, 0.36, 0.3, false);
    addHeadlight(-0.68, 0.68, 2.25);
    addHeadlight(0.68, 0.68, 2.25);
  } else if (type === 'pickup') {
    const paint = new THREE.MeshStandardMaterial({
      color: overrideColor ?? '#4b5563',
      roughness: 0.6,
      metalness: 0.25
    });
    paintMaterials.push(paint);

    const base = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.9, 5.0), paint);
    base.position.set(0, 0.88, 0);
    base.castShadow = true;
    chassis.add(base);

    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.9, 2.1), paint);
    cab.position.set(0, 1.72, 0.52);
    chassis.add(cab);

    const wind = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.68, 0.08), glassMat);
    wind.position.set(0, 1.75, 1.58);
    wind.rotation.x = -0.14;
    chassis.add(wind);

    const cargo = new THREE.Mesh(
      new THREE.BoxGeometry(1.88, 0.45, 2.05),
      new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.9 })
    );
    cargo.position.set(0, 1.3, -1.3);
    chassis.add(cargo);

    addWheel(-1.08, 0.46, 1.62, 0.46, 0.34, true);
    addWheel(1.08, 0.46, 1.62, 0.46, 0.34, true);
    addWheel(-1.08, 0.46, -1.6, 0.46, 0.34, false);
    addWheel(1.08, 0.46, -1.6, 0.46, 0.34, false);
    addHeadlight(-0.76, 0.95, 2.52);
    addHeadlight(0.76, 0.95, 2.52);
  } else if (type === 'boat') {
    const hullMat = new THREE.MeshStandardMaterial({
      color: overrideColor ?? '#f8fafc',
      roughness: 0.28,
      metalness: 0.25
    });
    const trimMat = new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.4 });
    paintMaterials.push(hullMat);

    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.95, 5.2), hullMat);
    hull.position.set(0, 0.45, 0);
    chassis.add(hull);
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.65, 2.2, 4), hullMat);
    bow.rotation.x = Math.PI / 2;
    bow.rotation.y = Math.PI / 4;
    bow.scale.set(1, 1, 0.55);
    bow.position.set(0, 0.45, 3.3);
    chassis.add(bow);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.22, 5.2), trimMat);
    stripe.position.set(0, 0.65, 0);
    chassis.add(stripe);
    const screen = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.62, 0.14), glassMat);
    screen.position.set(0, 1.22, 0.95);
    screen.rotation.x = -0.35;
    chassis.add(screen);
    const motor = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.95, 0.65), wheelMat);
    motor.position.set(0, 0.65, -2.75);
    chassis.add(motor);
  }

  // Damage smoke / fire puff
  const damageSmoke = new THREE.Mesh(
    new THREE.SphereGeometry(0.75, 8, 8),
    new THREE.MeshBasicMaterial({ color: '#374151', transparent: true, opacity: 0.55 })
  );
  damageSmoke.position.set(0, 1.45, stats.halfLength * 0.55);
  damageSmoke.visible = false;
  chassis.add(damageSmoke);

  // Seat anchor for visible rider/driver
  const driverAnchor = new THREE.Group();
  driverAnchor.position.set(0, stats.seatHeight, 0);
  chassis.add(driverAnchor);

  // Contact blob shadow
  const blobShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(stats.halfWidth * 2.5, stats.halfLength * 2.4),
    new THREE.MeshBasicMaterial({
      color: '#000000',
      transparent: true,
      opacity: stats.isWater ? 0.18 : 0.36,
      depthWrite: false
    })
  );
  blobShadow.rotation.x = -Math.PI / 2;
  blobShadow.position.y = 0.06;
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

      // Spin tires & steer front pivots
      for (const w of wheels) {
        w.rotation.x += speed * dt * 2.1;
      }
      for (const fp of frontWheelPivots) {
        fp.rotation.y = steer * 0.42;
      }

      // Suspension bounce / lean + crash jolt
      if (type === 'bike') {
        chassis.rotation.x = joltPitch;
        chassis.rotation.z = THREE.MathUtils.lerp(
          chassis.rotation.z,
          -steer * Math.min(1, Math.abs(speed) / 14) * 0.38 + joltRoll,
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
            steer * Math.min(1, Math.abs(speed) / 18) * 0.06,
            Math.min(1, dt * 8)
          ) + joltRoll;
        chassis.position.y = Math.abs(speed) > 1 ? Math.sin(elapsed * 24) * 0.015 : 0;
      }

      // Headlights at night / sunset
      for (const cone of headlightCones) {
        cone.visible = isNight && hpRatio > 0;
      }

      // Flashing police siren bar
      if (sirenRed && sirenBlue) {
        const flash = Math.floor(elapsed * 10) % 2 === 0;
        (sirenRed.material as THREE.MeshBasicMaterial).color.set(
          sirenOn && hpRatio > 0 ? (flash ? '#ff2a2a' : '#450a0a') : '#991b1b'
        );
        (sirenBlue.material as THREE.MeshBasicMaterial).color.set(
          sirenOn && hpRatio > 0 ? (flash ? '#172554' : '#3b82f6') : '#1d4ed8'
        );
      }

      // Charred wreck appearance at 0 HP
      if (hpRatio <= 0 && !isCharred) {
        isCharred = true;
        for (const m of paintMaterials) {
          m.color.set('#1f2937');
          m.roughness = 0.96;
          m.metalness = 0.08;
        }
      }

      // Damage smoke & fire
      if (hpRatio < 0.6) {
        damageSmoke.visible = true;
        const wreck = hpRatio <= 0;
        const baseScale = wreck ? 1.15 : hpRatio < 0.28 ? 0.95 : 0.72;
        const s = baseScale + Math.sin(elapsed * 12) * 0.22;
        damageSmoke.scale.set(s, s * 1.25, s);
        damageSmoke.position.y = 1.45 + Math.sin(elapsed * (wreck ? 9 : 6)) * 0.28;
        (damageSmoke.material as THREE.MeshBasicMaterial).color.set(
          wreck
            ? Math.floor(elapsed * 16) % 2 === 0
              ? '#f97316'
              : '#1f2937'
            : hpRatio < 0.28
            ? Math.floor(elapsed * 14) % 2 === 0
              ? '#f97316'
              : '#ef4444'
            : hpRatio < 0.42
            ? '#374151'
            : '#94a3b8'
        );
      } else {
        damageSmoke.visible = false;
      }
    }
  };
}
