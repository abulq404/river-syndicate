export type GraphicsPreset = 'low' | 'medium' | 'high';
export type ShadowMode = 'off' | 'blob' | 'soft';
export type TimeOfDayMode = 'day' | 'sunset' | 'night' | 'auto';
export type WeatherMode = 'clear' | 'rain' | 'monsoon';
export type CameraMode = 'live' | 'drone';
export type DrivingControlMode = 'joystick' | 'buttons';

export interface GameSettings {
  // Audio
  masterSound: boolean;
  masterVolume: number; // 0..1
  sfxVolume: number; // 0..1
  engineVolume: number; // 0..1
  ambientVolume: number; // 0..1
  bgmEnabled: boolean;

  // Graphics
  graphicsPreset: GraphicsPreset;
  resolutionScale: 0.7 | 0.85 | 1.0;
  dynamicShadows: ShadowMode;
  antiAliasing: boolean;
  showFps: boolean;
  timeOfDay: TimeOfDayMode;
  weather: WeatherMode;
  drawDistance: number; // 220..650

  // Controls
  defaultCameraMode: CameraMode;
  cameraSensitivity: number; // 0.3..2.0
  drivingControls: DrivingControlMode;
  autoAim: boolean;
  vibrationHaptics: boolean;
}

export const SETTINGS_STORAGE_KEY = 'river_syndicate_settings_v1';
export const SAVE_STORAGE_KEY = 'river_syndicate_save_v1';

export const DEFAULT_SETTINGS: GameSettings = {
  masterSound: true,
  masterVolume: 0.85,
  sfxVolume: 0.9,
  engineVolume: 0.7,
  ambientVolume: 0.55,
  bgmEnabled: true,

  graphicsPreset: 'medium',
  resolutionScale: 0.85,
  dynamicShadows: 'blob',
  antiAliasing: true,
  showFps: false,
  timeOfDay: 'day',
  weather: 'clear',
  drawDistance: 420,

  defaultCameraMode: 'live',
  cameraSensitivity: 1.0,
  drivingControls: 'joystick',
  autoAim: true,
  vibrationHaptics: true
};

export interface SaveProgress {
  cash: number;
  completedMissions: number[];
  unlockedUnions: string[];
  selectedMapId: string;
  highestWantedSurvived: number;
  totalTakedowns: number;
}

export const DEFAULT_SAVE: SaveProgress = {
  cash: 2500,
  completedMissions: [],
  unlockedUnions: ['borhanuddin_pourashava'],
  selectedMapId: 'borhanuddin',
  highestWantedSurvived: 0,
  totalTakedowns: 0
};

export function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: GameSettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSave(): SaveProgress {
  try {
    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SAVE, unlockedUnions: [...DEFAULT_SAVE.unlockedUnions] };
    const parsed = JSON.parse(raw) as Partial<SaveProgress>;
    const savedUnions = Array.isArray(parsed.unlockedUnions)
      ? parsed.unlockedUnions
      : ['borhanuddin_pourashava'];
    if (!savedUnions.includes('borhanuddin_pourashava')) {
      savedUnions.unshift('borhanuddin_pourashava');
    }
    return {
      ...DEFAULT_SAVE,
      ...parsed,
      completedMissions: Array.isArray(parsed.completedMissions)
        ? parsed.completedMissions
        : [],
      unlockedUnions: savedUnions
    };
  } catch {
    return { ...DEFAULT_SAVE, unlockedUnions: [...DEFAULT_SAVE.unlockedUnions] };
  }
}

export function persistSave(save: SaveProgress): void {
  try {
    localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Ignore storage quota errors
  }
}

export function applyPresetToSettings(
  settings: GameSettings,
  preset: GraphicsPreset
): GameSettings {
  if (preset === 'low') {
    return {
      ...settings,
      graphicsPreset: 'low',
      resolutionScale: 0.7,
      dynamicShadows: 'off',
      antiAliasing: false,
      drawDistance: 260
    };
  }
  if (preset === 'high') {
    return {
      ...settings,
      graphicsPreset: 'high',
      resolutionScale: 1.0,
      dynamicShadows: 'soft',
      antiAliasing: true,
      drawDistance: 560
    };
  }
  return {
    ...settings,
    graphicsPreset: 'medium',
    resolutionScale: 0.85,
    dynamicShadows: 'blob',
    antiAliasing: true,
    drawDistance: 420
  };
}
