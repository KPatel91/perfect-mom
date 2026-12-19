import { state, resetRun, clamp, d, sugarLabel } from './state.js';
import { sfx } from './audio.js';
import { renderTitle } from './scenes/title.js';
import { renderBreakfast } from './scenes/breakfast.js';
import { renderBackpack } from './scenes/backpack.js';
import { renderMinivan } from './scenes/minivan.js';
import { renderSchoolGate } from './scenes/schoolgate.js';
import { renderPhotoOp } from './scenes/photoop.js';
import { renderReport } from './scenes/report.js';

const hudEl = document.getElementById('hud');
const stageEl = document.getElementById('stage');
const fxLayer = document.getElementById('fx-layer');

const hudTime = document.getElementById('hud-time');
const hudPointsPill = document.getElementById('hud-points-pill');
const hudPointsLabel = document.getElementById('hud-points-label');
const hudPointsVal = document.getElementById('hud-points');
const hudSugarBar = document.getElementById('hud-sugar-bar');
const hudSugarText = document.getElementById('hud-sugar-text');
const hudSanityBar = document.getElementById('hud-sanity-bar');
const hudSanityText = document.getElementById('hud-sanity-text');
const narratorBar = document.getElementById('narrator-bar');
const narratorText = document.getElementById('narrator-text');
const muteBtn = document.getElementById('btn-mute');

const transOverlay = document.getElementById('transition-overlay');
const transTime = document.getElementById('trans-time');
const transAct = document.getElementById('trans-act');
const transTitle = document.getElementById('trans-title');
const transArt = document.getElementById('trans-art');
const transQuip = document.getElementById('trans-quip');
const transContinue = document.getElementById('trans-continue');

const SCENES = {
  title: renderTitle,
  breakfast: renderBreakfast,
  backpack: renderBackpack,
  minivan: renderMinivan,
  schoolgate: renderSchoolGate,
  photoop: renderPhotoOp,
  report: renderReport,
};

let currentCleanup = null;
let pendingNextScene = null;
let narratorTimer = null;

function syncHUD() {
  hudTime.textContent = state.clockText;
  hudPointsLabel.textContent = d('MOM PTS');
  hudPointsVal.textContent = String(state.momPoints);

  hudSugarBar.style.width = `${state.sugar}%`;
  hudSugarBar.classList.toggle('feral', state.sugar >= 70);
  hudSugarText.textContent = sugarLabel(state.sugar);
  hudSugarText.classList.toggle('danger', state.sugar >= 65);

  hudSanityBar.style.width = `${state.sanity}%`;
  hudSanityBar.classList.toggle('low', state.sanity <= 35);
  hudSanityText.textContent = `${state.sanity}%`;
  hudSanityText.classList.toggle('danger', state.sanity <= 35);

  muteBtn.textContent = sfx.muted ? '🔇' : '🔊';
}

function showHUD() {
  hudEl.classList.remove('hidden');
  syncHUD();
}

function hideHUD() {
  hudEl.classList.add('hidden');
}

function bumpPoints(isUp) {
  hudPointsPill.classList.remove('bump-up', 'bump-down');
  void hudPointsPill.offsetWidth;
  hudPointsPill.classList.add(isUp ? 'bump-up' : 'bump-down');
  setTimeout(() => hudPointsPill.classList.remove('bump-up', 'bump-down'), 260);
}

function floatPop(text, kind = 'info', xPct = 50, yPct = 44) {
  const el = document.createElement('div');
  el.className = `float-pop ${kind}`;
  el.style.left = `${xPct}%`;
  el.style.top = `${yPct}%`;
  el.textContent = text;
  fxLayer.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

function narrate(text, tone = 'neutral') {
  narratorText.textContent = text;
  narratorBar.classList.remove('flash-good', 'flash-bad');
  if (tone === 'good') narratorBar.classList.add('flash-good');
  if (tone === 'bad') narratorBar.classList.add('flash-bad');
  clearTimeout(narratorTimer);
  narratorTimer = setTimeout(() => {
    narratorBar.classList.remove('flash-good', 'flash-bad');
  }, 1400);
}

const api = {
  syncHUD,
  showHUD,
  hideHUD,
  floatPop,
  narrate,

  setClock(str) {
    state.clockText = str;
    syncHUD();
  },

  addPoints(delta, ledgerLabel = null, customPop = null) {
    state.momPoints += delta;
    if (ledgerLabel) {
      state.ledger.push({ label: ledgerLabel, delta });
    }
    syncHUD();
    if (delta !== 0) {
      bumpPoints(delta > 0);
      const txt = customPop || `${delta > 0 ? '+' : ''}${delta} ${d('Mom Pts')}`;
      floatPop(txt, delta > 0 ? 'good' : 'bad', 50 + (Math.random() * 12 - 6), 36);
    }
  },

  addSugar(delta) {
    state.sugar = clamp(state.sugar + delta, 0, 100);
    syncHUD();
  },

  addSanity(delta) {
    state.sanity = clamp(state.sanity + delta, 5, 100);
    syncHUD();
  },

  goTo(sceneName) {
    if (currentCleanup) {
      currentCleanup();
      currentCleanup = null;
    }
    transOverlay.classList.add('hidden');
    stageEl.scrollTop = 0;

    if (sceneName === 'title' || sceneName === 'report') {
      hideHUD();
    } else {
      showHUD();
    }

    const renderer = SCENES[sceneName];
    if (renderer) {
      currentCleanup = renderer(stageEl, api) || null;
    }
  },

  transitionTo(sceneName, card) {
    if (currentCleanup) {
      currentCleanup();
      currentCleanup = null;
    }
    pendingNextScene = sceneName;
    transTime.textContent = card.time;
    transAct.textContent = card.act;
    transTitle.textContent = card.title;
    transArt.innerHTML = card.art || '';
    transQuip.textContent = card.quip;
    transOverlay.classList.remove('hidden');
  },

  startNewRun() {
    resetRun();
    showHUD();
    api.goTo('breakfast');
  },
};

transContinue.addEventListener('click', () => {
  sfx.pop();
  const next = pendingNextScene;
  pendingNextScene = null;
  transOverlay.classList.add('hidden');
  if (next) api.goTo(next);
});

muteBtn.addEventListener('click', () => {
  sfx.toggleMute();
  syncHUD();
});

// Boot on Title Screen
api.goTo('title');
