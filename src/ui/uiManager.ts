import { MAP_REGISTRY } from '../maps/mapRegistry';
import { GAME_IDENTITY, GUN_SHOP_ITEMS, type HudSnapshot } from '../types/game';
import {
  applyPresetToSettings,
  saveSettings,
  type GameSettings,
  type GraphicsPreset,
  type ShadowMode,
  type TimeOfDayMode,
  type WeatherMode
} from '../types/settings';
import type { RiverSyndicateEngine } from '../engine/gameEngine';
import { MinimapRenderer } from './minimap';
import {
  buildBriefingModalHtml,
  buildMissionResultModalHtml,
  renderScreenEdgePointer
} from './missionHud';

export class UIManager {
  private root: HTMLElement;
  private engine: RiverSyndicateEngine;
  private settings: GameSettings;
  private onSettingsChanged: (s: GameSettings) => void;

  private splashEl!: HTMLElement;
  private menuEl!: HTMLElement;
  private hudEl!: HTMLElement;
  private modalHost!: HTMLElement;

  private minimap!: MinimapRenderer;
  private joystickKnob!: HTMLElement;
  private joystickZone!: HTMLElement;
  private driveButtonsLeft!: HTMLElement;
  private actionRideBtn!: HTMLButtonElement;
  private actionDriftBtn!: HTMLButtonElement;
  private actionWeaponBtn!: HTMLButtonElement;
  private actionRunCircle!: SVGCircleElement;
  private camToggleBtn!: HTMLButtonElement;
  private damageVignette!: HTMLElement;
  private lockonEl!: HTMLElement;
  private edgePointerEl!: HTMLElement;
  private toastEl!: HTMLElement;
  private speedoEl!: HTMLElement;
  private unionPromptEl!: HTMLElement;
  private unionPromptTextEl!: HTMLElement;
  private unionUnlockBtn!: HTMLButtonElement;
  private nearbyUnionId: string | null = null;
  private gunShopPromptEl!: HTMLElement;
  private gunShopOpenBtn!: HTMLButtonElement;
  private popupLayerEl!: HTMLElement;
  private bustedMeterEl!: HTMLElement;
  private bustedFillEl!: HTMLElement;
  private missionBoxEl!: HTMLElement;
  private statusBannerEl!: HTMLElement;
  private lastResultKey = '';
  private fpsEl!: HTMLElement;
  private locEl!: HTMLElement;
  private starsEl!: HTMLElement;
  private hpFillEl!: HTMLElement;
  private armorFillEl!: HTMLElement;
  private cashEl!: HTMLElement;

  private activeSettingsTab: 'audio' | 'graphics' | 'controls' | 'gameplay' = 'graphics';
  private activeModal: 'none' | 'maps' | 'missions' | 'settings' | 'credits' | 'pause' = 'none';
  private lastScreen: 'splash' | 'menu' | 'playing' | 'paused' = 'splash';

  constructor(
    root: HTMLElement,
    engine: RiverSyndicateEngine,
    settings: GameSettings,
    onSettingsChanged: (s: GameSettings) => void
  ) {
    this.root = root;
    this.engine = engine;
    this.settings = settings;
    this.onSettingsChanged = onSettingsChanged;

    this.buildDOM();
    this.bindControls();
    this.runSplashSequence();
  }

