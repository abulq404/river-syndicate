import * as THREE from 'three';

export type WaypointColorRole = 'gold' | 'cyan' | 'red' | 'green';

const ROLE_HEX: Record<WaypointColorRole, number> = {
  gold: 0xfacc15,  // Mission Start / Story Checkpoint
  cyan: 0x22d3ee,  // Pickup Item / Delivery Drop
  red: 0xef4444,   // Hostile Combat Target / Boss
  green: 0x22c55e  // Safe Extraction / Escape Zone
};

/**
 * Gameloft Gangstar-style 3D Navigation System:
 * - Overhead floating directional chevron arrow hovering above player/vehicle
 * - Animated scrolling on-road GPS chevron trail leading toward waypoint
 * - Color-coded translucent vertical beacon pillar & rotating ground ring
 */
export class MissionNavigation3D {
  private scene: THREE.Scene;
  private overheadArrow: THREE.Group;
  private overheadMat: THREE.MeshBasicMaterial;
  private beaconGroup: THREE.Group;
  private beaconBeamMat: THREE.MeshBasicMaterial;
  private beaconRing: THREE.Mesh;
  private beaconRingMat: THREE.MeshBasicMaterial;
  private pathChevrons: THREE.Group[] = [];
  private pathMat: THREE.MeshBasicMaterial;

  private active = false;
  private currentRole: WaypointColorRole = 'gold';
  private chevronCount = 7;

  constructor(scene: THREE.Scene) {
    this.scene = scene;

    // 1. Sleek 3D Overhead Floating Navigation Arrow
    this.overheadArrow = new THREE.Group();
    this.overheadMat = new THREE.MeshBasicMaterial({
      color: ROLE_HEX.gold,
      transparent: true,
      opacity: 0.94
    });
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.15, 4), this.overheadMat);
    tip.rotation.x = Math.PI / 2;
    tip.position.z = 0.65;
    this.overheadArrow.add(tip);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.85, 8), this.overheadMat);
    shaft.rotation.x = Math.PI / 2;
    shaft.position.z = -0.18;
    this.overheadArrow.add(shaft);

    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.58, 0.72, 18),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide
      })
    );
    halo.rotation.x = Math.PI / 2;
    this.overheadArrow.add(halo);
    this.overheadArrow.visible = false;
    this.scene.add(this.overheadArrow);

    // 2. Color-coded Destination Beacon Pillar & Rotating Ground Ring
    this.beaconGroup = new THREE.Group();
    this.beaconBeamMat = new THREE.MeshBasicMaterial({
      color: ROLE_HEX.gold,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 2.5, 72, 16, 1, true),
      this.beaconBeamMat
    );
    beam.position.y = 36;
    this.beaconGroup.add(beam);

    this.beaconRingMat = new THREE.MeshBasicMaterial({
      color: ROLE_HEX.gold,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.88
    });
    this.beaconRing = new THREE.Mesh(new THREE.RingGeometry(3.2, 4.8, 28), this.beaconRingMat);
    this.beaconRing.rotation.x = -Math.PI / 2;
    this.beaconRing.position.y = 0.24;
    this.beaconGroup.add(this.beaconRing);

    const innerRing = new THREE.Mesh(new THREE.RingGeometry(1.4, 2.0, 24), this.beaconRingMat);
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.y = 0.26;
    this.beaconGroup.add(innerRing);

    this.beaconGroup.visible = false;
    this.scene.add(this.beaconGroup);

    // 3. On-road Animated Scrolling GPS Path Chevrons
    this.pathMat = new THREE.MeshBasicMaterial({
      color: ROLE_HEX.gold,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const chevronShape = new THREE.Shape();
    chevronShape.moveTo(0, 1.3);
    chevronShape.lineTo(1.25, -0.5);
    chevronShape.lineTo(0.65, -0.9);
    chevronShape.lineTo(0, 0.25);
    chevronShape.lineTo(-0.65, -0.9);
    chevronShape.lineTo(-1.25, -0.5);
    chevronShape.closePath();
    const chevGeo = new THREE.ShapeGeometry(chevronShape);
    chevGeo.rotateX(-Math.PI / 2);

    for (let i = 0; i < this.chevronCount; i++) {
      const g = new THREE.Group();
      const mesh = new THREE.Mesh(chevGeo, this.pathMat);
      g.add(mesh);
      g.visible = false;
      this.scene.add(g);
      this.pathChevrons.push(g);
    }
  }

  public hide(): void {
    this.active = false;
    this.overheadArrow.visible = false;
    this.beaconGroup.visible = false;
    for (const c of this.pathChevrons) c.visible = false;
  }

  public update(
    elapsed: number,
    playerX: number,
    playerY: number,
    playerZ: number,
    inVehicle: boolean,
    targetX: number,
    targetY: number,
    targetZ: number,
    role: WaypointColorRole,
    showBeacon: boolean,
    getGroundHeight: (x: number, z: number) => number
  ): number {
    this.active = true;
    if (role !== this.currentRole) {
      this.currentRole = role;
      const hex = ROLE_HEX[role];
      this.overheadMat.color.setHex(hex);
      this.beaconBeamMat.color.setHex(hex);
      this.beaconRingMat.color.setHex(hex);
      this.pathMat.color.setHex(hex);
    }

    const dx = targetX - playerX;
    const dz = targetZ - playerZ;
    const dist = Math.hypot(dx, dz);
    const angle = Math.atan2(dx, dz);

    // Overhead floating arrow above player or vehicle
    const baseHeight = inVehicle ? 4.4 : 2.95;
    this.overheadArrow.visible = dist > 5;
    this.overheadArrow.position.set(
      playerX,
      playerY + baseHeight + Math.sin(elapsed * 4.5) * 0.22,
      playerZ
    );
    this.overheadArrow.rotation.set(0.18, angle, 0);
    const arrowScale = inVehicle ? 1.25 : 0.92;
    this.overheadArrow.scale.setScalar(arrowScale);

    // Beacon pillar & ground ring
    this.beaconGroup.visible = showBeacon;
    if (showBeacon) {
      this.beaconGroup.position.set(targetX, targetY, targetZ);
      this.beaconRing.rotation.z = elapsed * 1.4;
      const pulse = 1 + Math.sin(elapsed * 4.2) * 0.1;
      this.beaconRing.scale.set(pulse, pulse, 1);
      this.beaconBeamMat.opacity = 0.24 + Math.sin(elapsed * 3.2) * 0.08;
    }

    // Animated scrolling GPS path chevrons leading from player toward destination
    const maxSpan = Math.min(dist - 4, 56);
    if (maxSpan > 8) {
      const flow = (elapsed * 1.4) % 1;
      for (let i = 0; i < this.chevronCount; i++) {
        const frac = (i + flow) / this.chevronCount;
        const stepDist = 6 + frac * maxSpan;
        const cx = playerX + (dx / dist) * stepDist;
        const cz = playerZ + (dz / dist) * stepDist;
        const cy = getGroundHeight(cx, cz) + 0.22;
        const ch = this.pathChevrons[i];
        ch.visible = true;
        ch.position.set(cx, cy, cz);
        ch.rotation.y = angle;
      }
    } else {
      for (const ch of this.pathChevrons) ch.visible = false;
    }

    return dist;
  }

  public isActive(): boolean {
    return this.active;
  }
}
