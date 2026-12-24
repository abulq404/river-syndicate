import type { MapConfig } from '../maps/types';
import type { HudSnapshot } from '../types/game';

export class MinimapRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private map: MapConfig;

  constructor(canvas: HTMLCanvasElement, map: MapConfig) {
    this.canvas = canvas;
    this.canvas.width = 224;
    this.canvas.height = 224;
    this.ctx = canvas.getContext('2d')!;
    this.map = map;
  }

  public render(hud: HudSnapshot): void {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const scale = 0.48; // px per world meter

    // River background
    ctx.fillStyle = '#0e4c64';
    ctx.fillRect(0, 0, w, h);

    const toScreen = (wx: number, wz: number) => ({
      sx: cx + (wx - hud.playerX) * scale,
      sy: cy + (wz - hud.playerZ) * scale
    });

    // Borhanuddin Land Island
    const nw = toScreen(this.map.water.tetuliaMaxX, -this.map.worldHalfSize);
    const se = toScreen(this.map.water.meghnaMinX, this.map.worldHalfSize);
    ctx.fillStyle = '#2d4c32';
    ctx.fillRect(nw.sx, nw.sy, se.sx - nw.sx, se.sy - nw.sy);

    // Deula Khal Canal
    ctx.strokeStyle = '#0e4c64';
    ctx.lineWidth = this.map.water.canalHalfWidth * 2 * scale;
    ctx.beginPath();
    for (let wx = this.map.water.tetuliaMaxX; wx <= this.map.water.meghnaMinX; wx += 20) {
      const p = toScreen(wx, this.map.water.canalCenterZ(wx));
      if (wx === this.map.water.tetuliaMaxX) ctx.moveTo(p.sx, p.sy);
      else ctx.lineTo(p.sx, p.sy);
    }
    ctx.stroke();

    // Roads
    for (const r of this.map.roads) {
      ctx.strokeStyle = r.isHighway ? '#f59e0b' : '#94a3b8';
      ctx.lineWidth = Math.max(2, r.width * scale * 0.65);
      ctx.beginPath();
      r.points.forEach((pt, idx) => {
        const p = toScreen(pt.x, pt.z);
        if (idx === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      });
      ctx.stroke();
    }

    // Bridges
    for (const br of this.map.bridges) {
      const p = toScreen(br.x, br.z);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(p.sx - 4, p.sy - 8, 8, 16);
    }

    // Mission GPS Line
    if (hud.mission) {
      const tp = toScreen(hud.mission.targetX, hud.mission.targetZ);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(tp.sx, tp.sy);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Blips
    const blink = Math.floor(performance.now() / 220) % 2 === 0;
    for (const b of hud.blips) {
      const p = toScreen(b.x, b.z);
      const px = Math.max(8, Math.min(w - 8, p.sx));
      const py = Math.max(8, Math.min(h - 8, p.sy));

      if (b.kind === 'mission') {
        ctx.fillStyle = blink ? '#facc15' : '#f97316';
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#09090b';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else if (b.kind === 'garage') {
        ctx.fillStyle = '#22d3ee';
        ctx.fillRect(px - 5, py - 5, 10, 10);
      } else if (b.kind === 'gunshop') {
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(px - 5, py - 5, 10, 10);
        ctx.strokeStyle = '#09090b';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px - 5, py - 5, 10, 10);
      } else if (b.kind === 'hospital') {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(px - 5, py - 5, 10, 10);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(px - 1.5, py - 4, 3, 8);
        ctx.fillRect(px - 4, py - 1.5, 8, 3);
      } else if (b.kind === 'loot') {
        ctx.fillStyle = b.color ?? '#4ade80';
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (b.kind === 'police') {
        ctx.fillStyle = b.flashing && blink ? '#ef4444' : '#3b82f6';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (b.kind === 'rival') {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (b.kind === 'boat') {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(px - 3, py - 3, 6, 6);
      } else {
        ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Player Arrow
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-hud.playerYaw + Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, -9);
    ctx.lineTo(6, 7);
    ctx.lineTo(0, 4);
    ctx.lineTo(-6, 7);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Compass N label
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('N', cx, 16);
  }
}
