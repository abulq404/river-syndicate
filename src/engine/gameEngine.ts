import * as THREE from 'three';
import type { MapConfig, UnionBarrierDef } from '../maps/types';
import { getActiveMap } from '../maps/mapRegistry';
import { SoundEngine } from '../audio/soundEngine';
import { createCharacter, type ArticulatedCharacter, type CharacterAnimState } from './characters';
import { createVehicle, type VehicleRig } from './vehicles';
import { buildBorhanuddinWorld, type WorldHandles } from './worldBuilder';
import { LootSystem } from './lootSystem';
import { MissionNavigation3D } from '../missions/missionSystem';
import {
  GUN_SHOP_ITEMS,
  VEHICLE_STATS,
  WEAPON_LIST,
  type ActiveMissionState,
  type CharacterRole,
  type FloatingPopup,
  type GameScreen,
  type HudSnapshot,
  type InputState,
  type LockOnScreenTarget,
  type MinimapBlip,
  type NearbyLockedUnion,
  type ScreenEdgePointer,
  type VehicleType,
  type WeaponId
} from '../types/game';
import {
  DEFAULT_SAVE,
  persistSave,
  type CameraMode,
  type GameSettings,
  type SaveProgress
} from '../types/settings';

interface NpcEntity {
  id: number;
  role: Exclude<CharacterRole, 'player'>;
  rig: ArticulatedCharacter;
  x: number;
  y: number;
  z: number;
  yaw: number;
  hp: number;
  maxHp: number;
  speed: number;
  alive: boolean;
  panicTimer: number;
  shootCooldown: number;
  patrolTargetX: number;
  patrolTargetZ: number;
  recoil: number;
  missionTag?: number;
  respawnTimer: number;
  knockVx: number;
  knockVz: number;
  velY: number;
  staggerTimer: number;
  tumbleTimer: number;
  hitCooldown: number;
  lastImpactVx: number;
  lastImpactVy: number;
  lastImpactVz: number;
  lastImpactSpin: number;
  corpseAge: number;
  spawnX: number;
  spawnZ: number;
  variant: number;
}

interface VehicleEntity {
  id: number;
  type: VehicleType;
  rig: VehicleRig;
  x: number;
  y: number;
  z: number;
  yaw: number;
  speed: number;
  steer: number;
  hp: number;
  maxHp: number;
  mass: number;
  isPolice: boolean;
  isTraffic: boolean;
  isConvoy: boolean;
  trafficDir: number;
  trafficAxis: 'x' | 'z';
  lanePos: number;
  roadCenter: number;
  roadHalfOffset: number;
  roadMin: number;
  roadMax: number;
  cruiseSpeed: number;
  knockVx: number;
  knockVz: number;
  angularVel: number;
  hornCooldown: number;
  crashCooldown: number;
  destroyed: boolean;
  burning: boolean;
  driverFled: boolean;
  smokeTimer: number;
  crackleTimer: number;
  wreckTimer: number;
  sirenActive: boolean;
  occupiedByPlayer: boolean;
  shootCooldown: number;
}

interface TracerFX {
  line: THREE.Line;
  life: number;
}

interface ParticleFX {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  scaleRate: number;
}

interface GrenadeFX {
  mesh: THREE.Mesh;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  fuse: number;
}

interface UnionBarrierRuntime {
  unionId: string;
  unionName: string;
  cost: number;
  unlockMissionId?: number;
  def: UnionBarrierDef;
  group: THREE.Group;
  barMesh: THREE.Mesh;
  beaconLight: THREE.Mesh;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

declare global {
  interface Window {
    AndroidBridge?: {
      vibrate?: (ms: number) => void;
      exitApp?: () => void;
    };
    __bootDebug?: {
      stage: (text: string) => void;
      error: (title: string, details: string) => void;
      checkHide: () => void;
    };
    __showRuntimeError?: (title: string, details: string) => void;
  }
}

export class RiverSyndicateEngine {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private sound: SoundEngine;

  private settings: GameSettings;
  private save: SaveProgress;
  private map: MapConfig;
  private world!: WorldHandles;

  private screen: GameScreen = 'splash';
  private cameraMode: CameraMode = 'live';
  private elapsed = 0;
  private lastTime = 0;
  private rafId = 0;
  private entityCounter = 1;

  // FPS tracker
  private fpsFrames = 0;
  private fpsAccum = 0;
  private currentFps = 60;

  // Player state
  private playerRig!: ArticulatedCharacter;
  private playerX = -40;
  private playerY = 0;
  private playerZ = -26;
  private playerVelY = 0;
  private playerYaw = Math.PI;
  private playerHp = 100;
  private playerMaxHp = 100;
  private playerArmor = 60;
  private playerMaxArmor = 100;
  private playerEnergy = 1;
  private playerRecoil = 0;
  private playerDead = false;
  private playerVehicle: VehicleEntity | null = null;
  private currentWeaponIdx = 1; // Pistol default
  private ammoMap: Record<WeaponId, number> = {
    fist: -1,
    pistol: -1,
    smg: 180,
    shotgun: 48,
    ar: 150,
    grenade: 8
  };
  private fireCooldown = 0;
  private damageFlash = 0;
  private shakeAmount = 0;
  private hitstopTimer = 0;
  private playerKnockVx = 0;
  private playerKnockVz = 0;
  private playerStaggerTimer = 0;
  private playerTumbleTimer = 0;
  private playerHitCooldown = 0;
  private globalHornCooldown = 0;
  private globalCrashCooldown = 0;

  // Camera orbit state
  private camYaw = Math.PI;
  private camPitch = 0.28;
  private camCurrentPos = new THREE.Vector3(-40, 8, -14);
  private camCurrentLook = new THREE.Vector3(-40, 2, -26);

  // Wanted / Police Heat & Busted state
  private wantedHeat = 0; // 0..5
  private wantedEvadeTimer = 0;
  private policeSpawnTimer = 0;
  private bustedTimer = 0;
  private respawnTarget: 'hospital' | 'thana' = 'hospital';

  // Classic Gangstar world locations (clear road-frontage lots)
  private readonly hospitalSpawn = { x: -22, z: -88, yaw: Math.PI };
  private readonly thanaSpawn = { x: -52, z: -98, yaw: Math.PI * 0.5 };
  private readonly gunShopPos = { x: -24, z: -34, radius: 6.5 };

  // Loot, Floating Popups & Vehicle Alarm FX
  private lootSystem!: LootSystem;
  private popups: { id: number; text: string; color: string; x: number; y: number; z: number; age: number; maxAge: number }[] = [];
  private popupCounter = 1;
  private vehicleAlarmTimer = 0;
  private vehicleSmokeTimer = 0;
  private gunShopRing: THREE.Mesh | null = null;

  // Entities & FX
  private npcs: NpcEntity[] = [];
  private vehicles: VehicleEntity[] = [];
  private tracers: TracerFX[] = [];
  private particles: ParticleFX[] = [];
  private grenades: GrenadeFX[] = [];
  private shockwaves: { mesh: THREE.Mesh; life: number; maxLife: number; maxScale: number }[] = [];
  private fireballs: { mesh: THREE.Mesh; life: number; maxLife: number; maxScale: number }[] = [];
  private unionBarriers: UnionBarrierRuntime[] = [];
  private extraColliders: { minX: number; maxX: number; minZ: number; maxZ: number }[] = [];

  // Mission state & 3D navigation
  private activeMission: ActiveMissionState | null = null;
  private missionStartTime = 0;
  private nav3d: MissionNavigation3D;
  private contrabandCrate: THREE.Mesh;
  private statusBanner: HudSnapshot['statusBanner'] = null;
  private statusBannerTimer = 0;
  private toastMessage: string | null = null;
  private toastType: HudSnapshot['toastType'] = 'info';
  private toastTimer = 0;

  // External input & HUD callback
  private input: InputState = {
    moveX: 0,
    moveY: 0,
    steerButtons: 0,
    throttleButtons: 0,
    firing: false,
    sprinting: false,
    drifting: false,
    jumpRequested: false,
    rideRequested: false,
    weaponSwitchRequested: false,
    cameraDeltaYaw: 0,
    cameraDeltaPitch: 0
  };
  private onHudUpdate: (snap: HudSnapshot) => void;
  private onFirstFrame?: () => void;
  private firstFrameFired = false;
  private hudEmitAccum = 0;

  // Shared FX geometry & scratch vectors
  private particleGeo = new THREE.SphereGeometry(0.45, 6, 6);
  private projVec = new THREE.Vector3();
  private camFwdScratch = new THREE.Vector3();
  private camRightScratch = new THREE.Vector3();

  constructor(
    canvas: HTMLCanvasElement,
    settings: GameSettings,
    save: SaveProgress,
    onHudUpdate: (snap: HudSnapshot) => void,
    onFirstFrame?: () => void
  ) {
    this.canvas = canvas;
    this.settings = settings;
    this.save = { ...DEFAULT_SAVE, ...save };
    this.cameraMode = settings.defaultCameraMode;
    this.onHudUpdate = onHudUpdate;
    this.onFirstFrame = onFirstFrame;
    this.sound = new SoundEngine(settings);
    this.map = getActiveMap(this.save.selectedMapId);

    this.renderer = this.createSafeRenderer(canvas);
    this.renderer.shadowMap.enabled = settings.dynamicShadows === 'soft';
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.24;

    canvas.addEventListener(
      'webglcontextlost',
      (ev) => {
        ev.preventDefault();
        this.reportRuntimeError('WEBGL CONTEXT LOST', 'WebGL context was interrupted on this device.');
      },
      false
    );

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog('#b3d4f0', 130, settings.drawDistance + 40);

    this.camera = new THREE.PerspectiveCamera(
      62,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.6,
      Math.max(1250, settings.drawDistance + 650)
    );

    // Gameloft Gangstar-style 3D Navigation System
    this.nav3d = new MissionNavigation3D(this.scene);

    // Mission 3 Contraband Crate
    this.contrabandCrate = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 1.4, 2.2),
      new THREE.MeshStandardMaterial({ color: '#06b6d4', emissive: '#0891b2', emissiveIntensity: 0.65 })
    );
    this.contrabandCrate.visible = false;
    this.scene.add(this.contrabandCrate);

    try {
      this.buildWorld();
    } catch (err) {
      const msg = err instanceof Error ? `${err.message}\n${err.stack ?? ''}` : String(err);
      this.reportRuntimeError('WORLD INIT ERROR', msg);
    }
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  private reportRuntimeError(title: string, details: string): void {
    if (window.__bootDebug && typeof window.__bootDebug.error === 'function') {
      window.__bootDebug.error(title, details);
    } else if (typeof window.__showRuntimeError === 'function') {
      window.__showRuntimeError(title, details);
    } else {
      console.error(`[${title}] ${details}`);
    }
  }

