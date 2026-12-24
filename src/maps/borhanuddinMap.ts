import type { ExclusionZone, FootballFieldDef, MapConfig } from './types';

// Real Borhanuddin Upazila, Bhola — 100% FLAT alluvial river delta (~0-2m elevation).
// Zero hills, zero mountains, zero nuclear towers.
// -X = West (Tetulia River), +X = East (Meghna River / Mirzakalu)
// -Z = North (Bhola / Power Plant / Town Bazar), +Z = South (Kalma / Akota Bazar / Charfasson)
const canalCenterZ = (x: number): number => 44 + Math.sin(x * 0.01) * 8;

const FOOTBALL_FIELDS: FootballFieldDef[] = [
  {
    id: 'field_modhyapara',
    name: 'Modhyapara Football Field',
    x: 42,
    z: -128,
    width: 46,
    length: 66,
    hasBleachers: true
  },
  {
    id: 'field_govt_high_school',
    name: 'Borhanuddin Govt. High School Playground',
    x: -102,
    z: -24,
    width: 40,
    length: 52,
    hasBleachers: true
  },
  {
    id: 'field_darun_bazar',
    name: 'Dorun Bazar School Field',
    x: 42,
    z: 168,
    width: 44,
    length: 56,
    hasBleachers: true
  }
];

const PONDS = [
  { id: 'pond_1', x: -162, z: -150, width: 32, depth: 22 },
  { id: 'pond_2', x: 164, z: 168, width: 34, depth: 24 },
  { id: 'pond_3', x: -176, z: 170, width: 28, depth: 20 },
  { id: 'pond_4', x: 168, z: -16, width: 26, depth: 22 },
  { id: 'pond_5', x: -104, z: -232, width: 24, depth: 18 },
  { id: 'pond_6', x: 86, z: 202, width: 26, depth: 18 }
];

const PADDY_PLOTS = [
  { x: -170, z: -238, width: 70, depth: 62, variant: 'green' as const },
  { x: 42, z: -318, width: 92, depth: 44, variant: 'gold' as const },
  { x: -150, z: -322, width: 88, depth: 44, variant: 'fresh' as const },
  { x: 172, z: -320, width: 74, depth: 46, variant: 'green' as const },
  { x: -168, z: 294, width: 82, depth: 56, variant: 'gold' as const },
  { x: 42, z: 298, width: 96, depth: 52, variant: 'green' as const },
  { x: 174, z: 296, width: 78, depth: 54, variant: 'fresh' as const },
  { x: -168, z: 18, width: 64, depth: 42, variant: 'gold' as const },
  { x: 174, z: -136, width: 58, depth: 48, variant: 'green' as const },
  { x: 178, z: 68, width: 56, depth: 42, variant: 'fresh' as const },
  { x: -100, z: 298, width: 78, depth: 54, variant: 'fresh' as const }
];

// Strict spatial exclusion zones: NO road segment, lane marking, sidewalk, curb, streetlight, tree, or building may overlap these.
const EXCLUSION_ZONES: ExclusionZone[] = [
  ...FOOTBALL_FIELDS.map((f) => ({
    id: f.id,
    name: f.name,
    kind: 'field' as const,
    minX: f.x - f.width * 0.5 - 5,
    maxX: f.x + f.width * 0.5 + 5,
    minZ: f.z - f.length * 0.5 - 5,
    maxZ: f.z + f.length * 0.5 + 5
  })),
  ...PONDS.map((p) => ({
    id: p.id,
    name: p.id,
    kind: 'pond' as const,
    minX: p.x - p.width * 0.5 - 3,
    maxX: p.x + p.width * 0.5 + 3,
    minZ: p.z - p.depth * 0.5 - 3,
    maxZ: p.z + p.depth * 0.5 + 3
  })),
  // Protected civic zones (schools, colleges, mosques, madrasas, temple)
  { id: 'ex_poly', name: 'Bhola Polytechnic Institute', kind: 'college', minX: -128, maxX: -82, minZ: -168, maxZ: -134 },
  { id: 'ex_jabbar', name: 'Govt. Abdul Jabbar College', kind: 'college', minX: 74, maxX: 112, minZ: -140, maxZ: -106 },
  { id: 'ex_mohila', name: 'Borhanuddin Mohila Degree College', kind: 'college', minX: -24, maxX: 12, minZ: -166, maxZ: -134 },
  { id: 'ex_hafiz', name: 'Hafiz Ibrahim College', kind: 'college', minX: -116, maxX: -72, minZ: 146, maxZ: 176 },
  { id: 'ex_kuwait', name: 'Kuwait Madrasa', kind: 'madrasa', minX: 144, maxX: 184, minZ: -126, maxZ: -96 },
  { id: 'ex_mosque', name: 'Moniram Bazar Mosque', kind: 'mosque', minX: 0, maxX: 30, minZ: -44, maxZ: -16 },
  { id: 'ex_temple', name: 'Borhanuddin Kendriya Mandir', kind: 'temple', minX: -182, maxX: -148, minZ: -122, maxZ: -90 }
];