  private buildDOM(): void {
    this.root.innerHTML = `
      <!-- Splash Screen -->
      <div id="splash-screen" class="splash-overlay pointer-on">
        <img class="splash-logo" src="./assets/river_syndicate_logo.png" alt="River Syndicate Logo" />
        <div class="brand-title">${GAME_IDENTITY.title}</div>
        <div class="brand-sub">${GAME_IDENTITY.developer}</div>
        <div class="brand-ver">${GAME_IDENTITY.version}</div>
        <div class="splash-bar-wrap">
          <div id="splash-fill" class="splash-bar-fill"></div>
        </div>
        <div id="splash-status" class="brand-ver">Initializing Borhanuddin 3D Engine...</div>
      </div>

      <!-- Main Menu -->
      <div id="main-menu" class="menu-overlay pointer-on hidden">
        <div class="menu-left">
          <div class="menu-header">
            <img src="./assets/river_syndicate_logo.png" alt="River Syndicate" />
            <div class="menu-title-block">
              <div class="menu-title">${GAME_IDENTITY.title}</div>
              <div class="menu-dev">${GAME_IDENTITY.developer}</div>
            </div>
          </div>
          <div class="menu-buttons">
            <button id="btn-play" class="menu-btn primary minimalist">PLAY</button>
            <button id="btn-maps" class="menu-btn minimalist">MAPS</button>
            <button id="btn-missions" class="menu-btn minimalist">MISSIONS</button>
            <button id="btn-settings" class="menu-btn minimalist">SETTINGS</button>
            <button id="btn-credits" class="menu-btn minimalist">CREDITS</button>
            <button id="btn-exit" class="menu-btn danger minimalist">EXIT</button>
          </div>
          <div class="menu-footer">
            <div>${GAME_IDENTITY.developer}</div>
            <div>${GAME_IDENTITY.version}</div>
          </div>
        </div>
      </div>

      <!-- In-Game HUD -->
      <div id="hud-layer" class="hud-layer hidden">
        <div id="cam-drag-zone" class="cam-drag-zone"></div>
        <div id="damage-vignette" class="damage-vignette"></div>

        <div class="hud-top-left">
          <div class="minimap-frame"><canvas id="minimap-canvas"></canvas></div>
          <div id="hud-location" class="location-pill">Borhanuddin Town Bazar</div>
        </div>

        <div id="mission-box" class="mission-box hidden">
          <div id="mission-title" class="mission-title"></div>
          <div id="mission-obj" class="mission-obj"></div>
          <div id="mission-timer" class="mission-timer"></div>
          <div id="mission-timer-bar" class="mission-timer-bar hidden"><div id="mission-timer-fill" class="mission-timer-bar-fill"></div></div>
        </div>

        <div id="edge-pointer" class="edge-pointer hidden">
          <div class="edge-arrow-icon"></div>
          <div class="edge-arrow-dist">0 m</div>
        </div>

        <div class="hud-top-right">
          <div class="hud-top-actions">
            <span id="hud-fps" class="fps-badge hidden">60 FPS</span>
            <button id="btn-cam" class="hud-chip-btn">CAM: LIVE</button>
            <button id="btn-pause" class="hud-chip-btn">PAUSE</button>
          </div>
          <div class="hud-stats-card">
            <div id="hud-stars" class="stars-row"></div>
            <div class="bar-row"><span style="color:#4ade80;width:16px">HP</span><div class="bar-track"><div id="hp-fill" class="bar-fill-hp" style="width:100%"></div></div></div>
            <div class="bar-row"><span style="color:#38bdf8;width:16px">AR</span><div class="bar-track"><div id="armor-fill" class="bar-fill-armor" style="width:60%"></div></div></div>
            <div class="cash-row">
              <span id="hud-cash">৳ 2,500</span>
              <span id="hud-env" style="font-size:9px;color:#94a3b8">GOLDEN</span>
            </div>
          </div>
        </div>

        <div id="popup-layer"></div>
        <div id="busted-meter" class="busted-meter hidden">
          <span>GETTING BUSTED</span>
          <div class="busted-bar-track"><div id="busted-fill" class="busted-bar-fill" style="width:0%"></div></div>
        </div>
        <div id="lockon-reticle" class="lockon-reticle hidden"></div>
        <div id="union-prompt" class="union-prompt hidden">
          <span id="union-prompt-text" class="union-prompt-text"></span>
          <button id="btn-unlock-union" class="union-unlock-btn">UNLOCK</button>
        </div>
        <div id="gunshop-prompt" class="union-prompt hidden">
          <span class="union-prompt-text">GUN SHOP</span>
          <button id="btn-open-gunshop" class="union-unlock-btn">OPEN</button>
        </div>
        <div id="toast-bar" class="toast-bar hidden"></div>
        <div id="speedo-pill" class="speedo-pill hidden"></div>

        <!-- Left Joystick -->
        <div id="joystick-zone" class="joystick-zone">
          <div id="joystick-knob" class="joystick-knob"></div>
        </div>

        <!-- Alternative Driving Buttons -->
        <div id="drive-buttons-left" class="drive-buttons-left hidden">
          <button id="btn-steer-left" class="ctrl-btn drive-pad">◀</button>
          <button id="btn-steer-right" class="ctrl-btn drive-pad">▶</button>
          <button id="btn-brake" class="ctrl-btn drive-pad">BRK</button>
          <button id="btn-gas" class="ctrl-btn drive-pad fire">GAS</button>
        </div>

        <!-- Right Action Cluster -->
        <div class="action-cluster">
          <button id="btn-weapon" class="ctrl-btn weapon">
            <span id="weapon-short">9MM</span>
            <span id="weapon-ammo" style="font-size:8px;color:#e2e8f0">INF</span>
          </button>
          <button id="btn-jump" class="ctrl-btn"><span>JUMP</span><span style="font-size:8px;opacity:0.7">ROLL</span></button>
          <button id="btn-ride" class="ctrl-btn ride"><span id="ride-label">RIDE</span></button>

          <button id="btn-drift" class="ctrl-btn"><span>DRIFT</span></button>
          <button id="btn-run" class="ctrl-btn">
            <svg class="energy-ring" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="29" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="3" />
              <circle id="run-energy-ring" cx="32" cy="32" r="29" fill="none" stroke="#22d3ee" stroke-width="3"
                stroke-dasharray="182" stroke-dashoffset="0" transform="rotate(-90 32 32)" />
            </svg>
            <span id="run-label">RUN</span>
          </button>
          <button id="btn-fire" class="ctrl-btn fire"><span>FIRE</span></button>
        </div>

        <div id="status-banner" class="status-banner hidden"></div>
      </div>

      <div id="modal-host"></div>
    `;

    this.splashEl = document.getElementById('splash-screen')!;
    this.menuEl = document.getElementById('main-menu')!;
    this.hudEl = document.getElementById('hud-layer')!;
    this.modalHost = document.getElementById('modal-host')!;

    this.minimap = new MinimapRenderer(
      document.getElementById('minimap-canvas') as HTMLCanvasElement,
      this.engine.getMapConfig()
    );
    this.joystickZone = document.getElementById('joystick-zone')!;
    this.joystickKnob = document.getElementById('joystick-knob')!;
    this.driveButtonsLeft = document.getElementById('drive-buttons-left')!;
    this.actionRideBtn = document.getElementById('btn-ride') as HTMLButtonElement;
    this.actionDriftBtn = document.getElementById('btn-drift') as HTMLButtonElement;
    this.actionWeaponBtn = document.getElementById('btn-weapon') as HTMLButtonElement;
    this.actionRunCircle = document.getElementById('run-energy-ring') as unknown as SVGCircleElement;
    this.camToggleBtn = document.getElementById('btn-cam') as HTMLButtonElement;
    this.damageVignette = document.getElementById('damage-vignette')!;
    this.lockonEl = document.getElementById('lockon-reticle')!;
    this.edgePointerEl = document.getElementById('edge-pointer')!;
    this.toastEl = document.getElementById('toast-bar')!;
    this.speedoEl = document.getElementById('speedo-pill')!;
    this.unionPromptEl = document.getElementById('union-prompt')!;
    this.unionPromptTextEl = document.getElementById('union-prompt-text')!;
    this.unionUnlockBtn = document.getElementById('btn-unlock-union') as HTMLButtonElement;
    this.gunShopPromptEl = document.getElementById('gunshop-prompt')!;
    this.gunShopOpenBtn = document.getElementById('btn-open-gunshop') as HTMLButtonElement;
    this.popupLayerEl = document.getElementById('popup-layer')!;
    this.bustedMeterEl = document.getElementById('busted-meter')!;
    this.bustedFillEl = document.getElementById('busted-fill')!;
    this.missionBoxEl = document.getElementById('mission-box')!;
    this.statusBannerEl = document.getElementById('status-banner')!;
    this.fpsEl = document.getElementById('hud-fps')!;
    this.locEl = document.getElementById('hud-location')!;
    this.starsEl = document.getElementById('hud-stars')!;
    this.hpFillEl = document.getElementById('hp-fill')!;
    this.armorFillEl = document.getElementById('armor-fill')!;
    this.cashEl = document.getElementById('hud-cash')!;
  }