  private createSafeRenderer(canvas: HTMLCanvasElement): THREE.WebGLRenderer {
    const attrs: WebGLContextAttributes = {
      antialias: false,
      powerPreference: 'default',
      failIfMajorPerformanceCaveat: false
    };
    const gl =
      canvas.getContext('webgl2', attrs) ||
      canvas.getContext('webgl', attrs) ||
      canvas.getContext('experimental-webgl', attrs);
    if (!gl) {
      throw new Error('WebGL is unavailable on this device or emulator GPU.');
    }
    try {
      return new THREE.WebGLRenderer({
        canvas,
        context: gl as WebGLRenderingContext | WebGL2RenderingContext,
        antialias: false,
        powerPreference: 'default',
        failIfMajorPerformanceCaveat: false
      });
    } catch {
      return new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        powerPreference: 'default',
        failIfMajorPerformanceCaveat: false
      });
    }
  }

  private buildWorld(): void {
    const maxAniso = Math.min(8, Math.max(1, this.renderer.capabilities?.getMaxAnisotropy?.() ?? 4));
    this.world = buildBorhanuddinWorld(this.scene, this.map, this.settings.dynamicShadows, maxAniso);

    // Player rig
    this.playerRig = createCharacter('player');
    this.playerX = this.map.playerSpawn.x;
    this.playerZ = this.map.playerSpawn.z;
    this.playerYaw = this.map.playerSpawn.yaw;
    this.camYaw = this.playerYaw;
    this.playerY = this.world.getGroundHeight(this.playerX, this.playerZ);
    this.playerRig.root.position.set(this.playerX, this.playerY, this.playerZ);
    this.scene.add(this.playerRig.root);

    // Spawn initial vehicles from Borhanuddin map
    for (const vs of this.map.vehicleSpawns) {
      this.spawnVehicle(vs.type, vs.x, vs.z, vs.yaw, {
        color: vs.color,
        isPolice: vs.isPolice,
        isTraffic: !vs.isParked && vs.type !== 'boat'
      });
    }

    // Spawn Civilians around bazaars & town
    const civSpots = [
      [-32, -62], [-50, -76], [-28, -32], [-66, -18], [42, 114], [62, 128],
      [-146, -64], [-138, 112], [160, 116], [156, -64], [-22, 238], [-58, 250],
      [-216, -128], [-218, 24], [216, 16], [218, -50], [24, -84], [30, -90],
      [-86, -42], [14, -14]
    ];
    civSpots.forEach(([cx, cz], idx) => {
      this.spawnNpc('civilian', cx, cz, idx);
    });

    // Spawn Police around Borhanuddin Thana & R890
    const policeSpots = [
      [-68, -94], [-86, -88], [-46, -98], [-34, -112]
    ];
    policeSpots.forEach(([px, pz], idx) => {
      this.spawnNpc('police', px, pz, idx);
    });

    // Spawn Rival Syndicate patrols (Power Plant, Akota Bazar, Mirzakalu)
    const rivalSpots = [
      [34, -206], [56, -204], [72, -214], [176, -206],
      [-20, 234], [8, 238],
      [212, 8], [228, 28], [234, 4]
    ];
    rivalSpots.forEach(([rx, rz], idx) => {
      this.spawnNpc('rival', rx, rz, idx);
    });

    this.buildUnionBarriers();
    this.buildExtraWorldColliders();
    this.initLootAndGunShop();
  }

  private initLootAndGunShop(): void {
    this.lootSystem = new LootSystem(this.scene);

    // Static respawning Health Medkits around key Borhanuddin locations
    const medSpots: [number, number][] = [
      [this.hospitalSpawn.x + 3.5, this.hospitalSpawn.z], // Borhanuddin Hospital
      [-32, -64], // Town Bazar
      [42, 110], // Dorun Bazar
      [-148, -68], // Khayer Hat
      [48, -206] // Power Plant perimeter
    ];
    for (const [x, z] of medSpots) {
      this.lootSystem.spawnLoot({
        kind: 'medkit',
        x,
        y: this.world.getGroundHeight(x, z),
        z,
        healAmount: 50,
        isStatic: true
      });
    }

    // Static respawning Tactical Armor Vests
    const armorSpots: [number, number][] = [
      [-58, -94], // Outside Borhanuddin Thana
      [164, 114], // Chan Miar Hat
      [-26, 232], // Akota Bazar
      [216, 18] // Mirzakalu Port
    ];
    for (const [x, z] of armorSpots) {
      this.lootSystem.spawnLoot({
        kind: 'armor',
        x,
        y: this.world.getGroundHeight(x, z),
        z,
        armorAmount: 60,
        isStatic: true
      });
    }

    // Streetfront Gun Shop marker kiosk & glowing ring at Town Bazar / R890 frontage
    const gy = this.world.getGroundHeight(this.gunShopPos.x, this.gunShopPos.z);
    const shopGroup = new THREE.Group();
    shopGroup.position.set(this.gunShopPos.x, gy, this.gunShopPos.z);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.75, 2.15, 28),
      new THREE.MeshBasicMaterial({
        color: '#f59e0b',
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.06;
    shopGroup.add(ring);
    this.gunShopRing = ring;

    // Compact glowing sign board
    if (typeof document !== 'undefined') {
      const sc = document.createElement('canvas');
      sc.width = 256;
      sc.height = 96;
      const ctx = sc.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, 256, 96);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, 244, 84);
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GUN SHOP', 128, 38);
        ctx.fillStyle = '#cbd5e1';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('WEAPONS • ARMOR', 128, 68);
      }
      const tex = new THREE.CanvasTexture(sc);
      tex.colorSpace = THREE.SRGBColorSpace;
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
      sp.scale.set(3.8, 1.45, 1);
      sp.position.y = 2.65;
      shopGroup.add(sp);
    }

    this.scene.add(shopGroup);
  }

  public buyGunShopItem(itemId: string): boolean {
    const item = GUN_SHOP_ITEMS.find((i) => i.id === itemId);
    if (!item) return false;
    if (this.save.cash < item.price) {
      this.showToast(`NEED ৳ ${item.price.toLocaleString()}`, 'warn');
      return false;
    }
    this.addCash(-item.price);
    if (item.weaponId && item.ammoAmount) {
      const cur = this.ammoMap[item.weaponId];
      this.ammoMap[item.weaponId] = cur < 0 ? cur : cur + item.ammoAmount;
      const idx = WEAPON_LIST.findIndex((w) => w.id === item.weaponId);
      if (idx >= 0) this.currentWeaponIdx = idx;
      this.spawnFloatingPopup(this.playerX, this.playerY + 2.0, this.playerZ, `+${item.name}`, '#fbbf24');
      this.sound.playPickup('weapon');
    } else if (item.armorAmount) {
      this.playerArmor = Math.min(this.playerMaxArmor, this.playerArmor + item.armorAmount);
      this.spawnFloatingPopup(this.playerX, this.playerY + 2.0, this.playerZ, `+ARMOR FULL`, '#38bdf8');
      this.sound.playPickup('armor');
    } else if (item.healAmount) {
      this.playerHp = Math.min(this.playerMaxHp, this.playerHp + item.healAmount);
      this.spawnFloatingPopup(this.playerX, this.playerY + 2.0, this.playerZ, `+HP FULL`, '#f87171');
      this.sound.playPickup('medkit');
    }
    this.showToast(`BOUGHT ${item.name}`, 'cash');
    this.haptic(30);
    return true;
  }

  private spawnFloatingPopup(x: number, y: number, z: number, text: string, color: string): void {
    this.popups.push({
      id: this.popupCounter++,
      text,
      color,
      x,
      y,
      z,
      age: 0,
      maxAge: 1.25
    });
  }

  private getVehicleMass(type: VehicleType): number {
    switch (type) {
      case 'bike':
        return 0.38;
      case 'cng':
        return 0.72;
      case 'sports':
        return 1.15;
      case 'boat':
        return 1.35;
      case 'police':
        return 1.55;
      case 'pickup':
        return 1.9;
      case 'bus':
        return 3.5;
    }
  }

  private getRoadLaneOffset(roadWidth: number): number {
    if (roadWidth >= 14) return 3.35;
    if (roadWidth >= 12) return 2.85;
    if (roadWidth >= 11) return 2.55;
    return 2.3;
  }

  // Unified Bangladesh LEFT-HAND TRAFFIC lane rule across the entire map.
  // Forward = (sin(yaw), cos(yaw)), Left normal = (cos(yaw), -sin(yaw)).
  private computeLeftLanePos(
    roadCenter: number,
    halfOffset: number,
    axis: 'x' | 'z',
    dir: number
  ): number {
    return axis === 'z' ? roadCenter + dir * halfOffset : roadCenter - dir * halfOffset;
  }

  private findClosestRoadSegment(
    x: number,
    z: number,
    axis: 'x' | 'z'
  ): { center: number; halfOffset: number; min: number; max: number } {
    let bestDist = Infinity;
    let best = {
      center: axis === 'z' ? x : z,
      halfOffset: 2.6,
      min: axis === 'z' ? -280 : -210,
      max: axis === 'z' ? 280 : 210
    };
    for (const r of this.map.roads) {
      for (let i = 0; i < r.points.length - 1; i++) {
        const a = r.points[i];
        const b = r.points[i + 1];
        const isVert = Math.abs(a.x - b.x) < 1;
        if (axis === 'z' && isVert) {
          const minZ = Math.min(a.z, b.z);
          const maxZ = Math.max(a.z, b.z);
          if (z < minZ - 12 || z > maxZ + 12) continue;
          const d = Math.abs(x - a.x);
          if (d < bestDist) {
            bestDist = d;
            best = {
              center: a.x,
              halfOffset: this.getRoadLaneOffset(r.width),
              min: minZ + 18,
              max: maxZ - 18
            };
          }
        } else if (axis === 'x' && !isVert) {
          const minX = Math.min(a.x, b.x);
          const maxX = Math.max(a.x, b.x);
          if (x < minX - 12 || x > maxX + 12) continue;
          const d = Math.abs(z - a.z);
          if (d < bestDist) {
            bestDist = d;
            best = {
              center: a.z,
              halfOffset: this.getRoadLaneOffset(r.width),
              min: minX + 18,
              max: maxX - 18
            };
          }
        }
      }
    }
    return best;
  }

  private buildExtraWorldColliders(): void {
    this.extraColliders = [];
    const addBox = (cx: number, cz: number, w: number, d: number) => {
      this.extraColliders.push({
        minX: cx - w * 0.5,
        maxX: cx + w * 0.5,
        minZ: cz - d * 0.5,
        maxZ: cz + d * 0.5
      });
    };

    // Bridge side rails & ramp curbs (prevent falling off bridge sides)
    for (const br of this.map.bridges) {
      const flatLen = br.length * 0.52;
      const rampLen = br.length * 0.24;
      for (const side of [-1, 1]) {
        const rx = br.x + side * (br.width * 0.48);
        addBox(rx, br.z, 0.75, flatLen + rampLen * 2);
      }
    }

    // Bhola 225 MW Power Plant concrete perimeter security walls
    addBox(52, -268, 138, 0.9);
    addBox(121, -234, 0.9, 68);
    addBox(-18, -234, 0.9, 68);
    addBox(8, -200, 52, 0.9);
    addBox(86, -200, 68, 0.9);

    // Shahbazpur Gas Field flare stack
    addBox(this.map.gasFlare.x, this.map.gasFlare.z, 2.2, 2.2);

    // Football field perimeter fences, bleachers & goalposts
    for (const ff of this.map.footballFields) {
      for (const sx of [-1, 1]) {
        addBox(ff.x + sx * (ff.width * 0.5 + 2.4), ff.z, 0.45, ff.length + 4);
      }
      if (ff.hasBleachers) {
        addBox(ff.x - ff.width * 0.5 - 4.8, ff.z, 2.6, 16);
      }
      for (const dir of [-1, 1]) {
        const gz = ff.z + dir * (ff.length * 0.5 - 1.5);
        addBox(ff.x - 4.2, gz, 0.55, 0.55);
        addBox(ff.x + 4.2, gz, 0.55, 0.55);
      }
    }

    // Deterministic tree trunk colliders mirroring worldBuilder.ts PRNG (seed = 2026)
    const islandMinX = this.map.water.tetuliaMaxX;
    const islandMaxX = this.map.water.meghnaMinX;
    const islandWidth = islandMaxX - islandMinX;
    const isInsideExclusion = (x: number, z: number, margin = 0): boolean => {
      for (const ex of this.map.exclusionZones) {
        if (x >= ex.minX - margin && x <= ex.maxX + margin && z >= ex.minZ - margin && z <= ex.maxZ + margin) {
          return true;
        }
      }
      return false;
    };
    const isClearForTree = (x: number, z: number): boolean => {
      if (x < islandMinX + 12 || x > islandMaxX - 12) return false;
      if (Math.abs(z - this.map.water.canalCenterZ(x)) < this.map.water.canalHalfWidth + 9) return false;
      if (isInsideExclusion(x, z, 4)) return false;
      for (const r of this.map.roads) {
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
      for (const c of this.world.colliders) {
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
      if (rand() > 0.42) {
        rand();
        rand();
        rand();
      } else {
        rand();
        rand();
      }
      addBox(tx, tz, 1.0, 1.0);
      placedTrees++;
    }
  }

  private buildUnionBarriers(): void {
    const stripeCanvas = document.createElement('canvas');
    stripeCanvas.width = 256;
    stripeCanvas.height = 32;
    const sctx = stripeCanvas.getContext('2d')!;
    for (let i = 0; i < 8; i++) {
      sctx.fillStyle = i % 2 === 0 ? '#ef4444' : '#facc15';
      sctx.fillRect(i * 32, 0, 32, 32);
    }
    const stripeTex = new THREE.CanvasTexture(stripeCanvas);
    stripeTex.wrapS = THREE.RepeatWrapping;
    stripeTex.repeat.set(3, 1);
    const barMat = new THREE.MeshStandardMaterial({
      map: stripeTex,
      roughness: 0.45,
      metalness: 0.15
    });
    const postMat = new THREE.MeshStandardMaterial({
      color: '#334155',
      roughness: 0.65,
      metalness: 0.35
    });
    const baseMat = new THREE.MeshStandardMaterial({
      color: '#94a3b8',
      roughness: 0.85
    });

    for (const union of this.map.unions) {
      if (union.defaultUnlocked || union.barriers.length === 0) continue;

      for (const b of union.barriers) {
        const group = new THREE.Group();
        const groundY = this.world.getGroundHeight(b.x, b.z);
        group.position.set(b.x, groundY, b.z);
        group.rotation.y = b.rotationY;

        const halfW = b.width * 0.5;
        // Concrete bases & steel posts
        const leftBase = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 1.4), baseMat);
        leftBase.position.set(-halfW, 0.45, 0);
        const rightBase = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 1.4), baseMat);
        rightBase.position.set(halfW, 0.45, 0);
        const leftPost = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.6, 0.45), postMat);
        leftPost.position.set(-halfW, 2.25, 0);
        const rightPost = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.6, 0.45), postMat);
        rightPost.position.set(halfW, 2.25, 0);

        // Crossbar gate
        const barMesh = new THREE.Mesh(
          new THREE.BoxGeometry(b.width + 0.2, 0.42, 0.32),
          barMat
        );
        barMesh.position.set(0, 1.25, 0);

        // Overhead gantry sign showing union name and BDT price
        const signCanvas = document.createElement('canvas');
        signCanvas.width = 512;
        signCanvas.height = 112;
        const ctx = signCanvas.getContext('2d')!;
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, 512, 112);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 6;
        ctx.strokeRect(4, 4, 504, 104);
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(union.name.toUpperCase(), 256, 38);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText(`LOCKED • ৳ ${union.unlockCost.toLocaleString()}`, 256, 78);

        const signTex = new THREE.CanvasTexture(signCanvas);
        signTex.colorSpace = THREE.SRGBColorSpace;
        const signMat = new THREE.MeshBasicMaterial({ map: signTex });
        const signFront = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(b.width - 1, 9.2), 2.0), signMat);
        signFront.position.set(0, 3.9, 0.26);
        const signBack = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(b.width - 1, 9.2), 2.0), signMat);
        signBack.position.set(0, 3.9, -0.26);
        signBack.rotation.y = Math.PI;
        const signBox = new THREE.Mesh(new THREE.BoxGeometry(Math.min(b.width - 1, 9.2) + 0.3, 2.2, 0.48), postMat);
        signBox.position.set(0, 3.9, 0);

        // Glowing red/amber warning beacon on top center
        const beaconLight = new THREE.Mesh(
          new THREE.SphereGeometry(0.32, 10, 10),
          new THREE.MeshBasicMaterial({ color: '#ef4444' })
        );
        beaconLight.position.set(0, 5.25, 0);

        group.add(leftBase, rightBase, leftPost, rightPost, barMesh, signBox, signFront, signBack, beaconLight);
        this.scene.add(group);

        const rotated = Math.abs(Math.sin(b.rotationY)) > 0.7;
        const extX = rotated ? 0.9 : halfW + 0.5;
        const extZ = rotated ? halfW + 0.5 : 0.9;

        this.unionBarriers.push({
          unionId: union.id,
          unionName: union.name,
          cost: union.unlockCost,
          unlockMissionId: union.unlockMissionId,
          def: b,
          group,
          barMesh,
          beaconLight,
          minX: b.x - extX,
          maxX: b.x + extX,
          minZ: b.z - extZ,
          maxZ: b.z + extZ
        });
      }
    }

    this.refreshBarrierVisibility();
  }

  private isUnionUnlocked(unionId: string): boolean {
    if (unionId === 'borhanuddin_pourashava') return true;
    return this.save.unlockedUnions.includes(unionId);
  }

  private isBarrierBlocking(ub: UnionBarrierRuntime): boolean {
    if (this.isUnionUnlocked(ub.unionId)) return false;
    if (this.activeMission && ub.unlockMissionId === this.activeMission.id) return false;
    return true;
  }

  private refreshBarrierVisibility(): void {
    for (const ub of this.unionBarriers) {
      const blocking = this.isBarrierBlocking(ub);
      ub.barMesh.visible = blocking;
      ub.beaconLight.visible = blocking;
      if (this.isUnionUnlocked(ub.unionId)) {
        ub.group.visible = false;
      } else {
        ub.group.visible = true;
      }
    }
  }

  public unlockUnion(unionId: string): boolean {
    const union = this.map.unions.find((u) => u.id === unionId);
    if (!union || this.isUnionUnlocked(unionId)) return false;
    if (this.save.cash < union.unlockCost) {
      this.sound.playClick();
      this.showToast(`NEED ৳ ${union.unlockCost.toLocaleString()} FOR ${union.name.toUpperCase()}`, 'warn');
      return false;
    }
    this.save.cash -= union.unlockCost;
    this.save.unlockedUnions.push(unionId);
    persistSave(this.save);
    this.refreshBarrierVisibility();
    this.sound.playCash();
    this.haptic(65);
    this.showToast(`${union.name.toUpperCase()} UNLOCKED!`, 'cash');
    return true;
  }

  public resetUnions(): void {
    this.save.unlockedUnions = ['borhanuddin_pourashava'];
    persistSave(this.save);
    this.refreshBarrierVisibility();
    this.showToast('UNIONS RESET TO POURASHAVA', 'info');
  }

  private getNearbyLockedUnion(): NearbyLockedUnion | null {
    if (this.screen !== 'playing') return null;
    let best: UnionBarrierRuntime | null = null;
    let bestDist = 14.5;
    for (const ub of this.unionBarriers) {
      if (!this.isBarrierBlocking(ub)) continue;
      const d = Math.hypot(this.playerX - ub.def.x, this.playerZ - ub.def.z);
      if (d < bestDist) {
        bestDist = d;
        best = ub;
      }
    }
    if (!best) return null;
    return {
      id: best.unionId,
      name: best.unionName,
      cost: best.cost,
      canAfford: this.save.cash >= best.cost,
      roadName: best.def.roadName
    };
  }

  private spawnVehicle(
    type: VehicleType,
    x: number,
    z: number,
    yaw: number,
    opts?: { color?: string; isPolice?: boolean; isTraffic?: boolean; isConvoy?: boolean }
  ): VehicleEntity {
    const stats = VEHICLE_STATS[type];
    const rig = createVehicle(type, opts?.color);
    const trafficAxis: 'x' | 'z' = Math.abs(Math.sin(yaw)) > 0.7 ? 'x' : 'z';
    const trafficDir =
      trafficAxis === 'x' ? (Math.sin(yaw) >= 0 ? 1 : -1) : Math.cos(yaw) >= 0 ? 1 : -1;
    const isTraffic = Boolean(opts?.isTraffic);
    const isConvoy = Boolean(opts?.isConvoy);

    let sx = x;
    let sz = z;
    let roadCenter = trafficAxis === 'z' ? x : z;
    let roadHalfOffset = 2.6;
    let roadMin = trafficAxis === 'z' ? -280 : -210;
    let roadMax = trafficAxis === 'z' ? 280 : 210;
    let lanePos = trafficAxis === 'z' ? x : z;

    if (isTraffic || isConvoy) {
      const seg = this.findClosestRoadSegment(x, z, trafficAxis);
      roadCenter = seg.center;
      roadHalfOffset = seg.halfOffset;
      roadMin = seg.min;
      roadMax = seg.max;
      lanePos = this.computeLeftLanePos(roadCenter, roadHalfOffset, trafficAxis, trafficDir);
      if (trafficAxis === 'z') sx = lanePos;
      else sz = lanePos;
    }

    const y = stats.isWater ? this.map.waterLevel : this.world.getGroundHeight(sx, sz);
    rig.root.position.set(sx, y, sz);
    rig.root.rotation.y = yaw;
    this.scene.add(rig.root);

    const cruiseSpeed =
      type === 'bus' ? 8.2 : type === 'pickup' ? 9.4 : type === 'cng' ? 7.8 : type === 'sports' ? 11.8 : 9.8;

    const v: VehicleEntity = {
      id: this.entityCounter++,
      type,
      rig,
      x: sx,
      y,
      z: sz,
      yaw,
      speed: 0,
      steer: 0,
      hp: stats.maxHp,
      maxHp: stats.maxHp,
      mass: this.getVehicleMass(type),
      isPolice: Boolean(opts?.isPolice || type === 'police'),
      isTraffic,
      isConvoy,
      trafficDir,
      trafficAxis,
      lanePos,
      roadCenter,
      roadHalfOffset,
      roadMin,
      roadMax,
      cruiseSpeed,
      knockVx: 0,
      knockVz: 0,
      angularVel: 0,
      hornCooldown: 0.8 + Math.random() * 1.2,
      crashCooldown: 0,
      destroyed: false,
      burning: false,
      driverFled: false,
      smokeTimer: 0,
      crackleTimer: 0,
      wreckTimer: 25,
      sirenActive: false,
      occupiedByPlayer: false,
      shootCooldown: 1.5
    };
    this.vehicles.push(v);
    return v;
  }

  private spawnNpc(
    role: Exclude<CharacterRole, 'player'>,
    x: number,
    z: number,
    variant = 0,
    missionTag?: number
  ): NpcEntity {
    const rig = createCharacter(role, variant);
    const y = this.world.getGroundHeight(x, z);
    rig.root.position.set(x, y, z);
    this.scene.add(rig.root);
    const maxHp = role === 'rival' ? 85 : role === 'police' ? 95 : 45;
    const npc: NpcEntity = {
      id: this.entityCounter++,
      role,
      rig,
      x,
      y,
      z,
      yaw: Math.random() * Math.PI * 2,
      hp: maxHp,
      maxHp,
      speed: role === 'civilian' ? 2.4 : 4.2,
      alive: true,
      panicTimer: 0,
      shootCooldown: 0.9 + Math.random() * 1.1,
      patrolTargetX: x + (Math.random() - 0.5) * 26,
      patrolTargetZ: z + (Math.random() - 0.5) * 26,
      recoil: 0,
      missionTag,
      respawnTimer: 0,
      knockVx: 0,
      knockVz: 0,
      velY: 0,
      staggerTimer: 0,
      tumbleTimer: 0,
      hitCooldown: 0,
      lastImpactVx: 0,
      lastImpactVy: 3.4,
      lastImpactVz: 0,
      lastImpactSpin: 0,
      corpseAge: 0,
      spawnX: x,
      spawnZ: z,
      variant
    };
    this.npcs.push(npc);
    return npc;
  }

  public setScreen(screen: GameScreen): void {
    this.screen = screen;
    if (screen === 'playing') {
      this.sound.unlock();
      this.sound.playClick();
    }
  }

  public toggleCameraMode(): CameraMode {
    this.cameraMode = this.cameraMode === 'live' ? 'drone' : 'live';
    this.sound.playClick();
    this.haptic(25);
    this.showToast(
      this.cameraMode === 'live' ? 'CAMERA: LIVE 3RD-PERSON' : 'CAMERA: DRONE OVERHEAD',
      'info'
    );
    return this.cameraMode;
  }

  public updateSettings(settings: GameSettings): void {
    this.settings = settings;
    this.sound.updateSettings(settings);
    this.renderer.shadowMap.enabled = settings.dynamicShadows === 'soft';
    this.camera.far = Math.max(1250, settings.drawDistance + 650);
    this.camera.updateProjectionMatrix();
    if (this.scene.fog instanceof THREE.Fog) {
      this.scene.fog.far = settings.drawDistance;
    }
    this.resize();
  }

  public getSave(): SaveProgress {
    return this.save;
  }

  public updateInput(partial: Partial<InputState>): void {
    Object.assign(this.input, partial);
  }

  public requestRide(): void {
    this.input.rideRequested = true;
  }

  public requestJump(): void {
    this.input.jumpRequested = true;
  }

  public requestWeaponSwitch(): void {
    this.input.weaponSwitchRequested = true;
  }

  public addCameraDrag(dx: number, dy: number): void {
    const sens = this.settings.cameraSensitivity * 0.006;
    this.input.cameraDeltaYaw -= dx * sens;
    this.input.cameraDeltaPitch = THREE.MathUtils.clamp(
      this.input.cameraDeltaPitch + dy * sens,
      -0.8,
      0.8
    );
  }

  public startFreeRoam(): void {
    this.activeMission = null;
    this.nav3d.hide();
    this.contrabandCrate.visible = false;
    this.statusBanner = null;
    this.clearMissionEntities();
    this.refreshBarrierVisibility();
    this.screen = 'playing';
    this.sound.unlock();
    this.showToast('BORHANUDDIN FREE ROAM — PRESS RIDE NEAR VEHICLES', 'info');
  }

  public startMission(missionId: number): void {
    const def = this.map.missions.find((m) => m.id === missionId);
    if (!def) return;
    this.sound.unlock();
    this.clearMissionEntities();
    this.statusBanner = null;
    this.missionStartTime = this.elapsed;
    this.screen = 'playing';

    if (this.playerVehicle) {
      this.playerVehicle.occupiedByPlayer = false;
      this.playerVehicle = null;
    }
    this.playerDead = false;
    this.playerHp = this.playerMaxHp;
    this.playerArmor = 85;
    this.playerX = def.startX;
    this.playerZ = def.startZ;
    this.playerYaw = def.startYaw;
    this.camYaw = def.startYaw;
    this.playerY = this.world.getGroundHeight(this.playerX, this.playerZ);

    if (def.startVehicle) {
      const v = this.spawnVehicle(def.startVehicle, def.startX, def.startZ, def.startYaw, {
        color: missionId === 1 ? '#f59e0b' : missionId === 4 ? '#ef4444' : '#38bdf8'
      });
      this.enterVehicle(v);
    }

    this.wantedHeat = missionId === 2 ? 3 : 0;
    this.wantedEvadeTimer = 0;

    if (missionId === 1) {
      // Multi-stage checkpoint delivery: Deula Bridge -> Dorun Bazar
      this.activeMission = {
        id: 1,
        title: def.title,
        subtitle: def.subtitle,
        objectiveText: 'Cross Deula Talukder Hat Bridge',
        timerRemaining: def.timerSeconds ?? 80,
        timerTotal: def.timerSeconds ?? 80,
        progressCurrent: 0,
        progressTarget: 2,
        stepIndex: 1,
        stepTotal: 2,
        distanceMeters: 0,
        waypointRole: 'gold',
        targetX: -40,
        targetZ: 44,
        targetLabel: 'DEULA BRIDGE',
        phase: 0
      };
    } else if (missionId === 2) {
      this.spawnPoliceChaser(-225, -180);
      this.spawnPoliceChaser(-225, -70);
      this.activeMission = {
        id: 2,
        title: def.title,
        subtitle: def.subtitle,
        objectiveText: 'Escape to Gangapur Ghat safe zone',
        timerRemaining: def.timerSeconds ?? 95,
        timerTotal: def.timerSeconds ?? 95,
        progressCurrent: 0,
        progressTarget: 1,
        stepIndex: 1,
        stepTotal: 1,
        distanceMeters: 0,
        waypointRole: 'green',
        targetX: -242,
        targetZ: 18,
        targetLabel: 'GANGAPUR GHAT',
        phase: 0
      };
    } else if (missionId === 3) {
      this.spawnNpc('rival', 30, -210, 0, 3);
      this.spawnNpc('rival', 52, -212, 1, 3);
      this.spawnNpc('rival', 68, -206, 2, 3);
      this.spawnNpc('rival', 46, -238, 3, 3);
      this.contrabandCrate.position.set(62, 0.8, -230);
      this.contrabandCrate.visible = true;
      this.activeMission = {
        id: 3,
        title: def.title,
        subtitle: def.subtitle,
        objectiveText: 'Eliminate Power Plant guards (0/4)',
        timerRemaining: null,
        timerTotal: null,
        progressCurrent: 0,
        progressTarget: 4,
        stepIndex: 1,
        stepTotal: 2,
        distanceMeters: 0,
        waypointRole: 'red',
        targetX: 52,
        targetZ: -214,
        targetLabel: 'POWER PLANT YARD',
        phase: 0
      };
    } else if (missionId === 4) {
      this.spawnVehicle('pickup', -40, -125, 0, { color: '#991b1b', isConvoy: true });
      this.spawnVehicle('pickup', -40, -108, 0, { color: '#7f1d1d', isConvoy: true });
      this.activeMission = {
        id: 4,
        title: def.title,
        subtitle: def.subtitle,
        objectiveText: 'Destroy rival convoy trucks (0/2)',
        timerRemaining: def.timerSeconds ?? 120,
        timerTotal: def.timerSeconds ?? 120,
        progressCurrent: 0,
        progressTarget: 2,
        stepIndex: 1,
        stepTotal: 1,
        distanceMeters: 0,
        waypointRole: 'red',
        targetX: -40,
        targetZ: -115,
        targetLabel: 'CONVOY',
        phase: 0
      };
    } else if (missionId === 5) {
      this.spawnNpc('rival', 226, 4, 0, 5);
      this.spawnNpc('rival', 238, 18, 1, 5);
      this.spawnNpc('rival', 228, 34, 2, 5);
      this.spawnNpc('rival', 240, -8, 3, 5);
      this.spawnNpc('rival', 244, 28, 4, 5);
      this.activeMission = {
        id: 5,
        title: def.title,
        subtitle: def.subtitle,
        objectiveText: 'Eliminate Mirzakalu Syndicate (0/5)',
        timerRemaining: null,
        timerTotal: null,
        progressCurrent: 0,
        progressTarget: 5,
        stepIndex: 1,
        stepTotal: 2,
        distanceMeters: 0,
        waypointRole: 'red',
        targetX: 235,
        targetZ: 18,
        targetLabel: 'MIRZAKALU PORT',
        phase: 0
      };
    }

    this.refreshBarrierVisibility();
    this.showToast(`MISSION ${missionId}: ${def.title.toUpperCase()}`, 'mission');
  }

  public restartActiveMission(): void {
    if (this.activeMission) {
      this.startMission(this.activeMission.id);
    } else {
      this.respawnPlayer();
    }
  }

  public respawnPlayer(): void {
    this.playerDead = false;
    this.playerHp = this.playerMaxHp;
    this.playerArmor = this.respawnTarget === 'thana' ? 40 : 60;
    this.wantedHeat = 0;
    this.wantedEvadeTimer = 0;
    this.bustedTimer = 0;
    this.statusBanner = null;
    if (this.playerVehicle) {
      this.playerVehicle.occupiedByPlayer = false;
      this.playerVehicle = null;
    }
    const target = this.respawnTarget === 'thana' ? this.thanaSpawn : this.hospitalSpawn;
    this.playerX = target.x;
    this.playerZ = target.z;
    this.playerY = this.world.getGroundHeight(this.playerX, this.playerZ);
    this.playerYaw = target.yaw;
    this.camYaw = this.playerYaw;
    this.playerKnockVx = 0;
    this.playerKnockVz = 0;
    this.playerTumbleTimer = 0;
    this.playerStaggerTimer = 0;
    this.playerRig.root.visible = true;
    this.playerRig.resetRagdoll();
    this.showToast(
      this.respawnTarget === 'thana'
        ? 'RELEASED FROM BORHANUDDIN THANA'
        : 'DISCHARGED FROM BORHANUDDIN HOSPITAL',
      'info'
    );
    this.respawnTarget = 'hospital';
  }

  private clearMissionEntities(): void {
    this.contrabandCrate.visible = false;
    this.npcs = this.npcs.filter((n) => {
      if (n.missionTag) {
        this.scene.remove(n.rig.root);
        return false;
      }
      return true;
    });
    this.vehicles = this.vehicles.filter((v) => {
      if (v.isConvoy) {
        this.scene.remove(v.rig.root);
        return false;
      }
      return true;
    });
  }

  private resize(): void {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25) * this.settings.resolutionScale;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  private showToast(msg: string, type: HudSnapshot['toastType']): void {
    this.toastMessage = msg;
    this.toastType = type;
    this.toastTimer = 3.1;
  }

  private haptic(ms: number): void {
    if (!this.settings.vibrationHaptics) return;
    try {
      if (window.AndroidBridge?.vibrate) {
        window.AndroidBridge.vibrate(ms);
      } else if (navigator.vibrate) {
        navigator.vibrate(ms);
      }
    } catch {
      // ignore
    }
  }

  private raiseWanted(amount: number): void {
    const prevStars = Math.floor(this.wantedHeat);
    this.wantedHeat = Math.min(5, this.wantedHeat + amount);
    this.wantedEvadeTimer = 14 + this.wantedHeat * 3.5;
    if (Math.floor(this.wantedHeat) > prevStars) {
      this.sound.playWantedUp();
      this.haptic(60);
      this.showToast(`WANTED LEVEL: ${Math.floor(this.wantedHeat)} STAR`, 'warn');
    }
  }

  private spawnPoliceChaser(x: number, z: number): void {
    const v = this.spawnVehicle('police', x, z, 0, { isPolice: true });
    v.sirenActive = true;
    this.spawnNpc('police', x + 2.5, z, 0);
  }

  private enterVehicle(v: VehicleEntity): void {
    if (v.destroyed) return;
    this.playerVehicle = v;
    v.occupiedByPlayer = true;
    this.playerX = v.x;
    this.playerZ = v.z;
    this.playerY = v.y;
    this.playerYaw = v.yaw;
    this.playerRig.root.visible = v.type === 'bike' || v.type === 'boat' || v.type === 'cng';
    this.haptic(35);
    this.sound.playClick();
    if (v.isPolice) {
      this.raiseWanted(1.1);
    }
  }

  private exitVehicle(): void {
    if (!this.playerVehicle) return;
    const v = this.playerVehicle;
    v.occupiedByPlayer = false;
    const stats = VEHICLE_STATS[v.type];
    // Step out onto safe side (if boat, try shore direction toward land)
    let exitX = v.x + Math.cos(v.yaw) * (stats.halfWidth + 1.6);
    let exitZ = v.z - Math.sin(v.yaw) * (stats.halfWidth + 1.6);
    if (stats.isWater) {
      exitX = v.x < 0 ? Math.max(v.x, this.map.water.tetuliaMaxX + 4) : Math.min(v.x, this.map.water.meghnaMinX - 4);
      exitZ = v.z;
    } else {
      const safe = this.resolveStaticCollisions(exitX, exitZ, 0.72);
      exitX = safe.x;
      exitZ = safe.z;
      if (this.world.isWaterAt(exitX, exitZ)) {
        const altX = v.x - Math.cos(v.yaw) * (stats.halfWidth + 1.6);
        const altZ = v.z + Math.sin(v.yaw) * (stats.halfWidth + 1.6);
        if (!this.world.isWaterAt(altX, altZ)) {
          exitX = altX;
          exitZ = altZ;
        }
      }
    }
    this.playerX = exitX;
    this.playerZ = exitZ;
    this.playerY = this.world.getGroundHeight(exitX, exitZ);
    this.playerKnockVx = 0;
    this.playerKnockVz = 0;
    this.playerStaggerTimer = 0;
    this.playerTumbleTimer = 0;
    this.playerRig.root.visible = true;
    this.playerVehicle = null;
    this.haptic(25);
    this.sound.playClick();
  }

  private findNearestEnterableVehicle(): VehicleEntity | null {
    let best: VehicleEntity | null = null;
    let bestDist = 6.2;
    for (const v of this.vehicles) {
      if (v.destroyed || v.occupiedByPlayer) continue;
      const d = Math.hypot(v.x - this.playerX, v.z - this.playerZ);
      const maxD = v.type === 'boat' ? 11.5 : 6.2;
      if (d < maxD && d < bestDist + (v.type === 'boat' ? 5.5 : 0)) {
        best = v;
        bestDist = d;
      }
    }
    return best;
  }

  private findAutoAimTarget(): { x: number; y: number; z: number; role: CharacterRole | 'convoy'; hpRatio: number; npc?: NpcEntity; vehicle?: VehicleEntity } | null {
    const weapon = WEAPON_LIST[this.currentWeaponIdx];
    const maxR = Math.max(22, weapon.range + 6);
    let bestDist = maxR;
    let best: ReturnType<RiverSyndicateEngine['findAutoAimTarget']> = null;

    for (const n of this.npcs) {
      if (!n.alive || n.role === 'civilian') continue;
      if (n.role === 'police' && this.wantedHeat < 0.8 && !this.input.firing) continue;
      const d = Math.hypot(n.x - this.playerX, n.z - this.playerZ);
      if (d < bestDist) {
        bestDist = d;
        best = { x: n.x, y: n.y + 1.25, z: n.z, role: n.role, hpRatio: n.hp / n.maxHp, npc: n };
      }
    }

    for (const v of this.vehicles) {
      if (!v.isConvoy || v.destroyed) continue;
      const d = Math.hypot(v.x - this.playerX, v.z - this.playerZ);
      if (d < bestDist + 16) {
        bestDist = d;
        best = { x: v.x, y: v.y + 1.2, z: v.z, role: 'convoy', hpRatio: v.hp / v.maxHp, vehicle: v };
      }
    }

    return best;
  }

  private fireWeapon(): void {
    const weapon = WEAPON_LIST[this.currentWeaponIdx];
    if (this.fireCooldown > 0) return;

    const currentAmmo = this.ammoMap[weapon.id];
    if (currentAmmo === 0) {
      this.showToast(`${weapon.name.toUpperCase()} EMPTY — SWITCHING`, 'warn');
      this.currentWeaponIdx = 1; // fallback to pistol
      return;
    }

    if (currentAmmo > 0) {
      this.ammoMap[weapon.id] = currentAmmo - 1;
    }

    this.fireCooldown = 1 / weapon.fireRate;
    this.playerRecoil = 1.0;
    this.shakeAmount = Math.min(0.45, this.shakeAmount + (weapon.id === 'shotgun' ? 0.28 : 0.1));
    this.sound.playWeapon(weapon.id);
    this.haptic(weapon.id === 'shotgun' ? 55 : 22);

    // Panic nearby civilians
    for (const n of this.npcs) {
      if (n.alive && n.role === 'civilian' && Math.hypot(n.x - this.playerX, n.z - this.playerZ) < 38) {
        n.panicTimer = 6.5;
      }
    }

    const aimTarget = this.settings.autoAim ? this.findAutoAimTarget() : null;
    let aimYaw = this.playerYaw;
    if (aimTarget) {
      aimYaw = Math.atan2(aimTarget.x - this.playerX, aimTarget.z - this.playerZ);
      if (!this.playerVehicle) this.playerYaw = aimYaw;
    }

    const origin = new THREE.Vector3(this.playerX, this.playerY + 1.32, this.playerZ);

    if (weapon.id === 'grenade') {
      const gMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 8, 8),
        new THREE.MeshStandardMaterial({ color: '#15803d' })
      );
      gMesh.position.copy(origin);
      this.scene.add(gMesh);
      this.grenades.push({
        mesh: gMesh,
        x: origin.x,
        y: origin.y,
        z: origin.z,
        vx: Math.sin(aimYaw) * 20,
        vy: 8.5,
        vz: Math.cos(aimYaw) * 20,
        fuse: 1.55
      });
      return;
    }

    // Ray/angle hit detection for gun pellets & fist
    for (let p = 0; p < weapon.pellets; p++) {
      const spreadYaw = aimYaw + (Math.random() - 0.5) * weapon.spread;
      const dirX = Math.sin(spreadYaw);
      const dirZ = Math.cos(spreadYaw);
      let endX = origin.x + dirX * weapon.range;
      let endZ = origin.z + dirZ * weapon.range;
      let bestDist = weapon.range;
      let hitNpc: NpcEntity | null = null;
      let hitVehicle: VehicleEntity | null = null;

      let hitCorpse: NpcEntity | null = null;
      for (const n of this.npcs) {
        const dx = n.x - origin.x;
        const dz = n.z - origin.z;
        const proj = dx * dirX + dz * dirZ;
        if (proj < 0 || proj > bestDist) continue;
        const perp = Math.abs(dx * -dirZ + dz * dirX);
        if (perp < 1.15) {
          if (n.alive) {
            bestDist = proj;
            hitNpc = n;
            hitCorpse = null;
            hitVehicle = null;
          } else if (n.rig.isRagdollActive() && perp < 0.95) {
            hitCorpse = n;
          }
        }
      }

      for (const v of this.vehicles) {
        if (v.occupiedByPlayer || v.destroyed) continue;
        // Oriented bounding box (OBB) slab raycast in vehicle local XZ space
        const stats = VEHICLE_STATS[v.type];
        const sinY = Math.sin(v.yaw);
        const cosY = Math.cos(v.yaw);
        const rx = origin.x - v.x;
        const rz = origin.z - v.z;
        // Local coordinates: +Z forward along vehicle yaw, +X right
        const localOX = rx * cosY - rz * sinY;
        const localOZ = rx * sinY + rz * cosY;
        const localDX = dirX * cosY - dirZ * sinY;
        const localDZ = dirX * sinY + dirZ * cosY;
        const hx = stats.halfWidth + 0.18;
        const hz = stats.halfLength + 0.22;

        let tMin = 0;
        let tMax = bestDist;
        let hit = true;
        if (Math.abs(localDX) < 1e-5) {
          if (localOX < -hx || localOX > hx) hit = false;
        } else {
          let t1 = (-hx - localOX) / localDX;
          let t2 = (hx - localOX) / localDX;
          if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
          tMin = Math.max(tMin, t1);
          tMax = Math.min(tMax, t2);
          if (tMin > tMax) hit = false;
        }
        if (hit) {
          if (Math.abs(localDZ) < 1e-5) {
            if (localOZ < -hz || localOZ > hz) hit = false;
          } else {
            let t1 = (-hz - localOZ) / localDZ;
            let t2 = (hz - localOZ) / localDZ;
            if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
            tMin = Math.max(tMin, t1);
            tMax = Math.min(tMax, t2);
            if (tMin > tMax) hit = false;
          }
        }
        if (hit && tMin >= 0 && tMin < bestDist) {
          bestDist = tMin;
          hitVehicle = v;
          hitNpc = null;
          hitCorpse = null;
        }
      }

      endX = origin.x + dirX * bestDist;
      endZ = origin.z + dirZ * bestDist;

      if (weapon.id !== 'fist') {
        this.spawnTracer(origin, new THREE.Vector3(endX, origin.y - 0.12, endZ), weapon.color);
      }

      if (hitNpc) {
        const kickSpd = weapon.id === 'shotgun' ? 8.5 : weapon.id === 'fist' ? 4.2 : 5.4;
        this.damageNpc(hitNpc, weapon.damage, dirX * kickSpd, 3.6, dirZ * kickSpd);
        this.spawnBurst(hitNpc.x, hitNpc.y + 1.1, hitNpc.z, '#ef4444', 5);
      } else if (hitVehicle) {
        const hitY = Math.max(hitVehicle.y + 0.55, origin.y - 0.15);
        this.damageVehicle(hitVehicle, weapon.damage, true);
        hitVehicle.rig.applyImpactJolt(
          (Math.random() - 0.5) * 0.08,
          (dirX * Math.cos(hitVehicle.yaw) - dirZ * Math.sin(hitVehicle.yaw)) * 0.075
        );
        // Bright metallic spark burst + metallic ricochet SFX
        this.spawnBurst(endX, hitY, endZ, '#fde047', 6);
        this.spawnBurst(endX, hitY, endZ, '#fb923c', 3);
        if (weapon.id !== 'fist') {
          this.sound.playBulletMetalHit();
        }
        // Panic civilian/police drivers when shot (accelerate away before ignition)
        if (!hitVehicle.destroyed && hitVehicle.isTraffic && !hitVehicle.burning) {
          hitVehicle.cruiseSpeed = Math.max(hitVehicle.cruiseSpeed, 15.5);
        }
      } else if (hitCorpse && weapon.id !== 'fist') {
        // Elastic ragdoll wobble/jiggle when shooting a fallen body
        hitCorpse.rig.impulseRagdoll(dirX * 4.2, 2.5, dirZ * 4.2, (Math.random() - 0.5) * 4.5);
        this.spawnBurst(hitCorpse.x, hitCorpse.y + 0.35, hitCorpse.z, '#ef4444', 3);
      }
    }
  }

  private damageNpc(
    npc: NpcEntity,
    amount: number,
    impactVx?: number,
    impactVy?: number,
    impactVz?: number,
    impactSpin?: number
  ): void {
    if (!npc.alive) return;
    npc.hp -= amount;
    if (impactVx !== undefined) npc.lastImpactVx = impactVx;
    if (impactVy !== undefined) npc.lastImpactVy = impactVy;
    if (impactVz !== undefined) npc.lastImpactVz = impactVz;
    if (impactSpin !== undefined) npc.lastImpactSpin = impactSpin;

    if (npc.role === 'police') this.raiseWanted(0.85);
    else if (npc.role === 'civilian') this.raiseWanted(0.5);

    if (npc.hp <= 0) {
      npc.alive = false;
      npc.hp = 0;
      npc.corpseAge = 0;
      npc.respawnTimer = 18;
      this.save.totalTakedowns++;
      this.spawnBurst(npc.x, npc.y + 1.0, npc.z, '#ef4444', 10);

      // Trigger real-time elastic ragdoll tumble & bounce!
      const ivx = npc.lastImpactVx + npc.knockVx * 0.55;
      const ivy = Math.max(3.2, npc.lastImpactVy + Math.max(0, npc.velY * 0.5));
      const ivz = npc.lastImpactVz + npc.knockVz * 0.55;
      npc.rig.triggerRagdoll(ivx, ivy, ivz, npc.lastImpactSpin || (Math.random() - 0.5) * 7.5);

      // CLASSIC GANGSTAR RULE: NEVER auto-add cash on kill!
      // Spawn glowing 3D ground loot drops players must physically walk over.
      const gy = this.world.getGroundHeight(npc.x, npc.z);
      if (npc.role === 'rival') {
        const cashVal = 250 + Math.floor(Math.random() * 5) * 50; // ৳ 250 - ৳ 450
        this.lootSystem.spawnLoot({
          kind: 'cash',
          x: npc.x + (Math.random() - 0.5) * 1.1,
          y: gy,
          z: npc.z + (Math.random() - 0.5) * 1.1,
          cashAmount: cashVal
        });
        const dropRoll = Math.random();
        if (dropRoll < 0.45) {
          const wPool: WeaponId[] = ['smg', 'shotgun', 'ar'];
          const wid = wPool[Math.floor(Math.random() * wPool.length)];
          this.lootSystem.spawnLoot({
            kind: 'weapon',
            x: npc.x + (Math.random() - 0.5) * 2.2,
            y: gy,
            z: npc.z + (Math.random() - 0.5) * 2.2,
            weaponId: wid,
            ammoAmount: wid === 'shotgun' ? 12 : 45
          });
        } else if (dropRoll < 0.65) {
          this.lootSystem.spawnLoot({
            kind: 'medkit',
            x: npc.x + (Math.random() - 0.5) * 2.0,
            y: gy,
            z: npc.z + (Math.random() - 0.5) * 2.0,
            healAmount: 35
          });
        }
      } else if (npc.role === 'police') {
        // Police drop ammo/weapon pickups only (zero cash!) + raise wanted level
        this.raiseWanted(1.0);
        const wPool: WeaponId[] = ['smg', 'shotgun', 'pistol'];
        const wid = wPool[Math.floor(Math.random() * wPool.length)];
        this.lootSystem.spawnLoot({
          kind: 'weapon',
          x: npc.x + (Math.random() - 0.5) * 1.2,
          y: gy,
          z: npc.z + (Math.random() - 0.5) * 1.2,
          weaponId: wid,
          ammoAmount: wid === 'shotgun' ? 10 : wid === 'pistol' ? 30 : 40
        });
      } else {
        this.raiseWanted(0.95);
        const cashVal = 100 + Math.floor(Math.random() * 4) * 50; // ৳ 100 - ৳ 250
        this.lootSystem.spawnLoot({
          kind: 'cash',
          x: npc.x + (Math.random() - 0.5) * 1.0,
          y: gy,
          z: npc.z + (Math.random() - 0.5) * 1.0,
          cashAmount: cashVal
        });
        if (Math.random() < 0.16) {
          this.lootSystem.spawnLoot({
            kind: 'medkit',
            x: npc.x + (Math.random() - 0.5) * 1.8,
            y: gy,
            z: npc.z + (Math.random() - 0.5) * 1.8,
            healAmount: 25
          });
        }
      }
      persistSave(this.save);
    }
  }

  private damageVehicle(v: VehicleEntity, amount: number, fromGunshot = false): void {
    if (v.destroyed) return;
    v.hp -= amount;
    if (v.isPolice) {
      this.raiseWanted(fromGunshot ? 0.55 : 0.45);
    } else if (fromGunshot && !v.isConvoy) {
      this.raiseWanted(0.25);
    }
    if (v.hp / v.maxHp < 0.15 && v.hp > 0 && !v.burning) {
      v.burning = true;
      v.crackleTimer = 0.05;
      this.sound.playFireCrackle();
    }
    if (v.hp <= 0) {
      v.hp = 0;
      v.burning = false;
      v.destroyed = true;
      v.wreckTimer = 25;
      v.isTraffic = false;
      this.triggerExplosion(v.x, v.y + 1.0, v.z, 11.5);
      if (v.isConvoy) {
        this.addCash(1200);
        this.showToast('CONVOY TRUCK DESTROYED! +৳1,200', 'cash');
      }
      if (v.occupiedByPlayer) {
        this.exitVehicle();
        this.damagePlayer(45, 'Vehicle Explosion');
      }
    }
  }

  private damagePlayer(amount: number, cause?: string): void {
    if (this.playerDead || this.screen !== 'playing') return;
    this.damageFlash = Math.min(1, this.damageFlash + Math.max(0.35, Math.min(0.95, amount / 45)));
    this.haptic(Math.min(160, Math.round(40 + amount * 1.6)));
    if (this.playerArmor > 0) {
      const absorbed = Math.min(this.playerArmor, amount * 0.7);
      this.playerArmor -= absorbed;
      this.playerHp -= amount - absorbed;
    } else {
      this.playerHp -= amount;
    }
    if (this.playerHp <= 0) {
      this.playerHp = 0;
      this.playerDead = true;
      this.respawnTarget = 'hospital';
      this.playerRig.triggerRagdoll(this.playerKnockVx * 0.6, 4.8, this.playerKnockVz * 0.6, 4.2);
      const hospitalFee = Math.min(this.save.cash, 400);
      if (hospitalFee > 0) {
        this.save.cash -= hospitalFee;
        persistSave(this.save);
      }
      this.statusBanner = {
        kind: 'wasted',
        title: 'WASTED',
        subtitle:
          hospitalFee > 0
            ? `${cause ? cause + ' • ' : ''}Hospital Fee: -৳${hospitalFee.toLocaleString()}`
            : `${cause ? cause + ' • ' : ''}Borhanuddin Hospital`
      };
      this.statusBannerTimer = 3.2;
      this.sound.playExplosion();
    }
  }

  private triggerBusted(): void {
    if (this.playerDead || this.screen !== 'playing') return;
    this.playerDead = true;
    this.bustedTimer = 0;
    this.respawnTarget = 'thana';
    const fine = Math.min(this.save.cash, 500);
    if (fine > 0) {
      this.save.cash -= fine;
      persistSave(this.save);
    }
    // Classic Gangstar rule: police confiscate non-pistol ammo on arrest
    this.ammoMap.smg = Math.floor(this.ammoMap.smg * 0.25);
    this.ammoMap.shotgun = 0;
    this.ammoMap.ar = 0;
    this.ammoMap.grenade = 0;
    this.currentWeaponIdx = 1; // Pistol fallback
    this.wantedHeat = 0;
    this.wantedEvadeTimer = 0;
    this.statusBanner = {
      kind: 'busted',
      title: 'BUSTED',
      subtitle:
        fine > 0
          ? `Borhanuddin Thana • Fine: -৳${fine.toLocaleString()} • Ammo Confiscated`
          : 'Borhanuddin Thana • Weapons Confiscated'
    };
    this.statusBannerTimer = 3.2;
    this.sound.playBusted();
    this.haptic(160);
  }

  private triggerExplosion(x: number, y: number, z: number, radius: number): void {
    this.sound.playExplosion();
    this.shakeAmount = 0.95;
    this.haptic(180);
    this.spawnBurst(x, y, z, '#f97316', 24);
    this.spawnBurst(x, y + 0.6, z, '#facc15', 16);
    this.spawnBurst(x, y + 1.2, z, '#1f2937', 14);

    // 3D expanding fireball core
    const fb = new THREE.Mesh(
      new THREE.SphereGeometry(1.0, 12, 10),
      new THREE.MeshBasicMaterial({ color: '#ff8811', transparent: true, opacity: 0.92, depthWrite: false })
    );
    fb.position.set(x, y + 0.4, z);
    this.scene.add(fb);
    this.fireballs.push({ mesh: fb, life: 0.58, maxLife: 0.58, maxScale: radius * 0.52 });

    // Expanding ground shockwave ring
    const sw = new THREE.Mesh(
      new THREE.RingGeometry(0.65, 1.0, 28),
      new THREE.MeshBasicMaterial({
        color: '#fde047',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
        depthWrite: false
      })
    );
    sw.rotation.x = -Math.PI * 0.5;
    sw.position.set(x, Math.max(0.18, y - 0.72), z);
    this.scene.add(sw);
    this.shockwaves.push({ mesh: sw, life: 0.52, maxLife: 0.52, maxScale: radius * 1.15 });

    for (const n of this.npcs) {
      const dx = n.x - x;
      const dz = n.z - z;
      const d = Math.hypot(dx, dz);
      if (d < radius) {
        const falloff = 1 - d / radius;
        const nx = dx / (d || 1);
        const nz = dz / (d || 1);
        const launch = 11 + falloff * 13;
        if (n.alive) {
          this.damageNpc(n, 140 * falloff, nx * launch, 6.2 + falloff * 5.2, nz * launch, (Math.random() - 0.5) * 14);
        } else if (n.rig.isRagdollActive()) {
          n.rig.impulseRagdoll(nx * launch * 0.9, 5.5 + falloff * 4.5, nz * launch * 0.9, (Math.random() - 0.5) * 12);
        }
      }
    }
    for (const v of this.vehicles) {
      if (v.destroyed) continue;
      const d = Math.hypot(v.x - x, v.z - z);
      if (d > 0.2 && d < radius) {
        this.damageVehicle(v, 110 * (1 - d / radius));
      }
    }
    const pd = Math.hypot(this.playerX - x, this.playerZ - z);
    if (pd < radius * 0.85) {
      this.damagePlayer(55 * (1 - pd / radius), 'Explosion');
    }
  }

  private spawnTracer(start: THREE.Vector3, end: THREE.Vector3, color: string): void {
    const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9 });
    const line = new THREE.Line(geo, mat);
    this.scene.add(line);
    this.tracers.push({ line, life: 0.08 });
  }

  private spawnBurst(x: number, y: number, z: number, color: string, count: number): void {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 });
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.position.set(x, y, z);
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 8.5;
      this.scene.add(mesh);
      this.particles.push({
        mesh,
        vx: Math.cos(ang) * spd,
        vy: 2.5 + Math.random() * 7.5,
        vz: Math.sin(ang) * spd,
        life: 0.45 + Math.random() * 0.4,
        maxLife: 0.85,
        scaleRate: 1.5
      });
    }
  }

  private addCash(amount: number): void {
    this.save.cash += amount;
    persistSave(this.save);
  }

  private resolveStaticCollisions(x: number, z: number, radius: number): { x: number; z: number } {
    let rx = x;
    let rz = z;
    const resolveBox = (minX: number, maxX: number, minZ: number, maxZ: number) => {
      const cx = Math.max(minX, Math.min(rx, maxX));
      const cz = Math.max(minZ, Math.min(rz, maxZ));
      const dx = rx - cx;
      const dz = rz - cz;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq);
        if (dist > 0.001) {
          const push = radius - dist;
          rx += (dx / dist) * push;
          rz += (dz / dist) * push;
        } else {
          const leftPen = Math.abs(rx - minX);
          const rightPen = Math.abs(maxX - rx);
          const topPen = Math.abs(rz - minZ);
          const botPen = Math.abs(maxZ - rz);
          const m = Math.min(leftPen, rightPen, topPen, botPen);
          if (m === leftPen) rx = minX - radius;
          else if (m === rightPen) rx = maxX + radius;
          else if (m === topPen) rz = minZ - radius;
          else rz = maxZ + radius;
        }
      }
    };
    for (const c of this.world.colliders) {
      resolveBox(c.minX, c.maxX, c.minZ, c.maxZ);
    }
    for (const ec of this.extraColliders) {
      resolveBox(ec.minX, ec.maxX, ec.minZ, ec.maxZ);
    }
    for (const ub of this.unionBarriers) {
      if (!this.isBarrierBlocking(ub)) continue;
      resolveBox(ub.minX, ub.maxX, ub.minZ, ub.maxZ);
    }
    const bound = this.map.worldHalfSize - 12;
    rx = THREE.MathUtils.clamp(rx, -bound, bound);
    rz = THREE.MathUtils.clamp(rz, -bound, bound);
    return { x: rx, z: rz };
  }

  private getCurrentLocation(): { name: string; type: string } {
    let bestName = 'Borhanuddin Upazila';
    let bestType = 'Region';
    let bestDist = Infinity;
    for (const z of this.map.zones) {
      const d = Math.hypot(this.playerX - z.x, this.playerZ - z.z);
      if (d < z.radius && d < bestDist) {
        bestDist = d;
        bestName = z.name;
        bestType = z.type;
      }
    }
    if (this.playerX < this.map.water.tetuliaMaxX) {
      return { name: 'Tetulia River', type: 'Waterway' };
    }
    if (this.playerX > this.map.water.meghnaMinX) {
      return { name: 'Meghna River', type: 'Waterway' };
    }
    if (this.world.isOnBridge(this.playerX, this.playerZ)) {
      const br = this.map.bridges.find((b) => Math.abs(this.playerX - b.x) < 16);
      if (br) return { name: br.name, type: 'Bridge' };
    }
    return { name: bestName, type: bestType };
  }

  private loop = (now: number): void => {
    this.rafId = requestAnimationFrame(this.loop);
    if (!this.world) return;
    const rawDt = (now - this.lastTime) / 1000;
    this.lastTime = now;
    const dt = Math.min(rawDt, 0.05);
    this.elapsed += dt;

    // FPS tracking
    this.fpsFrames++;
    this.fpsAccum += rawDt;
    if (this.fpsAccum >= 0.5) {
      this.currentFps = Math.round(this.fpsFrames / this.fpsAccum);
      this.fpsFrames = 0;
      this.fpsAccum = 0;
    }

    try {
      const focusX = this.screen === 'playing' ? this.playerX : -20;
      const focusZ = this.screen === 'playing' ? this.playerZ : -30;
      const env = this.world.update(
        dt,
        this.elapsed,
        this.settings.timeOfDay,
        this.settings.weather,
        this.settings.dynamicShadows,
        focusX,
        focusZ
      );
      if (env.lightningFlash) {
        this.sound.playThunder();
      }

      const showLights = env.isNight || env.timeLabel === 'SUNSET';
      if (this.screen === 'playing') {
        this.stepSimulation(dt, showLights);
      } else if (this.screen === 'splash' || this.screen === 'menu') {
        // Live cinematic drone showcase over Borhanuddin
        const orbitA = this.elapsed * 0.14;
        const ox = -18 + Math.sin(orbitA) * 95;
        const oz = -45 + Math.cos(orbitA) * 95;
        this.camera.position.set(ox, 48 + Math.sin(this.elapsed * 0.35) * 6, oz);
        this.camera.lookAt(-12, 4, -55);
        // Animate ambient traffic gently on menu
        for (const v of this.vehicles) {
          v.rig.updateVisuals(dt, this.elapsed, 6, 0, v.hp / v.maxHp, showLights, v.isPolice);
        }
      }

      this.renderer.render(this.scene, this.camera);
      if (!this.firstFrameFired) {
        this.firstFrameFired = true;
        this.onFirstFrame?.();
      }

      // Emit HUD snapshot at ~20Hz
      this.hudEmitAccum += dt;
      if (this.hudEmitAccum >= 0.05) {
        this.hudEmitAccum = 0;
        this.emitHud(env.timeLabel, env.weatherLabel);
      }
    } catch (err) {
      const msg = err instanceof Error ? `${err.message}\n${err.stack ?? ''}` : String(err);
      this.reportRuntimeError('FRAME LOOP ERROR', msg);
      cancelAnimationFrame(this.rafId);
    }
  };

  private stepSimulation(dt: number, isNight: boolean): void {
    // Handle timers
    this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    this.playerRecoil = Math.max(0, this.playerRecoil - dt * 5.2);
    this.damageFlash = Math.max(0, this.damageFlash - dt * 2.2);
    this.shakeAmount = Math.max(0, this.shakeAmount - dt * 2.4);
    this.globalHornCooldown = Math.max(0, this.globalHornCooldown - dt);
    this.globalCrashCooldown = Math.max(0, this.globalCrashCooldown - dt);
    this.playerHitCooldown = Math.max(0, this.playerHitCooldown - dt);
    this.playerStaggerTimer = Math.max(0, this.playerStaggerTimer - dt);
    this.playerTumbleTimer = Math.max(0, this.playerTumbleTimer - dt);

    // Subtle impact hitstop freeze frame on heavy crashes / vehicle strikes
    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - dt);
      this.updateCamera(dt * 0.25);
      return;
    }

    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.toastMessage = null;
    }

    if (this.statusBannerTimer > 0) {
      this.statusBannerTimer -= dt;
      if (this.statusBannerTimer <= 0) {
        const kind = this.statusBanner?.kind;
        this.statusBanner = null;
        if (kind === 'wasted' || kind === 'busted') {
          this.respawnPlayer();
        }
      }
    }

    // Consume one-shot inputs
    if (this.input.weaponSwitchRequested) {
      this.input.weaponSwitchRequested = false;
      this.currentWeaponIdx = (this.currentWeaponIdx + 1) % WEAPON_LIST.length;
      this.sound.playClick();
      this.haptic(18);
      this.showToast(`WEAPON: ${WEAPON_LIST[this.currentWeaponIdx].name.toUpperCase()}`, 'info');
    }

    if (this.input.rideRequested) {
      this.input.rideRequested = false;
      if (this.playerVehicle) {
        this.exitVehicle();
      } else {
        const near = this.findNearestEnterableVehicle();
        if (near) {
          this.enterVehicle(near);
        } else {
          // Check garage respray & repair
          this.tryUseGarage();
        }
      }
    }

    // Camera drag orbit
    this.camYaw += this.input.cameraDeltaYaw;
    this.camPitch = THREE.MathUtils.clamp(this.camPitch + this.input.cameraDeltaPitch, 0.14, 0.72);
    this.input.cameraDeltaYaw = 0;
    this.input.cameraDeltaPitch = 0;

    // Update Player (on foot vs driving)
    let playerAnim: CharacterAnimState = 'idle';
    if (this.playerDead) {
      playerAnim = 'die';
    } else if (this.playerVehicle) {
      this.stepPlayerVehicle(dt);
      playerAnim = 'sit';
    } else {
      playerAnim = this.stepPlayerOnFoot(dt);
    }

    // Auto-check Talukder Hat Garage drive-in repair & respray
    if (this.playerVehicle && this.map.garages.length > 0) {
      const gr = this.map.garages[0];
      if (Math.hypot(this.playerX - gr.x, this.playerZ - gr.z) < 6.2 && (this.wantedHeat > 0 || this.playerVehicle.hp < this.playerVehicle.maxHp * 0.95)) {
        this.tryUseGarage();
      }
    }

    // Firing
    if (!this.playerDead && this.input.firing) {
      this.fireWeapon();
      if (!this.playerVehicle) playerAnim = 'aim';
    }

    // Update player rig transform & animation
    if (this.playerVehicle) {
      this.playerRig.root.position.set(
        this.playerVehicle.x,
        this.playerVehicle.y + VEHICLE_STATS[this.playerVehicle.type].seatHeight * 0.65,
        this.playerVehicle.z
      );
      this.playerRig.root.rotation.y = this.playerVehicle.yaw;
      this.playerRig.root.rotation.z =
        this.playerVehicle.type === 'bike' ? this.playerVehicle.rig.chassis.rotation.z : 0;
      this.playerRig.blobShadow.visible = false;
    } else {
      this.playerRig.root.position.set(this.playerX, this.playerY, this.playerZ);
      this.playerRig.root.rotation.y = this.playerYaw;
      this.playerRig.root.rotation.z = 0;
      this.playerRig.blobShadow.visible = this.settings.dynamicShadows === 'blob';
    }
    if (this.playerDead && !this.playerVehicle && this.playerRig.isRagdollActive()) {
      const rp = this.playerRig.updateRagdoll(dt, this.world.getGroundHeight(this.playerX, this.playerZ));
      this.playerX = rp.x;
      this.playerZ = rp.z;
    } else {
      this.playerRig.updateAnim(
        dt,
        this.elapsed,
        playerAnim,
        this.playerRecoil,
        this.currentWeaponIdx > 0 && !this.playerVehicle
      );
    }

    // Update NPCs, Vehicles & Solid OBB Collision Solvers
    const nearestPoliceDist = this.stepNpcs(dt);
    this.stepVehicles(dt, isNight);
    this.resolveAllVehicleCollisions(dt);
    this.resolveAllVehicleHumanCollisions(dt);
    this.stepLootAndPopups(dt);
    this.stepWantedSystem(dt, nearestPoliceDist);
    this.stepMissionLogic(dt);
    this.stepFX(dt);
    this.updateCamera(dt);

    if (this.gunShopRing) {
      const p = 1 + Math.sin(this.elapsed * 3.2) * 0.08;
      this.gunShopRing.scale.set(p, p, 1);
    }

    // Update continuous Web Audio loops
    const spdRatio = this.playerVehicle
      ? this.playerVehicle.speed / VEHICLE_STATS[this.playerVehicle.type].maxSpeed
      : 0;
    this.sound.updateLoops(
      dt,
      Boolean(this.playerVehicle),
      this.playerVehicle?.type ?? null,
      spdRatio,
      nearestPoliceDist,
      Math.floor(this.wantedHeat)
    );
  }

  private stepLootAndPopups(dt: number): void {
    const canCollect = !this.playerDead && !this.playerVehicle;
    const collected = this.lootSystem.update(dt, this.elapsed, this.playerX, this.playerZ, canCollect, 2.2);
    for (const c of collected) {
      this.sound.playPickup(c.kind);
      this.haptic(25);
      if (c.kind === 'cash' && c.cashAmount) {
        this.addCash(c.cashAmount);
        this.spawnFloatingPopup(c.x, c.y, c.z, `+৳ ${c.cashAmount.toLocaleString()}`, '#4ade80');
      } else if (c.kind === 'weapon' && c.weaponId) {
        const amt = c.ammoAmount ?? 30;
        const cur = this.ammoMap[c.weaponId];
        if (cur >= 0) this.ammoMap[c.weaponId] = cur + amt;
        const wDef = WEAPON_LIST.find((w) => w.id === c.weaponId);
        this.spawnFloatingPopup(
          c.x,
          c.y,
          c.z,
          `+${amt} ${wDef?.shortName ?? 'AMMO'}`,
          '#fbbf24'
        );
      } else if (c.kind === 'medkit') {
        const heal = c.healAmount ?? 40;
        this.playerHp = Math.min(this.playerMaxHp, this.playerHp + heal);
        this.spawnFloatingPopup(c.x, c.y, c.z, `+${heal} HP`, '#f87171');
      } else if (c.kind === 'armor') {
        const arm = c.armorAmount ?? 50;
        this.playerArmor = Math.min(this.playerMaxArmor, this.playerArmor + arm);
        this.spawnFloatingPopup(c.x, c.y, c.z, `+${arm} ARMOR`, '#7dd3fc');
      }
    }

    // Age floating popups
    for (let i = this.popups.length - 1; i >= 0; i--) {
      this.popups[i].age += dt;
      this.popups[i].y += dt * 1.45;
      if (this.popups[i].age >= this.popups[i].maxAge) {
        this.popups.splice(i, 1);
      }
    }
  }

  private tryUseGarage(): void {
    const gr = this.map.garages[0];
    if (!gr) return;
    if (Math.hypot(this.playerX - gr.x, this.playerZ - gr.z) > gr.radius) return;
    const cost = this.save.cash >= gr.cost ? gr.cost : 0;
    if (cost > 0) this.addCash(-cost);
    this.playerHp = this.playerMaxHp;
    this.playerArmor = this.playerMaxArmor;
    if (this.playerVehicle) {
      this.playerVehicle.hp = this.playerVehicle.maxHp;
      const palette = ['#ef4444', '#06b6d4', '#facc15', '#22c55e', '#f8fafc', '#a855f7'];
      const col = palette[Math.floor(Math.random() * palette.length)];
      this.playerVehicle.rig.paintMaterials.forEach((m) => m.color.set(col));
    }
    const prevStars = Math.floor(this.wantedHeat);
    this.wantedHeat = 0;
    this.wantedEvadeTimer = 0;
    this.sound.playCash();
    this.showToast(
      prevStars > 0 ? 'RESPRAYED! HEAT CLEARED & REPAIRED' : 'VEHICLE REPAIRED & ARMOR FULL',
      'cash'
    );
  }

  private stepPlayerOnFoot(dt: number): CharacterAnimState {
    const mx = this.input.moveX;
    const my = this.input.moveY;
    const mag = Math.min(1, Math.hypot(mx, my));

    const canSprint = this.input.sprinting && this.playerEnergy > 0.05 && mag > 0.1;
    if (canSprint) {
      this.playerEnergy = Math.max(0, this.playerEnergy - dt * 0.28);
    } else {
      this.playerEnergy = Math.min(1, this.playerEnergy + dt * 0.2);
    }

    const moveSpeed = canSprint ? 11.2 : 6.4;
    if (mag > 0.08 && this.playerTumbleTimer <= 0.15) {
      let forwardX: number;
      let forwardZ: number;
      let rightX: number;
      let rightZ: number;

      if (this.cameraMode === 'drone') {
        // Strict screen-space axes projected from active Drone camera onto XZ ground plane!
        this.camera.getWorldDirection(this.camFwdScratch);
        this.camFwdScratch.y = 0;
        if (this.camFwdScratch.lengthSq() < 1e-6) {
          this.camFwdScratch.set(0, 0, -1);
        } else {
          this.camFwdScratch.normalize();
        }
        this.camRightScratch.crossVectors(this.camFwdScratch, THREE.Object3D.DEFAULT_UP).normalize();
        forwardX = this.camFwdScratch.x;
        forwardZ = this.camFwdScratch.z;
        rightX = this.camRightScratch.x;
        rightZ = this.camRightScratch.z;
      } else {
        // Camera-relative movement in Live third-person view
        forwardX = -Math.sin(this.camYaw);
        forwardZ = -Math.cos(this.camYaw);
        rightX = Math.cos(this.camYaw);
        rightZ = -Math.sin(this.camYaw);
      }

      const wx = rightX * mx + forwardX * my;
      const wz = rightZ * mx + forwardZ * my;
      const len = Math.hypot(wx, wz) || 1;
      const effSpeed = this.playerStaggerTimer > 0 ? moveSpeed * 0.45 : moveSpeed;
      const nx = this.playerX + (wx / len) * mag * effSpeed * dt;
      const nz = this.playerZ + (wz / len) * mag * effSpeed * dt;

      if (!this.world.isWaterAt(nx, nz)) {
        const res = this.resolveStaticCollisions(nx, nz, 0.72);
        this.playerX = res.x;
        this.playerZ = res.z;
      }
      // Smoothly rotate character to face exact movement direction
      const targetYaw = Math.atan2(wx, wz);
      let yawDiff = targetYaw - this.playerYaw;
      while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
      while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
      this.playerYaw += yawDiff * Math.min(1, dt * 15);
    }

    // Apply vehicle knockback slide velocity
    if (Math.hypot(this.playerKnockVx, this.playerKnockVz) > 0.12) {
      const kx = this.playerX + this.playerKnockVx * dt;
      const kz = this.playerZ + this.playerKnockVz * dt;
      if (!this.world.isWaterAt(kx, kz)) {
        const res = this.resolveStaticCollisions(kx, kz, 0.72);
        this.playerX = res.x;
        this.playerZ = res.z;
      }
      const damp = Math.max(0, 1 - dt * 5.2);
      this.playerKnockVx *= damp;
      this.playerKnockVz *= damp;
    }

    // Jump & gravity
    const groundY = this.world.getGroundHeight(this.playerX, this.playerZ);
    if (this.input.jumpRequested) {
      this.input.jumpRequested = false;
      if (this.playerY <= groundY + 0.1 && this.playerTumbleTimer <= 0) {
        this.playerVelY = 8.4;
        this.haptic(20);
      }
    }
    this.playerVelY -= 21 * dt;
    this.playerY += this.playerVelY * dt;
    if (this.playerY < groundY) {
      this.playerY = groundY;
      this.playerVelY = 0;
    }

    if (this.playerTumbleTimer > 0.1) return 'die';
    if (mag > 0.08) return canSprint ? 'run' : 'walk';
    return 'idle';
  }

  private stepPlayerVehicle(dt: number): void {
    const v = this.playerVehicle!;
    const stats = VEHICLE_STATS[v.type];

    const useButtons = this.settings.drivingControls === 'buttons';
    const throttle = useButtons ? this.input.throttleButtons : this.input.moveY;
    const steerIn = useButtons ? this.input.steerButtons : this.input.moveX;

    const boosting = this.input.sprinting && this.playerEnergy > 0.04 && throttle > 0.05;
    if (boosting) {
      this.playerEnergy = Math.max(0, this.playerEnergy - dt * 0.34);
    } else {
      this.playerEnergy = Math.min(1, this.playerEnergy + dt * 0.18);
    }

    const maxSpd = stats.maxSpeed * (boosting ? 1.38 : 1.0);
    if (Math.abs(throttle) > 0.06) {
      v.speed += throttle * stats.accel * (boosting ? 1.45 : 1.0) * dt;
    } else {
      v.speed *= Math.max(0, 1 - dt * (this.input.drifting ? 2.4 : 1.7));
    }

    if (this.input.drifting) {
      v.speed *= Math.max(0, 1 - dt * 1.4);
      if (Math.abs(v.speed) > 8 && !stats.isWater) {
        this.spawnBurst(v.x, v.y + 0.15, v.z, '#94a3b8', 1);
      }
    }

    v.speed = THREE.MathUtils.clamp(v.speed, -maxSpd * 0.45, maxSpd);
    v.steer = THREE.MathUtils.lerp(v.steer, -steerIn, Math.min(1, dt * 10));

    if (Math.abs(v.speed) > 0.4) {
      const dir = v.speed >= 0 ? 1 : -1;
      const driftTurn = this.input.drifting ? 1.42 : 1.0;
      v.yaw += v.steer * stats.turnRate * driftTurn * dir * Math.min(1, Math.abs(v.speed) / 9) * dt;
    }

    // Apply residual spin & slide velocity from collisions
    v.yaw += v.angularVel * dt;
    v.angularVel *= Math.max(0, 1 - dt * 5.5);

    const stepX = (Math.sin(v.yaw) * v.speed + v.knockVx) * dt;
    const stepZ = (Math.cos(v.yaw) * v.speed + v.knockVz) * dt;
    const nx = v.x + stepX;
    const nz = v.z + stepZ;

    if (stats.isWater) {
      // Boats stay on water (Tetulia / Meghna rivers)
      if (nx < this.map.water.tetuliaMaxX - 1 || nx > this.map.water.meghnaMinX + 1) {
        v.x = THREE.MathUtils.clamp(nx, -this.map.worldHalfSize + 15, this.map.worldHalfSize - 15);
        v.z = THREE.MathUtils.clamp(nz, -this.map.worldHalfSize + 15, this.map.worldHalfSize - 15);
      } else {
        v.speed *= -0.25;
      }
      v.y = this.map.waterLevel;
    } else {
      const midX = v.x + stepX * 0.5;
      const midZ = v.z + stepZ * 0.5;
      if (!this.world.isWaterAt(midX, midZ) && !this.world.isWaterAt(nx, nz)) {
        const radius = Math.max(stats.halfWidth, stats.halfLength * 0.55) + 0.15;
        const col = this.resolveStaticCollisions(nx, nz, radius);
        const pushDist = Math.hypot(col.x - nx, col.z - nz);
        if (pushDist > 0.12) {
          const impactSpd = Math.abs(v.speed);
          if (impactSpd > 3.5 && this.globalCrashCooldown <= 0) {
            const intensity = Math.min(1, impactSpd / 28);
            this.sound.playCrash(intensity);
            this.globalCrashCooldown = 0.16;
            this.haptic(Math.round(30 + intensity * 75));
            this.shakeAmount = Math.max(this.shakeAmount, 0.14 + intensity * 0.36);
            this.spawnBurst(col.x, v.y + 0.9, col.z, '#fef08a', 6);
            v.rig.applyImpactJolt(-intensity * 0.16, (Math.random() - 0.5) * intensity * 0.12);
            if (impactSpd > 7) {
              this.damageVehicle(v, (impactSpd - 6) * 1.45);
            }
          }
          v.speed *= 0.38;
          v.knockVx *= -0.25;
          v.knockVz *= -0.25;
        }
        v.x = col.x;
        v.z = col.z;
      } else {
        if (Math.abs(v.speed) > 4 && this.globalCrashCooldown <= 0) {
          this.sound.playBrakeScreech(0.6);
          this.globalCrashCooldown = 0.25;
        }
        v.speed *= -0.28;
        v.knockVx *= -0.2;
        v.knockVz *= -0.2;
        this.showToast('RIVER EDGE — FIND A BRIDGE OR BOAT!', 'warn');
      }
      v.y = this.world.getGroundHeight(v.x, v.z);
    }

    const slideDamp = Math.max(0, 1 - dt * 4.8);
    v.knockVx *= slideDamp;
    v.knockVz *= slideDamp;

    this.playerX = v.x;
    this.playerY = v.y;
    this.playerZ = v.z;
    this.playerYaw = v.yaw;

    // Gentle chase cam auto-alignment while driving
    if (this.cameraMode === 'live' && Math.abs(v.speed) > 4 && Math.abs(this.input.cameraDeltaYaw) < 0.001) {
      const targetYaw = v.yaw + Math.PI;
      let diff = targetYaw - this.camYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.camYaw += diff * Math.min(1, dt * 2.8);
    }
  }

  private stepNpcs(dt: number): number {
    let nearestPoliceDist = Infinity;

    for (const n of this.npcs) {
      if (!n.alive) {
        if (!n.rig.isRagdollActive()) {
          n.rig.triggerRagdoll(n.lastImpactVx, Math.max(3.2, n.lastImpactVy), n.lastImpactVz, n.lastImpactSpin);
        }
        const gy = this.world.getGroundHeight(n.x, n.z);
        const rag = n.rig.updateRagdoll(dt, gy);
        // Clamp ragdoll outside solid walls/water
        if (!this.world.isWaterAt(rag.x, rag.z)) {
          const safe = this.resolveStaticCollisions(rag.x, rag.z, 0.52);
          n.x = safe.x;
          n.z = safe.z;
          n.rig.root.position.x = safe.x;
          n.rig.root.position.z = safe.z;
        }
        n.corpseAge += dt;
        // Smooth fade out between 15s and 18s for clean Android FPS
        if (n.corpseAge > 15) {
          n.rig.setCorpseOpacity(Math.max(0, 1 - (n.corpseAge - 15) / 3));
        }
        if (n.corpseAge >= 18) {
          if (!n.missionTag) {
            n.alive = true;
            n.hp = n.maxHp;
            n.corpseAge = 0;
            n.x = n.spawnX;
            n.z = n.spawnZ;
            n.y = this.world.getGroundHeight(n.x, n.z);
            n.knockVx = 0;
            n.knockVz = 0;
            n.velY = 0;
            n.staggerTimer = 0;
            n.tumbleTimer = 0;
            n.lastImpactVx = 0;
            n.lastImpactVy = 3.4;
            n.lastImpactVz = 0;
            n.lastImpactSpin = 0;
            n.rig.resetRagdoll();
            n.rig.root.position.set(n.x, n.y, n.z);
            n.rig.root.visible = true;
          } else {
            n.rig.root.visible = false;
          }
        }
        continue;
      }

      n.recoil = Math.max(0, n.recoil - dt * 5);
      n.staggerTimer = Math.max(0, n.staggerTimer - dt);
      n.tumbleTimer = Math.max(0, n.tumbleTimer - dt);
      n.hitCooldown = Math.max(0, n.hitCooldown - dt);

      // Apply knockback & tumble vertical hop physics
      const hasKnock = Math.hypot(n.knockVx, n.knockVz) > 0.1;
      if (hasKnock) {
        const kx = n.x + n.knockVx * dt;
        const kz = n.z + n.knockVz * dt;
        if (!this.world.isWaterAt(kx, kz)) {
          const col = this.resolveStaticCollisions(kx, kz, 0.65);
          n.x = col.x;
          n.z = col.z;
        }
        const damp = Math.max(0, 1 - dt * 4.6);
        n.knockVx *= damp;
        n.knockVz *= damp;
      }
      const gy = this.world.getGroundHeight(n.x, n.z);
      if (n.y > gy || n.velY > 0) {
        n.velY -= 22 * dt;
        n.y += n.velY * dt;
        if (n.y <= gy) {
          n.y = gy;
          n.velY = 0;
        }
      } else {
        n.y = gy;
      }

      const dx = this.playerX - n.x;
      const dz = this.playerZ - n.z;
      const dist = Math.hypot(dx, dz);

      if (n.role === 'police') {
        nearestPoliceDist = Math.min(nearestPoliceDist, dist);
      }

      let anim: CharacterAnimState = 'walk';
      const isHostile =
        n.role === 'rival' || (n.role === 'police' && this.wantedHeat >= 0.8);

      if (n.tumbleTimer > 0.15) {
        anim = 'die';
      } else if (n.staggerTimer > 0) {
        anim = 'panic';
      } else if (n.role === 'civilian' && n.panicTimer > 0) {
        n.panicTimer -= dt;
        const fx = -dx / (dist || 1);
        const fz = -dz / (dist || 1);
        const nx = n.x + fx * 6.2 * dt;
        const nz = n.z + fz * 6.2 * dt;
        if (!this.world.isWaterAt(nx, nz)) {
          const col = this.resolveStaticCollisions(nx, nz, 0.65);
          n.x = col.x;
          n.z = col.z;
        }
        n.yaw = Math.atan2(fx, fz);
        anim = 'panic';
      } else if (isHostile && dist < 52 && !this.playerDead) {
        n.yaw = Math.atan2(dx, dz);
        if (dist > 14) {
          const nx = n.x + (dx / dist) * n.speed * dt;
          const nz = n.z + (dz / dist) * n.speed * dt;
          if (!this.world.isWaterAt(nx, nz)) {
            const col = this.resolveStaticCollisions(nx, nz, 0.7);
            n.x = col.x;
            n.z = col.z;
          }
          anim = 'run';
        } else {
          anim = 'aim';
        }
        n.shootCooldown -= dt;
        if (n.shootCooldown <= 0 && dist < 38) {
          n.shootCooldown = n.role === 'police' ? 1.25 : 1.05;
          n.recoil = 1.0;
          this.spawnTracer(
            new THREE.Vector3(n.x, n.y + 1.25, n.z),
            new THREE.Vector3(this.playerX, this.playerY + 1.1, this.playerZ),
            n.role === 'police' ? '#38bdf8' : '#ef4444'
          );
          if (Math.random() < (dist < 18 ? 0.65 : 0.4)) {
            this.damagePlayer(n.role === 'police' ? 7 : 9);
          }
        }
      } else {
        // Casual patrol
        const pdx = n.patrolTargetX - n.x;
        const pdz = n.patrolTargetZ - n.z;
        const pd = Math.hypot(pdx, pdz);
        if (pd < 2) {
          n.patrolTargetX = n.x + (Math.random() - 0.5) * 30;
          n.patrolTargetZ = n.z + (Math.random() - 0.5) * 30;
        } else {
          const nx = n.x + (pdx / pd) * n.speed * 0.55 * dt;
          const nz = n.z + (pdz / pd) * n.speed * 0.55 * dt;
          if (!this.world.isWaterAt(nx, nz)) {
            const col = this.resolveStaticCollisions(nx, nz, 0.65);
            n.x = col.x;
            n.z = col.z;
          } else {
            n.patrolTargetX = n.x - pdx * 0.5;
            n.patrolTargetZ = n.z - pdz * 0.5;
          }
          n.yaw = Math.atan2(pdx, pdz);
        }
      }

      n.rig.root.position.set(n.x, n.y, n.z);
      n.rig.root.rotation.y = n.yaw;
      n.rig.blobShadow.visible = this.settings.dynamicShadows === 'blob';
      n.rig.updateAnim(dt, this.elapsed, anim, n.recoil, n.role !== 'civilian');
    }

    return nearestPoliceDist;
  }

  // Sense obstacles (other vehicles, wrecks, locked union barriers, humans) ahead in lane
  private computeTrafficObstacleGap(v: VehicleEntity): {
    nearestGap: number;
    safeGap: number;
    lookAhead: number;
    obstacleKind: 'none' | 'vehicle' | 'barrier' | 'human';
  } {
    const stats = VEHICLE_STATS[v.type];
    const fx = Math.sin(v.yaw);
    const fz = Math.cos(v.yaw);
    const lx = fz;
    const lz = -fx;
    const lookAhead = Math.max(16, Math.abs(v.speed) * 2.0 + stats.halfLength + 6);
    let nearestGap = Infinity;
    let safeGap = 4.2;
    let obstacleKind: 'none' | 'vehicle' | 'barrier' | 'human' = 'none';

    for (const o of this.vehicles) {
      if (o.id === v.id || o.type === 'boat') continue;
      const oStats = VEHICLE_STATS[o.type];
      const dx = o.x - v.x;
      const dz = o.z - v.z;
      const fwd = dx * fx + dz * fz;
      if (fwd <= 0.2 || fwd > lookAhead + oStats.halfLength) continue;
      const lat = Math.abs(dx * lx + dz * lz);
      if (lat > stats.halfWidth + oStats.halfWidth + 0.85) continue;
      const gap = fwd - stats.halfLength - oStats.halfLength;
      if (gap < nearestGap) {
        nearestGap = gap;
        safeGap = 3.6;
        obstacleKind = 'vehicle';
      }
    }

    for (const ub of this.unionBarriers) {
      if (!this.isBarrierBlocking(ub)) continue;
      const dx = ub.def.x - v.x;
      const dz = ub.def.z - v.z;
      const fwd = dx * fx + dz * fz;
      if (fwd <= 0.2 || fwd > lookAhead + 2) continue;
      const lat = Math.abs(dx * lx + dz * lz);
      if (lat > ub.def.width * 0.55 + stats.halfWidth) continue;
      const gap = fwd - stats.halfLength - 1.0;
      if (gap < nearestGap) {
        nearestGap = gap;
        safeGap = 4.0;
        obstacleKind = 'barrier';
      }
    }

    // Player on foot
    if (!this.playerVehicle && !this.playerDead) {
      const dx = this.playerX - v.x;
      const dz = this.playerZ - v.z;
      const fwd = dx * fx + dz * fz;
      if (fwd > 0.2 && fwd < lookAhead) {
        const lat = Math.abs(dx * lx + dz * lz);
        if (lat < stats.halfWidth + 1.05) {
          const gap = fwd - stats.halfLength - 0.65;
          if (gap < nearestGap) {
            nearestGap = gap;
            safeGap = 3.2;
            obstacleKind = 'human';
          }
        }
      }
    }

    // NPCs
    for (const n of this.npcs) {
      if (!n.alive) continue;
      const dx = n.x - v.x;
      const dz = n.z - v.z;
      const fwd = dx * fx + dz * fz;
      if (fwd <= 0.2 || fwd > lookAhead) continue;
      const lat = Math.abs(dx * lx + dz * lz);
      if (lat > stats.halfWidth + 0.95) continue;
      const gap = fwd - stats.halfLength - 0.6;
      if (gap < nearestGap) {
        nearestGap = gap;
        safeGap = 3.0;
        obstacleKind = 'human';
      }
    }

    return { nearestGap, safeGap, lookAhead, obstacleKind };
  }

  private stepVehicles(dt: number, isNight: boolean): void {
    for (let vi = this.vehicles.length - 1; vi >= 0; vi--) {
      const v = this.vehicles[vi];
      v.hornCooldown = Math.max(0, v.hornCooldown - dt);
      v.crashCooldown = Math.max(0, v.crashCooldown - dt);

      if (v.destroyed) {
        v.speed *= Math.max(0, 1 - dt * 6);
        v.knockVx *= Math.max(0, 1 - dt * 6);
        v.knockVz *= Math.max(0, 1 - dt * 6);
        v.angularVel *= Math.max(0, 1 - dt * 6);
        v.rig.root.position.set(v.x, v.y, v.z);
        v.rig.root.rotation.y = v.yaw;
        v.rig.updateVisuals(dt, this.elapsed, 0, 0, 0, isNight, false);

        // Cooling dark smoke wisps from charred burned wreck
        v.smokeTimer -= dt;
        if (v.smokeTimer <= 0 && Math.hypot(v.x - this.playerX, v.z - this.playerZ) < 110) {
          v.smokeTimer = 0.24;
          const hoodDist = VEHICLE_STATS[v.type].halfLength * 0.52;
          const hx = v.x + Math.sin(v.yaw) * hoodDist + (Math.random() - 0.5) * 0.55;
          const hz = v.z + Math.cos(v.yaw) * hoodDist + (Math.random() - 0.5) * 0.55;
          this.spawnSmokeOrFlame(hx, v.y + 0.95, hz, Math.random() < 0.2 ? '#6b7280' : '#1f2937', 1.8);
        }

        // Despawn burned wreck cleanly after ~25 seconds to protect Android FPS
        v.wreckTimer -= dt;
        if (v.wreckTimer <= 0) {
          this.scene.remove(v.rig.root);
          this.vehicles.splice(vi, 1);
        }
        continue;
      }

      if (!v.occupiedByPlayer) {
        const stats = VEHICLE_STATS[v.type];
        const colRad = Math.max(stats.halfWidth, stats.halfLength * 0.52);

        // Apply residual knock/spin from crashes for AI/parked cars too
        if (Math.hypot(v.knockVx, v.knockVz) > 0.08) {
          const kx = v.x + v.knockVx * dt;
          const kz = v.z + v.knockVz * dt;
          if (!stats.isWater && !this.world.isWaterAt(kx, kz)) {
            const col = this.resolveStaticCollisions(kx, kz, colRad);
            v.x = col.x;
            v.z = col.z;
          }
          const damp = Math.max(0, 1 - dt * 4.8);
          v.knockVx *= damp;
          v.knockVz *= damp;
        }
        v.yaw += v.angularVel * dt;
        v.angularVel *= Math.max(0, 1 - dt * 5.2);

        if (v.isConvoy) {
          // Mission 4 rival convoy strictly in left lane heading south (+Z) on Highway R890
          v.yaw = 0;
          const targetLaneX = this.computeLeftLanePos(-40, this.getRoadLaneOffset(15), 'z', 1);
          v.x = THREE.MathUtils.lerp(v.x, targetLaneX, Math.min(1, dt * 4));
          v.speed = THREE.MathUtils.lerp(v.speed, 11.5, Math.min(1, dt * 3));
          const nz = v.z + v.speed * dt;
          if (!this.world.isWaterAt(v.x, nz)) {
            const col = this.resolveStaticCollisions(v.x, nz, colRad);
            v.x = col.x;
            v.z = col.z;
          }
          if (v.z > 245) {
            this.failMission('CONVOY REACHED AKOTA BAZAR!');
          }
          v.y = this.world.getGroundHeight(v.x, v.z);
          v.shootCooldown -= dt;
          const d = Math.hypot(v.x - this.playerX, v.z - this.playerZ);
          if (d < 42 && v.shootCooldown <= 0) {
            v.shootCooldown = 1.6;
            this.spawnTracer(
              new THREE.Vector3(v.x, v.y + 1.5, v.z),
              new THREE.Vector3(this.playerX, this.playerY + 1.2, this.playerZ),
              '#ef4444'
            );
            this.damagePlayer(8);
          }
        } else if (v.isPolice && this.wantedHeat >= 1) {
          v.sirenActive = true;
          const dx = this.playerX - v.x;
          const dz = this.playerZ - v.z;
          const d = Math.hypot(dx, dz);
          if (d > 14 && d < 220) {
            const targetYaw = Math.atan2(dx, dz);
            let diff = targetYaw - v.yaw;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            v.yaw += diff * Math.min(1, dt * 4.5);
            const nx = v.x + Math.sin(v.yaw) * 14 * dt;
            const nz = v.z + Math.cos(v.yaw) * 14 * dt;
            if (!this.world.isWaterAt(nx, nz)) {
              const col = this.resolveStaticCollisions(nx, nz, colRad);
              v.x = col.x;
              v.z = col.z;
            }
            v.speed = 14;
            v.y = this.world.getGroundHeight(v.x, v.z);
          } else {
            v.speed *= Math.max(0, 1 - dt * 5);
          }
        } else if (v.isTraffic) {
          v.sirenActive = false;
          // Obstacle sensing: smooth braking, safe gap holding, and honking
          const sense = this.computeTrafficObstacleGap(v);
          let targetSpeed = v.cruiseSpeed;
          if (sense.nearestGap <= sense.safeGap) {
            targetSpeed = 0;
          } else if (sense.nearestGap < sense.lookAhead) {
            const ratio = THREE.MathUtils.clamp(
              (sense.nearestGap - sense.safeGap) / Math.max(0.5, sense.lookAhead - sense.safeGap),
              0,
              1
            );
            targetSpeed = v.cruiseSpeed * ratio;
          }

          if (targetSpeed < v.speed) {
            v.speed = Math.max(targetSpeed, v.speed - 18.5 * dt);
          } else {
            v.speed = Math.min(targetSpeed, v.speed + 6.5 * dt);
          }

          // Honk if blocked close ahead within audible range
          if (
            sense.obstacleKind !== 'none' &&
            sense.nearestGap < sense.safeGap + 7.5 &&
            v.hornCooldown <= 0 &&
            this.globalHornCooldown <= 0 &&
            Math.hypot(v.x - this.playerX, v.z - this.playerZ) < 62
          ) {
            this.sound.playHorn(v.type);
            v.hornCooldown = 2.8 + Math.random() * 2.4;
            this.globalHornCooldown = 0.65;
          }

          // Strict left-hand lane discipline & turnaround lane swap
          const targetYaw =
            v.trafficAxis === 'z'
              ? v.trafficDir > 0
                ? 0
                : Math.PI
              : v.trafficDir > 0
              ? Math.PI * 0.5
              : -Math.PI * 0.5;
          let yDiff = targetYaw - v.yaw;
          while (yDiff > Math.PI) yDiff -= Math.PI * 2;
          while (yDiff < -Math.PI) yDiff += Math.PI * 2;
          v.yaw += yDiff * Math.min(1, dt * 6);

          let nx = v.x;
          let nz = v.z;
          if (v.trafficAxis === 'z') {
            nx = THREE.MathUtils.lerp(v.x, v.lanePos, Math.min(1, dt * 5));
            nz = v.z + v.trafficDir * v.speed * dt;
            if (nz > v.roadMax || nz < v.roadMin) {
              v.trafficDir *= -1;
              v.lanePos = this.computeLeftLanePos(v.roadCenter, v.roadHalfOffset, 'z', v.trafficDir);
              nz = THREE.MathUtils.clamp(nz, v.roadMin, v.roadMax);
            }
          } else {
            nz = THREE.MathUtils.lerp(v.z, v.lanePos, Math.min(1, dt * 5));
            nx = v.x + v.trafficDir * v.speed * dt;
            if (nx > v.roadMax || nx < v.roadMin) {
              v.trafficDir *= -1;
              v.lanePos = this.computeLeftLanePos(v.roadCenter, v.roadHalfOffset, 'x', v.trafficDir);
              nx = THREE.MathUtils.clamp(nx, v.roadMin, v.roadMax);
            }
          }

          if (!this.world.isWaterAt(nx, nz)) {
            const col = this.resolveStaticCollisions(nx, nz, colRad);
            v.x = col.x;
            v.z = col.z;
          } else {
            v.speed = 0;
          }
          v.y = this.world.getGroundHeight(v.x, v.z);
        } else {
          v.sirenActive = false;
          v.speed *= Math.max(0, 1 - dt * 3.2);
        }
      } else {
        v.sirenActive = v.isPolice && this.wantedHeat >= 1;
      }

      v.rig.root.position.set(v.x, v.y, v.z);
      v.rig.root.rotation.y = v.yaw;
      v.rig.blobShadow.visible = this.settings.dynamicShadows !== 'off';
      const hpRatio = Math.max(0, v.hp / v.maxHp);
      v.rig.updateVisuals(dt, this.elapsed, v.speed, v.steer, hpRatio, isNight, v.sirenActive);

      // Progressive Vehicle Damage:
      // <60% HP: Light grey/white smoke | <35% HP: Thick dark black smoke | <15% HP: Flames, AI flee & 3s burn drain!
      if (hpRatio < 0.6 && Math.hypot(v.x - this.playerX, v.z - this.playerZ) < 110) {
        v.smokeTimer -= dt;
        if (v.smokeTimer <= 0) {
          v.smokeTimer = hpRatio < 0.15 ? 0.05 : hpRatio < 0.35 ? 0.085 : 0.15;
          const hoodDist = VEHICLE_STATS[v.type].halfLength * (v.type === 'bike' ? 0.18 : 0.62);
          const hx = v.x + Math.sin(v.yaw) * hoodDist + (Math.random() - 0.5) * 0.4;
          const hz = v.z + Math.cos(v.yaw) * hoodDist + (Math.random() - 0.5) * 0.4;
          const hy = v.y + (v.type === 'bike' ? 0.85 : 1.12);
          if (hpRatio < 0.15) {
            this.spawnSmokeOrFlame(hx, hy, hz, Math.random() < 0.65 ? '#f97316' : '#facc15', 3.6);
            this.spawnSmokeOrFlame(hx, hy + 0.42, hz, '#111827', 3.0);
          } else if (hpRatio < 0.35) {
            this.spawnSmokeOrFlame(hx, hy, hz, '#1f2937', 2.8);
          } else {
            this.spawnSmokeOrFlame(hx, hy, hz, '#e2e8f0', 2.1);
          }
        }
      }

      if (hpRatio < 0.15 && hpRatio > 0) {
        v.burning = true;
        // AI driver jumps out and runs away on ignition!
        if (!v.driverFled && !v.occupiedByPlayer && (v.isTraffic || v.isPolice)) {
          v.driverFled = true;
          v.speed = 0;
          v.isTraffic = false;
          const exitSide = Math.cos(v.yaw) * (VEHICLE_STATS[v.type].halfWidth + 1.25);
          const exitZ = -Math.sin(v.yaw) * (VEHICLE_STATS[v.type].halfWidth + 1.25);
          const fleeing = this.spawnNpc(v.isPolice ? 'police' : 'civilian', v.x + exitSide, v.z + exitZ, 0);
          fleeing.panicTimer = 10.0;
          fleeing.speed = 5.4;
        }
        // Crackle audio + warning beep
        v.crackleTimer -= dt;
        const playerDist = Math.hypot(v.x - this.playerX, v.z - this.playerZ);
        if (v.crackleTimer <= 0 && playerDist < 42) {
          v.crackleTimer = 0.28 + Math.random() * 0.22;
          this.sound.playFireCrackle();
        }
        if (v.occupiedByPlayer || playerDist < 12) {
          this.vehicleAlarmTimer -= dt;
          if (this.vehicleAlarmTimer <= 0) {
            this.vehicleAlarmTimer = 0.38;
            this.sound.playWarningBeep();
          }
        }
        // Rapidly drain remaining 15% HP over ~3 seconds -> EXPLOSION!
        const drainPerSec = (v.maxHp * 0.15) / 3.0;
        this.damageVehicle(v, drainPerSec * dt, false);
      }
    }
  }

  private spawnSmokeOrFlame(x: number, y: number, z: number, color: string, rise: number): void {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.78 });
    const mesh = new THREE.Mesh(this.particleGeo, mat);
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(0.55);
    this.scene.add(mesh);
    this.particles.push({
      mesh,
      vx: (Math.random() - 0.5) * 0.9,
      vy: rise + Math.random() * 1.1,
      vz: (Math.random() - 0.5) * 0.9,
      life: 0.55 + Math.random() * 0.3,
      maxLife: 0.85,
      scaleRate: 2.1
    });
  }

  // 2D Oriented Bounding Box (OBB) SAT test returning MTV from A -> B
  private testVehicleOBB(
    a: VehicleEntity,
    b: VehicleEntity
  ): { nx: number; nz: number; overlap: number; cx: number; cz: number } | null {
    const sa = VEHICLE_STATS[a.type];
    const sb = VEHICLE_STATS[b.type];
    if (Boolean(sa.isWater) !== Boolean(sb.isWater)) return null;

    // Fast broad-phase circle reject
    const radA = Math.hypot(sa.halfWidth, sa.halfLength);
    const radB = Math.hypot(sb.halfWidth, sb.halfLength);
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    if (dx * dx + dz * dz > (radA + radB) * (radA + radB)) return null;

    const aFx = Math.sin(a.yaw);
    const aFz = Math.cos(a.yaw);
    const aRx = aFz;
    const aRz = -aFx;

    const bFx = Math.sin(b.yaw);
    const bFz = Math.cos(b.yaw);
    const bRx = bFz;
    const bRz = -bFx;

    const axes: [number, number][] = [
      [aRx, aRz],
      [aFx, aFz],
      [bRx, bRz],
      [bFx, bFz]
    ];

    let minOverlap = Infinity;
    let bestNx = 1;
    let bestNz = 0;

    for (const [ax, az] of axes) {
      const centerProj = dx * ax + dz * az;
      const extA =
        sa.halfWidth * Math.abs(aRx * ax + aRz * az) +
        sa.halfLength * Math.abs(aFx * ax + aFz * az);
      const extB =
        sb.halfWidth * Math.abs(bRx * ax + bRz * az) +
        sb.halfLength * Math.abs(bFx * ax + bFz * az);
      const overlap = extA + extB - Math.abs(centerProj);
      if (overlap <= 0) return null;
      if (overlap < minOverlap) {
        minOverlap = overlap;
        const sign = centerProj >= 0 ? 1 : -1;
        bestNx = ax * sign;
        bestNz = az * sign;
      }
    }

    return {
      nx: bestNx,
      nz: bestNz,
      overlap: minOverlap,
      cx: (a.x + b.x) * 0.5,
      cz: (a.z + b.z) * 0.5
    };
  }

  private resolveAllVehicleCollisions(_dt: number): void {
    const n = this.vehicles.length;
    for (let i = 0; i < n; i++) {
      const a = this.vehicles[i];
      for (let j = i + 1; j < n; j++) {
        const b = this.vehicles[j];
        const hit = this.testVehicleOBB(a, b);
        if (!hit) continue;

        const sa = VEHICLE_STATS[a.type];
        const sb = VEHICLE_STATS[b.type];
        const invMassA = 1 / (a.destroyed ? a.mass * 1.25 : a.mass);
        const invMassB = 1 / (b.destroyed ? b.mass * 1.25 : b.mass);
        const invSum = invMassA + invMassB;

        // MTV separation proportional to inverse mass
        const sepA = hit.overlap * (invMassA / invSum) * 1.02;
        const sepB = hit.overlap * (invMassB / invSum) * 1.02;
        a.x -= hit.nx * sepA;
        a.z -= hit.nz * sepA;
        b.x += hit.nx * sepB;
        b.z += hit.nz * sepB;

        // Clamp post-separation positions against static world colliders & water
        if (!sa.isWater) {
          const ca = this.resolveStaticCollisions(a.x, a.z, Math.max(sa.halfWidth, sa.halfLength * 0.45));
          a.x = ca.x;
          a.z = ca.z;
        }
        if (!sb.isWater) {
          const cb = this.resolveStaticCollisions(b.x, b.z, Math.max(sb.halfWidth, sb.halfLength * 0.45));
          b.x = cb.x;
          b.z = cb.z;
        }

        // Real 2D velocity vectors
        const aFx = Math.sin(a.yaw);
        const aFz = Math.cos(a.yaw);
        const bFx = Math.sin(b.yaw);
        const bFz = Math.cos(b.yaw);

        const vAx = aFx * a.speed + a.knockVx;
        const vAz = aFz * a.speed + a.knockVz;
        const vBx = bFx * b.speed + b.knockVx;
        const vBz = bFz * b.speed + b.knockVz;

        const relVx = vBx - vAx;
        const relVz = vBz - vAz;
        const velAlongNormal = relVx * hit.nx + relVz * hit.nz;
        if (velAlongNormal >= 0) continue;

        const impactSpeed = -velAlongNormal;
        const restitution = 0.24;
        const jImp = (-(1 + restitution) * velAlongNormal) / invSum;
        const impX = jImp * hit.nx;
        const impZ = jImp * hit.nz;

        // Apply momentum impulse & split between forward speed and lateral slide knockback
        const dvAx = -impX * invMassA;
        const dvAz = -impZ * invMassA;
        const dvBx = impX * invMassB;
        const dvBz = impZ * invMassB;

        const dFwdA = dvAx * aFx + dvAz * aFz;
        const dFwdB = dvBx * bFx + dvBz * bFz;
        a.speed += dFwdA * 0.72;
        b.speed += dFwdB * 0.72;
        a.knockVx += dvAx - dFwdA * aFx * 0.72;
        a.knockVz += dvAz - dFwdA * aFz * 0.72;
        b.knockVx += dvBx - dFwdB * bFx * 0.72;
        b.knockVz += dvBz - dFwdB * bFz * 0.72;

        // Slight yaw spin torque on side hits
        const rAx = hit.cx - a.x;
        const rAz = hit.cz - a.z;
        const rBx = hit.cx - b.x;
        const rBz = hit.cz - b.z;
        const crossA = rAx * -impZ - rAz * -impX;
        const crossB = rBx * impZ - rBz * impX;
        a.angularVel = THREE.MathUtils.clamp(a.angularVel + crossA * invMassA * 0.018, -2.6, 2.6);
        b.angularVel = THREE.MathUtils.clamp(b.angularVel + crossB * invMassB * 0.018, -2.6, 2.6);

        // Speed-scaled crash damage, sparks, suspension jolt, screen shake & metallic crunch SFX
        if (impactSpeed > 1.8 && (a.crashCooldown <= 0 || b.crashCooldown <= 0)) {
          a.crashCooldown = 0.22;
          b.crashCooldown = 0.22;

          const intensity = Math.min(1, impactSpeed / 26);
          const playerInvolved = a.occupiedByPlayer || b.occupiedByPlayer;
          const distToPlayer = Math.hypot(hit.cx - this.playerX, hit.cz - this.playerZ);

          // Damage scaled by opponent mass ratio
          const dmgA = impactSpeed * (b.mass / a.mass) * 1.45;
          const dmgB = impactSpeed * (a.mass / b.mass) * 1.45;
          if (impactSpeed > 4.5) {
            this.damageVehicle(a, dmgA);
            this.damageVehicle(b, dmgB);
          }

          // Chassis jolt
          a.rig.applyImpactJolt(
            -Math.sign(hit.nx * aFx + hit.nz * aFz) * intensity * 0.14,
            (Math.random() - 0.5) * intensity * 0.14
          );
          b.rig.applyImpactJolt(
            Math.sign(hit.nx * bFx + hit.nz * bFz) * intensity * 0.14,
            (Math.random() - 0.5) * intensity * 0.14
          );

          // Sparks burst
          this.spawnBurst(hit.cx, Math.max(a.y, b.y) + 0.9, hit.cz, '#fef08a', playerInvolved ? 7 : 3);

          if (playerInvolved) {
            this.shakeAmount = Math.max(this.shakeAmount, 0.16 + intensity * 0.42);
            this.haptic(Math.round(35 + intensity * 90));
            if (this.globalCrashCooldown <= 0) {
              this.sound.playCrash(intensity);
              this.globalCrashCooldown = 0.14;
            }
            if (impactSpeed > 16) {
              this.hitstopTimer = Math.max(this.hitstopTimer, 0.045);
            }
            if ((a.isPolice && b.occupiedByPlayer) || (b.isPolice && a.occupiedByPlayer)) {
              if (impactSpeed > 5) this.raiseWanted(0.65);
            }
          } else if (distToPlayer < 65 && this.globalCrashCooldown <= 0) {
            this.sound.playCrash(intensity * (1 - distToPlayer / 75) * 0.7);
            this.globalCrashCooldown = 0.25;
          }
        }
      }
    }
  }

  private resolveVehicleHumanCircle(
    v: VehicleEntity,
    hx: number,
    hz: number,
    humanRadius: number
  ): { nx: number; nz: number; overlap: number; impactSpeed: number } | null {
    const stats = VEHICLE_STATS[v.type];
    const fx = Math.sin(v.yaw);
    const fz = Math.cos(v.yaw);
    const rx = fz;
    const rz = -fx;

    const dx = hx - v.x;
    const dz = hz - v.z;
    const localX = dx * rx + dz * rz;
    const localZ = dx * fx + dz * fz;

    const clampedX = Math.max(-stats.halfWidth, Math.min(localX, stats.halfWidth));
    const clampedZ = Math.max(-stats.halfLength, Math.min(localZ, stats.halfLength));

    let diffX = localX - clampedX;
    let diffZ = localZ - clampedZ;
    let distSq = diffX * diffX + diffZ * diffZ;

    if (distSq >= humanRadius * humanRadius) return null;

    let localNx = 0;
    let localNz = 1;
    let overlap = humanRadius;
    if (distSq > 0.0001) {
      const dist = Math.sqrt(distSq);
      localNx = diffX / dist;
      localNz = diffZ / dist;
      overlap = humanRadius - dist;
    } else {
      const penX = stats.halfWidth - Math.abs(localX);
      const penZ = stats.halfLength - Math.abs(localZ);
      if (penX < penZ) {
        localNx = localX >= 0 ? 1 : -1;
        localNz = 0;
        overlap = penX + humanRadius;
      } else {
        localNx = 0;
        localNz = localZ >= 0 ? 1 : -1;
        overlap = penZ + humanRadius;
      }
    }

    const nx = localNx * rx + localNz * fx;
    const nz = localNx * rz + localNz * fz;
    const vx = fx * v.speed + v.knockVx;
    const vz = fz * v.speed + v.knockVz;
    const impactSpeed = Math.max(0, vx * nx + vz * nz);

    return { nx, nz, overlap, impactSpeed };
  }

  private resolveAllVehicleHumanCollisions(_dt: number): void {
    const humanRadius = 0.62;

    // 1. Player on foot vs all vehicles
    if (!this.playerVehicle && !this.playerDead) {
      for (const v of this.vehicles) {
        if (VEHICLE_STATS[v.type].isWater) continue;
        const hit = this.resolveVehicleHumanCircle(v, this.playerX, this.playerZ, humanRadius);
        if (!hit) continue;

        const safe = this.resolveStaticCollisions(
          this.playerX + hit.nx * hit.overlap,
          this.playerZ + hit.nz * hit.overlap,
          0.72
        );
        if (!this.world.isWaterAt(safe.x, safe.z)) {
          this.playerX = safe.x;
          this.playerZ = safe.z;
        }

        if (hit.impactSpeed > 1.8 && this.playerHitCooldown <= 0) {
          this.playerHitCooldown = 0.45;
          const intensity = Math.min(1, hit.impactSpeed / 22);
          const knock = Math.min(18, 4 + hit.impactSpeed * 0.85);
          this.playerKnockVx += hit.nx * knock;
          this.playerKnockVz += hit.nz * knock;
          this.sound.playHumanHit(intensity);
          this.damageFlash = Math.min(1, 0.35 + intensity * 0.6);
          this.shakeAmount = Math.max(this.shakeAmount, 0.16 + intensity * 0.35);
          this.haptic(Math.round(50 + intensity * 120));

          if (hit.impactSpeed >= 7.5) {
            this.playerTumbleTimer = Math.min(1.6, 0.85 + intensity * 0.7);
            this.playerVelY = 4.0 + intensity * 2.8;
            this.hitstopTimer = Math.max(this.hitstopTimer, 0.06);
            this.damagePlayer(12 + hit.impactSpeed * 2.1, 'Hit by Vehicle');
          } else {
            this.playerStaggerTimer = 0.45;
            this.damagePlayer(Math.max(3, hit.impactSpeed * 1.1), 'Struck by Vehicle');
          }
        }
      }
    }

    // 2. All NPCs (alive AND fallen ragdolls!) vs all vehicles
    for (const n of this.npcs) {
      if (!n.alive && !n.rig.isRagdollActive()) continue;
      for (const v of this.vehicles) {
        if (VEHICLE_STATS[v.type].isWater) continue;
        const hit = this.resolveVehicleHumanCircle(v, n.x, n.z, humanRadius);
        if (!hit) continue;

        const safe = this.resolveStaticCollisions(
          n.x + hit.nx * hit.overlap,
          n.z + hit.nz * hit.overlap,
          0.65
        );
        if (!this.world.isWaterAt(safe.x, safe.z)) {
          n.x = safe.x;
          n.z = safe.z;
          if (!n.alive) {
            n.rig.root.position.x = safe.x;
            n.rig.root.position.z = safe.z;
          }
        }

        if (!n.alive) {
          // Vehicles bumping fallen corpses make the ragdoll elastically wobble/slide!
          if (hit.impactSpeed > 1.4 && n.hitCooldown <= 0) {
            n.hitCooldown = 0.25;
            const k = Math.min(16, 2.5 + hit.impactSpeed * 0.72);
            n.rig.impulseRagdoll(hit.nx * k, 1.8 + hit.impactSpeed * 0.22, hit.nz * k, (Math.random() - 0.5) * 6.5);
          }
          continue;
        }

        if (hit.impactSpeed > 1.8 && n.hitCooldown <= 0) {
          n.hitCooldown = 0.42;
          const intensity = Math.min(1, hit.impactSpeed / 22);
          const knock = Math.min(20, 4.2 + hit.impactSpeed * 0.9);
          n.knockVx += hit.nx * knock;
          n.knockVz += hit.nz * knock;

          // Panic nearby pedestrians
          for (const c of this.npcs) {
            if (c.alive && c.role === 'civilian' && Math.hypot(c.x - n.x, c.z - n.z) < 32) {
              c.panicTimer = 6.5;
            }
          }

          if (hit.impactSpeed >= 7.5) {
            n.tumbleTimer = Math.min(1.8, 0.9 + intensity * 0.8);
            n.velY = 3.6 + intensity * 3.0;
            this.damageNpc(
              n,
              16 + hit.impactSpeed * 3.4,
              hit.nx * knock * 0.9,
              4.6 + intensity * 4.5,
              hit.nz * knock * 0.9,
              (Math.random() - 0.5) * 11
            );
          } else {
            n.staggerTimer = 0.5;
            this.damageNpc(
              n,
              Math.max(4, hit.impactSpeed * 1.4),
              hit.nx * knock * 0.7,
              3.0,
              hit.nz * knock * 0.7
            );
          }

          if (v.occupiedByPlayer) {
            this.sound.playHumanHit(intensity);
            this.shakeAmount = Math.max(this.shakeAmount, 0.1 + intensity * 0.28);
            this.haptic(Math.round(35 + intensity * 85));
            if (hit.impactSpeed >= 9.5) {
              this.hitstopTimer = Math.max(this.hitstopTimer, 0.045);
              this.damageFlash = Math.min(1, this.damageFlash + 0.22);
            }
            if (n.role === 'civilian') {
              this.raiseWanted(hit.impactSpeed >= 7.5 ? 0.95 : 0.45);
            } else if (n.role === 'police') {
              this.raiseWanted(hit.impactSpeed >= 7.5 ? 1.25 : 0.75);
            }
          } else if (Math.hypot(n.x - this.playerX, n.z - this.playerZ) < 48) {
            this.sound.playHumanHit(intensity * 0.6);
          }
        }
      }
    }
  }

  private stepWantedSystem(dt: number, nearestPoliceDist: number): void {
    if (this.wantedHeat <= 0) {
      this.bustedTimer = Math.max(0, this.bustedTimer - dt * 2.5);
      return;
    }

    // Classic Gangstar BUSTED check: police corner player at low speed or stopped car while Wanted
    const playerSpd = this.playerVehicle
      ? Math.abs(this.playerVehicle.speed)
      : Math.hypot(this.input.moveX, this.input.moveY) * 6.4;
    if (!this.playerDead && this.wantedHeat >= 1 && nearestPoliceDist < (this.playerVehicle ? 6.2 : 4.2) && playerSpd < 4.5) {
      this.bustedTimer += dt;
      if (this.bustedTimer >= 1.8) {
        this.triggerBusted();
        return;
      }
    } else {
      this.bustedTimer = Math.max(0, this.bustedTimer - dt * 1.4);
    }

    if (nearestPoliceDist > 56) {
      this.wantedEvadeTimer -= dt;
      if (this.wantedEvadeTimer <= 0) {
        const survived = Math.floor(this.wantedHeat);
        if (survived > this.save.highestWantedSurvived) {
          this.save.highestWantedSurvived = survived;
          persistSave(this.save);
        }
        this.wantedHeat = 0;
        this.bustedTimer = 0;
        this.showToast('HEAT EVADED — CLEAR', 'cash');
      }
    } else {
      this.wantedEvadeTimer = Math.max(this.wantedEvadeTimer, 10);
    }

    // Spawn reinforcement police when heat is high
    this.policeSpawnTimer -= dt;
    const activePolice = this.npcs.filter((n) => n.alive && n.role === 'police').length;
    if (this.policeSpawnTimer <= 0 && activePolice < 3 + Math.floor(this.wantedHeat) * 2) {
      this.policeSpawnTimer = 11;
      const sx = this.map.policeStation.x + (Math.random() - 0.5) * 18;
      const sz = this.map.policeStation.z + 16;
      this.spawnNpc('police', sx, sz, 0);
    }
  }

  private stepMissionLogic(dt: number): void {
    const m = this.activeMission;
    // Update overhead red chevron markers on all mission enemies
    for (const n of this.npcs) {
      if (n.rig.enemyMarker) {
        n.rig.enemyMarker.visible = Boolean(
          n.alive &&
          ((m && n.missionTag === m.id) || (n.role === 'police' && this.wantedHeat >= 1))
        );
      }
    }

    if (!m) {
      this.nav3d.hide();
      return;
    }

    if (m.timerRemaining !== null) {
      m.timerRemaining -= dt;
      if (m.timerRemaining <= 0) {
        this.failMission('TIME EXPIRED');
        return;
      }
    }

    const dist = Math.hypot(this.playerX - m.targetX, this.playerZ - m.targetZ);
    let showBeacon = true;

    if (m.id === 1) {
      if (m.phase === 0) {
        m.waypointRole = 'gold';
        if (dist < 18) {
          m.phase = 1;
          m.stepIndex = 2;
          m.targetX = 42;
          m.targetZ = 120;
          m.targetLabel = 'DORUN BAZAR';
          m.waypointRole = 'cyan';
          m.objectiveText = 'Deliver briefcase to Dorun Bazar drop zone';
          this.showToast('CHECKPOINT REACHED — HEAD TO DORUN BAZAR!', 'mission');
        }
      } else if (dist < 14) {
        this.completeMission();
        return;
      }
    } else if (m.id === 2) {
      m.waypointRole = 'green';
      if (dist < 16) {
        this.completeMission();
        return;
      }
    } else if (m.id === 3) {
      const aliveGuards = this.npcs.filter((n) => n.missionTag === 3 && n.alive);
      m.progressCurrent = 4 - aliveGuards.length;
      if (aliveGuards.length > 0) {
        m.stepIndex = 1;
        m.waypointRole = 'red';
        m.objectiveText = `Eliminate Power Plant guards (${m.progressCurrent}/4)`;
        m.targetX = aliveGuards[0].x;
        m.targetZ = aliveGuards[0].z;
        showBeacon = false;
      } else {
        m.stepIndex = 2;
        m.waypointRole = 'cyan';
        m.objectiveText = 'Recover the contraband crate';
        m.targetX = 62;
        m.targetZ = -230;
        m.targetLabel = 'CONTRABAND';
        this.contrabandCrate.rotation.y += dt * 2.2;
        if (Math.hypot(this.playerX - 62, this.playerZ - -230) < 6.8) {
          this.completeMission();
          return;
        }
      }
    } else if (m.id === 4) {
      const aliveConvoy = this.vehicles.filter((v) => v.isConvoy && !v.destroyed);
      m.progressCurrent = 2 - aliveConvoy.length;
      m.objectiveText = `Destroy rival convoy trucks (${m.progressCurrent}/2)`;
      m.waypointRole = 'red';
      if (aliveConvoy.length > 0) {
        m.targetX = aliveConvoy[0].x;
        m.targetZ = aliveConvoy[0].z;
      } else {
        this.completeMission();
        return;
      }
    } else if (m.id === 5) {
      const aliveBosses = this.npcs.filter((n) => n.missionTag === 5 && n.alive);
      m.progressCurrent = 5 - aliveBosses.length;
      if (aliveBosses.length > 0) {
        m.stepIndex = 1;
        m.waypointRole = 'red';
        m.objectiveText = `Eliminate Mirzakalu Syndicate (${m.progressCurrent}/5)`;
        m.targetX = aliveBosses[0].x;
        m.targetZ = aliveBosses[0].z;
        showBeacon = false;
      } else {
        m.stepIndex = 2;
        m.waypointRole = 'green';
        m.objectiveText = 'Board speedboat & extract east on Meghna River!';
        m.targetX = 330;
        m.targetZ = 22;
        m.targetLabel = 'EXTRACTION';
        if (Math.hypot(this.playerX - 330, this.playerZ - 22) < 28 && this.playerVehicle?.type === 'boat') {
          this.completeMission();
          return;
        }
      }
    }

    const ty =
      m.id === 5 && m.stepIndex === 2
        ? this.map.waterLevel
        : this.world.getGroundHeight(m.targetX, m.targetZ);
    m.distanceMeters = this.nav3d.update(
      this.elapsed,
      this.playerX,
      this.playerY,
      this.playerZ,
      Boolean(this.playerVehicle),
      m.targetX,
      ty,
      m.targetZ,
      m.waypointRole,
      showBeacon,
      (x, z) => this.world.getGroundHeight(x, z)
    );
  }

  private completeMission(): void {
    const m = this.activeMission;
    if (!m) return;
    const def = this.map.missions.find((d) => d.id === m.id);
    const reward = def?.reward ?? 5000;
    const durationSec = Math.max(1, Math.round(this.elapsed - this.missionStartTime));
    this.addCash(reward);
    this.wantedHeat = 0;
    this.wantedEvadeTimer = 0;
    if (!this.save.completedMissions.includes(m.id)) {
      this.save.completedMissions.push(m.id);
    }
    const unlockedByMission = this.map.unions.find(
      (u) => u.unlockMissionId === m.id && !this.isUnionUnlocked(u.id)
    );
    if (unlockedByMission) {
      this.save.unlockedUnions.push(unlockedByMission.id);
      this.showToast(`${unlockedByMission.name.toUpperCase()} UNLOCKED!`, 'cash');
    }
    persistSave(this.save);
    this.sound.playMissionComplete();
    this.haptic(120);
    this.statusBanner = {
      kind: 'mission_complete',
      title: 'MISSION PASSED',
      subtitle: unlockedByMission
        ? `${def?.title ?? ''} • ${unlockedByMission.name} Unlocked`
        : def?.title ?? '',
      missionId: m.id,
      reward,
      durationSec
    };
    this.statusBannerTimer = 0; // Stays open until user clicks NEXT / RETRY / FREE ROAM
    this.activeMission = null;
    this.contrabandCrate.visible = false;
    this.nav3d.hide();
    this.clearMissionEntities();
    this.refreshBarrierVisibility();
  }

  private failMission(reason: string): void {
    const m = this.activeMission;
    if (!m) return;
    this.statusBanner = {
      kind: 'mission_failed',
      title: 'MISSION FAILED',
      subtitle: reason,
      missionId: m.id
    };
    this.statusBannerTimer = 0; // Stays open until user clicks RETRY / FREE ROAM
    this.activeMission = null;
    this.contrabandCrate.visible = false;
    this.nav3d.hide();
    this.clearMissionEntities();
    this.refreshBarrierVisibility();
  }

  private stepFX(dt: number): void {
    this.tracers = this.tracers.filter((t) => {
      t.life -= dt;
      if (t.life <= 0) {
        this.scene.remove(t.line);
        t.line.geometry.dispose();
        return false;
      }
      return true;
    });

    this.particles = this.particles.filter((p) => {
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        return false;
      }
      p.vy -= 14 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y = Math.max(0.1, p.mesh.position.y + p.vy * dt);
      p.mesh.position.z += p.vz * dt;
      const ratio = p.life / p.maxLife;
      p.mesh.scale.setScalar(0.5 + (1 - ratio) * p.scaleRate);
      (p.mesh.material as THREE.MeshBasicMaterial).opacity = ratio;
      return true;
    });

    this.grenades = this.grenades.filter((g) => {
      g.fuse -= dt;
      g.vy -= 21 * dt;
      g.x += g.vx * dt;
      g.y += g.vy * dt;
      g.z += g.vz * dt;
      const gy = this.world.getGroundHeight(g.x, g.z) + 0.2;
      if (g.y < gy) {
        g.y = gy;
        g.vy *= -0.35;
        g.vx *= 0.6;
        g.vz *= 0.6;
      }
      g.mesh.position.set(g.x, g.y, g.z);
      if (g.fuse <= 0) {
        this.scene.remove(g.mesh);
        this.triggerExplosion(g.x, g.y, g.z, 11.5);
        return false;
      }
      return true;
    });

    this.fireballs = this.fireballs.filter((fb) => {
      fb.life -= dt;
      if (fb.life <= 0) {
        this.scene.remove(fb.mesh);
        fb.mesh.geometry.dispose();
        (fb.mesh.material as THREE.Material).dispose();
        return false;
      }
      const p = 1 - fb.life / fb.maxLife;
      const sc = 0.8 + p * fb.maxScale;
      fb.mesh.scale.set(sc, sc * 0.88, sc);
      const fm = fb.mesh.material as THREE.MeshBasicMaterial;
      fm.opacity = (1 - p) * 0.92;
      fm.color.set(p < 0.3 ? '#fef08a' : p < 0.65 ? '#f97316' : '#374151');
      return true;
    });

    this.shockwaves = this.shockwaves.filter((sw) => {
      sw.life -= dt;
      if (sw.life <= 0) {
        this.scene.remove(sw.mesh);
        sw.mesh.geometry.dispose();
        (sw.mesh.material as THREE.Material).dispose();
        return false;
      }
      const p = 1 - sw.life / sw.maxLife;
      const sc = 1.0 + p * sw.maxScale;
      sw.mesh.scale.set(sc, sc, 1);
      (sw.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.8;
      return true;
    });
  }

  private updateCamera(dt: number): void {
    const targetPos = new THREE.Vector3();
    const targetLook = new THREE.Vector3();

    if (this.cameraMode === 'drone') {
      const alt = this.playerVehicle ? 56 : 46;
      targetPos.set(this.playerX, this.playerY + alt, this.playerZ + 22);
      targetLook.set(this.playerX, this.playerY + 1, this.playerZ - 2);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, 54, Math.min(1, dt * 6));
    } else {
      const inVeh = Boolean(this.playerVehicle);
      const speed = this.playerVehicle ? Math.abs(this.playerVehicle.speed) : 0;
      const dist = inVeh ? (this.playerVehicle!.type === 'bus' ? 16.5 : 10.5 + speed * 0.14) : 6.8;
      const height = inVeh ? (this.playerVehicle!.type === 'bus' ? 6.5 : 3.8 + this.camPitch * 4.5) : 2.9 + this.camPitch * 3.8;
      targetPos.set(
        this.playerX + Math.sin(this.camYaw) * dist,
        this.playerY + height,
        this.playerZ + Math.cos(this.camYaw) * dist
      );
      targetLook.set(
        this.playerX - Math.sin(this.camYaw) * (inVeh ? 4.5 : 1.5),
        this.playerY + (inVeh ? 1.8 : 1.6),
        this.playerZ - Math.cos(this.camYaw) * (inVeh ? 4.5 : 1.5)
      );
      const desiredFov = inVeh ? 62 + Math.min(14, speed * 0.35) : this.input.sprinting ? 68 : 62;
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, desiredFov, Math.min(1, dt * 5));
    }
    this.camera.updateProjectionMatrix();

    const lerpRate = Math.min(1, dt * (this.cameraMode === 'drone' ? 6 : 9));
    this.camCurrentPos.lerp(targetPos, lerpRate);
    this.camCurrentLook.lerp(targetLook, lerpRate);

    // Recoil / explosion camera shake
    const sx = (Math.random() - 0.5) * this.shakeAmount;
    const sy = (Math.random() - 0.5) * this.shakeAmount;
    this.camera.position.set(this.camCurrentPos.x + sx, this.camCurrentPos.y + sy, this.camCurrentPos.z);
    this.camera.lookAt(this.camCurrentLook);
  }

  private emitHud(timeLabel: string, weatherLabel: string): void {
    const loc = this.getCurrentLocation();
    const nearVeh = this.playerVehicle ? null : this.findNearestEnterableVehicle();
    const garage = this.map.garages[0];
    const nearGarage = Boolean(
      garage && Math.hypot(this.playerX - garage.x, this.playerZ - garage.z) < garage.radius
    );

    const blips: MinimapBlip[] = [];
    if (garage) {
      blips.push({ x: garage.x, z: garage.z, kind: 'garage' });
    }
    blips.push({ x: this.gunShopPos.x, z: this.gunShopPos.z, kind: 'gunshop' });
    blips.push({ x: this.hospitalSpawn.x, z: this.hospitalSpawn.z, kind: 'hospital' });
    for (const it of this.lootSystem.getActiveItems()) {
      if (!it.active) continue;
      const color =
        it.kind === 'cash'
          ? '#4ade80'
          : it.kind === 'weapon'
          ? '#fbbf24'
          : it.kind === 'medkit'
          ? '#f87171'
          : '#38bdf8';
      blips.push({ x: it.x, z: it.z, kind: 'loot', color });
    }
    for (const v of this.vehicles) {
      if (v.destroyed || v.occupiedByPlayer) continue;
      if (v.type === 'boat') blips.push({ x: v.x, z: v.z, kind: 'boat' });
      else if (v.isPolice) blips.push({ x: v.x, z: v.z, kind: 'police', flashing: this.wantedHeat >= 1 });
      else if (v.isConvoy) blips.push({ x: v.x, z: v.z, kind: 'rival', flashing: true });
      else blips.push({ x: v.x, z: v.z, kind: 'vehicle' });
    }
    for (const n of this.npcs) {
      if (!n.alive) continue;
      if (n.role === 'police' && this.wantedHeat >= 1) blips.push({ x: n.x, z: n.z, kind: 'police' });
      else if (n.role === 'rival') blips.push({ x: n.x, z: n.z, kind: 'rival' });
    }
    if (this.activeMission) {
      blips.push({
        x: this.activeMission.targetX,
        z: this.activeMission.targetZ,
        kind: 'mission',
        flashing: true
      });
    }

    // Project Auto-Aim Lock-On Reticle
    let lockOn: LockOnScreenTarget | null = null;
    if (this.screen === 'playing' && this.settings.autoAim && !this.playerDead) {
      const target = this.findAutoAimTarget();
      if (target) {
        this.projVec.set(target.x, target.y, target.z).project(this.camera);
        if (this.projVec.z < 1) {
          lockOn = {
            x: (this.projVec.x + 1) * 0.5,
            y: (1 - this.projVec.y) * 0.5,
            role: target.role,
            hpRatio: target.hpRatio
          };
        }
      }
    }

    // Compute Screen-Edge Dynamic Pointer Arrow for active mission waypoint (both LIVE & DRONE modes!)
    let edgePointer: ScreenEdgePointer | null = null;
    if (this.screen === 'playing' && this.activeMission) {
      const m = this.activeMission;
      const roleColor =
        m.waypointRole === 'red'
          ? '#ef4444'
          : m.waypointRole === 'green'
          ? '#22c55e'
          : m.waypointRole === 'cyan'
          ? '#22d3ee'
          : '#facc15';
      this.projVec.set(m.targetX, 1.8, m.targetZ).project(this.camera);
      let sx = (this.projVec.x + 1) * 0.5;
      let sy = (1 - this.projVec.y) * 0.5;
      const isBehind = this.projVec.z > 1;
      if (isBehind) {
        sx = 1 - sx;
        sy = 1 - sy;
      }
      const outOfView = isBehind || sx < 0.06 || sx > 0.94 || sy < 0.1 || sy > 0.9;
      if (outOfView) {
        const dx = sx - 0.5;
        const dy = sy - 0.5;
        const ang = Math.atan2(dy, dx);
        const radX = 0.42;
        const radY = 0.36;
        const clampedX = 0.5 + Math.cos(ang) * radX;
        const clampedY = 0.5 + Math.sin(ang) * radY;
        edgePointer = {
          x: clampedX,
          y: clampedY,
          angleDeg: (ang * 180) / Math.PI + 90,
          distanceMeters: m.distanceMeters,
          color: roleColor
        };
      }
    }

    const nearGunShop =
      !this.playerDead &&
      Math.hypot(this.playerX - this.gunShopPos.x, this.playerZ - this.gunShopPos.z) <
        this.gunShopPos.radius;

    // Project floating pickup popups (+৳ 250 / +AMMO / +HP / +ARMOR)
    const floatingPopups: FloatingPopup[] = [];
    for (const p of this.popups) {
      this.projVec.set(p.x, p.y, p.z).project(this.camera);
      if (this.projVec.z < 1) {
        floatingPopups.push({
          id: p.id,
          text: p.text,
          color: p.color,
          x: (this.projVec.x + 1) * 0.5,
          y: (1 - this.projVec.y) * 0.5,
          alpha: Math.max(0, Math.min(1, 1 - p.age / p.maxAge))
        });
      }
    }

    const weapon = WEAPON_LIST[this.currentWeaponIdx];

    this.onHudUpdate({
      health: Math.round(this.playerHp),
      maxHealth: this.playerMaxHp,
      armor: Math.round(this.playerArmor),
      maxArmor: this.playerMaxArmor,
      cash: this.save.cash,
      wantedStars: Math.floor(this.wantedHeat),
      wantedEvadeRatio:
        this.wantedHeat > 0 ? Math.max(0, Math.min(1, this.wantedEvadeTimer / 22)) : 0,
      energy: this.playerEnergy,
      inVehicle: Boolean(this.playerVehicle),
      vehicleLabel: this.playerVehicle ? VEHICLE_STATS[this.playerVehicle.type].label : '',
      vehicleHpRatio: this.playerVehicle ? this.playerVehicle.hp / this.playerVehicle.maxHp : 1,
      speedKmh: this.playerVehicle ? Math.round(Math.abs(this.playerVehicle.speed) * 3.6) : 0,
      isBoat: this.playerVehicle?.type === 'boat',
      canEnterVehicle: Boolean(nearVeh),
      nearbyVehicleLabel: nearVeh ? VEHICLE_STATS[nearVeh.type].label : '',
      nearGarage,
      garageCost: garage?.cost ?? 1000,
      nearGunShop,
      bustedProgress: Math.max(0, Math.min(1, this.bustedTimer / 1.8)),
      nearbyLockedUnion: this.getNearbyLockedUnion(),
      unlockedUnionsCount: this.save.unlockedUnions.length,
      totalUnionsCount: this.map.unions.length,
      weapon,
      ammo: this.ammoMap[weapon.id],
      locationName: loc.name,
      zoneType: loc.type,
      cameraMode: this.cameraMode,
      fps: this.currentFps,
      timeLabel,
      weatherLabel,
      playerX: this.playerX,
      playerZ: this.playerZ,
      playerYaw: this.playerYaw,
      cameraYaw: this.camYaw,
      blips,
      mission: this.activeMission ? { ...this.activeMission } : null,
      edgePointer,
      lockOn,
      floatingPopups,
      damageFlash: this.damageFlash,
      toastMessage: this.toastMessage,
      toastType: this.toastType,
      statusBanner: this.statusBanner
    });
  }

  public getMapConfig(): MapConfig {
    return this.map;
  }

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    this.renderer.dispose();
  }
}
