import * as THREE from 'three';
import type { WeaponId } from '../types/game';

export type LootKind = 'cash' | 'weapon' | 'medkit' | 'armor';

export interface LootItem {
  id: number;
  kind: LootKind;
  x: number;
  y: number;
  z: number;
  cashAmount?: number;
  weaponId?: WeaponId;
  ammoAmount?: number;
  healAmount?: number;
  armorAmount?: number;
  isStatic?: boolean;
  respawnTimer: number; // > 0 when collected static pickup is waiting to respawn
  active: boolean;
  age: number;
  maxAge: number; // Infinity for static pickups
  group: THREE.Group;
  model: THREE.Group;
  ringOuter: THREE.Mesh;
  ringInner: THREE.Mesh;
  aura: THREE.Mesh;
  sparkles: THREE.Sprite[];
  sparkSeeds: number[];
}

export interface LootCollectResult {
  id: number;
  kind: LootKind;
  x: number;
  y: number;
  z: number;
  cashAmount?: number;
  weaponId?: WeaponId;
  ammoAmount?: number;
  healAmount?: number;
  armorAmount?: number;
}

const LOOT_COLORS: Record<LootKind, { ring: string; glow: string; hex: number }> = {
  cash: { ring: '#4ade80', glow: '#22c55e', hex: 0x22c55e },
  weapon: { ring: '#fbbf24', glow: '#f59e0b', hex: 0xf59e0b },
  medkit: { ring: '#f87171', glow: '#ef4444', hex: 0xef4444 },
  armor: { ring: '#7dd3fc', glow: '#38bdf8', hex: 0x38bdf8 }
};

