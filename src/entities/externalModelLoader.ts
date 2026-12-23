import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { CharacterRole } from '../types/game';

export interface LoadedExternalCharacter {
  scene: THREE.Group;
  mixer: THREE.AnimationMixer;
  actions: Record<string, THREE.AnimationAction>;
}

const MODEL_PATHS: Partial<Record<CharacterRole, string>> = {
  player: './models/player.glb',
  police: './models/police.glb',
  civilian: './models/civilian.glb',
  rival: './models/rival.glb'
};

const loader = new GLTFLoader();
const availabilityCache = new Map<string, boolean>();
const gltfCache = new Map<string, GLTF>();

/**
 * Checks whether an optional external rigged .glb model exists under public/models/.
 * If present, loads and prepares it with AnimationMixer.
 * If missing, silently returns null with zero console errors so procedural sculpted humanoids take over.
 */
export async function tryLoadExternalCharacter(
  role: CharacterRole
): Promise<LoadedExternalCharacter | null> {
  const url = MODEL_PATHS[role];
  if (!url) return null;

  try {
    let available = availabilityCache.get(url);
    if (available === undefined) {
      const res = await fetch(url, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') ?? '';
      available =
        res.ok &&
        !contentType.includes('text/html') &&
        Number(res.headers.get('content-length') ?? '1') > 0;
      availabilityCache.set(url, available);
    }
    if (!available) return null;

    let gltf = gltfCache.get(url);
    if (!gltf) {
      gltf = await loader.loadAsync(url);
      gltfCache.set(url, gltf);
    }

    const cloned = gltf.scene.clone(true);
    cloned.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });

    const mixer = new THREE.AnimationMixer(cloned);
    const actions: Record<string, THREE.AnimationAction> = {};
    for (const clip of gltf.animations) {
      actions[clip.name.toLowerCase()] = mixer.clipAction(clip);
    }

    return { scene: cloned, mixer, actions };
  } catch {
    availabilityCache.set(url, false);
    return null;
  }
}
