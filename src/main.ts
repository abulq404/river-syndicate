import './ui/styles.css';
import { UIManager } from './ui/uiManager';
import { getActiveMap } from './maps/mapRegistry';
import {
  DEFAULT_SAVE,
  loadSave,
  loadSettings,
  type GameSettings,
  type SaveProgress
} from './types/settings';
import type { RiverSyndicateEngine } from './engine/gameEngine';

interface BootDebugHandle {
  stage: (text: string) => void;
  error: (title: string, details: string) => void;
  checkHide: () => void;
}

declare global {
  interface Window {
    __bootDebug?: BootDebugHandle;
    __showRuntimeError?: (title: string, details: string) => void;
  }
}

function setBootStage(text: string): void {
  if (window.__bootDebug && typeof window.__bootDebug.stage === 'function') {
    window.__bootDebug.stage(text);
  }
}

function reportError(title: string, err: unknown): void {
  const msg = err instanceof Error ? `${err.message}\n${err.stack ?? ''}` : String(err);
  if (window.__bootDebug && typeof window.__bootDebug.error === 'function') {
    window.__bootDebug.error(title, msg);
  } else if (typeof window.__showRuntimeError === 'function') {
    window.__showRuntimeError(title, msg);
  } else {
    console.error(`[${title}]`, err);
  }
}

setBootStage('STAGE 3: MODULE STARTED');

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
const uiRoot = document.getElementById('ui-root') as HTMLElement | null;

let settings: GameSettings = loadSettings();
const save: SaveProgress = loadSave();

let engine: RiverSyndicateEngine | null = null;
let ui: UIManager | null = null;

// Safe proxy object so Splash Screen & Main Menu render immediately without Three.js
const safeFallbackEngine = {
  getMapConfig: () => getActiveMap(save.selectedMapId),
  getSave: () => ({ ...DEFAULT_SAVE, ...save }),
  setScreen: () => undefined,
  startFreeRoam: () => undefined,
  startMission: () => undefined,
  restartActiveMission: () => undefined,
  toggleCameraMode: () => settings.defaultCameraMode,
  unlockUnion: () => false,
  resetUnions: () => undefined,
  updateInput: () => undefined,
  requestRide: () => undefined,
  requestJump: () => undefined,
  requestWeaponSwitch: () => undefined,
  addCameraDrag: () => undefined,
  updateSettings: () => undefined
} as unknown as RiverSyndicateEngine;

const engineFacade = new Proxy(safeFallbackEngine, {
  get(target, prop) {
    const src = (engine ?? target) as unknown as Record<PropertyKey, unknown>;
    const val = src[prop];
    return typeof val === 'function' ? val.bind(src) : val;
  }
}) as RiverSyndicateEngine;

// 1. Mount lightweight HTML/CSS Splash Screen & Main Menu IMMEDIATELY
if (!uiRoot) {
  reportError('DOM ERROR', '#ui-root element is missing from index.html');
} else {
  try {
    ui = new UIManager(uiRoot, engineFacade, settings, (updated) => {
      settings = updated;
      if (engine) {
        try {
          engine.updateSettings(updated);
        } catch (err) {
          reportError('SETTINGS UPDATE ERROR', err);
        }
      }
    });
    setBootStage('STAGE 4: UI MOUNTED');
  } catch (err) {
    reportError('UI INIT ERROR', err);
  }
}

// 2. Dynamically import Three.js & 3D game engine inside try/catch AFTER UI paints
const bootEngineAsync = async () => {
  if (!canvas) {
    reportError('CANVAS ERROR', '#game-canvas element is missing from index.html');
    return;
  }
  try {
    setBootStage('STAGE 5: WEBGL INIT');
    const mod = await import('./engine/gameEngine');
    const EngineCtor = mod.RiverSyndicateEngine;
    engine = new EngineCtor(
      canvas,
      settings,
      save,
      (snapshot) => {
        if (ui) ui.updateHud(snapshot);
      },
      () => {
        setBootStage('STAGE 6: FIRST FRAME RENDERED');
      }
    );
  } catch (err) {
    // Leave Main Menu completely usable over CSS gradient background and print error
    reportError('3D ENGINE LOAD ERROR', err);
  }
};

// Schedule after first frame so browser paints Splash/Menu immediately
if (typeof window.requestAnimationFrame === 'function') {
  window.requestAnimationFrame(() => {
    window.setTimeout(() => {
      void bootEngineAsync();
    }, 32);
  });
} else {
  window.setTimeout(() => {
    void bootEngineAsync();
  }, 50);
}

// Prevent pull-to-refresh and accidental scroll gestures on Android WebView
document.addEventListener(
  'touchmove',
  (e) => {
    const target = e.target as HTMLElement | null;
    if (!target || (!target.closest('.modal-body') && !target.closest('#boot-debug'))) {
      e.preventDefault();
    }
  },
  { passive: false }
);
