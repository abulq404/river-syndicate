import type { MissionDef } from '../maps/types';
import type { HudSnapshot } from '../types/game';

/**
 * Renders the Gameloft Gangstar-style mission HUD layers:
 * - Screen-edge clamped directional arrow with real-time distance (e.g. 245 m)
 * - Pre-mission Briefing card (title, summary, reward BDT, START / CANCEL)
 * - Mission Passed / Mission Failed overlay with stats & NEXT MISSION / RETRY buttons
 */
export function renderScreenEdgePointer(
  el: HTMLElement,
  pointer: HudSnapshot['edgePointer']
): void {
  if (!pointer) {
    el.classList.add('hidden');
    return;
  }
  el.classList.remove('hidden');
  el.style.left = `${pointer.x * 100}%`;
  el.style.top = `${pointer.y * 100}%`;
  const arrow = el.querySelector('.edge-arrow-icon') as HTMLElement | null;
  if (arrow) {
    arrow.style.transform = `rotate(${pointer.angleDeg}deg)`;
    arrow.style.borderBottomColor = pointer.color;
  }
  const distEl = el.querySelector('.edge-arrow-dist') as HTMLElement | null;
  if (distEl) {
    distEl.textContent = `${Math.round(pointer.distanceMeters)} m`;
  }
}

export function buildBriefingModalHtml(def: MissionDef): string {
  const bullets = def.briefingLines
    .map((line) => `<li style="margin-bottom:4px">${line}</li>`)
    .join('');
  return `
    <div class="modal-backdrop pointer-on">
      <div class="modal-panel" style="max-width:480px">
        <div class="modal-header">
          <h2>MISSION 0${def.id}: ${def.title.toUpperCase()}</h2>
          <span class="info-card-badge gold">+BDT ${def.reward.toLocaleString()}</span>
        </div>
        <div class="modal-body" style="gap:10px">
          <div style="font-size:12px;font-weight:800;color:#38bdf8">${def.subtitle}</div>
          <p style="font-size:12px;color:#e2e8f0;line-height:1.5">${def.description}</p>
          <ul style="font-size:11px;color:#cbd5e1;padding-left:18px;line-height:1.45">${bullets}</ul>
          ${
            def.timerSeconds
              ? `<div style="font-size:11px;color:#fca5a5;font-weight:800">Time Limit: ${Math.floor(def.timerSeconds / 60)}:${String(def.timerSeconds % 60).padStart(2, '0')}</div>`
              : ''
          }
          <div style="display:flex;gap:10px;margin-top:6px">
            <button id="briefing-cancel" class="menu-btn" style="flex:1"><span>CANCEL</span></button>
            <button id="briefing-start" class="menu-btn primary" style="flex:1.6"><span>START MISSION</span><span class="tag">GO</span></button>
          </div>
        </div>
      </div>
    </div>`;
}

export function buildMissionResultModalHtml(
  kind: 'mission_complete' | 'mission_failed',
  title: string,
  subtitle: string,
  reward: number | undefined,
  durationSec: number | undefined,
  hasNext: boolean
): string {
  const passed = kind === 'mission_complete';
  const mm = durationSec ? Math.floor(durationSec / 60) : 0;
  const ss = durationSec ? String(Math.floor(durationSec % 60)).padStart(2, '0') : '00';
  return `
    <div class="modal-backdrop pointer-on">
      <div class="modal-panel" style="max-width:440px;border-color:${passed ? '#facc15' : '#ef4444'}">
        <div class="modal-header">
          <h2 style="color:${passed ? '#facc15' : '#ef4444'}">${title}</h2>
          <span class="info-card-badge ${passed ? 'gold' : 'locked'}">${passed ? 'SUCCESS' : 'FAILED'}</span>
        </div>
        <div class="modal-body" style="gap:10px;text-align:center">
          <div style="font-size:15px;font-weight:900;color:#f8fafc">${subtitle}</div>
          ${
            passed
              ? `<div style="display:flex;justify-content:center;gap:16px;font-size:12px;font-weight:800">
                   <span style="color:#facc15">REWARD: +BDT ${(reward ?? 0).toLocaleString()}</span>
                   <span style="color:#38bdf8">TIME: ${mm}:${ss}</span>
                 </div>
                 <div style="font-size:11px;color:#4ade80;font-weight:700">Wanted Level Cleared</div>`
              : `<div style="font-size:12px;color:#fca5a5">${subtitle}</div>`
          }
          <div style="display:flex;gap:8px;margin-top:6px">
            <button id="mres-roam" class="menu-btn" style="flex:1"><span>FREE ROAM</span></button>
            <button id="mres-retry" class="menu-btn ${passed ? '' : 'primary'}" style="flex:1"><span>RETRY</span></button>
            ${
              passed && hasNext
                ? `<button id="mres-next" class="menu-btn primary" style="flex:1.2"><span>NEXT MISSION</span></button>`
                : ''
            }
          </div>
        </div>
      </div>
    </div>`;
}
