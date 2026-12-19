import { state, d, addSticker } from '../state.js';
import {
  HALLWAY_GOOD_ITEMS,
  HALLWAY_DECOYS,
  HYPER_ANTICS,
  TOBY_QUESTIONS,
} from '../data/content.js';
import { kidSVG, tobySVG } from '../art.js';
import { sfx } from '../audio.js';

export function renderBackpack(container, api) {
  api.setClock('8:00 AM');
  const DURATION = 28;
  let timeLeft = DURATION;
  let finished = false;
  let cleanups = [];

  const isHyper = state.sugar >= 60;
  const packed = new Set();
  const activeDecoys = HALLWAY_DECOYS.slice().sort(() => Math.random() - 0.5).slice(0, 4);

  api.narrate(
    isHyper
      ? d('SUGAR CHAOS!! Tap school gear to pack it & tap the zooming kids to wrangle them!')
      : d('Tap the 6 school essentials to pack the bags—avoid the weird hallway decoys!'),
    isHyper ? 'bad' : 'neutral'
  );

  // Crisp staggered non-overlapping slots inside the hallway arena (centered via translate(-50%, -50%))
  const slots = [
    { x: 19, y: 15 }, { x: 50, y: 14 }, { x: 81, y: 15 },
    { x: 19, y: 38 }, { x: 50, y: 37 }, { x: 81, y: 38 },
    { x: 19, y: 61 }, { x: 50, y: 60 }, { x: 81, y: 61 },
    { x: 50, y: 78 },
  ].sort(() => Math.random() - 0.5);

  const items = [
    ...HALLWAY_GOOD_ITEMS.map((item, idx) => ({ ...item, good: true, removed: false, pos: slots[idx] })),
    ...activeDecoys.map((item, idx) => ({ ...item, good: false, removed: false, pos: slots[6 + idx] })),
  ];

  // Wild kid state (moves faster & steals/causes chaos more when Sugar is high!)
  let wildKid = null; // { who, x, y, bubble }
  let tobyShown = false;
  let tobyActive = false;
  const tobyPrompt = TOBY_QUESTIONS[Math.floor(Math.random() * TOBY_QUESTIONS.length)];

  container.innerHTML = `
    <div class="scene-pad">
      <div class="act-timer-wrap">
        <span style="font-weight:900;font-size:0.8rem;">🎒 PACK &amp; WRANGLE</span>
        <div class="act-timer-track">
          <div id="bp-timer-bar" class="act-timer-fill" style="width:100%"></div>
        </div>
        <span id="bp-timer-num" class="act-timer-num">${DURATION}s</span>
      </div>

      <div id="bp-checklist" class="checklist-strip"></div>

      <div id="hallway-arena" class="hallway-arena">
        <div id="hall-items-layer"></div>
        <div id="hall-kid-layer"></div>
        <div id="hall-toby-layer"></div>
        <div class="bag-zone">
          <span>🎒</span>
          <span id="bag-count">0 / 6 Packed</span>
        </div>
      </div>
    </div>
  `;

  const checklistEl = container.querySelector('#bp-checklist');
  const itemsLayer = container.querySelector('#hall-items-layer');
  const kidLayer = container.querySelector('#hall-kid-layer');
  const tobyLayer = container.querySelector('#hall-toby-layer');
  const bagCountEl = container.querySelector('#bag-count');

  function renderChecklist() {
    checklistEl.innerHTML = HALLWAY_GOOD_ITEMS.map(
      (item) => `
      <span class="check-pill ${packed.has(item.id) ? 'packed' : ''}">
        ${packed.has(item.id) ? '✅' : item.emoji} ${item.label}
      </span>
    `
    ).join('');
    bagCountEl.textContent = `${packed.size} / ${HALLWAY_GOOD_ITEMS.length} Packed`;
  }

  function renderItems() {
    itemsLayer.innerHTML = '';
    items.forEach((item) => {
      if (item.removed) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `hall-item ${item.good ? 'good-item' : 'decoy-item'}`;
      btn.style.left = `${item.pos.x}%`;
      btn.style.top = `${item.pos.y}%`;
      btn.style.transform = 'translate(-50%, -50%)';
      btn.innerHTML = `
        <span class="hall-item-emoji">${item.emoji}</span>
        <span class="hall-item-label">${item.label}</span>
      `;

      btn.addEventListener('click', () => {
        if (finished || item.removed) return;
        item.removed = true;
        if (item.good) {
          packed.add(item.id);
          state.packedCount = packed.size;
          sfx.zipPack();
          api.addPoints(+20, null, `+20 ${item.label}!`);
          api.narrate(`Packed ${item.label}! (${packed.size}/${HALLWAY_GOOD_ITEMS.length})`, 'good');
          renderChecklist();
          renderItems();
          if (packed.size >= HALLWAY_GOOD_ITEMS.length) {
            finishAct(true);
          }
        } else {
          sfx.momPointsDown();
          api.addPoints(-20, `Accidentally packed ${item.label}`, `-20 ${item.label}!`);
          api.addSanity(-6);
          api.narrate(d(item.quip), 'bad');
          renderItems();
        }
      });

      itemsLayer.appendChild(btn);
    });
  }

  function spawnWildKid() {
    if (finished || tobyActive) return;
    const who = Math.random() < 0.5 ? 'leo' : 'maya';
    const bubble = HYPER_ANTICS[Math.floor(Math.random() * HYPER_ANTICS.length)];
    wildKid = {
      who,
      bubble,
      x: 16 + Math.random() * 64,
      y: 16 + Math.random() * 52,
    };
    sfx.boing();
    renderWildKid();
  }

  function renderWildKid() {
    kidLayer.innerHTML = '';
    if (!wildKid) return;
    const el = document.createElement('div');
    el.className = 'wild-kid';
    el.style.left = `calc(${wildKid.x}% - 40px)`;
    el.style.top = `calc(${wildKid.y}% - 40px)`;
    el.innerHTML = `
      <div class="wild-kid-bubble">${wildKid.bubble}</div>
      <div class="wild-kid-sprite">${kidSVG(wildKid.who, state.sugar >= 50 ? 'hyper' : 'goblin', 76)}</div>
      <div class="wild-kid-tap-hint">TAP TO WRANGLE!</div>
    `;

    el.addEventListener('click', () => {
      if (finished || !wildKid) return;
      state.wrangledCount += 1;
      sfx.pop();
      api.addPoints(+15, null, '+15 Wrangled!');
      api.addSugar(-5);
      api.narrate(
        wildKid.who === 'leo'
          ? 'Got Leo’s shoes back on! +15 Mom Pts!'
          : 'Confiscated the Sharpie from Maya! +15 Mom Pts!',
        'good'
      );
      wildKid = null;
      renderWildKid();
    });

    kidLayer.appendChild(el);
  }

  function showTobyPopup() {
    if (tobyShown || finished) return;
    tobyShown = true;
    tobyActive = true;
    sfx.whatsappPing();
    tobyLayer.innerHTML = `
      <div class="toby-popup">
        <div class="toby-row">
          <div style="flex-shrink:0;">${tobySVG(58)}</div>
          <div>
            <div style="font-size:0.72rem;font-weight:900;color:var(--coral-dark);text-transform:uppercase;">Husband Interruption!</div>
            <div style="font-size:0.84rem;font-weight:800;line-height:1.25;">${d(tobyPrompt.line)}</div>
          </div>
        </div>
        <div class="toby-btns">
          <button id="toby-ignore" class="btn btn-sm btn-sage" type="button">🙉 Ignore (+10 Sanity)</button>
          <button id="toby-help" class="btn btn-sm btn-butter" type="button">🗣️ Yell Location (+20 Pts)</button>
        </div>
      </div>
    `;

    tobyLayer.querySelector('#toby-ignore').addEventListener('click', () => {
      tobyActive = false;
      state.tobyIgnored = true;
      addSticker('toby_muted');
      sfx.pop();
      api.addSanity(+10);
      api.floatPop('+10 Peace!', 'good', 50, 35);
      api.narrate(d(tobyPrompt.ignoreRes), 'good');
      tobyLayer.innerHTML = '';
    });

    tobyLayer.querySelector('#toby-help').addEventListener('click', () => {
      tobyActive = false;
      sfx.momPointsUp();
      api.addPoints(+20, 'Located husband’s missing sock telepathically', '+20 Omniscience!');
      api.addSanity(-8);
      api.narrate(d(tobyPrompt.helpRes), 'neutral');
      tobyLayer.innerHTML = '';
    });
  }

  function finishAct(allPacked) {
    if (finished) return;
    finished = true;
    cleanups.forEach((fn) => fn());
    cleanups = [];

    if (allPacked) {
      addSticker('bag_ninja');
      api.addPoints(+35, 'All 6 school essentials packed!', '+35 Bag Ninja!');
      sfx.momPointsUp();
    } else {
      const missing = HALLWAY_GOOD_ITEMS.length - packed.size;
      api.addPoints(-missing * 10, `Forgot ${missing} item(s) on the hallway floor`, `-${missing * 10} Forgot Stuff!`);
      sfx.momPointsDown();
    }

    if (state.wrangledCount >= 3) {
      addSticker('shoe_whisperer');
    }

    setTimeout(() => {
      api.transitionTo('minivan', {
        time: '8:14 AM',
        act: 'ACT III • THE SCHOOL RUN',
        title: d('The Minivan Dash'),
        art: `<div style="font-size:3.2rem;line-height:1;">🚙💨</div>`,
        quip: d(
          'Everyone is buckled in! Tap lanes to dodge Lycra Pelotons & diagonal Range Rovers, snag Iced Lattes, and survive backseat drama!'
        ),
      });
    }, 500);
  }

  renderChecklist();
  renderItems();

  // Main countdown
  const timerId = setInterval(() => {
    if (finished) return;
    timeLeft = Math.max(0, timeLeft - 0.2);
    const bar = container.querySelector('#bp-timer-bar');
    const num = container.querySelector('#bp-timer-num');
    if (bar) {
      bar.style.width = `${(timeLeft / DURATION) * 100}%`;
      bar.classList.toggle('urgent', timeLeft <= 6);
    }
    if (num) num.textContent = `${Math.ceil(timeLeft)}s`;

    // Mid-round Husband Interruption!
    if (timeLeft <= 15 && !tobyShown) {
      showTobyPopup();
    }

    if (timeLeft <= 0) {
      finishAct(false);
    }
  }, 200);
  cleanups.push(() => clearInterval(timerId));

  // Sugar-scaled wild-kid spawner & mover!
  const kidIntervalMs = state.sugar >= 70 ? 1500 : state.sugar >= 45 ? 2100 : 2800;
  const kidTimer = setInterval(() => {
    if (finished || tobyActive) return;
    if (!wildKid) {
      spawnWildKid();
    } else {
      // Unwrangled hyper kid darts around & drains sanity (or unpacks an item if super sugary!)
      wildKid.x = 16 + Math.random() * 64;
      wildKid.y = 16 + Math.random() * 52;
      wildKid.bubble = HYPER_ANTICS[Math.floor(Math.random() * HYPER_ANTICS.length)];
      api.addSanity(state.sugar >= 65 ? -5 : -3);

      // Classic Her chaos: if ultra-high sugar and something is packed, kid occasionally pulls it back out!
      if (state.sugar >= 70 && packed.size > 0 && Math.random() < 0.35) {
        const lastId = Array.from(packed).pop();
        packed.delete(lastId);
        const restored = items.find((i) => i.id === lastId);
        if (restored) {
          restored.removed = false;
          api.narrate(`OH NO!! Sugar-hyped ${wildKid.who === 'leo' ? 'Leo' : 'Maya'} threw the ${restored.label} BACK OUT of the bag!`, 'bad');
          sfx.momPointsDown();
          renderChecklist();
          renderItems();
        }
      }

      const sprite = kidLayer.querySelector('.wild-kid');
      if (sprite) {
        sprite.style.left = `calc(${wildKid.x}% - 40px)`;
        sprite.style.top = `calc(${wildKid.y}% - 40px)`;
        const bub = sprite.querySelector('.wild-kid-bubble');
        if (bub) bub.textContent = wildKid.bubble;
      }
    }
  }, kidIntervalMs);
  cleanups.push(() => clearInterval(kidTimer));

  // First hyper kid shows up fast if they ate Sugar Cereal!
  const firstKid = setTimeout(spawnWildKid, isHyper ? 900 : 2400);
  cleanups.push(() => clearTimeout(firstKid));

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
