import { state, d, addSticker } from '../state.js';
import { ROAD_HAZARDS, ROAD_GOODIES, BACKSEAT_CRISES } from '../data/content.js';
import { minivanSVG, brendaSVG } from '../art.js';
import { sfx } from '../audio.js';

export function renderMinivan(container, api) {
  api.setClock('8:14 AM');
  const DURATION = 22;
  let timeLeft = DURATION;
  let lane = 1; // 0 = left, 1 = mid, 2 = right
  let finished = false;
  let entities = [];
  let nextId = 1;
  let spawnCooldown = 0.6;
  let crisisIndex = 0;
  let crisisActive = false;
  const crises = BACKSEAT_CRISES.slice().sort(() => Math.random() - 0.5).slice(0, 2);

  api.narrate(d('Tap any lane (or buttons below) to steer! Grab ☕ Lattes & dodge suburban traffic!'), 'neutral');

  container.innerHTML = `
    <div class="scene-pad">
      <div class="act-timer-wrap">
        <span style="font-weight:900;font-size:0.8rem;">🚗 TO SCHOOL GATE</span>
        <div class="act-timer-track">
          <div id="mv-timer-bar" class="act-timer-fill" style="width:100%"></div>
        </div>
        <span id="mv-timer-num" class="act-timer-num">${DURATION}s</span>
      </div>

      <div class="road-wrap">
        <div id="backseat-layer"></div>
        <div id="road-area" class="road-canvas-area">
          <div class="road-stripe-anim"></div>
          <div class="road-lane" data-lane="0"></div>
          <div class="road-lane active-lane" data-lane="1"></div>
          <div class="road-lane" data-lane="2"></div>
          <div id="road-entities-layer" style="position:absolute;inset:0;pointer-events:none;"></div>
          <div id="player-van" class="player-van" style="left:33.333%;">${minivanSVG(72)}</div>
        </div>
      </div>

      <div class="lane-controls">
        <button class="btn btn-soft lane-btn" data-steer="0" type="button">⬅️ Left</button>
        <button class="btn btn-soft lane-btn" data-steer="1" type="button">⬆️ Center</button>
        <button class="btn btn-soft lane-btn" data-steer="2" type="button">Right ➡️</button>
      </div>
    </div>
  `;

  const vanEl = container.querySelector('#player-van');
  const entitiesLayer = container.querySelector('#road-entities-layer');
  const backseatLayer = container.querySelector('#backseat-layer');
  const laneEls = Array.from(container.querySelectorAll('.road-lane'));

  function setLane(targetLane) {
    if (finished) return;
    lane = Math.max(0, Math.min(2, targetLane));
    vanEl.style.left = `${lane * 33.333}%`;
    laneEls.forEach((el, idx) => el.classList.toggle('active-lane', idx === lane));
    sfx.pop();
  }

  laneEls.forEach((el) => {
    el.addEventListener('pointerdown', () => setLane(Number(el.dataset.lane)));
  });

  container.querySelectorAll('[data-steer]').forEach((btn) => {
    btn.addEventListener('pointerdown', () => setLane(Number(btn.dataset.steer)));
  });

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') setLane(lane - 1);
    if (e.key === 'ArrowRight' || e.key === 'd') setLane(lane + 1);
  };
  window.addEventListener('keydown', onKeyDown);

  function triggerBackseatCrisis() {
    if (crisisIndex >= crises.length || crisisActive || finished) return;
    const c = crises[crisisIndex++];
    crisisActive = true;
    sfx.boing();

    backseatLayer.innerHTML = `
      <div class="backseat-alert">
        <div class="backseat-msg">🔊 ${d(c.msg)}</div>
        <div class="backseat-actions">
          <button id="bs-a" class="btn btn-sm btn-butter" type="button">${c.optA.label}</button>
          <button id="bs-b" class="btn btn-sm btn-soft" type="button">${c.optB.label}</button>
        </div>
      </div>
    `;

    const resolve = (opt) => {
      crisisActive = false;
      backseatLayer.innerHTML = '';
      api.addPoints(opt.pts, null, `${opt.pts >= 0 ? '+' : ''}${opt.pts} Backseat!`);
      api.addSanity(opt.sanity);
      api.addSugar(opt.sugar);
      api.narrate(d(opt.quip), opt.pts >= 0 ? 'good' : 'neutral');
      if (opt.pts >= 0) sfx.momPointsUp();
      else sfx.pop();
    };

    backseatLayer.querySelector('#bs-a').addEventListener('click', () => resolve(c.optA));
    backseatLayer.querySelector('#bs-b').addEventListener('click', () => resolve(c.optB));
  }

  function spawnEntity() {
    const isGood = Math.random() < 0.36;
    const template = isGood
      ? ROAD_GOODIES[Math.floor(Math.random() * ROAD_GOODIES.length)]
      : ROAD_HAZARDS[Math.floor(Math.random() * ROAD_HAZARDS.length)];

    // Avoid blocking all 3 lanes at the top simultaneously
    const occupiedTop = new Set(entities.filter((e) => e.y < 24).map((e) => e.lane));
    const freeLanes = [0, 1, 2].filter((l) => !occupiedTop.has(l));
    if (freeLanes.length === 0) return;

    const chosenLane = freeLanes[Math.floor(Math.random() * freeLanes.length)];
    const el = document.createElement('div');
    el.className = 'road-entity';
    el.style.left = `${chosenLane * 33.333 + 16.666}%`;
    el.style.top = `-12%`;
    el.innerHTML = `
      <div class="road-entity-badge ${isGood ? 'good' : ''}">${template.emoji}</div>
      <div class="road-entity-name">${template.name}</div>
    `;
    entitiesLayer.appendChild(el);

    entities.push({
      id: nextId++,
      lane: chosenLane,
      y: -12,
      isGood,
      template,
      el,
      hit: false,
    });
  }

  function finishAct() {
    if (finished) return;
    finished = true;
    window.removeEventListener('keydown', onKeyDown);
    cancelAnimationFrame(rafId);

    if (state.roadHits === 0) {
      addSticker('clean_driver');
      api.addPoints(+40, 'Flawless school-run driving (zero cyclists clipped)', '+40 Clean Drive!');
      sfx.momPointsUp();
    } else {
      api.addPoints(+15, 'Made it to the school drop-off zone in one piece', '+15 Arrived!');
      sfx.pop();
    }

    if (state.coffeeSips >= 2) {
      addSticker('coffee_hero');
    }

    setTimeout(() => {
      api.transitionTo('schoolgate', {
        time: '8:28 AM',
        act: 'ACT IV • THE SCHOOL GATE',
        title: 'Social Survival Gauntlet',
        art: `<div style="display:flex;justify-content:center;">${brendaSVG(88)}</div>`,
        quip: d(
          'You parked with 2 minutes to spare! Now brace yourself: Brenda (PTA Chair), Ms. Clara, and 47 unread WhatsApp messages await.'
        ),
      });
    }, 450);
  }

  let lastTs = performance.now();
  let rafId = 0;

  function loop(ts) {
    if (finished) return;
    const dt = Math.min(0.06, (ts - lastTs) / 1000);
    lastTs = ts;

    timeLeft = Math.max(0, timeLeft - dt);
    const bar = container.querySelector('#mv-timer-bar');
    const num = container.querySelector('#mv-timer-num');
    if (bar) {
      bar.style.width = `${(timeLeft / DURATION) * 100}%`;
      bar.classList.toggle('urgent', timeLeft <= 5);
    }
    if (num) num.textContent = `${Math.ceil(timeLeft)}s`;

    // Trigger backseat dramas at ~15s and ~7s remaining
    if (crisisIndex === 0 && timeLeft <= 15.5) triggerBackseatCrisis();
    if (crisisIndex === 1 && timeLeft <= 7.5) triggerBackseatCrisis();

    // Slightly gentler speed while backseat pop-up is open so non-gamers never feel punished
    const speedPctPerSec = crisisActive ? 34 : 52;

    spawnCooldown -= dt;
    if (spawnCooldown <= 0) {
      spawnEntity();
      spawnCooldown = crisisActive ? 1.15 : 0.78;
    }

    for (let i = entities.length - 1; i >= 0; i--) {
      const ent = entities[i];
      ent.y += speedPctPerSec * dt;
      ent.el.style.top = `${ent.y}%`;

      // Collision window near bottom van (70% to 88%)
      if (!ent.hit && ent.lane === lane && ent.y >= 67 && ent.y <= 88) {
        ent.hit = true;
        ent.el.remove();
        entities.splice(i, 1);

        if (ent.isGood) {
          if (ent.template.emoji === '☕') {
            state.coffeeSips += 1;
            sfx.coffeeSip();
          } else {
            sfx.momPointsUp();
          }
          api.addPoints(ent.template.pts, null, `+${ent.template.pts} ${ent.template.name}!`);
          api.addSanity(ent.template.sanity);
          api.narrate(d(ent.template.quip), 'good');
        } else {
          state.roadHits += 1;
          sfx.honk();
          vanEl.classList.remove('hit-shake');
          void vanEl.offsetWidth;
          vanEl.classList.add('hit-shake');
          api.addPoints(-20, `Suburban traffic incident (${ent.template.name})`, `-20 ${ent.template.name}!`);
          api.addSanity(-8);
          api.narrate(d(ent.template.hitQuip), 'bad');
        }
        continue;
      }

      if (ent.y > 108) {
        ent.el.remove();
        entities.splice(i, 1);
      }
    }

    if (timeLeft <= 0) {
      finishAct();
      return;
    }

    rafId = requestAnimationFrame(loop);
  }

  rafId = requestAnimationFrame(loop);

  return () => {
    finished = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
  };
}
