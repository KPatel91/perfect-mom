// Persistent game state, scoring ledger, dialect helper (MOM vs MUM), and localStorage meta

const STORAGE_KEY = 'perfect_mom_save_v2';

function loadMeta() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { bestScore: 0, runs: 0, archetypes: [], dialect: 'mom', playerName: '' };
    const parsed = JSON.parse(raw);
    return {
      bestScore: Number(parsed.bestScore || 0),
      runs: Number(parsed.runs || 0),
      archetypes: Array.isArray(parsed.archetypes) ? parsed.archetypes : [],
      dialect: parsed.dialect === 'mum' ? 'mum' : 'mom',
      playerName: typeof parsed.playerName === 'string' ? parsed.playerName.slice(0, 20) : '',
    };
  } catch {
    return { bestScore: 0, runs: 0, archetypes: [], dialect: 'mom', playerName: '' };
  }
}

export const meta = loadMeta();

export function saveMeta() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // Ignore private-mode storage errors
  }
}

export const state = {
  dialect: meta.dialect, // 'mom' | 'mum'
  momPoints: 100,
  sugar: 15, // 0..100
  sanity: 90, // 0..100
  clockText: '7:45 AM',

  // House Morning choices & outcomes (carry straight into School Gate satire!)
  breakfastKind: null, // 'chia' | 'toast' | 'sugar'
  lunchKind: null, // 'bento' | 'cheese'
  usedIpadPacifier: false,
  kidsFed: false,
  bagsPacked: false,
  shoesDone: false,
  leftHouseEarly: false,
  secondsRemainingAtExit: 0,
  caffeineSips: 0,
  tasksAbandoned: 0,
  crisesResolved: 0,
  crisesMissed: 0,
  tobyIgnored: false,
  tobyHelped: false,

  // School Gate & Photo outcomes
  stoodUpToBrenda: false,
  fakeBaked: false,
  bestPhoto: null, // { leoMood, mayaMood, brendaIn, score, caption, hashtags }

  ledger: [], // { label, delta }
  stickers: new Set(),
};

export function resetRun() {
  state.momPoints = 100;
  state.sugar = 15;
  state.sanity = 90;
  state.clockText = '7:45 AM';

  state.breakfastKind = null;
  state.lunchKind = null;
  state.usedIpadPacifier = false;
  state.kidsFed = false;
  state.bagsPacked = false;
  state.shoesDone = false;
  state.leftHouseEarly = false;
  state.secondsRemainingAtExit = 0;
  state.caffeineSips = 0;
  state.tasksAbandoned = 0;
  state.crisesResolved = 0;
  state.crisesMissed = 0;
  state.tobyIgnored = false;
  state.tobyHelped = false;

  state.stoodUpToBrenda = false;
  state.fakeBaked = false;
  state.bestPhoto = null;

  state.ledger = [{ label: 'Woke up before the kids (just barely)', delta: +100 }];
  state.stickers = new Set();
}

export function setDialect(val) {
  state.dialect = val === 'mum' ? 'mum' : 'mom';
  meta.dialect = state.dialect;
  saveMeta();
}

export function setPlayerName(name) {
  meta.playerName = (name || '').trim().slice(0, 20);
  saveMeta();
}

/**
 * Light-touch MOM/MUM localization so both the 'Her' US title and UK 'school mums' feel natural.
 */
export function d(str) {
  if (state.dialect !== 'mum') return str;
  return str
    .replace(/\bPERFECT MOM\b/g, 'PERFECT MUM')
    .replace(/\bMOM PTS\b/g, 'MUM PTS')
    .replace(/\bMom Points\b/g, 'Mum Points')
    .replace(/\bMom Pts\b/g, 'Mum Pts')
    .replace(/\bMommy\b/g, 'Mummy')
    .replace(/\bmommy\b/g, 'mummy')
    .replace(/\bMoms\b/g, 'Mums')
    .replace(/\bmoms\b/g, 'mums')
    .replace(/\bMom\b/g, 'Mum')
    .replace(/\bmom\b/g, 'mum')
    .replace(/\bWhole Foods\b/g, 'Waitrose')
    .replace(/\bTarget\b/g, 'M&S')
    .replace(/\bMinivan\b/g, 'School-Run SUV')
    .replace(/\bminivan\b/g, 'school-run SUV')
    .replace(/\bsoccer\b/g, 'football')
    .replace(/\bSoccer\b/g, 'Football')
    .replace(/\bdiaper\b/g, 'nappy')
    .replace(/\bsidewalk\b/g, 'pavement');
}

export function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

export function addSticker(id) {
  state.stickers.add(id);
}

export function sugarLabel(val) {
  if (val >= 72) return 'FERAL!!';
  if (val >= 48) return 'Hyper';
  if (val >= 28) return 'Bouncy';
  return 'Calm';
}
