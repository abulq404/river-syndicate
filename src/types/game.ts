export type GameScreen =
  | 'splash'
  | 'menu'
  | 'playing'
  | 'paused';

export type WeaponId = 'fist' | 'pistol' | 'smg' | 'shotgun' | 'ar' | 'grenade';

export interface WeaponDef {
  id: WeaponId;
  name: string;
  shortName: string;
  damage: number;
  fireRate: number; // shots per second
  range: number;
  spread: number;
  pellets: number;
  maxAmmo: number; // -1 for infinite
  explosionRadius?: number;
  color: string;
}

export const WEAPON_LIST: WeaponDef[] = [
  {
    id: 'fist',
    name: 'Fists',
    shortName: 'FIST',
    damage: 24,
    fireRate: 2.2,
    range: 2.8,
    spread: 0,
    pellets: 1,
    maxAmmo: -1,
    color: '#eab308'
  },
  {
    id: 'pistol',
    name: '9mm Pistol',
    shortName: '9MM',
    damage: 28,
    fireRate: 3.4,
    range: 42,
    spread: 0.03,
    pellets: 1,
    maxAmmo: -1,
    color: '#94a3b8'
  },
  {
    id: 'smg',
    name: 'Compact SMG',
    shortName: 'SMG',
    damage: 16,
    fireRate: 10.5,
    range: 38,
    spread: 0.075,
    pellets: 1,
    maxAmmo: 180,
    color: '#38bdf8'
  },
  {
    id: 'shotgun',
    name: 'Pump Shotgun',
    shortName: 'SHG',
    damage: 18,
    fireRate: 1.15,
    range: 24,
    spread: 0.16,
    pellets: 5,
    maxAmmo: 48,
    color: '#f97316'
  },
  {
    id: 'ar',
    name: 'Assault Rifle',
    shortName: 'AR-15',
    damage: 26,
    fireRate: 7.2,
    range: 62,
    spread: 0.04,
    pellets: 1,
    maxAmmo: 150,
    color: '#22c55e'
  },
  {
    id: 'grenade',
    name: 'Frag Grenade',
    shortName: 'GRN',
    damage: 130,
    fireRate: 0.8,
    range: 28,
    spread: 0.02,
    pellets: 1,
    maxAmmo: 8,
    explosionRadius: 11,
    color: '#ef4444'
  }
];

export type VehicleType =
  | 'cng'
  | 'bike'
  | 'police'
  | 'bus'
  | 'sports'
  | 'pickup'
  | 'boat';

export interface VehicleStats {
  type: VehicleType;
  label: string;
  maxSpeed: number;
  accel: number;
  turnRate: number;
  maxHp: number;
  halfWidth: number;
  halfLength: number;
  seatHeight: number;
  isWater?: boolean;
  driftGrip: number;
}

export const VEHICLE_STATS: Record<VehicleType, VehicleStats> = {
  cng: {
    type: 'cng',
    label: 'CNG Auto',
    maxSpeed: 22,
    accel: 16,
    turnRate: 2.8,
    maxHp: 110,
    halfWidth: 0.95,
    halfLength: 1.65,
    seatHeight: 0.62,
    driftGrip: 4.0
  },
  bike: {
    type: 'bike',
    label: 'Street Bike',
    maxSpeed: 38,
    accel: 28,
    turnRate: 3.1,
    maxHp: 90,
    halfWidth: 0.55,
    halfLength: 1.15,
    seatHeight: 0.82,
    driftGrip: 5.0
  },
  police: {
    type: 'police',
    label: 'Police Patrol',
    maxSpeed: 32,
    accel: 22,
    turnRate: 2.35,
    maxHp: 210,
    halfWidth: 1.15,
    halfLength: 2.45,
    seatHeight: 0.95,
    driftGrip: 4.5
  },
  bus: {
    type: 'bus',
    label: 'Highway Bus',
    maxSpeed: 24,
    accel: 11,
    turnRate: 1.45,
    maxHp: 380,
    halfWidth: 1.45,
    halfLength: 4.8,
    seatHeight: 1.4,
    driftGrip: 3.6
  },
  sports: {
    type: 'sports',
    label: 'GT Sports',
    maxSpeed: 42,
    accel: 30,
    turnRate: 2.55,
    maxHp: 160,
    halfWidth: 1.1,
    halfLength: 2.3,
    seatHeight: 0.65,
    driftGrip: 2.9
  },
  pickup: {
    type: 'pickup',
    label: 'Cargo 4x4',
    maxSpeed: 27,
    accel: 17,
    turnRate: 2.05,
    maxHp: 260,
    halfWidth: 1.2,
    halfLength: 2.6,
    seatHeight: 0.98,
    driftGrip: 4.2
  },
  boat: {
    type: 'boat',
    label: 'Speedboat',
    maxSpeed: 33,
    accel: 20,
    turnRate: 2.15,
    maxHp: 220,
    halfWidth: 1.25,
    halfLength: 2.95,
    seatHeight: 0.72,
    isWater: true,
    driftGrip: 2.0
  }
};

export type CharacterRole = 'player' | 'police' | 'civilian' | 'rival';

