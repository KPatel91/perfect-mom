import { state, meta, saveMeta, d } from '../state.js';
import { pickArchetype, STICKER_DEFS, ARCHETYPES } from '../data/content.js';
import { kidSVG, brendaSVG } from '../art.js';
import { sfx } from '../audio.js';

export function renderReport(container, api) {
  sfx.fanfare();
  api.hideHUD();

  const arch = pickArchetype(state);
  const isNewArchetype = !meta.archetypes.includes(arch.id);
  const isNewBest = state.momPoints > meta.bestScore;

  meta.runs += 1;
  if (isNewBest) meta.bestScore = state.momPoints;
  if (isNewArchetype) meta.archetypes.push(arch.id);
  saveMeta();

  const photo = state.bestPhoto || {
    leoMood: 'happy',
    mayaMood: 'goblin',
    brendaIn: false,
    score: 70,
    caption: d('Survived another Tuesday!'),
    hashtags: d('#Blessed #SchoolRun'),
  };

  const earnedStickers = Array.from(state.stickers)
    .map((id) => STICKER_DEFS[id])
    .filter(Boolean);

  // Trim ledger to most interesting entries (up to 8)
  const receiptItems = state.ledger.slice(0, 9);

  const playerPrefix = meta.playerName ? `${escapeHtml(meta.playerName)}’s ` : '';

  container.innerHTML = `
    <div class="report-screen">
      <div class="report-hero">
        <div class="report-stamp">
          ${playerPrefix}8:45 AM REPORT CARD ${isNewArchetype ? '• ✨ NEW RANK!' : ''}
        </div>
        <div style="font-size:2.4rem;line-height:1;margin:4px 0;">${arch.emoji}</div>
        <h2 class="archetype-title">${d(arch.title)}</h2>
        <p class="archetype-blurb">${d(arch.blurb)}</p>
      </div>

      <div class="score-trio">
        <div class="score-tile" style="background:var(--butter-soft);">
          <div class="score-tile-num">${state.momPoints}</div>
          <div class="score-tile-label">${d('Mom Pts')} ${isNewBest ? '🔥' : ''}</div>
        </div>
        <div class="score-tile">
          <div class="score-tile-num">${state.sanity}%</div>
          <div class="score-tile-label">☕ Sanity</div>
        </div>
        <div class="score-tile">
          <div class="score-tile-num">${state.sugar}%</div>
          <div class="score-tile-label">🍬 Sugar</div>
        </div>
      </div>

      <!-- Saved Gate Photo Polaroid -->
      <div class="polaroid">
        <div class="polaroid-photo">
          <div class="school-gate-arch" style="top:8px;font-size:0.65rem;padding:2px 8px;">St. Barnaby’s Gate • ${photo.score}%</div>
          <div>${kidSVG('leo', photo.leoMood, 92)}</div>
          <div>${kidSVG('maya', photo.mayaMood, 88)}</div>
          ${photo.brendaIn ? `<div style="position:absolute;right:-6px;bottom:2px;">${brendaSVG(78)}</div>` : ''}
        </div>
        <div class="polaroid-caption">${photo.caption}</div>
        <div class="polaroid-hashtags">${photo.hashtags}</div>
      </div>

      ${
        earnedStickers.length > 0
          ? `<div class="card">
              <div style="font-weight:900;font-size:0.82rem;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:8px;">
                🏅 Gold Stars Earned
              </div>
              <div class="badge-shelf">
                ${earnedStickers.map((s) => `<span class="sticker-badge">${s.emoji} ${s.label}</span>`).join('')}
              </div>
            </div>`
          : ''
      }

      <div class="card">
        <div style="font-weight:900;font-size:0.82rem;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:8px;">
          🧾 Official ${d('Mom')} Audit Receipt
        </div>
        <div class="ledger-list">
          ${receiptItems
            .map(
              (item) => `
            <div class="ledger-row">
              <span>${d(item.label)}</span>
              <span class="ledger-delta ${item.delta >= 0 ? 'pos' : 'neg'}">
                ${item.delta >= 0 ? '+' : ''}${item.delta}
              </span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:9px;">
        <button id="btn-share" class="btn btn-butter btn-lg" type="button">
          📤 SHARE MY ${d('MOM')} SCORE
        </button>
        <button id="btn-replay" class="btn btn-primary btn-lg" type="button">
          🔄 PLAY ANOTHER MORNING (NEW CHAOS!)
        </button>
        <button id="btn-home" class="btn btn-soft" type="button">
          🏠 Back to Title (${meta.archetypes.length}/${ARCHETYPES.length} Ranks Unlocked)
        </button>
      </div>
    </div>
  `;

  const shareHeader = meta.playerName
    ? `${arch.emoji} ${meta.playerName} played ${d('PERFECT MOM')}™`
    : `${arch.emoji} ${d('PERFECT MOM')}™ — 8:45 AM Report Card`;

  const shareText = [
    shareHeader,
    `Rank: ${d(arch.title)}`,
    `⭐ ${state.momPoints} ${d('Mom Points')} | ☕ ${state.sanity}% Sanity | 🍬 ${state.sugar}% Kid Sugar`,
    `📸 Gate Photo: ${photo.score}% (${photo.hashtags})`,
    earnedStickers.length ? `🏅 ${earnedStickers.map((s) => s.emoji).join(' ')}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const shareBtn = container.querySelector('#btn-share');
  shareBtn.addEventListener('click', async () => {
    sfx.pop();
    try {
      if (navigator.share) {
        await navigator.share({ title: d('PERFECT MOM™'), text: shareText });
        return;
      }
    } catch {
      // Fall through to clipboard
    }
    try {
      await navigator.clipboard.writeText(shareText);
      shareBtn.textContent = '✅ COPIED SCORE TO CLIPBOARD!';
      setTimeout(() => {
        shareBtn.textContent = `📤 SHARE MY ${d('MOM')} SCORE`;
      }, 2200);
    } catch {
      alert(shareText);
    }
  });

  container.querySelector('#btn-replay').addEventListener('click', () => {
    sfx.momPointsUp();
    api.startNewRun();
  });

  container.querySelector('#btn-home').addEventListener('click', () => {
    sfx.pop();
    api.goTo('title');
  });

  // Scroll report to top nicely
  container.scrollTop = 0;

  return () => {};
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
