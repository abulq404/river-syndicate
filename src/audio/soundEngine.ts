import type { GameSettings } from '../types/settings';
import type { VehicleType, WeaponId } from '../types/game';

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private settings: GameSettings;

  private engineOsc: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;
  private sirenOsc: OscillatorNode | null = null;
  private sirenGain: GainNode | null = null;
  private rainGain: GainNode | null = null;
  private rainSource: AudioBufferSourceNode | null = null;
  private bgmTimer: number | null = null;
  private bgmStep = 0;
  private sirenPhase = 0;
  private initialized = false;

  constructor(settings: GameSettings) {
    this.settings = settings;
  }

  public updateSettings(settings: GameSettings): void {
    this.settings = settings;
    if (!this.initialized || !this.ctx) return;

    const master = settings.masterSound ? settings.masterVolume : 0;
    if (this.engineGain && master === 0) {
      this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
    }
    if (this.sirenGain && master === 0) {
      this.sirenGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
    }
    this.updateAmbientWeather(settings.weather);

    if (settings.masterSound && settings.bgmEnabled) {
      this.startBgm();
    } else {
      this.stopBgm();
    }
  }

  public unlock(): void {
    if (this.initialized) {
      if (this.ctx?.state === 'suspended') {
        this.ctx.resume().catch(() => undefined);
      }
      return;
    }
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      // Shared white noise buffer
      const length = this.ctx.sampleRate * 2;
      this.noiseBuffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      // Engine loop oscillator
      this.engineOsc = this.ctx.createOscillator();
      this.engineOsc.type = 'sawtooth';
      const engFilter = this.ctx.createBiquadFilter();
      engFilter.type = 'lowpass';
      engFilter.frequency.value = 190;
      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0;
      this.engineOsc.connect(engFilter);
      engFilter.connect(this.engineGain);
      this.engineGain.connect(this.ctx.destination);
      this.engineOsc.start();

      // Police siren loop
      this.sirenOsc = this.ctx.createOscillator();
      this.sirenOsc.type = 'triangle';
      this.sirenGain = this.ctx.createGain();
      this.sirenGain.gain.value = 0;
      this.sirenOsc.connect(this.sirenGain);
      this.sirenGain.connect(this.ctx.destination);
      this.sirenOsc.start();

      // Ambient rain/river loop
      this.rainSource = this.ctx.createBufferSource();
      this.rainSource.buffer = this.noiseBuffer;
      this.rainSource.loop = true;
      const rainFilter = this.ctx.createBiquadFilter();
      rainFilter.type = 'bandpass';
      rainFilter.frequency.value = 1100;
      rainFilter.Q.value = 0.6;
      this.rainGain = this.ctx.createGain();
      this.rainGain.gain.value = 0;
      this.rainSource.connect(rainFilter);
      rainFilter.connect(this.rainGain);
      this.rainGain.connect(this.ctx.destination);
      this.rainSource.start();

      this.initialized = true;
      this.updateAmbientWeather(this.settings.weather);
      if (this.settings.masterSound && this.settings.bgmEnabled) {
        this.startBgm();
      }
    } catch {
      // Audio unavailable
    }
  }

  private get masterGain(): number {
    return this.settings.masterSound ? this.settings.masterVolume : 0;
  }

  private updateAmbientWeather(weather: string): void {
    if (!this.ctx || !this.rainGain) return;
    const target =
      this.masterGain *
      this.settings.ambientVolume *
      (weather === 'monsoon' ? 0.2 : weather === 'rain' ? 0.11 : 0.025);
    this.rainGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.25);
  }

  public updateLoops(
    dt: number,
    inVehicle: boolean,
    vehicleType: VehicleType | null,
    speedRatio: number,
    nearestPoliceDist: number,
    wantedStars: number
  ): void {
    if (!this.ctx || !this.engineOsc || !this.engineGain || !this.sirenOsc || !this.sirenGain) return;
    const now = this.ctx.currentTime;
    const master = this.masterGain;

    if (inVehicle && vehicleType && master > 0) {
      let baseFreq = 58;
      if (vehicleType === 'bike') baseFreq = 115;
      else if (vehicleType === 'cng') baseFreq = 86;
      else if (vehicleType === 'sports') baseFreq = 72;
      else if (vehicleType === 'bus' || vehicleType === 'pickup') baseFreq = 44;
      else if (vehicleType === 'boat') baseFreq = 64;

      const freq = baseFreq + Math.abs(speedRatio) * baseFreq * 1.65;
      this.engineOsc.frequency.setTargetAtTime(freq, now, 0.06);
      this.engineGain.gain.setTargetAtTime(
        master * this.settings.engineVolume * (0.045 + Math.abs(speedRatio) * 0.065),
        now,
        0.06
      );
    } else {
      this.engineGain.gain.setTargetAtTime(0, now, 0.08);
    }

    if (wantedStars > 0 && nearestPoliceDist < 120 && master > 0) {
      this.sirenPhase += dt * 3.1;
      const wail = 690 + Math.sin(this.sirenPhase) * 230;
      const distFactor = Math.max(0, 1 - nearestPoliceDist / 120);
      this.sirenOsc.frequency.setTargetAtTime(wail, now, 0.03);
      this.sirenGain.gain.setTargetAtTime(
        master * this.settings.sfxVolume * distFactor * 0.04,
        now,
        0.05
      );
    } else {
      this.sirenGain.gain.setTargetAtTime(0, now, 0.08);
    }
  }

  public playWeapon(weapon: WeaponId): void {
    if (!this.ctx || !this.noiseBuffer) return;
    const vol = this.masterGain * this.settings.sfxVolume;
    if (vol <= 0.01) return;
    const now = this.ctx.currentTime;

    if (weapon === 'fist') {
      this.playTone(130, 55, 0.09, 'sine', vol * 0.2);
      return;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = weapon === 'shotgun' ? 'lowpass' : 'bandpass';
    filter.frequency.value =
      weapon === 'shotgun' ? 900 : weapon === 'smg' ? 2100 : weapon === 'ar' ? 1600 : 1900;

    const gain = this.ctx.createGain();
    const dur = weapon === 'shotgun' ? 0.24 : weapon === 'smg' ? 0.075 : weapon === 'ar' ? 0.12 : 0.1;
    gain.gain.setValueAtTime(vol * (weapon === 'shotgun' ? 0.36 : 0.2), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + dur);

    this.playTone(
      weapon === 'shotgun' ? 120 : weapon === 'ar' ? 185 : 220,
      48,
      dur * 0.85,
      'triangle',
      vol * 0.18
    );
  }

  public playExplosion(): void {
    if (!this.ctx || !this.noiseBuffer) return;
    const vol = this.masterGain * this.settings.sfxVolume;
    if (vol <= 0.01) return;
    const now = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, now);
    filter.frequency.exponentialRampToValueAtTime(70, now + 0.85);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol * 0.55, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + 0.92);

    this.playTone(95, 28, 0.7, 'sawtooth', vol * 0.28);
  }

  public playClick(): void {
    const vol = this.masterGain * this.settings.sfxVolume;
    if (vol <= 0.01) return;
    this.playTone(540, 320, 0.055, 'triangle', vol * 0.12);
  }

  public playCash(): void {
    const vol = this.masterGain * this.settings.sfxVolume;
    if (vol <= 0.01) return;
    this.playTone(660, 880, 0.11, 'sine', vol * 0.16);
    setTimeout(() => this.playTone(990, 1320, 0.14, 'sine', vol * 0.14), 85);
  }

  public playMissionComplete(): void {
    const vol = this.masterGain * this.settings.sfxVolume;
    if (vol <= 0.01) return;
    const notes = [440, 554, 659, 880];
    notes.forEach((f, idx) => {
      setTimeout(() => this.playTone(f, f * 1.01, 0.22, 'triangle', vol * 0.16), idx * 100);
    });
  }

  public playWantedUp(): void {
    const vol = this.masterGain * this.settings.sfxVolume;
    if (vol <= 0.01) return;
    this.playTone(260, 410, 0.18, 'sawtooth', vol * 0.12);
  }

  public playThunder(): void {
    if (!this.ctx || !this.noiseBuffer) return;
    const vol = this.masterGain * this.settings.ambientVolume;
    if (vol <= 0.01) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 180;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol * 0.42, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.4);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + 1.45);
  }

  public playCrash(intensity = 0.6): void {
    if (!this.ctx || !this.noiseBuffer) return;
    const clamped = Math.max(0.1, Math.min(1, intensity));
    const vol = this.masterGain * this.settings.sfxVolume * clamped;
    if (vol <= 0.01) return;
    const now = this.ctx.currentTime;

    // Metallic crunch noise burst
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(980 + clamped * 620, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.24);
    filter.Q.value = 1.4;
    const gain = this.ctx.createGain();
    const dur = 0.16 + clamped * 0.22;
    gain.gain.setValueAtTime(vol * 0.42, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + dur + 0.02);

    // Metallic sheet clang + low body thud
    this.playTone(340 + clamped * 160, 92, 0.14 + clamped * 0.08, 'sawtooth', vol * 0.16);
    this.playTone(135, 36, 0.18 + clamped * 0.1, 'sine', vol * 0.28);
  }

  public playHorn(kind: VehicleType = 'sports'): void {
    if (!this.ctx) return;
    const vol = this.masterGain * this.settings.sfxVolume;
    if (vol <= 0.01) return;
    if (kind === 'bus') {
      this.playTone(185, 182, 0.34, 'sawtooth', vol * 0.11);
      this.playTone(233, 230, 0.34, 'sawtooth', vol * 0.1);
    } else if (kind === 'cng') {
      this.playTone(620, 600, 0.16, 'square', vol * 0.065);
    } else if (kind === 'bike') {
      this.playTone(540, 520, 0.14, 'square', vol * 0.06);
    } else if (kind === 'police') {
      this.playTone(520, 760, 0.16, 'triangle', vol * 0.09);
    } else {
      this.playTone(415, 410, 0.24, 'sawtooth', vol * 0.075);
      this.playTone(523, 518, 0.24, 'sawtooth', vol * 0.065);
    }
  }

  public playHumanHit(intensity = 0.6): void {
    if (!this.ctx || !this.noiseBuffer) return;
    const clamped = Math.max(0.15, Math.min(1, intensity));
    const vol = this.masterGain * this.settings.sfxVolume * clamped;
    if (vol <= 0.01) return;
    const now = this.ctx.currentTime;

    this.playTone(115, 38, 0.15, 'sine', vol * 0.34);

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 460;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol * 0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + 0.12);
  }

  public playBrakeScreech(intensity = 0.5): void {
    if (!this.ctx || !this.noiseBuffer) return;
    const clamped = Math.max(0.1, Math.min(1, intensity));
    const vol = this.masterGain * this.settings.sfxVolume * clamped * 0.09;
    if (vol <= 0.004) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1480;
    filter.Q.value = 4.2;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + 0.22);
  }

  public playPickup(kind: 'cash' | 'weapon' | 'medkit' | 'armor'): void {
    if (!this.ctx) return;
    const vol = this.masterGain * this.settings.sfxVolume;
    if (vol <= 0.01) return;
    if (kind === 'cash') {
      this.playTone(987.77, 1318.5, 0.09, 'triangle', vol * 0.14);
      setTimeout(() => this.playTone(1318.5, 1760, 0.15, 'triangle', vol * 0.16), 65);
    } else if (kind === 'weapon') {
      this.playTone(260, 420, 0.07, 'square', vol * 0.08);
      setTimeout(() => this.playTone(540, 680, 0.11, 'triangle', vol * 0.12), 60);
    } else if (kind === 'medkit') {
      this.playTone(523.25, 659.25, 0.12, 'sine', vol * 0.15);
      setTimeout(() => this.playTone(783.99, 1046.5, 0.16, 'sine', vol * 0.14), 85);
    } else {
      this.playTone(392, 523.25, 0.11, 'triangle', vol * 0.14);
      setTimeout(() => this.playTone(659.25, 880, 0.15, 'sine', vol * 0.13), 70);
    }
  }

  public playWarningBeep(): void {
    if (!this.ctx) return;
    const vol = this.masterGain * this.settings.sfxVolume * 0.1;
    if (vol <= 0.005) return;
    this.playTone(1040, 980, 0.09, 'square', vol);
  }

  public playBulletMetalHit(): void {
    if (!this.ctx) return;
    const vol = this.masterGain * this.settings.sfxVolume * 0.16;
    if (vol <= 0.005) return;
    const base = 1850 + Math.random() * 1100;
    this.playTone(base, base * 0.42, 0.065, 'triangle', vol);
    if (this.noiseBuffer) {
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2400 + Math.random() * 800, now);
      bp.Q.value = 3.2;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(vol * 0.55, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.ctx.destination);
      src.start(now);
      src.stop(now + 0.06);
    }
  }

  public playFireCrackle(): void {
    if (!this.ctx || !this.noiseBuffer) return;
    const vol = this.masterGain * this.settings.sfxVolume * 0.085;
    if (vol <= 0.004) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(1400 + Math.random() * 900, now);
    hp.Q.value = 1.6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + 0.095);
  }

  public playBusted(): void {
    if (!this.ctx) return;
    const vol = this.masterGain * this.settings.sfxVolume * 0.18;
    if (vol <= 0.01) return;
    this.playTone(440, 220, 0.28, 'sawtooth', vol);
    setTimeout(() => this.playTone(293.66, 146.83, 0.42, 'sawtooth', vol), 220);
  }

  private playTone(
    startFreq: number,
    endFreq: number,
    duration: number,
    type: OscillatorType,
    volume: number
  ): void {
    if (!this.ctx || volume <= 0.001) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private startBgm(): void {
    if (this.bgmTimer !== null || !this.ctx) return;
    // Moody dark river-syndicate bass & pulse groove
    const bassLine = [82.41, 82.41, 98.0, 82.41, 110.0, 98.0, 73.42, 65.41];
    const leadLine = [329.63, 0, 392.0, 329.63, 440.0, 0, 293.66, 329.63];

    this.bgmTimer = window.setInterval(() => {
      if (!this.ctx || !this.settings.masterSound || !this.settings.bgmEnabled) return;
      const vol = this.masterGain * 0.045;
      if (vol <= 0.002) return;
      const step = this.bgmStep % bassLine.length;
      this.playTone(bassLine[step], bassLine[step] * 0.98, 0.28, 'sawtooth', vol);
      if (leadLine[step] > 0) {
        this.playTone(leadLine[step], leadLine[step], 0.16, 'triangle', vol * 0.45);
      }
      this.bgmStep++;
    }, 340);
  }

  private stopBgm(): void {
    if (this.bgmTimer !== null) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}