export interface ActiveMissionState {
  id: number;
  title: string;
  subtitle: string;
  objectiveText: string;
  timerRemaining: number | null;
  timerTotal: number | null;
  progressCurrent: number;
  progressTarget: number;
  stepIndex: number;
  stepTotal: number;
  distanceMeters: number;
  waypointRole: 'gold' | 'cyan' | 'red' | 'green';
  targetX: number;
  targetZ: number;
  targetLabel: string;
  phase: number;
}

export interface ScreenEdgePointer {
  x: number; // 0..1 viewport
  y: number; // 0..1 viewport
  angleDeg: number;
  distanceMeters: number;
  color: string;
}

export interface MinimapBlip {
  x: number;
  z: number;
  kind:
    | 'police'
    | 'rival'
    | 'vehicle'
    | 'mission'
    | 'garage'
    | 'landmark'
    | 'boat'
    | 'gunshop'
    | 'hospital'
    | 'loot';
  color?: string;
  flashing?: boolean;
}

export interface FloatingPopup {
  id: number;
  text: string;
  color: string;
  x: number; // 0..1 viewport
  y: number; // 0..1 viewport
  alpha: number; // 0..1
}

export interface GunShopItemDef {
  id: string;
  name: string;
  detail: string;
  price: number;
  weaponId?: WeaponId;
  ammoAmount?: number;
  armorAmount?: number;
  healAmount?: number;
}

export const GUN_SHOP_ITEMS: GunShopItemDef[] = [
  { id: 'smg_pack', name: 'SMG + 90 AMMO', detail: 'Rapid street SMG', price: 1800, weaponId: 'smg', ammoAmount: 90 },
  { id: 'shotgun_pack', name: 'SHOTGUN + 24 SHELLS', detail: 'Close-range power', price: 2400, weaponId: 'shotgun', ammoAmount: 24 },
  { id: 'ar_pack', name: 'ASSAULT RIFLE + 90', detail: 'Heavy rifle pack', price: 3600, weaponId: 'ar', ammoAmount: 90 },
  { id: 'grenade_pack', name: 'GRENADES x4', detail: 'Explosive blast', price: 1500, weaponId: 'grenade', ammoAmount: 4 },
  { id: 'armor_vest', name: 'ARMOR VEST', detail: 'Restore full armor', price: 900, armorAmount: 100 },
  { id: 'medkit_full', name: 'MEDKIT', detail: 'Restore full health', price: 600, healAmount: 100 }
];

export interface LockOnScreenTarget {
  x: number; // 0..1 viewport
  y: number; // 0..1 viewport
  role: CharacterRole | 'convoy';
  hpRatio: number;
}

export interface NearbyLockedUnion {
  id: string;
  name: string;
  cost: number;
  canAfford: boolean;
  roadName: string;
}

export interface HudSnapshot {
  health: number;
  maxHealth: number;
  armor: number;
  maxArmor: number;
  cash: number;
  wantedStars: number;
  wantedEvadeRatio: number; // 0..1
  energy: number; // 0..1 sprint/nitro
  inVehicle: boolean;
  vehicleLabel: string;
  vehicleHpRatio: number;
  speedKmh: number;
  isBoat: boolean;
  canEnterVehicle: boolean;
  nearbyVehicleLabel: string;
  nearGarage: boolean;
  garageCost: number;
  nearGunShop: boolean;
  bustedProgress: number; // 0..1
  nearbyLockedUnion: NearbyLockedUnion | null;
  unlockedUnionsCount: number;
  totalUnionsCount: number;
  weapon: WeaponDef;
  ammo: number; // -1 infinite
  locationName: string;
  zoneType: string;
  cameraMode: 'live' | 'drone';
  fps: number;
  timeLabel: string;
  weatherLabel: string;
  playerX: number;
  playerZ: number;
  playerYaw: number;
  cameraYaw: number;
  blips: MinimapBlip[];
  mission: ActiveMissionState | null;
  edgePointer: ScreenEdgePointer | null;
  lockOn: LockOnScreenTarget | null;
  floatingPopups: FloatingPopup[];
  damageFlash: number; // 0..1
  toastMessage: string | null;
  toastType: 'info' | 'warn' | 'cash' | 'mission';
  statusBanner: {
    kind: 'wasted' | 'busted' | 'mission_complete' | 'mission_failed';
    title: string;
    subtitle: string;
    missionId?: number;
    reward?: number;
    durationSec?: number;
  } | null;
}

export interface InputState {
  moveX: number; // -1..1
  moveY: number; // -1..1 (positive = forward)
  steerButtons: number; // -1..1
  throttleButtons: number; // -1..1
  firing: boolean;
  sprinting: boolean;
  drifting: boolean;
  jumpRequested: boolean;
  rideRequested: boolean;
  weaponSwitchRequested: boolean;
  cameraDeltaYaw: number;
  cameraDeltaPitch: number;
}

export const GAME_IDENTITY = {
  title: 'RIVER SYNDICATE',
  developer: 'Developed by AHAMMED ULLAH NASIM',
  version: 'Version 1.0.0 (Build 2026.12.23 - Beta)',
  versionShort: 'Version 1.0.0',
  creditsLine:
    'RIVER SYNDICATE | Developed by AHAMMED ULLAH NASIM | Version 1.0.0 (Beta) | Build 2026.12.23 | Engine: WebGL Three.js'
};
