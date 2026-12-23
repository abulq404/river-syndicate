import type { VehicleType } from '../types/game';

export interface MapVec2 {
  x: number;
  z: number;
}

export interface RoadDef {
  id: string;
  name: string;
  width: number;
  points: MapVec2[];
  hasCenterLine: boolean;
  isHighway?: boolean;
  hasStreetlamps?: boolean;
  hasSidewalks?: boolean;
  surface?: 'asphalt' | 'brick';
}

export interface BridgeDef {
  id: string;
  name: string;
  x: number;
  z: number;
  width: number;
  length: number;
  rotationY: number;
  deckHeight: number;
  style: 'concrete' | 'truss';
}

export interface WaterBounds {
  tetuliaMaxX: number;
  meghnaMinX: number;
  canalCenterZ: (x: number) => number;
  canalHalfWidth: number;
}

export interface ExclusionZone {
  id: string;
  name: string;
  kind: 'field' | 'pond' | 'mosque' | 'school' | 'college' | 'madrasa' | 'temple';
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface FootballFieldDef {
  id: string;
  name: string;
  x: number;
  z: number;
  width: number;
  length: number;
  hasBleachers?: boolean;
}

export interface PondDef {
  id: string;
  x: number;
  z: number;
  width: number;
  depth: number;
}

export interface PaddyPlotDef {
  x: number;
  z: number;
  width: number;
  depth: number;
  variant: 'green' | 'gold' | 'fresh';
}

export type BuildingStyle =
  | 'bazaar'
  | 'modern'
  | 'industrial'
  | 'turbine_hall'
  | 'hrsg_stack'
  | 'fin_fan'
  | 'switchyard'
  | 'fuel_tank'
  | 'gatehouse'
  | 'mosque'
  | 'temple'
  | 'college'
  | 'police_station'
  | 'garage'
  | 'house'
  | 'hut'
  | 'ghat_shed'
  | 'helipad';

export interface LandmarkDef {
  id: string;
  name: string;
  shortLabel?: string;
  x: number;
  z: number;
  width: number;
  depth: number;
  height: number;
  rotationY?: number;
  style: BuildingStyle;
  color: string;
  roofColor?: string;
  isProtectedCivic?: boolean;
  collides?: boolean;
}

export interface ZoneDef {
  id: string;
  name: string;
  type: 'Municipality' | 'Union' | 'Bazar' | 'Installation' | 'Landmark' | 'Riverfront' | 'Field';
  x: number;
  z: number;
  radius: number;
}

export interface VehicleSpawnDef {
  type: VehicleType;
  x: number;
  z: number;
  yaw: number;
  color?: string;
  isPolice?: boolean;
  isParked?: boolean;
}

export interface MissionDef {
  id: number;
  title: string;
  subtitle: string;
  reward: number;
  description: string;
  briefingLines: string[];
  startX: number;
  startZ: number;
  startYaw: number;
  startVehicle?: VehicleType;
  timerSeconds?: number;
}

export interface GarageDef {
  id: string;
  name: string;
  x: number;
  z: number;
  radius: number;
  cost: number;
}

export interface UnionBarrierDef {
  id: string;
  x: number;
  z: number;
  width: number;
  rotationY: number; // 0 = blocks Z movement (spans X), Math.PI/2 = blocks X movement (spans Z)
  roadName: string;
}

export interface UnionDef {
  id: string;
  name: string;
  unlockCost: number;
  defaultUnlocked: boolean;
  unlockMissionId?: number;
  landmarks: string[];
  roads: string[];
  centerX: number;
  centerZ: number;
  barriers: UnionBarrierDef[];
}

export interface MapConfig {
  id: string;
  name: string;
  region: string;
  versionLabel: string;
  unlocked: boolean;
  worldHalfSize: number;
  waterLevel: number;
  playerSpawn: { x: number; z: number; yaw: number };
  policeStation: { x: number; z: number };
  water: WaterBounds;
  roads: RoadDef[];
  bridges: BridgeDef[];
  landmarks: LandmarkDef[];
  zones: ZoneDef[];
  unions: UnionDef[];
  garages: GarageDef[];
  vehicleSpawns: VehicleSpawnDef[];
  missions: MissionDef[];
  footballFields: FootballFieldDef[];
  ponds: PondDef[];
  paddyPlots: PaddyPlotDef[];
  exclusionZones: ExclusionZone[];
  gasFlare: { x: number; z: number; height: number };
}