export const BORHANUDDIN_MAP: MapConfig = {
  id: 'borhanuddin',
  name: 'Borhanuddin Upazila',
  region: 'Bhola District',
  versionLabel: 'Version 1.0.0 (Beta)',
  unlocked: true,
  worldHalfSize: 440,
  waterLevel: -0.95,
  playerSpawn: { x: -40, z: -26, yaw: Math.PI },
  policeStation: { x: -64, z: -104 },
  footballFields: FOOTBALL_FIELDS,
  ponds: PONDS,
  paddyPlots: PADDY_PLOTS,
  exclusionZones: EXCLUSION_ZONES,
  gasFlare: { x: 188, z: -246, height: 22 },
  water: {
    tetuliaMaxX: -265,
    meghnaMinX: 270,
    canalCenterZ,
    canalHalfWidth: 15
  },
  bridges: [
    {
      id: 'bridge_deula_talukder',
      name: 'Deula Talukder Hat Bridge',
      x: -40,
      z: canalCenterZ(-40),
      width: 18,
      length: 54,
      rotationY: 0,
      deckHeight: 3.1,
      style: 'concrete'
    },
    {
      id: 'bridge_kheyaghat',
      name: 'Kheyaghat Bridge',
      x: 122,
      z: canalCenterZ(122),
      width: 14,
      length: 54,
      rotationY: 0,
      deckHeight: 3.2,
      style: 'truss'
    }
  ],
  // Roads carefully routed AROUND all football fields, playgrounds, ponds, and civic buildings!
  roads: [
    {
      id: 'r890_highway',
      name: 'Bhola-Charfasson Highway (R890)',
      width: 15,
      isHighway: true,
      hasCenterLine: true,
      hasStreetlamps: true,
      hasSidewalks: true,
      surface: 'asphalt',
      points: [
        { x: -40, z: -350 },
        { x: -40, z: 340 }
      ]
    },
    {
      id: 'tetulia_embankment',
      name: 'Tetulia Riverfront Embankment Road',
      width: 11,
      hasCenterLine: true,
      hasStreetlamps: true,
      hasSidewalks: true,
      surface: 'asphalt',
      points: [
        { x: -225, z: -290 },
        { x: -225, z: 265 }
      ]
    },
    {
      id: 'mirzakalu_coastal',
      name: 'Mirzakalu Coastal Road',
      width: 11,
      hasCenterLine: true,
      hasStreetlamps: true,
      hasSidewalks: true,
      surface: 'asphalt',
      points: [
        { x: 225, z: -290 },
        { x: 225, z: 265 }
      ]
    },
    {
      id: 'power_plant_road',
      name: 'Power Plant Road',
      width: 12,
      hasCenterLine: true,
      hasStreetlamps: true,
      hasSidewalks: true,
      surface: 'asphalt',
      points: [
        { x: -225, z: -185 },
        { x: 225, z: -185 }
      ]
    },
    {
      id: 'town_bazar_road',
      name: 'Borhanuddin Town Connector',
      width: 12,
      hasCenterLine: true,
      hasStreetlamps: true,
      hasSidewalks: true,
      surface: 'asphalt',
      points: [
        { x: -225, z: -72 },
        { x: 225, z: -72 }
      ]
    },
    {
      id: 'kheyaghat_north_south',
      name: 'Kheyaghat Link Road',
      width: 11,
      hasCenterLine: true,
      hasStreetlamps: true,
      hasSidewalks: true,
      surface: 'asphalt',
      points: [
        { x: 122, z: -185 },
        { x: 122, z: 245 }
      ]
    },
    {
      id: 'south_deula_road',
      name: 'Deula - Dorun Bazar Road',
      width: 11,
      hasCenterLine: true,
      hasStreetlamps: true,
      hasSidewalks: true,
      surface: 'asphalt',
      points: [
        { x: -225, z: 120 },
        { x: 225, z: 120 }
      ]
    },
    {
      id: 'kalma_south_road',
      name: 'Akota Bazar - Debirchar Road',
      width: 11,
      hasCenterLine: true,
      hasStreetlamps: false,
      hasSidewalks: false,
      surface: 'brick',
      points: [
        { x: -225, z: 245 },
        { x: 225, z: 245 }
      ]
    },
    {
      id: 'north_link_road',
      name: 'Boro Manika - Gas Field Road',
      width: 10,
      hasCenterLine: false,
      hasStreetlamps: false,
      hasSidewalks: false,
      surface: 'brick',
      points: [
        { x: -225, z: -285 },
        { x: 225, z: -285 }
      ]
    }
  ],
  garages: [
    {
      id: 'talukder_hat_garage',
      name: 'Talukder Hat Garage',
      x: -60,
      z: -10,
      radius: 10,
      cost: 1000
    }
  ],
  zones: [
    { id: 'z_municipality', name: 'Borhanuddin Municipality', type: 'Municipality', x: -40, z: -105, radius: 66 },
    { id: 'z_town_bazar', name: 'Borhanuddin Town Bazar', type: 'Bazar', x: -40, z: -70, radius: 38 },
    { id: 'z_talukder_hat', name: 'Talukder Hat', type: 'Bazar', x: -40, z: -10, radius: 30 },
    { id: 'z_dorun_bazar', name: 'Dorun Bazar', type: 'Bazar', x: 42, z: 120, radius: 36 },
    { id: 'z_khayer_hat', name: 'Khayer Hat', type: 'Bazar', x: -156, z: -72, radius: 36 },
    { id: 'z_hajir_hat', name: 'Hajir Hat', type: 'Bazar', x: -148, z: 120, radius: 34 },
    { id: 'z_chan_miar_hat', name: 'Chan Miar Hat', type: 'Bazar', x: 168, z: 120, radius: 34 },
    { id: 'z_majam_bazar', name: 'Majam Bazar', type: 'Bazar', x: 168, z: -72, radius: 34 },
    { id: 'z_akota_bazar', name: 'Akota Bazar (Kalma)', type: 'Bazar', x: -40, z: 245, radius: 44 },
    { id: 'z_power_plant', name: 'Bhola 225 MW Combined Cycle Power Plant', type: 'Installation', x: 48, z: -228, radius: 62 },
    { id: 'z_gas_field', name: 'Shahbazpur Gas Field', type: 'Installation', x: 178, z: -234, radius: 48 },
    { id: 'z_helipad', name: 'Borhanuddin Helipad', type: 'Installation', x: -150, z: -228, radius: 30 },
    { id: 'z_gangapur_ghat', name: 'Gangapur Ghat', type: 'Riverfront', x: -242, z: 18, radius: 46 },
    { id: 'z_tetulia_park', name: 'Tetulia River View Park', type: 'Riverfront', x: -242, z: -130, radius: 52 },
    { id: 'z_mirzakalu', name: 'Mirzakalu Port', type: 'Riverfront', x: 242, z: 18, radius: 56 },
    { id: 'z_football', name: 'Modhyapara Football Field', type: 'Field', x: 42, z: -128, radius: 40 },
    { id: 'z_hs_field', name: 'Borhanuddin Govt. High School Playground', type: 'Field', x: -102, z: -24, radius: 34 },
    { id: 'z_darun_field', name: 'Dorun Bazar School Field', type: 'Field', x: 42, z: 168, radius: 36 },
    { id: 'z_boro_manika', name: 'Boro Manika', type: 'Union', x: -148, z: -285, radius: 44 },
    { id: 'z_deula', name: 'Deula Union', type: 'Union', x: 26, z: 26, radius: 42 },
    { id: 'z_gongapur', name: 'Gongapur Union', type: 'Union', x: -196, z: 72, radius: 40 },
    { id: 'z_hasannogor', name: 'Hasannogor Union', type: 'Union', x: -140, z: 242, radius: 40 },
    { id: 'z_kachia', name: 'Kachia Union', type: 'Union', x: 40, z: -285, radius: 44 },
    { id: 'z_kutuba', name: 'Kutuba Union', type: 'Union', x: 75, z: -128, radius: 38 },
    { id: 'z_pakshia', name: 'Pakshia Union', type: 'Union', x: 168, z: -142, radius: 40 },
    { id: 'z_sachra', name: 'Sachra Union', type: 'Union', x: 175, z: 242, radius: 42 },
    { id: 'z_tobgi', name: 'Tobgi Union', type: 'Union', x: -135, z: 196, radius: 42 },
    { id: 'z_char_algi', name: 'Char Algi', type: 'Union', x: 186, z: -38, radius: 36 },
    { id: 'z_bara_pata', name: 'Bara Pata', type: 'Union', x: -85, z: 196, radius: 36 },
    { id: 'z_debirchar', name: 'Debirchar', type: 'Union', x: 96, z: 248, radius: 40 }
  ],
  unions: [
    {
      id: 'borhanuddin_pourashava',
      name: 'Borhanuddin Pourashava',
      unlockCost: 0,
      defaultUnlocked: true,
      landmarks: [
        'Thana HQ',
        'Town Bazar',
        'Govt. Abdul Jabbar College',
        'Bhola Polytechnic Institute',
        'Borhanuddin Govt. High School',
        'Kuwait Madrasa',
        'Kendriya Mandir',
        'Chowdhury Bari',
        'Pandit Bari',
        'Kheyaghat Bridge',
        'Helipad'
      ],
      roads: ['Borhanuddin Town Connector', 'Kheyaghat Link Road'],
      centerX: -40,
      centerZ: -95,
      barriers: []
    },
    {
      id: 'deula',
      name: 'Deula Union',
      unlockCost: 20000,
      defaultUnlocked: false,
      unlockMissionId: 1,
      landmarks: [
        'Talukder Hat',
        'Majam Bazar',
        'Deula Talukder Hat Bridge',
        'Char Algi',
        'Modhyapara Football Field'
      ],
      roads: ['Chan Miar Hat–Hazir Hat Road (509215195)'],
      centerX: 26,
      centerZ: 26,
      barriers: [
        {
          id: 'bar_deula_bridge',
          x: -40,
          z: 14,
          width: 15,
          rotationY: 0,
          roadName: 'Deula Talukder Hat Bridge'
        },
        {
          id: 'bar_deula_east',
          x: 146,
          z: -72,
          width: 12,
          rotationY: Math.PI / 2,
          roadName: 'Chan Miar Hat–Hazir Hat Road (509215195)'
        }
      ]
    },
    {
      id: 'kutuba',
      name: 'Kutuba Union',
      unlockCost: 25000,
      defaultUnlocked: false,
      unlockMissionId: 3,
      landmarks: [
        'Bhola 225 MW Combined Cycle Power Plant',
        'Petmanika',
        'Dehular Khal Jetty'
      ],
      roads: ['Power Plant Road'],
      centerX: 48,
      centerZ: -228,
      barriers: [
        {
          id: 'bar_kutuba_r890',
          x: 2,
          z: -185,
          width: 12,
          rotationY: Math.PI / 2,
          roadName: 'Power Plant Road'
        },
        {
          id: 'bar_kutuba_kheya',
          x: 122,
          z: -172,
          width: 11,
          rotationY: 0,
          roadName: 'Power Plant Road'
        }
      ]
    },
    {
      id: 'pakshia',
      name: 'Pakshia Union',
      unlockCost: 30000,
      defaultUnlocked: false,
      landmarks: ['Noya Miar Hat'],
      roads: ['Pakshia Link Road'],
      centerX: 168,
      centerZ: -142,
      barriers: [
        {
          id: 'bar_pakshia_east',
          x: 142,
          z: -185,
          width: 12,
          rotationY: Math.PI / 2,
          roadName: 'Pakshia Link Road'
        }
      ]
    },
    {
      id: 'sachra',
      name: 'Sachra Union',
      unlockCost: 35000,
      defaultUnlocked: false,
      landmarks: [
        'Dorun Bazar',
        'Sona Bazar',
        'Deula Rajjab Ali Secondary School',
        'Mozammel Haque Chowdhury Secondary School',
        'Sachra Chowdhury Bari Jame Mosque'
      ],
      roads: ['Dorun Bazar–Sona Bazar Road'],
      centerX: 42,
      centerZ: 120,
      barriers: [
        {
          id: 'bar_sachra_south',
          x: 22,
          z: 120,
          width: 11,
          rotationY: Math.PI / 2,
          roadName: 'Dorun Bazar–Sona Bazar Road'
        },
        {
          id: 'bar_sachra_kheya',
          x: 122,
          z: 145,
          width: 11,
          rotationY: 0,
          roadName: 'Dorun Bazar–Sona Bazar Road'
        }
      ]
    },
    {
      id: 'kachia',
      name: 'Kachia Union',
      unlockCost: 40000,
      defaultUnlocked: false,
      unlockMissionId: 4,
      landmarks: [
        'Shahbazpur Gas Field',
        'Kunjerhat',
        'Kalir Hat',
        'Kachia Choumohonir Hat'
      ],
      roads: ['Bhola–Charfasson Highway (R890)'],
      centerX: 40,
      centerZ: -285,
      barriers: [
        {
          id: 'bar_kachia_r890',
          x: -40,
          z: -215,
          width: 15,
          rotationY: 0,
          roadName: 'Bhola–Charfasson Highway (R890)'
        },
        {
          id: 'bar_kachia_north',
          x: 145,
          z: -285,
          width: 10,
          rotationY: Math.PI / 2,
          roadName: 'Bhola–Charfasson Highway (R890)'
        }
      ]
    },
    {
      id: 'gangapur',
      name: 'Gangapur Union',
      unlockCost: 45000,
      defaultUnlocked: false,
      unlockMissionId: 2,
      landmarks: [
        'Joyar Hat',
        'Shantir Hat',
        'School Barir Hat',
        'Tetulia West Bank Ghats',
        'Khayer Hat / River View Park Corridor'
      ],
      roads: ['Tetulia Riverfront Embankment Road'],
      centerX: -225,
      centerZ: 18,
      barriers: [
        {
          id: 'bar_gangapur_west',
          x: -195,
          z: -72,
          width: 12,
          rotationY: Math.PI / 2,
          roadName: 'Khayer Hat / River View Park Corridor'
        },
        {
          id: 'bar_gangapur_sw',
          x: -195,
          z: 120,
          width: 11,
          rotationY: Math.PI / 2,
          roadName: 'Tetulia Riverfront Embankment Road'
        }
      ]
    },
    {
      id: 'boro_manika',
      name: 'Boro Manika Union',
      unlockCost: 50000,
      defaultUnlocked: false,
      landmarks: [
        'Banglabazar Hat',
        'Mollar Hat Bazar (Kuralia)',
        'Gofurganj Bazar'
      ],
      roads: [
        'Khayer Hat–Joyer Hat–Borhanuddin–Raniganj–Banglabazar Road (509212007)'
      ],
      centerX: -148,
      centerZ: -285,
      barriers: [
        {
          id: 'bar_boromanika_nw',
          x: -102,
          z: -285,
          width: 10,
          rotationY: Math.PI / 2,
          roadName: 'Khayer Hat–Joyer Hat–Borhanuddin–Raniganj–Banglabazar Road (509212007)'
        },
        {
          id: 'bar_boromanika_west',
          x: -145,
          z: -185,
          width: 12,
          rotationY: Math.PI / 2,
          roadName: 'Khayer Hat–Joyer Hat–Borhanuddin–Raniganj–Banglabazar Road (509212007)'
        }
      ]
    },
    {
      id: 'tobgi',
      name: 'Tobgi Union',
      unlockCost: 55000,
      defaultUnlocked: false,
      landmarks: ['Moniram Bazar', 'Munsher Hat', 'Dalal Bari'],
      roads: [
        'Tobgi Moniram–Munsher Hat–Dalal Bari Road (509215114)',
        'Dorga UP–Mirzakalu Road'
      ],
      centerX: -135,
      centerZ: 196,
      barriers: [
        {
          id: 'bar_tobgi_r890',
          x: -40,
          z: 175,
          width: 15,
          rotationY: 0,
          roadName: 'Tobgi Moniram–Munsher Hat–Dalal Bari Road (509215114)'
        },
        {
          id: 'bar_tobgi_south',
          x: -110,
          z: 245,
          width: 11,
          rotationY: Math.PI / 2,
          roadName: 'Dorga UP–Mirzakalu Road'
        }
      ]
    },
    {
      id: 'hasannagar',
      name: 'Hasannagar Union',
      unlockCost: 65000,
      defaultUnlocked: false,
      unlockMissionId: 5,
      landmarks: [
        'Mirzakalu (P.O. 8320)',
        'South Mirzakalu Hat',
        'Kazir Hat Bazar (Modhyam Dholi)',
        'Meghna Coastline'
      ],
      roads: ['Borhanganj–Sikderhat–Moniram–Mirzakalu Road (509212005)'],
      centerX: 225,
      centerZ: 18,
      barriers: [
        {
          id: 'bar_hasannagar_east',
          x: 185,
          z: 120,
          width: 11,
          rotationY: Math.PI / 2,
          roadName: 'Borhanganj–Sikderhat–Moniram–Mirzakalu Road (509212005)'
        },
        {
          id: 'bar_hasannagar_se',
          x: 185,
          z: 245,
          width: 11,
          rotationY: Math.PI / 2,
          roadName: 'Borhanganj–Sikderhat–Moniram–Mirzakalu Road (509212005)'
        },
        {
          id: 'bar_hasannagar_coast',
          x: 225,
          z: -22,
          width: 11,
          rotationY: 0,
          roadName: 'Borhanganj–Sikderhat–Moniram–Mirzakalu Road (509212005)'
        }
      ]
    }
  ],
  landmarks: [
    // Police Station (Borhanuddin Thana)
    {
      id: 'borhanuddin_thana',
      name: 'Borhanuddin Thana',
      shortLabel: 'POLICE THANA',
      x: -64,
      z: -104,
      width: 24,
      depth: 18,
      height: 10,
      style: 'police_station',
      color: '#1e3a5f',
      roofColor: '#0f172a',
      isProtectedCivic: true
    },
    // Talukder Hat Garage (snapped neatly west of R890 & south of Govt High School field)
    {
      id: 'talukder_garage_bldg',
      name: 'Talukder Hat Garage',
      shortLabel: 'RESPRAY & REPAIR',
      x: -74,
      z: -10,
      width: 14,
      depth: 12,
      height: 7.5,
      style: 'garage',
      color: '#334155',
      roofColor: '#0891b2'
    },
    // =========================================================================
    // BHOLA 225 MW COMBINED CYCLE POWER PLANT (Gas-based, Kutuba — ZERO Nuclear!)
    // =========================================================================
    {
      id: 'ccpp_turbine_hall_gas',
      name: 'Bhola 225 MW Gas Turbine Hall',
      shortLabel: '225 MW POWER PLANT',
      x: 34,
      z: -222,
      width: 42,
      depth: 20,
      height: 15,
      style: 'turbine_hall',
      color: '#cbd5e1',
      roofColor: '#3b6d9c'
    },
    {
      id: 'ccpp_turbine_hall_steam',
      name: 'Steam Turbine Generator Hall',
      x: 34,
      z: -248,
      width: 36,
      depth: 16,
      height: 13.5,
      style: 'turbine_hall',
      color: '#e2e8f0',
      roofColor: '#475569'
    },
    // Tall slim cylindrical steel HRSG Exhaust Stacks with red/white aviation stripes
    {
      id: 'ccpp_hrsg_stack_1',
      name: 'HRSG Exhaust Stack 1',
      x: 68,
      z: -220,
      width: 4.4,
      depth: 4.4,
      height: 40,
      style: 'hrsg_stack',
      color: '#f1f5f9'
    },
    {
      id: 'ccpp_hrsg_stack_2',
      name: 'HRSG Exhaust Stack 2',
      x: 82,
      z: -220,
      width: 4.4,
      depth: 4.4,
      height: 40,
      style: 'hrsg_stack',
      color: '#f1f5f9'
    },
    {
      id: 'ccpp_hrsg_stack_3',
      name: 'HRSG Bypass Stack 3',
      x: 96,
      z: -220,
      width: 4.0,
      depth: 4.0,
      height: 36,
      style: 'hrsg_stack',
      color: '#e2e8f0'
    },
    // Flat rectangular Air-Cooled Condenser / Fin-Fan Radiator Banks
    {
      id: 'ccpp_fin_fan_1',
      name: 'Air-Cooled Condenser Bank A',
      x: 80,
      z: -244,
      width: 24,
      depth: 14,
      height: 8.5,
      style: 'fin_fan',
      color: '#94a3b8'
    },
    {
      id: 'ccpp_fin_fan_2',
      name: 'Fin-Fan Radiator Bank B',
      x: 80,
      z: -260,
      width: 24,
      depth: 12,
      height: 7.5,
      style: 'fin_fan',
      color: '#94a3b8'
    },
    // Electrical Switchyard / Substation with lattice steel pylons & transformers
    {
      id: 'ccpp_switchyard',
      name: '230 kV Substation Switchyard',
      shortLabel: 'SWITCHYARD 230KV',
      x: -4,
      z: -236,
      width: 26,
      depth: 36,
      height: 16,
      style: 'switchyard',
      color: '#64748b',
      collides: true
    },
    // Control Building & Gatehouse
    {
      id: 'ccpp_control_bldg',
      name: 'Plant Control Building',
      x: -4,
      z: -206,
      width: 22,
      depth: 12,
      height: 9,
      style: 'modern',
      color: '#e2e8f0',
      roofColor: '#1e3a8a'
    },
    {
      id: 'ccpp_gatehouse',
      name: 'Power Plant Security Gate',
      x: 42,
      z: -198,
      width: 10,
      depth: 6,
      height: 4.5,
      style: 'gatehouse',
      color: '#f8fafc',
      roofColor: '#0284c7'
    },
    // Cylindrical Gas/Fuel Processing Tanks
    {
      id: 'ccpp_tank_1',
      name: 'Gas Fuel Processing Tank 1',
      x: 108,
      z: -242,
      width: 9.5,
      depth: 9.5,
      height: 14,
      style: 'fuel_tank',
      color: '#f8fafc'
    },
    {
      id: 'ccpp_tank_2',
      name: 'Condensate Storage Tank 2',
      x: 108,
      z: -258,
      width: 9.5,
      depth: 9.5,
      height: 12,
      style: 'fuel_tank',
      color: '#e2e8f0'
    },
    // =========================================================================
    // SHAHBAZPUR GAS FIELD (East of Power Plant)
    // =========================================================================
    {
      id: 'gas_tank_1',
      name: 'Shahbazpur Gas Field',
      shortLabel: 'SHAHBAZPUR GAS',
      x: 166,
      z: -214,
      width: 12,
      depth: 12,
      height: 14,
      style: 'fuel_tank',
      color: '#e2e8f0'
    },
    {
      id: 'gas_tank_2',
      name: 'Gas Processing Tank B',
      x: 186,
      z: -214,
      width: 12,
      depth: 12,
      height: 14,
      style: 'fuel_tank',
      color: '#cbd5e1'
    },
    {
      id: 'gas_control',
      name: 'Gas Field Control',
      x: 176,
      z: -248,
      width: 24,
      depth: 14,
      height: 9,
      style: 'turbine_hall',
      color: '#e2e8f0',
      roofColor: '#d97706'
    },
    // Helipad
    {
      id: 'borhanuddin_helipad',
      name: 'Borhanuddin Helipad',
      shortLabel: 'HELIPAD',
      x: -152,
      z: -228,
      width: 26,
      depth: 26,
      height: 0.3,
      style: 'helipad',
      color: '#475569',
      collides: false
    },
    // Protected Civic Landmarks (aligned neatly outside roads & fields)
    {
      id: 'bhola_polytechnic',
      name: 'Bhola Polytechnic Institute',
      shortLabel: 'POLYTECHNIC INST.',
      x: -105,
      z: -152,
      width: 34,
      depth: 16,
      height: 13.5,
      style: 'college',
      color: '#ede4d3',
      roofColor: '#b45309',
      isProtectedCivic: true
    },
    {
      id: 'abdul_jabbar_college',
      name: 'Govt. Abdul Jabbar College',
      shortLabel: 'ABDUL JABBAR COLLEGE',
      x: 92,
      z: -124,
      width: 28,
      depth: 16,
      height: 13,
      style: 'college',
      color: '#efe6d5',
      roofColor: '#1e3a8a',
      isProtectedCivic: true
    },
    {
      id: 'mohila_college',
      name: 'Borhanuddin Mohila Degree College',
      shortLabel: 'MOHILA COLLEGE',
      x: -6,
      z: -150,
      width: 26,
      depth: 14,
      height: 11,
      style: 'college',
      color: '#f5e8da',
      roofColor: '#be185d',
      isProtectedCivic: true
    },
    {
      id: 'hafiz_ibrahim_college',
      name: 'Hafiz Ibrahim College',
      shortLabel: 'HAFIZ IBRAHIM COLL.',
      x: -94,
      z: 160,
      width: 30,
      depth: 15,
      height: 12,
      style: 'college',
      color: '#e6eef5',
      roofColor: '#0f766e',
      isProtectedCivic: true
    },
    {
      id: 'govt_high_school',
      name: 'Borhanuddin Govt. High School',
      shortLabel: 'GOVT. HIGH SCHOOL',
      x: -138,
      z: -24,
      width: 20,
      depth: 30,
      height: 9.5,
      style: 'college',
      color: '#fef3c7',
      roofColor: '#b45309',
      isProtectedCivic: true
    },
    {
      id: 'darun_bazar_school',
      name: 'Dorun Bazar High School',
      shortLabel: 'DORUN SCHOOL',
      x: 84,
      z: 168,
      width: 18,
      depth: 28,
      height: 9,
      style: 'college',
      color: '#fef9c3',
      roofColor: '#0f766e',
      isProtectedCivic: true
    },
    {
      id: 'kuwait_madrasa',
      name: 'Kuwait Madrasa',
      shortLabel: 'KUWAIT MADRASA',
      x: 164,
      z: -110,
      width: 22,
      depth: 14,
      height: 10,
      style: 'mosque',
      color: '#f8fafc',
      roofColor: '#059669',
      isProtectedCivic: true
    },
    {
      id: 'moniram_mosque',
      name: 'Moniram Bazar Mosque',
      shortLabel: 'MONIRAM MOSQUE',
      x: 14,
      z: -30,
      width: 20,
      depth: 16,
      height: 11,
      style: 'mosque',
      color: '#f8fafc',
      roofColor: '#047857',
      isProtectedCivic: true
    },
    {
      id: 'kendriya_mandir',
      name: 'Borhanuddin Kendriya Mandir',
      shortLabel: 'KENDRIYA MANDIR',
      x: -164,
      z: -106,
      width: 18,
      depth: 16,
      height: 12,
      style: 'temple',
      color: '#fed7aa',
      roofColor: '#ea580c',
      isProtectedCivic: true
    },
    // Ghats & Ports
    {
      id: 'gangapur_ghat_shed',
      name: 'Gangapur Ghat',
      shortLabel: 'GANGAPUR GHAT',
      x: -246,
      z: 18,
      width: 14,
      depth: 22,
      height: 6,
      style: 'ghat_shed',
      color: '#9a3412',
      roofColor: '#2563eb'
    },
    {
      id: 'tetulia_view_pavilion',
      name: 'Tetulia River View Park',
      shortLabel: 'RIVER VIEW PARK',
      x: -246,
      z: -130,
      width: 14,
      depth: 16,
      height: 5.5,
      style: 'ghat_shed',
      color: '#f1f5f9',
      roofColor: '#0284c7'
    },
    {
      id: 'mirzakalu_port_shed',
      name: 'Mirzakalu Port Terminal',
      shortLabel: 'MIRZAKALU PORT',
      x: 246,
      z: 18,
      width: 16,
      depth: 30,
      height: 8,
      style: 'turbine_hall',
      color: '#cbd5e1',
      roofColor: '#d97706'
    },
    // Town Bazar blocks (snapped cleanly to roadside lots)
    { id: 'tb_1', name: 'Town Plaza', x: -12, z: -102, width: 16, depth: 12, height: 11, style: 'modern', color: '#e2e8f0' },
    { id: 'tb_2', name: 'Bazar Row East', x: -12, z: -56, width: 20, depth: 10, height: 6.5, style: 'bazaar', color: '#f1f5f9', roofColor: '#b91c1c' },
    { id: 'tb_3', name: 'Bazar Row West', x: -64, z: -56, width: 14, depth: 10, height: 6.8, style: 'bazaar', color: '#e2e8f0', roofColor: '#1d4ed8' },
    { id: 'tb_4', name: 'Municipality Annex', x: -64, z: -128, width: 18, depth: 12, height: 12.5, style: 'modern', color: '#f1f5f9' },
    { id: 'tb_5', name: 'Market Stall Alpha', x: -108, z: -56, width: 18, depth: 10, height: 5.5, style: 'bazaar', color: '#fef3c7', roofColor: '#15803d' },
    { id: 'kh_1', name: 'Khayer Hat Market', shortLabel: 'KHAYER HAT', x: -164, z: -54, width: 22, depth: 11, height: 6.2, style: 'bazaar', color: '#f1f5f9', roofColor: '#0369a1' },
    { id: 'th_1', name: 'Talukder Hat Shed', x: -12, z: -6, width: 18, depth: 10, height: 5.8, style: 'bazaar', color: '#f8fafc', roofColor: '#0f766e' },
    { id: 'db_1', name: 'Dorun Bazar Market', shortLabel: 'DORUN BAZAR', x: 42, z: 100, width: 24, depth: 12, height: 6.5, style: 'bazaar', color: '#f1f5f9', roofColor: '#c2410c' },
    { id: 'hh_1', name: 'Hajir Hat', shortLabel: 'HAJIR HAT', x: -152, z: 102, width: 20, depth: 12, height: 6, style: 'bazaar', color: '#f1f5f9', roofColor: '#15803d' },
    { id: 'cm_1', name: 'Chan Miar Hat', shortLabel: 'CHAN MIAR HAT', x: 168, z: 102, width: 22, depth: 12, height: 6, style: 'bazaar', color: '#fef3c7', roofColor: '#b91c1c' },
    { id: 'mb_1', name: 'Majam Bazar', shortLabel: 'MAJAM BAZAR', x: 168, z: -54, width: 22, depth: 11, height: 6, style: 'bazaar', color: '#f1f5f9', roofColor: '#0e7490' },
    { id: 'ak_1', name: 'Akota Bazar Complex', shortLabel: 'AKOTA BAZAR', x: -10, z: 224, width: 26, depth: 12, height: 7.5, style: 'bazaar', color: '#f1f5f9', roofColor: '#9a3412' },
    { id: 'ak_2', name: 'Kalma Depot', x: -72, z: 224, width: 20, depth: 13, height: 8.5, style: 'turbine_hall', color: '#cbd5e1', roofColor: '#334155' },
    // Union houses
    { id: 'v_1', name: 'Boro Manika House', x: -156, z: -265, width: 14, depth: 10, height: 6, style: 'house', color: '#f8fafc', roofColor: '#1e40af' },
    { id: 'v_2', name: 'Kachia Lodge', x: 38, z: -272, width: 15, depth: 10, height: 6.5, style: 'house', color: '#fef9c3', roofColor: '#92400e' },
    { id: 'v_3', name: 'Tobgi Residence', x: -140, z: 202, width: 14, depth: 10, height: 5.5, style: 'hut', color: '#f5f5f4', roofColor: '#57534e' },
    { id: 'v_4', name: 'Hasannogor House', x: -156, z: 264, width: 14, depth: 10, height: 6, style: 'house', color: '#e0f2fe', roofColor: '#0369a1' },
    { id: 'v_5', name: 'Debirchar Warehouse', x: 96, z: 226, width: 18, depth: 12, height: 7, style: 'turbine_hall', color: '#cbd5e1', roofColor: '#475569' },
    { id: 'v_6', name: 'Sachra Villa', x: 182, z: 264, width: 14, depth: 10, height: 6, style: 'house', color: '#fae8ff', roofColor: '#7e22ce' },
    { id: 'v_7', name: 'Char Algi Shed', x: 194, z: -18, width: 14, depth: 10, height: 5.8, style: 'hut', color: '#e7e5e4', roofColor: '#3f6212' },
    { id: 'v_8', name: 'Bara Pata Home', x: -10, z: 168, width: 14, depth: 10, height: 6, style: 'house', color: '#f8fafc', roofColor: '#0f766e' },
    { id: 'v_9', name: 'Deula North House', x: 42, z: 8, width: 14, depth: 10, height: 6.5, style: 'house', color: '#ffedd5', roofColor: '#b45309' },
    { id: 'v_10', name: 'Mirzakalu Customs', x: 198, z: 20, width: 16, depth: 14, height: 10, style: 'modern', color: '#cbd5e1' },
    { id: 'v_11', name: 'Riverfront Tea Stall', x: -206, z: -126, width: 12, depth: 8, height: 4.8, style: 'bazaar', color: '#fef3c7', roofColor: '#0284c7' }
  ],
  vehicleSpawns: [
    // Right near player spawn (Talukder Hat / R890)
    { type: 'sports', x: -35, z: -18, yaw: Math.PI, color: '#ef4444', isParked: true },
    { type: 'cng', x: -45, z: -38, yaw: 0, isParked: true },
    { type: 'bike', x: -51, z: -10, yaw: Math.PI * 0.5, color: '#f97316', isParked: true },
    // Police Patrols outside Borhanuddin Thana
    { type: 'police', x: -49.5, z: -104, yaw: 0, isPolice: true, isParked: true },
    { type: 'police', x: -45, z: -135, yaw: 0, isPolice: true },
    // Traffic on Highway R890
    { type: 'bus', x: -36, z: -175, yaw: 0 },
    { type: 'cng', x: -44, z: 145, yaw: Math.PI },
    { type: 'pickup', x: -36, z: 195, yaw: 0 },
    { type: 'sports', x: -44, z: -260, yaw: Math.PI, color: '#eab308' },
    // Power Plant / Gas Field / Connectors
    { type: 'pickup', x: 42, z: -190, yaw: Math.PI * 0.5, isParked: true },
    { type: 'bike', x: 142, z: -190, yaw: -Math.PI * 0.5, color: '#06b6d4', isParked: true },
    { type: 'cng', x: 56, z: 120, yaw: -Math.PI * 0.5 },
    { type: 'bus', x: -120, z: -72, yaw: Math.PI * 0.5 },
    { type: 'sports', x: -222, z: -120, yaw: 0, color: '#38bdf8', isParked: true },
    { type: 'cng', x: 222, z: 112, yaw: Math.PI },
    { type: 'pickup', x: 124, z: 170, yaw: Math.PI },
    { type: 'bike', x: -24, z: 242, yaw: Math.PI * 0.5, color: '#a855f7', isParked: true },
    { type: 'police', x: 120, z: -30, yaw: Math.PI, isPolice: true },
    // Docked Speedboats on Tetulia & Meghna Rivers
    { type: 'boat', x: -278, z: 18, yaw: Math.PI, isParked: true },
    { type: 'boat', x: -282, z: -130, yaw: 0, isParked: true },
    { type: 'boat', x: 282, z: 22, yaw: 0, isParked: true },
    { type: 'boat', x: 286, z: -48, yaw: Math.PI, isParked: true }
  ],
  missions: [
    {
      id: 1,
      title: 'Bazar Delivery',
      subtitle: 'Talukder Hat to Dorun Bazar',
      reward: 5000,
      description:
        'Cross Deula Talukder Hat Bridge and deliver the syndicate briefcase to Dorun Bazar before time runs out.',
      briefingLines: [
        'Checkpoint 1: Cross Deula Talukder Hat Bridge heading south on R890.',
        'Checkpoint 2: Turn east onto Deula - Dorun Bazar Road to the drop zone.'
      ],
      startX: -40,
      startZ: -18,
      startYaw: Math.PI,
      startVehicle: 'sports',
      timerSeconds: 80
    },
    {
      id: 2,
      title: 'Tetulia Escape',
      subtitle: '3-Star Riverfront Pursuit',
      reward: 8500,
      description:
        'Police raided Tetulia River View Park! Outrun a 3-star pursuit down the embankment road to Gangapur Ghat.',
      briefingLines: [
        'Objective 1: Break through the riverfront patrol ambush.',
        'Objective 2: Reach the green safe extraction zone at Gangapur Ghat.'
      ],
      startX: -225,
      startZ: -125,
      startYaw: Math.PI,
      startVehicle: 'bike',
      timerSeconds: 95
    },
    {
      id: 3,
      title: 'Power Plant Heist',
      subtitle: 'Bhola 225 MW Combined Cycle Plant',
      reward: 14000,
      description:
        'Infiltrate the gas turbine yard of Bhola 225 MW Power Plant, eliminate rival guards, and secure the contraband crate.',
      briefingLines: [
        'Objective 1: Neutralize 4 rival syndicate guards inside the turbine yard.',
        'Objective 2: Collect the cyan contraband crate beside the HRSG stacks.'
      ],
      startX: 18,
      startZ: -185,
      startYaw: Math.PI * 0.5,
      startVehicle: 'pickup'
    },
    {
      id: 4,
      title: 'Highway Intercept',
      subtitle: 'Highway R890 Convoy Ambush',
      reward: 18000,
      description:
        'Track down and destroy 2 rival syndicate cargo trucks racing south on Highway R890 toward Akota Bazar (Kalma).',
      briefingLines: [
        'Objective: Intercept and destroy both armored convoy trucks.',
        'Fail condition: If either truck reaches Akota Bazar, the mission fails.'
      ],
      startX: -40,
      startZ: -195,
      startYaw: Math.PI,
      startVehicle: 'sports',
      timerSeconds: 120
    },
    {
      id: 5,
      title: 'Mirzakalu Showdown',
      subtitle: 'Final Port Shootout & Extraction',
      reward: 30000,
      description:
        'Eliminate the rival syndicate bosses holding Mirzakalu Port, board the docked speedboat, and escape east across the Meghna River.',
      briefingLines: [
        'Objective 1: Eliminate all 5 rival bosses at Mirzakalu Port.',
        'Objective 2: Board a speedboat and reach the Meghna River extraction buoy.'
      ],
      startX: 205,
      startZ: 18,
      startYaw: Math.PI * 0.5,
      startVehicle: 'sports'
    }
  ]
};
