import { state, meta, d, setDialect, setPlayerName } from '../state.js';
import { titleDioramaSVG } from '../art.js';
import { ARCHETYPES } from '../data/content.js';
import { sfx } from '../audio.js';

export function renderTitle(container, api) {
  const render = () => {
    const unlockedCount = meta.archetypes.length;
    const totalArch = ARCHETYPES.length;

    container.innerHTML = `
      <div class="title-screen">
        <div class="title-top-controls">
          <div class="dialect-toggle" role="group" aria-label="Mom or Mum spelling">
            <button class="dialect-btn ${state.dialect === 'mom' ? 'active' : ''}" data-dialect="mom" type="button">🇺🇸 MOM</button>
            <button class="dialect-btn ${state.dialect === 'mum' ? 'active' : ''}" data-dialect="mum" type="button">🇬🇧 MUM</button>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <button id="btn-collection" class="btn btn-sm btn-soft" type="button">🏆 ${unlockedCount}/${totalArch}</button>
            <button id="title-mute" class="icon-btn" type="button" aria-label="Toggle sound">${sfx.muted ? '🔇' : '🔊'}</button>
          </div>
        </div>

        <div class="title-hero">
          <div class="her-badge">🎬 Inspired by “Her” • 5-Min Satire</div>
          <h1 class="title-logo">${d('PERFECT MOM')}<span class="title-tm">™</span></h1>
          <p class="title-tagline">It’s 7:45 AM. The kids are wild, the coffee is cold, and everyone at the school gate is judging you.</p>

          <div class="title-diorama">
            <span class="diorama-sticker sticker-good">+65 ${d('MOM PTS')} 🌿</span>
            <span class="diorama-sticker sticker-bad">-55 SUGAR!! 🦖</span>
            ${titleDioramaSVG()}
          </div>
        </div>

        <div class="title-pitch-row">
          <div class="pitch-chip">
            <span class="pitch-emoji">🏠</span>
            Run The House<br/>(Overcooked!)
          </div>
          <div class="pitch-chip">
            <span class="pitch-emoji">📱</span>
            Cut Corners?<br/>iPad vs. Pts
          </div>
          <div class="pitch-chip">
            <span class="pitch-emoji">☕</span>
            Survive<br/>School ${d('Moms')}
          </div>
        </div>

        ${
          meta.runs > 0
            ? `<div class="title-stats-strip">
                <span>⭐ Best: <strong>${meta.bestScore} ${d('Mom Pts')}</strong></span>
                <span>☀️ Mornings Survived: <strong>${meta.runs}</strong></span>
              </div>`
            : ''
        }

        <div class="title-cta-group">
          <label class="name-pill">
            <span>✨ Playing as:</span>
            <input id="player-name-input" type="text" maxlength="18" placeholder="${d('Super Mom')} (optional)" value="${escapeAttr(meta.playerName)}" autocomplete="off" />
          </label>
          <button id="btn-start" class="btn btn-primary btn-lg" type="button">
            ⏰ START 7:45 AM MORNING
          </button>
          <p class="title-footnote">No game-over screens • Tap-friendly • ~4 mins of glorious chaos</p>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-dialect]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.pop();
        setDialect(btn.dataset.dialect);
        api.syncHUD();
        render();
      });
    });

    container.querySelector('#title-mute').addEventListener('click', () => {
      sfx.toggleMute();
      api.syncHUD();
      render();
    });

    container.querySelector('#btn-collection').addEventListener('click', () => {
      sfx.pop();
      openCollectionModal(container);
    });

    const nameInput = container.querySelector('#player-name-input');
    nameInput.addEventListener('input', (e) => {
      setPlayerName(e.target.value);
    });

    container.querySelector('#btn-start').addEventListener('click', () => {
      setPlayerName(nameInput.value);
      sfx.ensure();
      sfx.momPointsUp();
      api.startNewRun();
    });
  };

  render();
  return () => {};
}

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function openCollectionModal(container) {
  const modal = document.createElement('div');
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal-card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h3 style="margin:0;font-family:var(--font-display);font-size:1.2rem;">🏆 ${d('Mom')} Archetypes</h3>
        <button class="icon-btn" id="close-modal" type="button">✕</button>
      </div>
      <p style="margin:0;font-size:0.78rem;font-weight:700;color:var(--ink-soft);">
        Play different styles (sugar chaos, organic saint, boundary queen) to unlock all ${ARCHETYPES.length} endings!
      </p>
      ${ARCHETYPES.map((a) => {
        const unlocked = meta.archetypes.includes(a.id);
        return `
          <div class="archetype-collection-item ${unlocked ? '' : 'locked'}">
            <div style="font-size:1.6rem;">${unlocked ? a.emoji : '🔒'}</div>
            <div>
              <div style="font-weight:900;font-size:0.86rem;">${unlocked ? d(a.title) : '??? Secret Archetype'}</div>
              <div style="font-size:0.73rem;font-weight:700;color:var(--ink-soft);">
                ${unlocked ? d(a.blurb) : 'Survive a morning with a different strategy to discover!'}
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  const close = () => {
    sfx.pop();
    modal.remove();
  };
  modal.querySelector('#close-modal').addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  container.appendChild(modal);
}
