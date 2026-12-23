import { BORHANUDDIN_MAP } from './borhanuddinMap';
import type { MapConfig } from './types';

export interface MapRegistryEntry {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  unlocked: boolean;
  versionTag: string;
  description: string;
  config?: MapConfig;
}

export const MAP_REGISTRY: MapRegistryEntry[] = [
  {
    id: 'borhanuddin',
    name: 'Borhanuddin Upazila',
    subtitle: 'Bhola District — Rivers, Power Plant & Bazar Hubs',
    badge: 'PLAYABLE BETA',
    unlocked: true,
    versionTag: 'v1.0.0',
    description:
      'Full 3D river-island sandbox spanning the Tetulia River, Deula Khal bridges, Bhola 225 MW Power Plant, Shahbazpur Gas Field, Highway R890, and Mirzakalu Port.',
    config: BORHANUDDIN_MAP
  },
  {
    id: 'bhola_sadar',
    name: 'Bhola Sadar',
    subtitle: 'District HQ, Ilisha Ferry Ghat & Stadium District',
    badge: 'LOCKED — v1.1.0',
    unlocked: false,
    versionTag: 'v1.1.0',
    description:
      'Upcoming expansion introducing Bhola town core, Ilisha ferry terminal, harbor cargo cranes, and expanded syndicate turf wars.'
  },
  {
    id: 'lalmohan',
    name: 'Lalmohan',
    subtitle: 'Southern Highway, River Channels & Market Towns',
    badge: 'COMING SOON',
    unlocked: false,
    versionTag: 'v1.2.0',
    description:
      'Planned southern chapter extending Highway R890 with rural canals, smuggling convoys, and coastal outposts.'
  }
];

export function getActiveMap(mapId: string): MapConfig {
  const entry = MAP_REGISTRY.find((m) => m.id === mapId && m.unlocked && m.config);
  return entry?.config ?? BORHANUDDIN_MAP;
}