  private runSplashSequence(): void {
    const fill = document.getElementById('splash-fill')!;
    const status = document.getElementById('splash-status')!;
    const steps = [
      { p: 25, t: 'Loading Tetulia & Meghna Rivers...' },
      { p: 55, t: 'Building Borhanuddin Landmarks & Bridges...' },
      { p: 82, t: 'Spawning CNG, Bikes, Buses & Police Patrols...' },
      { p: 100, t: 'Ready — Entering Borhanuddin!' }
    ];
    let i = 0;
    const tick = () => {
      if (i < steps.length) {
        fill.style.width = `${steps[i].p}%`;
        status.textContent = steps[i].t;
        i++;
        setTimeout(tick, 420);
      } else {
        setTimeout(() => {
          this.splashEl.classList.add('hidden');
          this.openMenu();
        }, 280);
      }
    };
    setTimeout(tick, 180);
  }

  public openMenu(): void {
    this.lastScreen = 'menu';
    this.closeModal();
    this.engine.setScreen('menu');
    this.hudEl.classList.add('hidden');
    this.menuEl.classList.remove('hidden');
    window.__bootDebug?.checkHide?.();
  }

  public enterGameplay(): void {
    this.lastScreen = 'playing';
    this.closeModal();
    this.menuEl.classList.add('hidden');
    this.hudEl.classList.remove('hidden');
    this.engine.setScreen('playing');
  }