function makeCanvas(w: number, h: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function makeCashTopTexture(): THREE.CanvasTexture | null {
  const c = makeCanvas(256, 128);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  ctx.fillStyle = '#d1fae5';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 240, 112);
  ctx.strokeStyle = '#22c55e';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, 220, 92);

  // Subtle decorative guilloche oval
  ctx.fillStyle = '#bbf7d0';
  ctx.beginPath();
  ctx.ellipse(128, 64, 46, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#166534';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Taka symbol
  ctx.fillStyle = '#14532d';
  ctx.font = 'bold 46px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('৳', 128, 66);

  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('500', 42, 34);
  ctx.fillText('500', 214, 96);

  // Paper money band across middle
  ctx.fillStyle = '#e7dcc5';
  ctx.fillRect(110, 0, 36, 128);
  ctx.strokeStyle = '#b4a07e';
  ctx.lineWidth = 2;
  ctx.strokeRect(110, 0, 36, 128);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCashSideTexture(): THREE.CanvasTexture | null {
  const c = makeCanvas(128, 64);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  ctx.fillStyle = '#dcfce7';
  ctx.fillRect(0, 0, 128, 64);
  for (let y = 2; y < 64; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? '#166534' : '#86efac';
    ctx.fillRect(0, y, 128, 1.5);
  }
  ctx.fillStyle = '#e7dcc5';
  ctx.fillRect(54, 0, 20, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSymbolSpriteTexture(kind: LootKind): THREE.CanvasTexture | null {
  const c = makeCanvas(64, 64);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  ctx.clearRect(0, 0, 64, 64);
  const col = LOOT_COLORS[kind].ring;

  if (kind === 'medkit') {
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(24, 10, 16, 44);
    ctx.fillRect(10, 24, 44, 16);
    ctx.strokeStyle = '#fee2e2';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 10, 16, 44);
    ctx.strokeRect(10, 24, 44, 16);
  } else if (kind === 'armor') {
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(32, 8);
    ctx.lineTo(54, 16);
    ctx.lineTo(50, 38);
    ctx.quadraticCurveTo(42, 52, 32, 57);
    ctx.quadraticCurveTo(22, 52, 14, 38);
    ctx.lineTo(10, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // 4-point glowing star sparkle
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 28);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.45, col);
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(32, 4);
    ctx.quadraticCurveTo(36, 28, 60, 32);
    ctx.quadraticCurveTo(36, 36, 32, 60);
    ctx.quadraticCurveTo(28, 36, 4, 32);
    ctx.quadraticCurveTo(28, 28, 32, 4);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlowAuraTexture(hex: string): THREE.CanvasTexture | null {
  const c = makeCanvas(64, 128);
  if (!c) return null;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const grad = ctx.createLinearGradient(0, 128, 0, 0);
  grad.addColorStop(0, hex);
  grad.addColorStop(0.55, hex + '44');
  grad.addColorStop(1, hex + '00');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class LootSystem {
  private scene: THREE.Scene;
  private items: LootItem[] = [];
  private nextId = 1;
  private cashTopTex: THREE.CanvasTexture | null = null;
  private cashSideTex: THREE.CanvasTexture | null = null;
  private spriteTexCache = new Map<LootKind, THREE.CanvasTexture | null>();
  private auraTexCache = new Map<LootKind, THREE.CanvasTexture | null>();

  private ringOuterGeo = new THREE.RingGeometry(0.68, 0.84, 28);
  private ringInnerGeo = new THREE.RingGeometry(0.46, 0.56, 24);
  private auraCylGeo = new THREE.CylinderGeometry(0.76, 0.72, 1.35, 20, 1, true);

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.cashTopTex = makeCashTopTexture();
    this.cashSideTex = makeCashSideTexture();
  }

  private getSpriteTex(kind: LootKind): THREE.CanvasTexture | null {
    if (!this.spriteTexCache.has(kind)) {
      this.spriteTexCache.set(kind, makeSymbolSpriteTexture(kind));
    }
    return this.spriteTexCache.get(kind) ?? null;
  }

  private getAuraTex(kind: LootKind): THREE.CanvasTexture | null {
    if (!this.auraTexCache.has(kind)) {
      this.auraTexCache.set(kind, makeGlowAuraTexture(LOOT_COLORS[kind].glow));
    }
    return this.auraTexCache.get(kind) ?? null;
  }

  private buildCashModel(): THREE.Group {
    const g = new THREE.Group();
    const topMat = new THREE.MeshStandardMaterial({
      color: this.cashTopTex ? '#ffffff' : '#86efac',
      map: this.cashTopTex ?? undefined,
      roughness: 0.65,
      emissive: '#14532d',
      emissiveIntensity: 0.25
    });
    const sideMat = new THREE.MeshStandardMaterial({
      color: this.cashSideTex ? '#ffffff' : '#dcfce7',
      map: this.cashSideTex ?? undefined,
      roughness: 0.72
    });
    const mats = [sideMat, sideMat, topMat, topMat, sideMat, sideMat];

    const stack = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.24, 0.34), mats);
    stack.rotation.set(0.24, 0.4, -0.14);
    g.add(stack);

    const band = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.255, 0.355),
      new THREE.MeshStandardMaterial({ color: '#e6dcc8', roughness: 0.8 })
    );
    band.rotation.copy(stack.rotation);
    g.add(band);

    return g;
  }

  private buildWeaponModel(weaponId: WeaponId): THREE.Group {
    const g = new THREE.Group();
    const darkMetal = new THREE.MeshStandardMaterial({
      color: '#1f2937',
      metalness: 0.72,
      roughness: 0.32,
      emissive: '#451a03',
      emissiveIntensity: 0.22
    });
    const polymer = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.55 });
    const accent = new THREE.MeshStandardMaterial({
      color: '#f59e0b',
      metalness: 0.6,
      roughness: 0.35,
      emissive: '#d97706',
      emissiveIntensity: 0.35
    });

    if (weaponId === 'pistol') {
      const slide = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.14, 0.11), darkMetal);
      slide.position.set(0, 0.08, 0);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.3, 0.1), polymer);
      grip.rotation.z = -0.25;
      grip.position.set(-0.18, -0.1, 0);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.12), accent);
      rail.position.set(0.08, 0.01, 0);
      g.add(slide, grip, rail);
    } else if (weaponId === 'shotgun') {
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.92, 10), darkMetal);
      barrel.rotation.z = Math.PI / 2;
      barrel.position.set(0.1, 0.08, 0);
      const wood = new THREE.MeshStandardMaterial({ color: '#7c4a21', roughness: 0.65 });
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.15, 0.11), wood);
      stock.rotation.z = -0.14;
      stock.position.set(-0.42, -0.02, 0);
      const pump = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.1, 0.11), wood);
      pump.position.set(0.18, 0.0, 0);
      const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.11), darkMetal);
      receiver.position.set(-0.08, 0.06, 0);
      g.add(barrel, stock, pump, receiver);
    } else {
      // SMG / AR tactical silhouette
      const isAr = weaponId === 'ar';
      const body = new THREE.Mesh(new THREE.BoxGeometry(isAr ? 0.56 : 0.42, 0.16, 0.12), darkMetal);
      body.position.set(0, 0.06, 0);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, isAr ? 0.48 : 0.24, 8), darkMetal);
      barrel.rotation.z = Math.PI / 2;
      barrel.position.set(isAr ? 0.48 : 0.3, 0.08, 0);
      const mag = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.26, 0.08), polymer);
      mag.rotation.z = 0.22;
      mag.position.set(0.08, -0.12, 0);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.22, 0.09), polymer);
      grip.rotation.z = -0.22;
      grip.position.set(-0.14, -0.1, 0);
      const stock = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.08), polymer);
      stock.position.set(isAr ? -0.38 : -0.3, 0.04, 0);
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.17, 0.13), accent);
      band.position.set(0.12, 0.06, 0);
      g.add(body, barrel, mag, grip, stock, band);
    }

    g.scale.setScalar(1.08);
    return g;
  }

  private buildMedkitModel(): THREE.Group {
    const g = new THREE.Group();
    const whiteMat = new THREE.MeshStandardMaterial({
      color: '#f8fafc',
      roughness: 0.35,
      emissive: '#3f1212',
      emissiveIntensity: 0.12
    });
    const redMat = new THREE.MeshStandardMaterial({
      color: '#ef4444',
      roughness: 0.4,
      emissive: '#dc2626',
      emissiveIntensity: 0.25
    });

    const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.32), whiteMat);
    g.add(box);

    // Rounded lid lip
    const seam = new THREE.Mesh(
      new THREE.BoxGeometry(0.635, 0.03, 0.335),
      new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.5 })
    );
    seam.position.y = 0.09;
    g.add(seam);

    // Red top handle
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.07), redMat);
    handle.position.set(0, 0.27, 0);
    const hL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.06), redMat);
    hL.position.set(-0.095, 0.23, 0);
    const hR = hL.clone();
    hR.position.x = 0.095;
    g.add(handle, hL, hR);

    // Red side latches
    const latchL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.345), redMat);
    latchL.position.set(-0.18, 0.06, 0);
    const latchR = latchL.clone();
    latchR.position.x = 0.18;
    g.add(latchL, latchR);

    // Red cross (+) on front & back
    for (const side of [-1, 1]) {
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.025), redMat);
      vBar.position.set(0, -0.02, side * 0.162);
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.025), redMat);
      hBar.position.set(0, -0.02, side * 0.162);
      g.add(vBar, hBar);
    }

    // Top small red cross
    const tv = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.022, 0.16), redMat);
    tv.position.set(0, 0.222, 0);
    const th = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.06), redMat);
    th.position.set(0, 0.222, 0);
    g.add(tv, th);

    return g;
  }

  private buildArmorModel(): THREE.Group {
    const g = new THREE.Group();
    const vestMat = new THREE.MeshStandardMaterial({
      color: '#1e3a5f',
      roughness: 0.6,
      metalness: 0.12,
      emissive: '#0c4a6e',
      emissiveIntensity: 0.26
    });
    const strapMat = new THREE.MeshStandardMaterial({
      color: '#0f2744',
      roughness: 0.68
    });
    const pouchMat = new THREE.MeshStandardMaterial({
      color: '#254c78',
      roughness: 0.55
    });

    // Main chest carrier body
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.56, 0.26), vestMat);
    torso.position.y = -0.03;
    g.add(torso);

    // Rounded waist trim
    const waist = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.29), strapMat);
    waist.position.y = -0.22;
    g.add(waist);

    // Shoulder straps leaving clear neck gap
    const shL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.24), strapMat);
    shL.position.set(-0.18, 0.28, 0);
    const shR = shL.clone();
    shR.position.x = 0.18;
    g.add(shL, shR);

    // MOLLE webbing ribs on chest
    for (let i = 0; i < 3; i++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.03, 0.285), strapMat);
      rib.position.y = 0.09 - i * 0.065;
      g.add(rib);
    }

    // 3 sculpted front ammo pouches
    for (const px of [-0.145, 0, 0.145]) {
      const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.17, 0.09), pouchMat);
      pouch.position.set(px, -0.14, 0.165);
      g.add(pouch);
      const flap = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.05, 0.096), strapMat);
      flap.position.set(px, -0.075, 0.168);
      g.add(flap);
    }

    return g;
  }

  public spawnLoot(opts: {
    kind: LootKind;
    x: number;
    y: number;
    z: number;
    cashAmount?: number;
    weaponId?: WeaponId;
    ammoAmount?: number;
    healAmount?: number;
    armorAmount?: number;
    isStatic?: boolean;
    maxAge?: number;
  }): LootItem {
    const col = LOOT_COLORS[opts.kind];
    const group = new THREE.Group();
    group.position.set(opts.x, opts.y, opts.z);

    // Glowing double ground rings matching reference image
    const ringOuter = new THREE.Mesh(
      this.ringOuterGeo,
      new THREE.MeshBasicMaterial({
        color: col.ring,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    ringOuter.rotation.x = -Math.PI / 2;
    ringOuter.position.y = 0.05;
    group.add(ringOuter);

    const ringInner = new THREE.Mesh(
      this.ringInnerGeo,
      new THREE.MeshBasicMaterial({
        color: col.glow,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    ringInner.rotation.x = -Math.PI / 2;
    ringInner.position.y = 0.04;
    group.add(ringInner);

    // Soft vertical glow aura cylinder
    const auraTex = this.getAuraTex(opts.kind);
    const aura = new THREE.Mesh(
      this.auraCylGeo,
      new THREE.MeshBasicMaterial({
        color: auraTex ? '#ffffff' : col.glow,
        map: auraTex ?? undefined,
        transparent: true,
        opacity: auraTex ? 0.42 : 0.14,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      })
    );
    aura.position.y = 0.68;
    group.add(aura);

    // Detailed 3D pickup object
    let model: THREE.Group;
    if (opts.kind === 'cash') model = this.buildCashModel();
    else if (opts.kind === 'weapon') model = this.buildWeaponModel(opts.weaponId ?? 'pistol');
    else if (opts.kind === 'medkit') model = this.buildMedkitModel();
    else model = this.buildArmorModel();

    model.position.y = 0.88;
    group.add(model);

    // Floating sparkle / symbol sprites around pickup
    const spTex = this.getSpriteTex(opts.kind);
    const sparkles: THREE.Sprite[] = [];
    const sparkSeeds: number[] = [];
    const sparkCount = 4;
    for (let i = 0; i < sparkCount; i++) {
      const spMat = new THREE.SpriteMaterial({
        color: spTex ? '#ffffff' : col.ring,
        map: spTex ?? undefined,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: opts.kind === 'medkit' || opts.kind === 'armor' ? THREE.NormalBlending : THREE.AdditiveBlending
      });
      const sp = new THREE.Sprite(spMat);
      const sz = opts.kind === 'medkit' || opts.kind === 'armor' ? 0.24 : 0.2;
      sp.scale.set(sz, sz, 1);
      group.add(sp);
      sparkles.push(sp);
      sparkSeeds.push((i / sparkCount) * Math.PI * 2 + Math.random() * 0.6);
    }

    this.scene.add(group);

    const item: LootItem = {
      id: this.nextId++,
      kind: opts.kind,
      x: opts.x,
      y: opts.y,
      z: opts.z,
      cashAmount: opts.cashAmount,
      weaponId: opts.weaponId,
      ammoAmount: opts.ammoAmount,
      healAmount: opts.healAmount,
      armorAmount: opts.armorAmount,
      isStatic: opts.isStatic ?? false,
      respawnTimer: 0,
      active: true,
      age: 0,
      maxAge: opts.isStatic ? Infinity : opts.maxAge ?? 45,
      group,
      model,
      ringOuter,
      ringInner,
      aura,
      sparkles,
      sparkSeeds
    };
    this.items.push(item);
    return item;
  }

  public update(
    dt: number,
    elapsed: number,
    playerX: number,
    playerZ: number,
    canCollect: boolean,
    pickupRadius = 2.15
  ): LootCollectResult[] {
    const collected: LootCollectResult[] = [];
    const safeDt = Math.min(0.05, Math.max(0.001, dt));

    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];

      if (!it.active) {
        if (it.isStatic) {
          it.respawnTimer -= safeDt;
          if (it.respawnTimer <= 0) {
            it.active = true;
            it.age = 0;
            it.group.visible = true;
          }
        }
        continue;
      }

      it.age += safeDt;
      if (!it.isStatic && it.age >= it.maxAge) {
        this.scene.remove(it.group);
        this.items.splice(i, 1);
        continue;
      }

      // Spin & gently bob
      const phase = elapsed * 2.6 + it.id * 1.1;
      it.model.rotation.y = elapsed * 1.75 + it.id * 0.7;
      it.model.position.y = 0.88 + Math.sin(phase) * 0.14;

      // Subtle pulse on ground rings & glow cylinder
      const pulse = 1 + Math.sin(phase * 1.25) * 0.08;
      it.ringOuter.scale.set(pulse, pulse, 1);
      it.ringInner.scale.set(2 - pulse, 2 - pulse, 1);

      const fade =
        !it.isStatic && it.age > it.maxAge - 5
          ? Math.max(0, (it.maxAge - it.age) / 5)
          : 1;
      (it.ringOuter.material as THREE.MeshBasicMaterial).opacity = (0.72 + Math.sin(phase) * 0.18) * fade;
      (it.ringInner.material as THREE.MeshBasicMaterial).opacity = 0.48 * fade;
      (it.aura.material as THREE.MeshBasicMaterial).opacity = 0.36 * fade;

      // Orbit & rise sparkle/symbol sprites
      for (let s = 0; s < it.sparkles.length; s++) {
        const sp = it.sparkles[s];
        const seed = it.sparkSeeds[s];
        const t = (elapsed * 0.68 + seed * 0.18) % 1;
        const ang = seed + elapsed * 1.05;
        const rad = 0.56 + Math.sin(t * Math.PI) * 0.18;
        sp.position.set(Math.cos(ang) * rad, 0.32 + t * 1.25, Math.sin(ang) * rad);
        (sp.material as THREE.SpriteMaterial).opacity = Math.sin(t * Math.PI) * 0.92 * fade;
      }

      if (canCollect) {
        const d = Math.hypot(playerX - it.x, playerZ - it.z);
        if (d <= pickupRadius) {
          collected.push({
            id: it.id,
            kind: it.kind,
            x: it.x,
            y: it.y + 1.4,
            z: it.z,
            cashAmount: it.cashAmount,
            weaponId: it.weaponId,
            ammoAmount: it.ammoAmount,
            healAmount: it.healAmount,
            armorAmount: it.armorAmount
          });
          if (it.isStatic) {
            it.active = false;
            it.respawnTimer = 40;
            it.group.visible = false;
          } else {
            this.scene.remove(it.group);
            this.items.splice(i, 1);
          }
        }
      }
    }

    return collected;
  }

  public getActiveItems(): readonly LootItem[] {
    return this.items;
  }

  public clearDynamic(): void {
    for (let i = this.items.length - 1; i >= 0; i--) {
      if (!this.items[i].isStatic) {
        this.scene.remove(this.items[i].group);
        this.items.splice(i, 1);
      }
    }
  }
}
