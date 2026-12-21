import { state, d, addSticker } from '../state.js';
import { kidSVG, brendaSVG } from '../art.js';
import { sfx } from '../audio.js';

const MOOD_INFO = {
  angel: { label: '😇 Angelic!', good: true, score: 50 },
  happy: { label: '😊 Cute Smile', good: true, score: 35 },
  blink: { label: '😑 Blinking', good: false, score: 10 },
  away: { label: '👀 Looking Away', good: false, score: 8 },
  goblin: { label: '🤪 Goblin Face', good: false, score: 5 },
  nose: { label: '👃 Picking Nose', good: false, score: 0 },
  hyper: { label: '⚡ Blurred Zoom', good: false, score: 5 },
};

const CHAOS_MOODS = ['blink', 'away', 'goblin', 'nose', 'hyper'];

export function renderPhotoOp(container, api) {
  api.setClock('8:42 AM');
  let leoMood = 'goblin';
  let mayaMood = 'away';
  let brendaIn = false;
  let shots = [];
  let finished = false;
  let tickCount = 0;

  api.narrate(d('Wait for BOTH kids to smile (and no Brenda!) then smash 📸 SNAP! You get 3 shots!'), 'neutral');

  container.innerHTML = `
    <div class="scene-pad">
      <div class="scene-header">
        <div class="act-kicker">ACT III • FINAL BOSS</div>
        <h2 class="scene-title">One Cute Photo, Please!</h2>
        <p class="scene-sub">Tap 📸 when both kids smile &amp; Brenda isn’t photobombing!</p>
      </div>

      <div class="camera-frame">
        <div class="camera-hud">
          <span class="rec-pill">● PORTRAIT MODE</span>
          <span id="shots-left-pill" class="rec-pill">3 SHOTS LEFT</span>
        </div>
        <div class="viewfinder-corners"></div>
        <div class="school-gate-arch">St. Barnaby’s Montessori Prep</div>

        <div class="photo-subjects">
          <div class="photo-kid-slot">
            <div id="leo-tag" class="photo-mood-tag">🤪 Goblin Face</div>
            <div id="leo-sprite">${kidSVG('leo', leoMood, 108)}</div>
          </div>
          <div class="photo-kid-slot">
            <div id="maya-tag" class="photo-mood-tag">👀 Looking Away</div>
            <div id="maya-sprite">${kidSVG('maya', mayaMood, 104)}</div>
          </div>
          <div id="brenda-bomb" class="photobomb-brenda out">${brendaSVG(92)}</div>
        </div>

        <div id="cam-flash" class="camera-flash"></div>
      </div>

      <div class="shutter-row">
        <button id="btn-shutter" class="shutter-btn" type="button" aria-label="Take Photo">📸</button>
        <div id="film-strip" class="film-strip">
          <div class="film-thumb">Shot 1<br/><span style="opacity:0.5;">Empty</span></div>
          <div class="film-thumb">Shot 2<br/><span style="opacity:0.5;">Empty</span></div>
          <div class="film-thumb">Shot 3<br/><span style="opacity:0.5;">Empty</span></div>
        </div>
      </div>
    </div>
  `;

  const leoTag = container.querySelector('#leo-tag');
  const mayaTag = container.querySelector('#maya-tag');
  const leoSprite = container.querySelector('#leo-sprite');
  const mayaSprite = container.querySelector('#maya-sprite');
  const brendaEl = container.querySelector('#brenda-bomb');
  const flashEl = container.querySelector('#cam-flash');
  const shotsPill = container.querySelector('#shots-left-pill');
  const filmStrip = container.querySelector('#film-strip');
  const shutterBtn = container.querySelector('#btn-shutter');

  function syncVisuals() {
    leoTag.textContent = MOOD_INFO[leoMood].label;
    mayaTag.textContent = MOOD_INFO[mayaMood].label;
    leoSprite.innerHTML = kidSVG('leo', leoMood, 108);
    mayaSprite.innerHTML = kidSVG('maya', mayaMood, 104);
    brendaEl.classList.toggle('out', !brendaIn);
  }

  function scoreShot(l, m, b) {
    let raw = MOOD_INFO[l].score + MOOD_INFO[m].score;
    if (b) raw = Math.max(10, raw - 35);

    let caption = '“Smile for Mommy!” (Nobody smiled.)';
    let hashtags = '#SendHelp #RealMotherhood #SchoolRun';

    if (raw >= 85) {
      caption = 'Frame-worthy miracle! Pinterest is calling!';
      hashtags = '#Blessed #SlowMorning #NotCryingInTheCar';
    } else if (b) {
      caption = 'Brenda photobombed with her £7 iced matcha.';
      hashtags = '#WhyIsSheEverywhere #PTALife #Blessed';
    } else if (l === 'nose' || m === 'nose') {
      caption = 'Deep nasal excavation caught in glorious 4K.';
      hashtags = '#Memories #HeSaidHeWasScratching #SchoolGate';
    } else if (raw >= 50) {
      caption = 'One smiling child out of two. Statistically a triumph!';
      hashtags = '#CloseEnough #GoodVibesOnly #MomLife';
    } else {
      caption = 'Two feral goblins vibrating near a school gate.';
      hashtags = '#Authentic #SugarCrashIncoming #Surviving';
    }

    return { leoMood: l, mayaMood: m, brendaIn: b, score: raw, caption: d(caption), hashtags: d(hashtags) };
  }

  function renderFilmStrip() {
    filmStrip.innerHTML = [0, 1, 2]
      .map((i) => {
        const s = shots[i];
        if (!s) return `<div class="film-thumb">Shot ${i + 1}<br/><span style="opacity:0.5;">Empty</span></div>`;
        return `<div class="film-thumb taken">
          <strong>Shot ${i + 1}: ${s.score}%</strong>
          <span>${s.brendaIn ? '🕶️ Bomb!' : s.score >= 80 ? '✨ Gold!' : '😂 Chaos'}</span>
        </div>`;
      })
      .join('');
    shotsPill.textContent = `${3 - shots.length} SHOT${3 - shots.length === 1 ? '' : 'S'} LEFT`;
  }

  function finishPhotoAct() {
    if (finished) return;
    finished = true;
    clearInterval(cycleId);

    const best = shots.slice().sort((a, b) => b.score - a.score)[0];
    state.bestPhoto = best;

    const pts = Math.round((best.score - 30) * 0.85);
    api.addPoints(pts, `Gate photo op (${best.score}% Instagrammable)`, `${pts >= 0 ? '+' : ''}${pts} Photo!`);
    if (best.score >= 85) {
      addSticker('insta_gold');
      api.narrate('UNBELIEVABLE! Both kids smiled at once! Instagram legends are born!', 'good');
      sfx.fanfare();
    } else {
      api.narrate(`Best shot saved (${best.score}%)! Honestly, the chaotic ones are funnier anyway!`, 'neutral');
      sfx.momPointsUp();
    }

    setTimeout(() => {
      api.goTo('report');
    }, 950);
  }

  shutterBtn.addEventListener('click', () => {
    if (finished || shots.length >= 3) return;
    sfx.shutter();
    flashEl.classList.remove('bang');
    void flashEl.offsetWidth;
    flashEl.classList.add('bang');

    const result = scoreShot(leoMood, mayaMood, brendaIn);
    shots.push(result);
    renderFilmStrip();

    api.floatPop(
      result.score >= 85 ? '✨ PERFECT SHOT!!' : result.brendaIn ? '🕶️ BRENDA BOMB!' : `📸 ${result.score}%`,
      result.score >= 70 ? 'good' : 'info',
      50,
      38
    );

    if (result.score >= 95 || shots.length >= 3) {
      shutterBtn.disabled = true;
      setTimeout(finishPhotoAct, 650);
    }
  });

  const onKey = (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      shutterBtn.click();
    }
  };
  window.addEventListener('keydown', onKey);

  // Cycle kids' expressions — faster if Sugar is high, with guaranteed periodic golden smiling windows!
  const stepMs = state.sugar >= 70 ? 780 : state.sugar >= 45 ? 920 : 1050;
  const cycleId = setInterval(() => {
    if (finished) return;
    tickCount += 1;

    // Every 4th beat gives a fair, fun "golden smile" window!
    if (tickCount % 4 === 0) {
      leoMood = Math.random() < 0.7 ? 'angel' : 'happy';
      mayaMood = Math.random() < 0.7 ? 'angel' : 'happy';
      brendaIn = Math.random() < 0.2;
    } else {
      const poolL = Math.random() < 0.3 ? ['happy', 'angel'] : CHAOS_MOODS;
      const poolM = Math.random() < 0.3 ? ['happy', 'angel'] : CHAOS_MOODS;
      leoMood = poolL[Math.floor(Math.random() * poolL.length)];
      mayaMood = poolM[Math.floor(Math.random() * poolM.length)];
      brendaIn = Math.random() < 0.28;
    }

    syncVisuals();
  }, stepMs);

  return () => {
    finished = true;
    clearInterval(cycleId);
    window.removeEventListener('keydown', onKey);
  };
}