  private bindControls(): void {
    // Menu buttons
    document.getElementById('btn-play')!.onclick = () => {
      this.enterGameplay();
      this.engine.startFreeRoam();
    };
    document.getElementById('btn-maps')!.onclick = () => this.openModal('maps');
    document.getElementById('btn-missions')!.onclick = () => this.openModal('missions');
    document.getElementById('btn-settings')!.onclick = () => this.openModal('settings');
    document.getElementById('btn-credits')!.onclick = () => this.openModal('credits');
    document.getElementById('btn-exit')!.onclick = () => {
      if (window.AndroidBridge?.exitApp) window.AndroidBridge.exitApp();
      else window.close();
    };

    // Top HUD buttons
    this.camToggleBtn.onclick = () => {
      const mode = this.engine.toggleCameraMode();
      this.camToggleBtn.textContent = mode === 'live' ? 'CAM: LIVE' : 'CAM: DRONE';
    };
    document.getElementById('btn-pause')!.onclick = () => {
      this.engine.setScreen('paused');
      this.openModal('pause');
    };
    this.unionUnlockBtn.onclick = () => {
      if (this.nearbyUnionId) {
        this.engine.unlockUnion(this.nearbyUnionId);
      }
    };
    this.gunShopOpenBtn.onclick = () => {
      this.openGunShopModal();
    };

    // Right action cluster
    const bindHold = (id: string, onDown: () => void, onUp: () => void) => {
      const el = document.getElementById(id)!;
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        onDown();
      });
      const up = () => onUp();
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
    };

    bindHold(
      'btn-fire',
      () => this.engine.updateInput({ firing: true }),
      () => this.engine.updateInput({ firing: false })
    );
    bindHold(
      'btn-run',
      () => this.engine.updateInput({ sprinting: true }),
      () => this.engine.updateInput({ sprinting: false })
    );
    bindHold(
      'btn-drift',
      () => this.engine.updateInput({ drifting: true }),
      () => this.engine.updateInput({ drifting: false })
    );

    // Alternative Driving Buttons
    bindHold(
      'btn-steer-left',
      () => this.engine.updateInput({ steerButtons: -1 }),
      () => this.engine.updateInput({ steerButtons: 0 })
    );
    bindHold(
      'btn-steer-right',
      () => this.engine.updateInput({ steerButtons: 1 }),
      () => this.engine.updateInput({ steerButtons: 0 })
    );
    bindHold(
      'btn-gas',
      () => this.engine.updateInput({ throttleButtons: 1 }),
      () => this.engine.updateInput({ throttleButtons: 0 })
    );
    bindHold(
      'btn-brake',
      () => this.engine.updateInput({ throttleButtons: -1 }),
      () => this.engine.updateInput({ throttleButtons: 0 })
    );

    this.actionRideBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.engine.requestRide();
    });
    document.getElementById('btn-jump')!.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.engine.requestJump();
    });
    this.actionWeaponBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.engine.requestWeaponSwitch();
    });

    // Left Virtual Joystick
    let joyPointerId: number | null = null;
    const maxDist = 42;
    this.joystickZone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      joyPointerId = e.pointerId;
      this.joystickZone.setPointerCapture(e.pointerId);
      handleJoy(e);
    });
    const handleJoy = (e: PointerEvent) => {
      const rect = this.joystickZone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = e.clientX - cx;
      let dy = e.clientY - cy;
      const d = Math.hypot(dx, dy);
      if (d > maxDist) {
        dx = (dx / d) * maxDist;
        dy = (dy / d) * maxDist;
      }
      this.joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.engine.updateInput({
        moveX: dx / maxDist,
        moveY: -dy / maxDist
      });
    };
    this.joystickZone.addEventListener('pointermove', (e) => {
      if (e.pointerId === joyPointerId) handleJoy(e);
    });
    const resetJoy = (e: PointerEvent) => {
      if (e.pointerId !== joyPointerId) return;
      joyPointerId = null;
      this.joystickKnob.style.transform = 'translate(0px, 0px)';
      this.engine.updateInput({ moveX: 0, moveY: 0 });
    };
    this.joystickZone.addEventListener('pointerup', resetJoy);
    this.joystickZone.addEventListener('pointercancel', resetJoy);

    // Camera Orbit Touch-Drag Zone
    const dragZone = document.getElementById('cam-drag-zone')!;
    let camPointerId: number | null = null;
    let lastX = 0;
    let lastY = 0;
    dragZone.addEventListener('pointerdown', (e) => {
      camPointerId = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    dragZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== camPointerId) return;
      this.engine.addCameraDrag(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX;
      lastY = e.clientY;
    });
    const endDrag = (e: PointerEvent) => {
      if (e.pointerId === camPointerId) camPointerId = null;
    };
    dragZone.addEventListener('pointerup', endDrag);
    dragZone.addEventListener('pointercancel', endDrag);

    // Keyboard fallback (handy on desktop / hardware keyboard)
    const keys = new Set<string>();
    const syncKeys = () => {
      const mx = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
      const my = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
      this.engine.updateInput({
        moveX: mx,
        moveY: my,
        steerButtons: mx,
        throttleButtons: my,
        sprinting: keys.has('ShiftLeft') || keys.has('ShiftRight'),
        drifting: keys.has('Space')
      });
    };
    window.addEventListener('keydown', (e) => {
      keys.add(e.code);
      if (e.code === 'KeyF' || e.code === 'KeyE') this.engine.requestRide();
      if (e.code === 'KeyQ') this.engine.requestWeaponSwitch();
      if (e.code === 'KeyC') {
        const mode = this.engine.toggleCameraMode();
        this.camToggleBtn.textContent = mode === 'live' ? 'CAM: LIVE' : 'CAM: DRONE';
      }
      if (e.code === 'Space') this.engine.requestJump();
      if (e.code === 'Escape' && this.lastScreen === 'playing') {
        this.engine.setScreen('paused');
        this.openModal('pause');
      }
      syncKeys();
    });
    window.addEventListener('keyup', (e) => {
      keys.delete(e.code);
      syncKeys();
    });
  }

  public updateHud(hud: HudSnapshot): void {
    if (this.lastScreen !== 'playing') return;

    this.minimap.render(hud);
    this.locEl.textContent = hud.locationName;
    this.cashEl.textContent = `৳ ${hud.cash.toLocaleString()}`;
    document.getElementById('hud-env')!.textContent = `${hud.timeLabel} • ${hud.weatherLabel}`;
    this.hpFillEl.style.width = `${Math.max(0, (hud.health / hud.maxHealth) * 100)}%`;
    this.armorFillEl.style.width = `${Math.max(0, (hud.armor / hud.maxArmor) * 100)}%`;

    // Wanted Stars (1–5)
    let starHtml = '';
    for (let i = 1; i <= 5; i++) {
      starHtml += `<span class="${i <= hud.wantedStars ? 'star-on' : 'star-off'}">★</span>`;
    }
    this.starsEl.innerHTML = starHtml;

    // FPS Counter
    if (this.settings.showFps) {
      this.fpsEl.classList.remove('hidden');
      this.fpsEl.textContent = `${hud.fps} FPS`;
    } else {
      this.fpsEl.classList.add('hidden');
    }

    // Driving vs On-Foot HUD state
    const useDriveBtns = hud.inVehicle && this.settings.drivingControls === 'buttons';
    this.joystickZone.classList.toggle('hidden', useDriveBtns);
    this.driveButtonsLeft.classList.toggle('hidden', !useDriveBtns);

    this.actionDriftBtn.style.opacity = hud.inVehicle ? '1' : '0.45';
    document.getElementById('run-label')!.textContent = hud.inVehicle ? 'NITRO' : 'RUN';
    document.getElementById('ride-label')!.textContent = hud.inVehicle
      ? 'EXIT'
      : hud.nearGarage
      ? 'REPAIR'
      : 'RIDE';
    this.actionRideBtn.classList.toggle('highlight', hud.canEnterVehicle || hud.nearGarage);

    const circumference = 182;
    this.actionRunCircle.setAttribute(
      'stroke-dashoffset',
      String(circumference * (1 - hud.energy))
    );

    // Weapon readout
    document.getElementById('weapon-short')!.textContent = hud.weapon.shortName;
    document.getElementById('weapon-ammo')!.textContent = hud.ammo < 0 ? 'INF' : String(hud.ammo);

    // Speedometer
    if (hud.inVehicle) {
      this.speedoEl.classList.remove('hidden');
      this.speedoEl.textContent = `${hud.vehicleLabel.toUpperCase()} • ${hud.speedKmh} ${hud.isBoat ? 'KTS' : 'KM/H'}`;
    } else {
      this.speedoEl.classList.add('hidden');
    }

    // Mission Box (Gangstar-style compact top-center objective strip + distance + timer bar)
    if (hud.mission) {
      this.missionBoxEl.classList.remove('hidden');
      const m = hud.mission;
      document.getElementById('mission-title')!.textContent =
        `OBJECTIVE ${m.stepIndex}/${m.stepTotal}: ${m.title.toUpperCase()} — ${Math.round(m.distanceMeters)} m`;
      document.getElementById('mission-obj')!.textContent = m.objectiveText;
      const tEl = document.getElementById('mission-timer')!;
      const tBar = document.getElementById('mission-timer-bar')!;
      const tFill = document.getElementById('mission-timer-fill')!;
      if (m.timerRemaining !== null) {
        const secs = Math.max(0, Math.ceil(m.timerRemaining));
        const mm = Math.floor(secs / 60);
        const ss = String(secs % 60).padStart(2, '0');
        tEl.textContent = `${mm}:${ss}`;
        tBar.classList.remove('hidden');
        const ratio = m.timerTotal ? Math.max(0, Math.min(1, m.timerRemaining / m.timerTotal)) : 0;
        tFill.style.width = `${ratio * 100}%`;
      } else {
        tEl.textContent = '';
        tBar.classList.add('hidden');
      }
    } else {
      this.missionBoxEl.classList.add('hidden');
    }

    // Screen-Edge Dynamic Pointer Arrow
    renderScreenEdgePointer(this.edgePointerEl, hud.edgePointer);

    // Lock-on Reticle
    if (hud.lockOn) {
      this.lockonEl.classList.remove('hidden');
      this.lockonEl.style.left = `${hud.lockOn.x * 100}%`;
      this.lockonEl.style.top = `${hud.lockOn.y * 100}%`;
    } else {
      this.lockonEl.classList.add('hidden');
    }

    // Damage vignette
    this.damageVignette.style.opacity = String(hud.damageFlash);

    // Floating Pickup Popups (+৳ 250 / +AMMO / +HP / +ARMOR)
    if (hud.floatingPopups && hud.floatingPopups.length > 0) {
      this.popupLayerEl.innerHTML = hud.floatingPopups
        .map(
          (p) =>
            `<div class="floating-popup" style="left:${(p.x * 100).toFixed(1)}%;top:${(p.y * 100).toFixed(1)}%;color:${p.color};opacity:${p.alpha.toFixed(2)}">${p.text}</div>`
        )
        .join('');
    } else if (this.popupLayerEl.innerHTML !== '') {
      this.popupLayerEl.innerHTML = '';
    }

    // Busted arrest progress meter
    if (hud.bustedProgress > 0.04 && !hud.statusBanner) {
      this.bustedMeterEl.classList.remove('hidden');
      this.bustedFillEl.style.width = `${Math.round(hud.bustedProgress * 100)}%`;
    } else {
      this.bustedMeterEl.classList.add('hidden');
    }

    // Locked Union Barrier Unlock Prompt
    if (hud.nearbyLockedUnion) {
      const u = hud.nearbyLockedUnion;
      this.nearbyUnionId = u.id;
      this.unionPromptEl.classList.remove('hidden');
      this.unionPromptTextEl.textContent = `${u.name} • ৳ ${u.cost.toLocaleString()}`;
      this.unionUnlockBtn.disabled = !u.canAfford;
      this.unionUnlockBtn.classList.toggle('cant-afford', !u.canAfford);
      this.gunShopPromptEl.classList.add('hidden');
    } else {
      this.nearbyUnionId = null;
      this.unionPromptEl.classList.add('hidden');
      this.gunShopPromptEl.classList.toggle('hidden', !hud.nearGunShop || hud.inVehicle);
    }

    // Toast Notification
    if (hud.toastMessage) {
      this.toastEl.className = `toast-bar ${hud.toastType}`;
      this.toastEl.textContent = hud.toastMessage;
    } else {
      this.toastEl.classList.add('hidden');
    }

    // Status Banner / Replayable Mission Result Overlay
    if (hud.statusBanner) {
      const sb = hud.statusBanner;
      if (sb.kind === 'wasted' || sb.kind === 'busted') {
        this.statusBannerEl.className = `status-banner ${sb.kind}`;
        this.statusBannerEl.innerHTML = `<h1>${sb.title}</h1><p>${sb.subtitle}</p>`;
      } else {
        this.statusBannerEl.classList.add('hidden');
        const key = `${sb.kind}_${sb.missionId}_${sb.durationSec ?? 0}`;
        if (this.lastResultKey !== key) {
          this.lastResultKey = key;
          const mid = sb.missionId ?? 1;
          const hasNext = mid < this.engine.getMapConfig().missions.length;
          this.modalHost.innerHTML = buildMissionResultModalHtml(
            sb.kind,
            sb.title,
            sb.subtitle,
            sb.reward,
            sb.durationSec,
            hasNext
          );
          document.getElementById('mres-roam')!.onclick = () => {
            this.lastResultKey = '';
            this.closeModal();
            this.engine.startFreeRoam();
          };
          document.getElementById('mres-retry')!.onclick = () => {
            this.lastResultKey = '';
            this.closeModal();
            this.engine.startMission(mid);
          };
          const nextBtn = document.getElementById('mres-next');
          if (nextBtn) {
            nextBtn.onclick = () => {
              this.lastResultKey = '';
              this.openMissionBriefing(mid + 1);
            };
          }
        }
      }
    } else {
      this.lastResultKey = '';
      this.statusBannerEl.classList.add('hidden');
    }
  }

  private openModal(modal: typeof this.activeModal): void {
    this.activeModal = modal;
    this.renderModal();
  }

  private closeModal(): void {
    this.activeModal = 'none';
    this.modalHost.innerHTML = '';
  }

  private openGunShopModal(): void {
    const save = this.engine.getSave();
    const rows = GUN_SHOP_ITEMS.map((item) => {
      const canBuy = save.cash >= item.price;
      return `
        <div class="gunshop-row">
          <div class="gunshop-info">
            <strong>${item.name}</strong>
            <span>${item.detail}</span>
          </div>
          <button class="union-unlock-btn ${canBuy ? '' : 'cant-afford'}" data-buy-id="${item.id}" ${canBuy ? '' : 'disabled'}>
            ৳ ${item.price.toLocaleString()}
          </button>
        </div>`;
    }).join('');

    this.modalHost.innerHTML = `
      <div class="modal-backdrop pointer-on">
        <div class="modal-panel">
          <div class="modal-header">
            <h2>GUN SHOP — ৳ ${save.cash.toLocaleString()}</h2>
            <button id="modal-close" class="close-btn">CLOSE</button>
          </div>
          <div class="modal-body" style="display:flex;flex-direction:column;gap:8px">${rows}</div>
        </div>
      </div>`;

    document.getElementById('modal-close')!.onclick = () => this.closeModal();
    this.modalHost.querySelectorAll('[data-buy-id]').forEach((btn) => {
      (btn as HTMLButtonElement).onclick = () => {
        const id = btn.getAttribute('data-buy-id')!;
        this.engine.buyGunShopItem(id);
        this.openGunShopModal();
      };
    });
  }

  private updateSetting<K extends keyof GameSettings>(key: K, val: GameSettings[K]): void {
    this.settings = { ...this.settings, [key]: val };
    saveSettings(this.settings);
    this.onSettingsChanged(this.settings);
    if (this.activeModal === 'settings') this.renderModal();
  }

  private renderModal(): void {
    if (this.activeModal === 'none') {
      this.modalHost.innerHTML = '';
      return;
    }

    if (this.activeModal === 'maps') {
      const cards = MAP_REGISTRY.map(
        (m) => `
          <div class="info-card ${m.unlocked ? 'unlocked' : 'locked'}">
            <span class="info-card-badge ${m.unlocked ? 'gold' : 'locked'}">${m.badge}</span>
            <div class="info-card-title">${m.name}</div>
            <p>${m.subtitle}</p>
            <p>${m.description}</p>
            ${
              m.unlocked
                ? `<button class="menu-btn primary" data-launch-map="${m.id}"><span>PLAY MAP</span><span class="tag">${m.versionTag}</span></button>`
                : `<button class="menu-btn" disabled style="opacity:0.5"><span>LOCKED</span><span class="tag">${m.versionTag}</span></button>`
            }
          </div>`
      ).join('');

      this.modalHost.innerHTML = `
        <div class="modal-backdrop pointer-on">
          <div class="modal-panel">
            <div class="modal-header"><h2>SELECT MAP</h2><button id="modal-close" class="close-btn">CLOSE</button></div>
            <div class="modal-body"><div class="card-grid">${cards}</div></div>
          </div>
        </div>`;
      this.modalHost.querySelectorAll('[data-launch-map]').forEach((el) => {
        (el as HTMLButtonElement).onclick = () => {
          this.enterGameplay();
          this.engine.startFreeRoam();
        };
      });
    } else if (this.activeModal === 'missions') {
      const map = this.engine.getMapConfig();
      const completed = this.engine.getSave().completedMissions;
      const cards = map.missions
        .map(
          (m) => `
          <div class="info-card unlocked">
            <span class="info-card-badge ${completed.includes(m.id) ? 'gold' : ''}">
              ${completed.includes(m.id) ? 'COMPLETED' : `MISSION 0${m.id}`}
            </span>
            <div class="info-card-title">${m.title}</div>
            <p style="color:#38bdf8;font-weight:700">${m.subtitle}</p>
            <p>${m.description}</p>
            <button class="menu-btn primary" data-start-mission="${m.id}">
              <span>START</span><span class="tag">+৳${m.reward.toLocaleString()}</span>
            </button>
          </div>`
        )
        .join('');

      this.modalHost.innerHTML = `
        <div class="modal-backdrop pointer-on">
          <div class="modal-panel">
            <div class="modal-header"><h2>STORY MISSIONS — BORHANUDDIN</h2><button id="modal-close" class="close-btn">CLOSE</button></div>
            <div class="modal-body"><div class="card-grid">${cards}</div></div>
          </div>
        </div>`;
      this.modalHost.querySelectorAll('[data-start-mission]').forEach((el) => {
        (el as HTMLButtonElement).onclick = () => {
          const id = Number(el.getAttribute('data-start-mission'));
          this.openMissionBriefing(id);
        };
      });
    } else if (this.activeModal === 'credits') {
      this.modalHost.innerHTML = `
        <div class="modal-backdrop pointer-on">
          <div class="modal-panel">
            <div class="modal-header"><h2>CREDITS</h2><button id="modal-close" class="close-btn">CLOSE</button></div>
            <div class="modal-body" style="align-items:center;text-align:center;gap:12px">
              <img src="./assets/river_syndicate_logo.png" style="width:92px;height:92px;object-fit:contain" alt="Logo"/>
              <div class="brand-title" style="font-size:26px">${GAME_IDENTITY.title}</div>
              <div class="brand-sub">${GAME_IDENTITY.developer}</div>
              <div style="font-size:12px;color:#e2e8f0;max-width:560px;line-height:1.6;padding:10px;border-radius:10px;background:rgba(30,41,59,0.65);border:1px solid rgba(250,204,21,0.28)">
                ${GAME_IDENTITY.creditsLine}
              </div>
              <div class="brand-ver">${GAME_IDENTITY.version}</div>
              <div style="font-size:11px;color:#94a3b8">Map 01: Borhanuddin Upazila, Bhola District</div>
            </div>
          </div>
        </div>`;
    } else if (this.activeModal === 'pause') {
      this.modalHost.innerHTML = `
        <div class="modal-backdrop pointer-on">
          <div class="modal-panel" style="max-width:440px">
            <div class="modal-header"><h2>PAUSED</h2><span class="cyan-accent" style="font-size:11px;font-weight:800">${GAME_IDENTITY.versionShort}</span></div>
            <div class="modal-body">
              <button id="pause-resume" class="menu-btn primary"><span>RESUME GAME</span><span class="tag">CONTINUE</span></button>
              <button id="pause-restart" class="menu-btn"><span>RESTART / RESPAWN</span><span class="tag">MISSION</span></button>
              <button id="pause-settings" class="menu-btn"><span>SETTINGS</span><span class="tag">AUDIO / GFX</span></button>
              <button id="pause-credits" class="menu-btn"><span>CREDITS</span><span class="tag">INFO</span></button>
              <button id="pause-menu" class="menu-btn danger"><span>MAIN MENU</span><span class="tag">LEAVE</span></button>
              <div style="text-align:center;font-size:10px;color:#94a3b8;margin-top:6px">
                ${GAME_IDENTITY.developer} • ${GAME_IDENTITY.version}
              </div>
            </div>
          </div>
        </div>`;
      document.getElementById('pause-resume')!.onclick = () => this.enterGameplay();
      document.getElementById('pause-restart')!.onclick = () => {
        this.enterGameplay();
        this.engine.restartActiveMission();
      };
      document.getElementById('pause-settings')!.onclick = () => this.openModal('settings');
      document.getElementById('pause-credits')!.onclick = () => this.openModal('credits');
      document.getElementById('pause-menu')!.onclick = () => this.openMenu();
      return;
    } else if (this.activeModal === 'settings') {
      this.renderSettingsModal();
      return;
    }

    const closeBtn = document.getElementById('modal-close');
    if (closeBtn) {
      closeBtn.onclick = () => {
        if (this.lastScreen === 'playing') {
          this.closeModal();
          this.engine.setScreen('playing');
        } else {
          this.closeModal();
        }
      };
    }
  }

  private openMissionBriefing(missionId: number): void {
    const def = this.engine.getMapConfig().missions.find((m) => m.id === missionId);
    if (!def) return;
    this.modalHost.innerHTML = buildBriefingModalHtml(def);
    document.getElementById('briefing-cancel')!.onclick = () => {
      if (this.lastScreen === 'playing') {
        this.closeModal();
        this.engine.startFreeRoam();
      } else {
        this.openModal('missions');
      }
    };
    document.getElementById('briefing-start')!.onclick = () => {
      this.enterGameplay();
      this.engine.startMission(missionId);
    };
  }

  private renderSettingsModal(): void {
    const s = this.settings;
    let body = '';

    if (this.activeSettingsTab === 'audio') {
      body = `
        ${this.rowToggle('Sound', s.masterSound, 'masterSound')}
        ${this.rowSlider('Master', s.masterVolume, 'masterVolume')}
        ${this.rowSlider('SFX', s.sfxVolume, 'sfxVolume')}
        ${this.rowSlider('Engine', s.engineVolume, 'engineVolume')}
        ${this.rowSlider('Ambient', s.ambientVolume, 'ambientVolume')}
        ${this.rowToggle('Music', s.bgmEnabled, 'bgmEnabled')}
      `;
    } else if (this.activeSettingsTab === 'graphics') {
      body = `
        ${this.rowSeg<GraphicsPreset>('Preset', s.graphicsPreset, [
          ['low', 'LOW'], ['medium', 'MED'], ['high', 'HIGH']
        ], 'graphicsPreset', true)}
        ${this.rowSeg<string>('Resolution', String(s.resolutionScale), [
          ['0.7', '0.7x'], ['0.85', '0.85x'], ['1', '1.0x']
        ], 'resolutionScale')}
        ${this.rowSeg<ShadowMode>('Shadows', s.dynamicShadows, [
          ['off', 'OFF'], ['blob', 'BLOB'], ['soft', 'SOFT']
        ], 'dynamicShadows')}
        ${this.rowToggle('Anti-Alias', s.antiAliasing, 'antiAliasing')}
        ${this.rowToggle('FPS', s.showFps, 'showFps')}
        ${this.rowSeg<TimeOfDayMode>('Time', s.timeOfDay, [
          ['day', 'DAY'], ['sunset', 'SUNSET'], ['night', 'NIGHT'], ['auto', 'AUTO']
        ], 'timeOfDay')}
        ${this.rowSeg<WeatherMode>('Weather', s.weather, [
          ['clear', 'CLEAR'], ['rain', 'RAIN'], ['monsoon', 'MONSOON']
        ], 'weather')}
        ${this.rowSliderRaw('Distance', s.drawDistance, 220, 620, 20, 'drawDistance', `${s.drawDistance}m`)}
      `;
    } else if (this.activeSettingsTab === 'controls') {
      body = `
        ${this.rowSeg('Camera', s.defaultCameraMode, [
          ['live', 'LIVE'], ['drone', 'DRONE']
        ], 'defaultCameraMode')}
        ${this.rowSliderRaw('Sensitivity', s.cameraSensitivity, 0.4, 2.0, 0.1, 'cameraSensitivity', `${s.cameraSensitivity.toFixed(1)}x`)}
        ${this.rowSeg('Driving', s.drivingControls, [
          ['joystick', 'JOYSTICK'], ['buttons', 'BUTTONS']
        ], 'drivingControls')}
      `;
    } else {
      const save = this.engine.getSave();
      const totalUnions = this.engine.getMapConfig().unions.length;
      body = `
        ${this.rowToggle('Auto-Aim', s.autoAim, 'autoAim')}
        ${this.rowToggle('Haptics', s.vibrationHaptics, 'vibrationHaptics')}
        <div class="setting-row"><span class="setting-label">Unions</span>
          <div class="setting-control"><span class="cyan-accent" style="font-size:12px;font-weight:800">${save.unlockedUnions.length} / ${totalUnions}</span></div>
        </div>
        <div class="setting-row"><span class="setting-label">Progress</span>
          <div class="setting-control"><button id="btn-reset-unions" class="pill-toggle">RESET</button></div>
        </div>
      `;
    }

    this.modalHost.innerHTML = `
      <div class="modal-backdrop pointer-on">
        <div class="modal-panel">
          <div class="modal-header">
            <h2>SETTINGS</h2>
            <button id="modal-close" class="close-btn">DONE</button>
          </div>
          <div class="tabs-row">
            <button class="tab-btn ${this.activeSettingsTab === 'audio' ? 'active' : ''}" data-stab="audio">AUDIO</button>
            <button class="tab-btn ${this.activeSettingsTab === 'graphics' ? 'active' : ''}" data-stab="graphics">GRAPHICS</button>
            <button class="tab-btn ${this.activeSettingsTab === 'controls' ? 'active' : ''}" data-stab="controls">CONTROLS</button>
            <button class="tab-btn ${this.activeSettingsTab === 'gameplay' ? 'active' : ''}" data-stab="gameplay">GAMEPLAY</button>
          </div>
          <div class="modal-body">${body}</div>
        </div>
      </div>`;

    const resetUnionsBtn = document.getElementById('btn-reset-unions');
    if (resetUnionsBtn) {
      resetUnionsBtn.onclick = () => {
        this.engine.resetUnions();
        this.renderSettingsModal();
      };
    }

    document.getElementById('modal-close')!.onclick = () => {
      if (this.lastScreen === 'playing') {
        this.openModal('pause');
      } else {
        this.closeModal();
      }
    };

    this.modalHost.querySelectorAll('[data-stab]').forEach((b) => {
      (b as HTMLButtonElement).onclick = () => {
        this.activeSettingsTab = b.getAttribute('data-stab') as typeof this.activeSettingsTab;
        this.renderSettingsModal();
      };
    });

    this.modalHost.querySelectorAll('[data-toggle]').forEach((b) => {
      (b as HTMLButtonElement).onclick = () => {
        const k = b.getAttribute('data-toggle') as keyof GameSettings;
        this.updateSetting(k, (!this.settings[k]) as GameSettings[typeof k]);
      };
    });

    this.modalHost.querySelectorAll('[data-seg]').forEach((b) => {
      (b as HTMLButtonElement).onclick = () => {
        const k = b.getAttribute('data-seg') as keyof GameSettings;
        const rawVal = b.getAttribute('data-val')!;
        if (k === 'graphicsPreset') {
          this.settings = applyPresetToSettings(this.settings, rawVal as GraphicsPreset);
          saveSettings(this.settings);
          this.onSettingsChanged(this.settings);
          this.renderSettingsModal();
          return;
        }
        const parsed = k === 'resolutionScale' ? Number(rawVal) : rawVal;
        this.updateSetting(k, parsed as GameSettings[typeof k]);
      };
    });

    this.modalHost.querySelectorAll('[data-range]').forEach((el) => {
      (el as HTMLInputElement).oninput = (ev) => {
        const k = el.getAttribute('data-range') as keyof GameSettings;
        const val = Number((ev.target as HTMLInputElement).value);
        this.updateSetting(k, val as GameSettings[typeof k]);
      };
    });
  }

  private rowToggle(label: string, val: boolean, key: keyof GameSettings): string {
    return `<div class="setting-row"><span class="setting-label">${label}</span>
      <div class="setting-control">
        <button class="pill-toggle ${val ? 'on' : ''}" data-toggle="${key}">${val ? 'ON' : 'OFF'}</button>
      </div></div>`;
  }

  private rowSlider(label: string, val: number, key: keyof GameSettings): string {
    return this.rowSliderRaw(label, val, 0, 1, 0.05, key, `${Math.round(val * 100)}%`);
  }

  private rowSliderRaw(
    label: string,
    val: number,
    min: number,
    max: number,
    step: number,
    key: keyof GameSettings,
    display: string
  ): string {
    return `<div class="setting-row"><span class="setting-label">${label}</span>
      <div class="setting-control">
        <input type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-range="${key}" />
        <span style="min-width:42px;text-align:right;font-size:11px;font-weight:800;color:#fef08a">${display}</span>
      </div></div>`;
  }

  private rowSeg<T extends string>(
    label: string,
    current: T,
    options: [T, string][],
    key: keyof GameSettings,
    isPreset = false
  ): string {
    const btns = options
      .map(
        ([v, txt]) =>
          `<button class="seg-btn ${current === v ? 'active' : ''}" data-seg="${key}" data-val="${v}" ${
            isPreset ? 'data-preset="1"' : ''
          }>${txt}</button>`
      )
      .join('');
    return `<div class="setting-row"><span class="setting-label">${label}</span><div class="seg-group">${btns}</div></div>`;
  }
}
