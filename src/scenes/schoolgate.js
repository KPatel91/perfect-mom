import { state, d, addSticker } from '../state.js';
import { PTA_ENCOUNTERS, TEACHER_ENCOUNTERS, WHATSAPP_STORMS } from '../data/content.js';
import { brendaSVG, teacherSVG } from '../art.js';
import { sfx } from '../audio.js';

function pickOne(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function renderSchoolGate(container, api) {
  api.setClock('8:28 AM');
  const cleanups = [];

  const rounds = [
    { type: 'npc', data: pickOne(PTA_ENCOUNTERS), stepLabel: 'Encounter 1 of 3 • PTA Ambush' },
    { type: 'npc', data: pickOne(TEACHER_ENCOUNTERS), stepLabel: 'Encounter 2 of 3 • Classroom Door' },
    { type: 'whatsapp', data: pickOne(WHATSAPP_STORMS), stepLabel: 'Encounter 3 of 3 • Phone Vibrates!' },
  ];

  let idx = 0;

  function renderRound() {
    const round = rounds[idx];
    if (!round) {
      api.transitionTo('photoop', {
        time: '8:42 AM',
        act: 'ACT V • FINAL BOSS',
        title: 'The #Blessed Gate Photo',
        art: `<div style="font-size:3.2rem;line-height:1;">📸✨</div>`,
        quip: d(
          'Before the bell rings, snap ONE cute photo of the kids smiling at the gate—before Brenda photobombs or Leo picks his nose!'
        ),
      });
      return;
    }

    if (round.type === 'npc') {
      renderNpcEncounter(round);
    } else {
      renderWhatsAppRound(round);
    }
  }

  function renderNpcEncounter(round) {
    const enc = round.data;
    const avatarHtml = enc.avatar === 'brenda' ? brendaSVG(62) : teacherSVG(62);
    api.narrate(d(`${enc.speaker} approaches with passive-aggressive energy! Pick your reply.`), 'neutral');

    container.innerHTML = `
      <div class="scene-pad">
        <div class="scene-header">
          <div class="act-kicker">${round.stepLabel}</div>
        </div>

        <div class="encounter-card">
          <div class="encounter-banner">
            <div class="encounter-avatar">${avatarHtml}</div>
            <div>
              <h3 class="encounter-speaker">${d(enc.speaker)}</h3>
              <div class="encounter-role">${d(enc.role)}</div>
            </div>
          </div>
          <div class="encounter-quote">${d(enc.quote)}</div>
        </div>

        <div id="gate-choices" class="reply-list">
          ${enc.choices
            .map(
              (ch, i) => `
            <button class="btn reply-btn" data-choice="${i}" type="button">
              <span>${d(ch.text)}</span>
              <span class="reply-vibe">${d(ch.vibe)}</span>
            </button>
          `
            )
            .join('')}
        </div>

        <div id="gate-outcome" class="hidden"></div>
      </div>
    `;

    container.querySelectorAll('[data-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ch = enc.choices[Number(btn.dataset.choice)];
        applySocialChoice(ch, enc.speaker);
      });
    });
  }

  function renderWhatsAppRound(round) {
    const storm = round.data;
    api.setClock('8:35 AM');
    api.narrate(d('Your phone is exploding in your coat pocket! Survive the Class Group Chat!'), 'bad');

    container.innerHTML = `
      <div class="scene-pad">
        <div class="scene-header">
          <div class="act-kicker">${round.stepLabel}</div>
        </div>

        <div class="wa-card">
          <div class="wa-header">
            <div class="wa-avatar">💬</div>
            <div>
              <div class="wa-title">${d(storm.groupName)}</div>
              <div class="wa-sub">Brenda, Chloe, Tamsin, +29 others typing…</div>
            </div>
          </div>
          <div id="wa-msgs" class="wa-messages"></div>
        </div>

        <div id="gate-choices" class="reply-list hidden">
          ${storm.choices
            .map(
              (ch, i) => `
            <button class="btn reply-btn" data-choice="${i}" type="button">
              <span>${d(ch.text)}</span>
              <span class="reply-vibe">${d(ch.vibe)}</span>
            </button>
          `
            )
            .join('')}
        </div>

        <div id="gate-outcome" class="hidden"></div>
      </div>
    `;

    const msgsEl = container.querySelector('#wa-msgs');
    const choicesEl = container.querySelector('#gate-choices');

    // Ping messages in briskly for authentic WhatsApp dread!
    storm.messages.forEach((m, i) => {
      const t = setTimeout(() => {
        sfx.whatsappPing();
        const bub = document.createElement('div');
        bub.className = 'wa-bubble';
        bub.innerHTML = `<div class="wa-sender">${d(m.sender)}</div><div>${d(m.text)}</div>`;
        msgsEl.appendChild(bub);
        if (i === storm.messages.length - 1) {
          choicesEl.classList.remove('hidden');
        }
      }, 280 + i * 520);
      cleanups.push(() => clearTimeout(t));
    });

    container.querySelectorAll('[data-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ch = storm.choices[Number(btn.dataset.choice)];
        applySocialChoice(ch, 'Class WhatsApp');
      });
    });
  }

  function applySocialChoice(ch, sourceName) {
    if (ch.flag === 'stoodUpToBrenda') {
      state.stoodUpToBrenda = true;
      addSticker('brenda_slayer');
    }
    if (ch.flag === 'fakeBaked') {
      state.fakeBaked = true;
      addSticker('fake_baker');
    }

    api.addPoints(ch.pts, `${sourceName}: ${ch.pts >= 0 ? 'Social win' : 'Chose peace'}`, `${ch.pts >= 0 ? '+' : ''}${ch.pts} ${d('Mom Pts')}`);
    api.addSanity(ch.sanity);

    if (ch.pts >= 0) {
      sfx.momPointsUp();
      api.narrate(d(ch.outcome), 'good');
    } else {
      sfx.boing();
      api.narrate(d(ch.outcome), 'neutral');
    }

    const choicesEl = container.querySelector('#gate-choices');
    const outcomeEl = container.querySelector('#gate-outcome');
    choicesEl.classList.add('hidden');
    outcomeEl.classList.remove('hidden');
    outcomeEl.innerHTML = `
      <div class="outcome-card">
        <div style="margin-bottom:10px;">${d(ch.outcome)}</div>
        <button id="btn-next-enc" class="btn btn-primary btn-lg" type="button">
          ${idx < rounds.length - 1 ? 'NEXT ENCOUNTER →' : 'FINISH SCHOOL DROP-OFF →'}
        </button>
      </div>
    `;

    outcomeEl.querySelector('#btn-next-enc').addEventListener('click', () => {
      sfx.pop();
      idx += 1;
      renderRound();
    });
  }

  renderRound();

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
