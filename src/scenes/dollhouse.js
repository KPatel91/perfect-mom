import { state, d, addSticker } from '../state.js';
import {
  HOUSE_BREAKFAST_CHOICES,
  HOUSE_LUNCH_CHOICES,
  TOBY_INTERRUPTIONS,
} from '../data/content.js';
import { momMiniSVG, kidMiniSVG, tobySVG, roomPropSVG, brendaSVG } from '../art.js';
import { sfx } from '../audio.js';

const ROOMS = {
  kitchen: { id: 'kitchen', name: 'Kitchen', x: 24, y: 17, cls: 'room-kitchen' },
  table: { id: 'table', name: 'Breakfast Table', x: 76, y: 17, cls: 'room-table' },
  sofa: { id: 'sofa', name: 'Living Sofa', x: 24, y: 50, cls: 'room-sofa' },
  hallway: { id: 'hallway', name: 'Hallway Bench', x: 76, y: 50, cls: 'room-hallway' },
  stairs: { id: 'stairs', name: 'Stairs', x: 24, y: 83, cls: 'room-stairs' },
  door: { id: 'door', name: 'Front Door', x: 76, y: 83, cls: 'room-door' },
};

const TOTAL_SECONDS = 115; // ~1m55s thrilling 7:45 AM -> 8:30 AM rush!

export function renderDollhouse(container, api) {
  let finished = false;
  let rafId = 0;
  let elapsed = 0;

  // Mom physical state
  const mom = {
    x: ROOMS.kitchen.x,
    y: ROOMS.kitchen.y,
    room: 'kitchen',
    targetRoom: 'kitchen',
    walking: false,
    carry: null, // { type: 'breakfast'|'lunch', emoji, choice }
    caffeineLeft: 0,
    workingTask: null, // string label
    lastWorkKey: null,
  };

  // Kids physical positions & moods
  const kids = {
    leo: { x: 70, y: 20, room: 'table', mood: 'happy' },
    maya: { x: 83, y: 20, room: 'table', mood: 'happy' },
  };

  // Core morning progression state
  const prog = {
    breakfastPhase: 'choose', // 'choose' | 'cooking' | 'serve' | 'coax' | 'done'
    breakfastChoice: null,
    cookPct: 0,
    coaxPct: 0,
    unattendedCookSec: 0,

    lunchPhase: 'locked', // 'locked' | 'choose' | 'prepping' | 'pack' | 'done'
    lunchChoice: null,
    prepPct: 0,
    packPct: 0,

    shoesPct: 0,
    shoesDone: false,

    ipadLeft: 0,
    coffeeWindow: 0,
    coffeeDoneCount: 0,
    coffeeScheduled: [26, 68],

    tobyActive: null, // { line, helpRes, ignoreRes, pct }
    tobyScheduled: [36, 78],
  };

  // Active timed crises keyed by roomId (max 2 at once so it stays thrilling & readable)
  // crisis: { id, room, emoji, title, fuse, maxFuse, workDur, workPct, kidWho, onResolve, onFail }
  const crises = {};
  let nextCrisisIn = 9.5;

  api.setClock('7:45 AM');
  api.narrate(d('Pick breakfast below! Tap any room to walk Mom there — she works automatically when she arrives.'), 'neutral');

  // Build static DOM shell once (zero innerHTML thrashing in RAF loop!)
  container.innerHTML = `
    <div class="dollhouse-scene">
      <div class="morning-goals-bar">
        <div id="goal-fed" class="goal-chip">🥣 Feed<br/>Kids</div>
        <div id="goal-bags" class="goal-chip">🍱 Pack<br/>Bags</div>
        <div id="goal-shoes" class="goal-chip">👟 Tie<br/>Shoes</div>
        <div id="goal-door" class="goal-chip">🚪 Out<br/>by 8:30</div>
      </div>

      <div class="dollhouse-frame">
        <div class="dollhouse-grid">
          ${Object.values(ROOMS)
            .map(
              (r) => `
            <button type="button" class="room-tile ${r.cls}" data-room="${r.id}" id="room-${r.id}">
              <div class="room-head">
                <span class="room-name">${r.name}</span>
                <span class="room-status-pill" id="pill-${r.id}"></span>
              </div>
              <div class="crisis-chip hidden" id="crisis-${r.id}"></div>
              <div class="room-body">
                ${roomPropSVG(r.id)}
                <div class="room-subline" id="sub-${r.id}"></div>
                <div class="room-progress-bar hidden" id="pbar-wrap-${r.id}">
                  <div class="room-progress-fill" id="pbar-${r.id}" style="width:0%"></div>
                </div>
              </div>
            </button>
          `
            )
            .join('')}
        </div>

        <div class="dollhouse-actors">
          <div id="actor-toby" class="dh-actor dh-toby-actor hidden" style="left:16%;top:80%;">
            <div class="dh-kid-tag">Toby</div>
            ${tobySVG(42)}
          </div>
          <div id="actor-leo" class="dh-actor dh-kid-actor" style="left:${kids.leo.x}%;top:${kids.leo.y}%;">
            <div class="dh-kid-tag">Leo</div>
            <div id="sprite-leo">${kidMiniSVG('leo', 'happy', false, 38)}</div>
          </div>
          <div id="actor-maya" class="dh-actor dh-kid-actor" style="left:${kids.maya.x}%;top:${kids.maya.y}%;">
            <div class="dh-kid-tag">Maya</div>
            <div id="sprite-maya">${kidMiniSVG('maya', 'happy', false, 36)}</div>
          </div>
          <div id="actor-mom" class="dh-actor dh-mom-actor" style="left:${mom.x}%;top:${mom.y}%;">
            <div id="mom-work-ring" class="mom-work-ring hidden"></div>
            <div id="sprite-mom">${momMiniSVG(state.sanity, false, 52)}</div>
            <div id="mom-carry-pill" class="mom-carry-pill hidden"></div>
          </div>
        </div>
      </div>

      <div id="house-dock" class="house-dock"></div>
    </div>
  `;

  // Cache DOM refs
  const dom = {
    goalFed: container.querySelector('#goal-fed'),
    goalBags: container.querySelector('#goal-bags'),
    goalShoes: container.querySelector('#goal-shoes'),
    goalDoor: container.querySelector('#goal-door'),
    actorMom: container.querySelector('#actor-mom'),
    spriteMom: container.querySelector('#sprite-mom'),
    momWorkRing: container.querySelector('#mom-work-ring'),
    momCarry: container.querySelector('#mom-carry-pill'),
    actorLeo: container.querySelector('#actor-leo'),
    spriteLeo: container.querySelector('#sprite-leo'),
    actorMaya: container.querySelector('#actor-maya'),
    spriteMaya: container.querySelector('#sprite-maya'),
    actorToby: container.querySelector('#actor-toby'),
    dock: container.querySelector('#house-dock'),
    rooms: {},
  };

  Object.keys(ROOMS).forEach((id) => {
    dom.rooms[id] = {
      tile: container.querySelector(`#room-${id}`),
      pill: container.querySelector(`#pill-${id}`),
      crisis: container.querySelector(`#crisis-${id}`),
      sub: container.querySelector(`#sub-${id}`),
      pbarWrap: container.querySelector(`#pbar-wrap-${id}`),
      pbar: container.querySelector(`#pbar-${id}`),
    };

    dom.rooms[id].tile.addEventListener('click', () => handleRoomTap(id));
  });

  // Track rendered sprite states to avoid redrawing SVGs unnecessarily
  let lastMomVisual = '';
  let lastLeoVisual = '';
  let lastMayaVisual = '';
  let lastDockSignature = '';

  function setMomVisualIfChanged() {
    const sig = `${state.sanity < 40 ? 'f' : 'n'}_${mom.caffeineLeft > 0 ? 'c' : '0'}`;
    if (sig !== lastMomVisual) {
      lastMomVisual = sig;
      dom.spriteMom.innerHTML = momMiniSVG(state.sanity, mom.caffeineLeft > 0, 52);
    }
    dom.actorMom.classList.toggle('walking', mom.walking);
    if (mom.carry) {
      dom.momCarry.textContent = mom.carry.emoji;
      dom.momCarry.classList.remove('hidden');
    } else {
      dom.momCarry.classList.add('hidden');
    }
  }

  function setKidsVisualIfChanged() {
    const hyp = prog.ipadLeft > 0;
    const baseMood = state.sugar >= 55 ? 'hyper' : 'happy';
    const leoSig = `${baseMood}_${hyp}`;
    if (leoSig !== lastLeoVisual) {
      lastLeoVisual = leoSig;
      dom.spriteLeo.innerHTML = kidMiniSVG('leo', baseMood, hyp, 38);
    }
    const mayaSig = `${baseMood}_${hyp}`;
    if (mayaSig !== lastMayaVisual) {
      lastMayaVisual = mayaSig;
      dom.spriteMaya.innerHTML = kidMiniSVG('maya', baseMood, hyp, 36);
    }
    dom.actorLeo.classList.toggle('hyper-bounce', !hyp && state.sugar >= 55);
    dom.actorMaya.classList.toggle('hyper-bounce', !hyp && state.sugar >= 55);
    dom.actorLeo.style.left = `${kids.leo.x}%`;
    dom.actorLeo.style.top = `${kids.leo.y}%`;
    dom.actorMaya.style.left = `${kids.maya.x}%`;
    dom.actorMaya.style.top = `${kids.maya.y}%`;
  }

  function sendKidToRoom(who, roomId, offsetX = 0) {
    const r = ROOMS[roomId];
    kids[who].room = roomId;
    kids[who].x = r.x + offsetX;
    kids[who].y = r.y + 3;
  }

  function checkAbandonmentBeforeLeaving(leavingRoom) {
    // Check if Mom is abandoning a half-finished task!
    if (leavingRoom === 'hallway' && prog.shoesPct > 12 && !prog.shoesDone) {
      state.tasksAbandoned += 1;
      api.floatPop('👟 Shoe left untied!', 'info', 74, 48);
      api.narrate('You abandoned half-tied laces! They’ll slowly unravel until you return!', 'bad');
    } else if (leavingRoom === 'kitchen' && prog.breakfastPhase === 'cooking' && prog.cookPct > 10 && prog.cookPct < 100) {
      state.tasksAbandoned += 1;
      api.narrate('Left breakfast unattended on the stove! Hurry back before it burns!', 'bad');
    } else if (leavingRoom === 'kitchen' && prog.lunchPhase === 'prepping' && prog.prepPct > 10 && prog.prepPct < 100) {
      state.tasksAbandoned += 1;
    } else if (leavingRoom === 'table' && prog.breakfastPhase === 'coax' && prog.coaxPct > 10 && prog.coaxPct < 100) {
      state.tasksAbandoned += 1;
      api.narrate('Left Leo mid-bite! He’s staring suspiciously at the chia bowl…', 'bad');
    }
  }

  function handleRoomTap(roomId) {
    if (finished) return;
    sfx.pop();
    if (mom.targetRoom !== roomId) {
      if (!mom.walking && mom.room === mom.targetRoom) {
        checkAbandonmentBeforeLeaving(mom.room);
      }
      mom.targetRoom = roomId;
      mom.workingTask = null;
    }

    // Immediate exit if already standing at unlocked front door
    if (roomId === 'door' && !mom.walking && mom.room === 'door' && allMainGoalsDone()) {
      finishMorning(true);
    }
  }

  function allMainGoalsDone() {
    return prog.breakfastPhase === 'done' && prog.lunchPhase === 'done' && prog.shoesDone;
  }

  function startBreakfastChoice(choice) {
    if (prog.breakfastPhase !== 'choose') return;
    prog.breakfastChoice = choice;
    prog.breakfastPhase = 'cooking';
    prog.cookPct = 0;
    prog.unattendedCookSec = 0;
    state.breakfastKind = choice.id;

    api.addPoints(choice.momPoints, d(choice.ledgerLabel));
    api.addSugar(choice.sugar);
    api.addSanity(choice.sanity);

    if (choice.id === 'sugar') {
      sfx.sugarRush();
      addSticker('sugar_goblin');
      api.narrate(d(choice.narrator), 'bad');
    } else if (choice.id === 'chia') {
      sfx.momPointsUp();
      addSticker('chia_saint');
      api.narrate(d(choice.narrator), 'good');
    } else {
      sfx.pop();
      api.narrate(d(choice.narrator), 'neutral');
    }

    // Make sure Mom walks to Kitchen if she isn't there
    mom.targetRoom = 'kitchen';
    lastDockSignature = '';
  }

  function startLunchChoice(choice) {
    if (prog.lunchPhase !== 'choose') return;
    prog.lunchChoice = choice;
    prog.lunchPhase = 'prepping';
    prog.prepPct = 0;
    state.lunchKind = choice.id;

    api.addPoints(choice.momPoints, d(choice.ledgerLabel));
    api.addSanity(choice.sanity);
    if (choice.id === 'cheese') {
      sfx.boing();
      addSticker('cheese_rebel');
      api.narrate(d(choice.narrator), 'bad');
    } else {
      sfx.momPointsUp();
      api.narrate(d(choice.narrator), 'good');
    }
    mom.targetRoom = 'kitchen';
    lastDockSignature = '';
  }

  function triggerIpadPacifier() {
    if (state.usedIpadPacifier || finished) return;
    state.usedIpadPacifier = true;
    prog.ipadLeft = 20;
    addSticker('ipad_diplomat');

    sfx.momPointsDown();
    api.addPoints(-45, 'Deployed Emergency iPad Pacifier (20s peace)', '-45 iPad Truce!');
    api.addSanity(+14);
    api.narrate(d('EMERGENCY iPAD DEPLOYED! -45 Mom Pts… but BOTH kids are hypnotized on the sofa for 20s!!'), 'bad');

    // Clear active kid-caused crises immediately!
    ['sofa', 'hallway'].forEach((r) => {
      if (crises[r]) delete crises[r];
    });

    // Park both kids blissfully on the Sofa!
    sendKidToRoom('leo', 'sofa', -8);
    sendKidToRoom('maya', 'sofa', 8);
    lastDockSignature = '';
  }

  function ignoreToby() {
    if (!prog.tobyActive) return;
    const t = prog.tobyActive;
    prog.tobyActive = null;
    state.tobyIgnored = true;
    addSticker('toby_muted');
    sfx.pop();
    api.addPoints(-10, 'Strategically ignored husband’s sock crisis', '-10 Ignored Toby');
    api.addSanity(+8);
    api.narrate(d(t.ignoreRes), 'neutral');
    lastDockSignature = '';
  }

  function spawnCrisis() {
    // Max 2 concurrent crises so player feels Overcooked tension without unfair clutter
    if (Object.keys(crises).length >= 2) return;
    if (prog.ipadLeft > 0) return;

    const candidates = [];

    if (!crises.sofa) {
      candidates.push(() => {
        const isIpad = Math.random() < 0.55;
        const who = Math.random() < 0.5 ? 'leo' : 'maya';
        sendKidToRoom(who, 'sofa', who === 'leo' ? -6 : 6);
        crises.sofa = {
          id: isIpad ? 'grab_ipad' : 'sharpie',
          room: 'sofa',
          emoji: isIpad ? '📱' : '🖍️',
          title: isIpad ? 'GRABBING iPAD!' : 'SHARPIE ON WALL!',
          fuse: state.sugar >= 60 ? 6.5 : 8.0,
          maxFuse: state.sugar >= 60 ? 6.5 : 8.0,
          workDur: 1.5,
          workPct: 0,
          kidWho: who,
          onResolve: () => {
            state.crisesResolved += 1;
            sfx.zipPack();
            api.addPoints(+20, null, isIpad ? '+20 Hid iPad!' : '+20 Saved Wall!');
            api.narrate(
              isIpad ? 'Snatched the iPad away just in time! +20 Mom Pts!' : 'Confiscated the Sharpie before permanent art happened!',
              'good'
            );
            sendKidToRoom(who, prog.breakfastPhase === 'done' ? 'hallway' : 'table', who === 'leo' ? -7 : 7);
          },
          onFail: () => {
            state.crisesMissed += 1;
            sfx.momPointsDown();
            api.addPoints(-25, isIpad ? 'Kid sneaked YouTube on iPad' : 'Sharpie dinosaur mural on wall', '-25 Crisis Missed!');
            api.addSanity(-10);
            api.narrate(
              isIpad ? 'SCREEN-TIME BREACH! Leo is watching unboxing videos! -25 Mom Pts!' : 'Permanent dinosaur mural on the Farrow & Ball paint! -25 Mom Pts!',
              'bad'
            );
          },
        };
        sfx.boing();
        api.narrate(`${who === 'leo' ? 'Leo' : 'Maya'} bolted to the Sofa: ${crises.sofa.title}`, 'bad');
      });
    }

    if (!crises.table && prog.breakfastPhase !== 'choose') {
      candidates.push(() => {
        crises.table = {
          id: 'milk_spill',
          room: 'table',
          emoji: '🥛',
          title: 'MILK SPILL!',
          fuse: 7.5,
          maxFuse: 7.5,
          workDur: 1.4,
          workPct: 0,
          onResolve: () => {
            state.crisesResolved += 1;
            sfx.zipPack();
            api.addPoints(+15, null, '+15 Quick Wipe!');
            api.narrate('Saved the artisanal rug with Olympic kitchen-roll speed!', 'good');
          },
          onFail: () => {
            state.crisesMissed += 1;
            sfx.momPointsDown();
            api.addPoints(-20, 'Milk soaked into the dining rug', '-20 Milk Rug!');
            api.addSanity(-8);
            api.narrate('Milk soaked straight into the rug! That’s going to smell by Thursday. -20 Mom Pts!', 'bad');
          },
        };
        sfx.boing();
        api.narrate('TABLE CRISIS: Milk cup tipped over! Run to wipe or stay on task?!', 'bad');
      });
    }

    // Sugar-fueled shoe kicking / bag unpacking crisis in Hallway!
    if (!crises.hallway && state.sugar >= 50 && (prog.shoesPct >= 30 || prog.packPct >= 30)) {
      candidates.push(() => {
        const who = Math.random() < 0.5 ? 'leo' : 'maya';
        sendKidToRoom(who, 'hallway', who === 'leo' ? -7 : 7);
        crises.hallway = {
          id: 'kick_shoe',
          room: 'hallway',
          emoji: '👟',
          title: 'KICKING SHOE OFF!',
          fuse: 6.2,
          maxFuse: 6.2,
          workDur: 1.3,
          workPct: 0,
          kidWho: who,
          onResolve: () => {
            state.crisesResolved += 1;
            sfx.zipPack();
            api.addPoints(+20, null, '+20 Shoe Saved!');
            api.addSugar(-5);
            api.narrate(`Wrangled sugar-hyped ${who === 'leo' ? 'Leo' : 'Maya'} before the shoe flew off!`, 'good');
          },
          onFail: () => {
            state.crisesMissed += 1;
            sfx.momPointsDown();
            if (prog.shoesDone || prog.shoesPct >= 30) {
              prog.shoesDone = false;
              prog.shoesPct = Math.max(15, prog.shoesPct - 45);
              state.shoesDone = false;
            }
            api.addSanity(-10);
            api.floatPop('👟 SHOE YEETED!!', 'bad', 75, 50);
            api.narrate(`SUGAR CHAOS!! ${who === 'leo' ? 'Leo' : 'Maya'} kicked their shoe behind the radiator! Re-tie required!`, 'bad');
          },
        };
        sfx.sugarRush();
        api.narrate(`SUGAR ZOOM!! ${who === 'leo' ? 'Leo' : 'Maya'} is ripping their shoes off in the Hallway!!`, 'bad');
      });
    }

    if (candidates.length > 0) {
      const fn = candidates[Math.floor(Math.random() * candidates.length)];
      fn();
    }
  }

  function updateClock() {
    // Map 0..TOTAL_SECONDS -> 7:45 AM .. 8:30 AM (45 in-game minutes)
    const pct = Math.min(1, elapsed / TOTAL_SECONDS);
    const totalMins = 7 * 60 + 45 + Math.floor(pct * 45);
    const hr = Math.floor(totalMins / 60);
    const min = totalMins % 60;
    const str = `${hr}:${String(min).padStart(2, '0')} AM`;
    if (str !== state.clockText) {
      api.setClock(str);
    }
  }

  function renderDock() {
    const showBreakfast = prog.breakfastPhase === 'choose';
    const showLunch =
      !showBreakfast &&
      prog.lunchPhase === 'choose' &&
      !mom.walking &&
      mom.room === 'kitchen' &&
      !mom.carry;
    const showToby = Boolean(prog.tobyActive);
    const ipadActive = prog.ipadLeft > 0;
    const canUseIpad = !state.usedIpadPacifier && prog.breakfastPhase !== 'choose';

    const sig = `${showBreakfast}_${showLunch}_${showToby}_${ipadActive ? Math.ceil(prog.ipadLeft) : 0}_${canUseIpad}_${mom.caffeineLeft > 0 ? 1 : 0}_${allMainGoalsDone()}`;
    if (sig === lastDockSignature) return;
    lastDockSignature = sig;

    if (showBreakfast) {
      dom.dock.innerHTML = `
        <div class="dock-title">
          <span>🥣 STEP 1: CHOOSE BREAKFAST AT KITCHEN</span>
          <span style="color:var(--coral-dark);">Time vs. Mom Pts!</span>
        </div>
        <div class="dock-btn-row cols-3">
          ${HOUSE_BREAKFAST_CHOICES.map(
            (c) => `
            <button type="button" class="dock-choice-btn ${c.id === 'sugar' ? 'sin-shortcut' : c.id === 'chia' ? 'virtue' : ''}" data-bf="${c.id}">
              <span class="dock-choice-head">${c.emoji} ${c.name.split(' ')[0]} ${c.id === 'sugar' ? 'Sugar' : c.id === 'chia' ? 'Chia' : 'Toast'}</span>
              <span class="dock-choice-sub">${d(c.sub)}</span>
            </button>
          `
          ).join('')}
        </div>
      `;
      dom.dock.querySelectorAll('[data-bf]').forEach((b) => {
        b.addEventListener('click', () => {
          const ch = HOUSE_BREAKFAST_CHOICES.find((x) => x.id === b.dataset.bf);
          if (ch) startBreakfastChoice(ch);
        });
      });
      return;
    }

    if (showLunch) {
      dom.dock.innerHTML = `
        <div class="dock-title">
          <span>🍱 CHOOSE SCHOOL LUNCHBOX TO PACK</span>
          <span style="color:var(--coral-dark);">Careful vs. Instant!</span>
        </div>
        <div class="dock-btn-row">
          ${HOUSE_LUNCH_CHOICES.map(
            (c) => `
            <button type="button" class="dock-choice-btn ${c.id === 'cheese' ? 'sin-shortcut' : 'virtue'}" data-lunch="${c.id}">
              <span class="dock-choice-head">${c.emoji} ${c.name}</span>
              <span class="dock-choice-sub">${d(c.sub)}</span>
            </button>
          `
          ).join('')}
        </div>
      `;
      dom.dock.querySelectorAll('[data-lunch]').forEach((b) => {
        b.addEventListener('click', () => {
          const ch = HOUSE_LUNCH_CHOICES.find((x) => x.id === b.dataset.lunch);
          if (ch) startLunchChoice(ch);
        });
      });
      return;
    }

    if (ipadActive) {
      dom.dock.innerHTML = `
        <div class="ipad-banner-active">
          📱 BLUEY HYPNO-TRUCE ACTIVE — ${Math.ceil(prog.ipadLeft)}s of sweet silence! Sprint &amp; finish tasks!
        </div>
      `;
      return;
    }

    // Standard Triage Lifeline Dock (Emergency iPad + Cross-house Ignore Toby + Tips)
    let tip = allMainGoalsDone()
      ? '🚪 ALL DONE!! Tap Front Door to beat the 8:30 bell!'
      : mom.caffeineLeft > 0
        ? '⚡ CAFFEINE BOOST! Walking & working 45% faster!'
        : '👆 Tap any room to walk there — abandon tasks if a crisis burns!';

    dom.dock.innerHTML = `
      <div class="dock-title">
        <span>${tip}</span>
      </div>
      <div class="dock-btn-row ${showToby && canUseIpad ? '' : ''}">
        ${
          canUseIpad
            ? `<button id="btn-ipad-sin" type="button" class="dock-choice-btn sin-shortcut" style="${showToby ? '' : 'grid-column:span 2;'}">
                <span class="dock-choice-head">📱 Tempting Shortcut: Hand Over iPad (20s Peace!)</span>
                <span class="dock-choice-sub">-45 ${d('Mom Pts')} • Freezes BOTH kids on sofa so you can catch up</span>
              </button>`
            : !showToby
              ? `<div style="grid-column:span 2;font-size:0.7rem;font-weight:800;color:var(--ink-soft);text-align:center;">
                  ${state.usedIpadPacifier ? '📱 iPad lifeline used — you’re on your own now!' : 'Tip: Grab ☕ hot coffee in Kitchen for a 1.45× speed boost!'}
                </div>`
              : ''
        }
        ${
          showToby
            ? `<button id="btn-ignore-toby" type="button" class="dock-choice-btn peace" style="${canUseIpad ? '' : 'grid-column:span 2;'}">
                <span class="dock-choice-head">🙉 Ignore Toby on Stairs</span>
                <span class="dock-choice-sub">0s spent! +8 Sanity / -10 ${d('Mom Pts')}</span>
              </button>`
            : ''
        }
      </div>
    `;

    const ipadBtn = dom.dock.querySelector('#btn-ipad-sin');
    if (ipadBtn) ipadBtn.addEventListener('click', triggerIpadPacifier);
    const tobyBtn = dom.dock.querySelector('#btn-ignore-toby');
    if (tobyBtn) tobyBtn.addEventListener('click', ignoreToby);
  }

  function updateRoomCards() {
    const readyToLeave = allMainGoalsDone();

    // Update top 4 goal chips
    dom.goalFed.classList.toggle('done', prog.breakfastPhase === 'done');
    dom.goalFed.innerHTML = prog.breakfastPhase === 'done' ? '✅ Kids<br/>Fed' : '🥣 Feed<br/>Kids';

    dom.goalBags.classList.toggle('done', prog.lunchPhase === 'done');
    dom.goalBags.innerHTML = prog.lunchPhase === 'done' ? '✅ Bags<br/>Packed' : '🍱 Pack<br/>Bags';

    dom.goalShoes.classList.toggle('done', prog.shoesDone);
    dom.goalShoes.innerHTML = prog.shoesDone ? '✅ Shoes<br/>Tied' : `👟 Shoes<br/>${Math.round(prog.shoesPct)}%`;

    dom.goalDoor.classList.toggle('ready-go', readyToLeave);
    dom.goalDoor.innerHTML = readyToLeave ? '🚪 TAP<br/>DOOR!' : '🚪 Out<br/>8:30';

    // 1. Kitchen
    const rk = dom.rooms.kitchen;
    rk.tile.classList.toggle('mom-target', mom.targetRoom === 'kitchen');
    rk.tile.classList.toggle('has-crisis', Boolean(crises.kitchen));
    if (prog.coffeeWindow > 0 && !crises.kitchen) {
      rk.pill.textContent = `☕ HOT ${Math.ceil(prog.coffeeWindow)}s`;
      rk.pill.className = 'room-status-pill coffee';
    } else if (prog.breakfastPhase === 'cooking') {
      rk.pill.textContent = `Cook ${Math.round(prog.cookPct)}%`;
      rk.pill.className = 'room-status-pill';
    } else if (prog.lunchPhase === 'prepping') {
      rk.pill.textContent = `Prep ${Math.round(prog.prepPct)}%`;
      rk.pill.className = 'room-status-pill';
    } else if (prog.lunchPhase === 'done') {
      rk.pill.textContent = 'Done';
      rk.pill.className = 'room-status-pill done';
    } else {
      rk.pill.textContent = prog.lunchPhase === 'choose' ? 'Pick Lunch!' : 'Start Here';
      rk.pill.className = 'room-status-pill';
    }

    if (prog.breakfastPhase === 'choose') {
      rk.sub.textContent = 'Pick breakfast below 👇';
      rk.pbarWrap.classList.add('hidden');
    } else if (prog.breakfastPhase === 'cooking') {
      rk.sub.textContent = `${prog.breakfastChoice.emoji} Cooking…`;
      rk.pbarWrap.classList.remove('hidden');
      rk.pbar.style.width = `${prog.cookPct}%`;
      rk.pbar.classList.remove('decaying');
    } else if (prog.lunchPhase === 'choose') {
      rk.sub.textContent = 'Tap to prep lunchbox!';
      rk.pbarWrap.classList.add('hidden');
    } else if (prog.lunchPhase === 'prepping') {
      rk.sub.textContent = `${prog.lunchChoice.emoji} Prepping lunch…`;
      rk.pbarWrap.classList.remove('hidden');
      rk.pbar.style.width = `${prog.prepPct}%`;
      rk.pbar.classList.toggle('decaying', mom.room !== 'kitchen' || mom.walking);
    } else if (prog.coffeeWindow > 0) {
      rk.sub.textContent = '☕ Sip for 1.45× Speed!';
      rk.pbarWrap.classList.add('hidden');
    } else {
      rk.sub.textContent = 'Kitchen clear ✓';
      rk.pbarWrap.classList.add('hidden');
    }

    // 2. Breakfast Table
    const rt = dom.rooms.table;
    rt.tile.classList.toggle('mom-target', mom.targetRoom === 'table');
    rt.tile.classList.toggle('has-crisis', Boolean(crises.table));
    if (prog.breakfastPhase === 'done') {
      rt.pill.textContent = 'Fed ✓';
      rt.pill.className = 'room-status-pill done';
      rt.sub.textContent = crises.table ? 'Wipe milk spill!' : 'Table cleared';
      rt.pbarWrap.classList.add('hidden');
    } else if (mom.carry?.type === 'breakfast') {
      rt.pill.textContent = 'SERVE!';
      rt.pill.className = 'room-status-pill urgent';
      rt.sub.textContent = `Bring ${mom.carry.emoji} here!`;
      rt.pbarWrap.classList.add('hidden');
    } else if (prog.breakfastPhase === 'coax') {
      const away = mom.room !== 'table' || mom.walking;
      rt.pill.textContent = away ? `Stalled ${Math.round(prog.coaxPct)}%` : `Coax ${Math.round(prog.coaxPct)}%`;
      rt.pill.className = away ? 'room-status-pill decay' : 'room-status-pill';
      rt.sub.textContent = '“Open wide for chia!”';
      rt.pbarWrap.classList.remove('hidden');
      rt.pbar.style.width = `${prog.coaxPct}%`;
      rt.pbar.classList.toggle('decaying', away);
    } else {
      rt.pill.textContent = 'Hungry!';
      rt.pill.className = 'room-status-pill';
      rt.sub.textContent = 'Leo & Maya waiting';
      rt.pbarWrap.classList.add('hidden');
    }

    // 3. Living Room Sofa
    const rs = dom.rooms.sofa;
    rs.tile.classList.toggle('mom-target', mom.targetRoom === 'sofa');
    rs.tile.classList.toggle('has-crisis', Boolean(crises.sofa));
    if (prog.ipadLeft > 0) {
      rs.pill.textContent = `📱 ${Math.ceil(prog.ipadLeft)}s`;
      rs.pill.className = 'room-status-pill done';
      rs.sub.textContent = 'Hypnotized by Bluey';
      rs.pbarWrap.classList.add('hidden');
    } else if (crises.sofa) {
      rs.pill.textContent = `${Math.ceil(crises.sofa.fuse)}s!`;
      rs.pill.className = 'room-status-pill urgent';
      rs.sub.textContent = 'Tap to intercept!';
      rs.pbarWrap.classList.remove('hidden');
      rs.pbar.style.width = `${crises.sofa.workPct}%`;
      rs.pbar.classList.remove('decaying');
    } else {
      rs.pill.textContent = 'Calm';
      rs.pill.className = 'room-status-pill';
      rs.sub.textContent = 'Danger: iPad & Sharpies';
      rs.pbarWrap.classList.add('hidden');
    }

    // 4. Hallway Bench
    const rh = dom.rooms.hallway;
    rh.tile.classList.toggle('mom-target', mom.targetRoom === 'hallway');
    rh.tile.classList.toggle('has-crisis', Boolean(crises.hallway));
    if (mom.carry?.type === 'lunch') {
      rh.pill.textContent = 'PACK!';
      rh.pill.className = 'room-status-pill urgent';
      rh.sub.textContent = `Pack ${mom.carry.emoji} into bags!`;
      rh.pbarWrap.classList.remove('hidden');
      rh.pbar.style.width = `${prog.packPct}%`;
      rh.pbar.classList.remove('decaying');
    } else if (prog.lunchPhase === 'pack') {
      rh.pill.textContent = `Bags ${Math.round(prog.packPct)}%`;
      rh.pill.className = 'room-status-pill';
      rh.sub.textContent = 'Packing PE kit & books…';
      rh.pbarWrap.classList.remove('hidden');
      rh.pbar.style.width = `${prog.packPct}%`;
      rh.pbar.classList.remove('decaying');
    } else if (!prog.shoesDone) {
      const unraveling = prog.shoesPct > 0 && (mom.room !== 'hallway' || mom.walking);
      rh.pill.textContent = unraveling ? `Unraveling!` : `Shoes ${Math.round(prog.shoesPct)}%`;
      rh.pill.className = unraveling ? 'room-status-pill decay' : 'room-status-pill';
      rh.sub.textContent = prog.shoesPct > 0 ? 'Finish tying laces!' : 'Tie Leo & Maya’s shoes';
      rh.pbarWrap.classList.remove('hidden');
      rh.pbar.style.width = `${prog.shoesPct}%`;
      rh.pbar.classList.toggle('decaying', unraveling);
    } else if (prog.lunchPhase !== 'done') {
      rh.pill.textContent = 'Shoes ✓';
      rh.pill.className = 'room-status-pill done';
      rh.sub.textContent = 'Needs lunch from Kitchen';
      rh.pbarWrap.classList.add('hidden');
    } else {
      rh.pill.textContent = 'All Set ✓';
      rh.pill.className = 'room-status-pill done';
      rh.sub.textContent = 'Bags & shoes ready!';
      rh.pbarWrap.classList.add('hidden');
    }

    // 5. Stairs (Toby)
    const rst = dom.rooms.stairs;
    rst.tile.classList.toggle('mom-target', mom.targetRoom === 'stairs');
    rst.tile.classList.toggle('has-crisis', Boolean(prog.tobyActive));
    dom.actorToby.classList.toggle('hidden', !prog.tobyActive);
    if (prog.tobyActive) {
      rst.pill.textContent = 'HELP!';
      rst.pill.className = 'room-status-pill urgent';
      rst.sub.textContent = prog.tobyActive.line;
      rst.pbarWrap.classList.remove('hidden');
      rst.pbar.style.width = `${prog.tobyActive.pct}%`;
      rst.pbar.classList.remove('decaying');
    } else {
      rst.pill.textContent = 'Quiet';
      rst.pill.className = 'room-status-pill';
      rst.sub.textContent = 'Upstairs landing';
      rst.pbarWrap.classList.add('hidden');
    }

    // 6. Front Door
    const rd = dom.rooms.door;
    rd.tile.classList.toggle('mom-target', mom.targetRoom === 'door');
    rd.tile.classList.toggle('door-unlocked', readyToLeave);
    if (readyToLeave) {
      rd.pill.textContent = 'GO NOW!!';
      rd.pill.className = 'room-status-pill done';
      rd.sub.textContent = 'Tap to beat the bell! 🚗';
    } else {
      const rem = (prog.breakfastPhase === 'done' ? 0 : 1) + (prog.lunchPhase === 'done' ? 0 : 1) + (prog.shoesDone ? 0 : 1);
      rd.pill.textContent = `${rem} left`;
      rd.pill.className = 'room-status-pill';
      rd.sub.textContent = 'Finish tasks to leave!';
    }
    rd.pbarWrap.classList.add('hidden');

    // Crisis overlay chips on every room
    Object.keys(ROOMS).forEach((id) => {
      const c = crises[id];
      const chip = dom.rooms[id].crisis;
      if (c) {
        chip.textContent = `${c.emoji} ${c.title} ${Math.ceil(c.fuse)}s`;
        chip.classList.remove('hidden');
      } else {
        chip.classList.add('hidden');
      }
    });

    // Mom floating work ring
    if (mom.workingTask) {
      dom.momWorkRing.textContent = mom.workingTask;
      dom.momWorkRing.classList.remove('hidden');
    } else {
      dom.momWorkRing.classList.add('hidden');
    }
  }

  function processMomWork(dt) {
    mom.workingTask = null;
    if (mom.walking) return;

    const speedMult = mom.caffeineLeft > 0 ? 1.45 : 1.0;
    const r = mom.room;

    // 1. Always prioritize resolving an active Crisis in Mom's current room!
    if (crises[r]) {
      const c = crises[r];
      c.workPct += (100 / c.workDur) * dt * speedMult;
      mom.workingTask = `${c.emoji} Fixing ${Math.min(100, Math.round(c.workPct))}%`;
      if (c.workPct >= 100) {
        delete crises[r];
        c.onResolve();
      }
      return;
    }

    // 2. Room-specific stations
    if (r === 'kitchen') {
      // Sip warm coffee first if available!
      if (prog.coffeeWindow > 0 && prog.breakfastPhase !== 'cooking') {
        prog.coffeeWindow = 0;
        mom.caffeineLeft = 12;
        state.caffeineSips += 1;
        if (state.caffeineSips >= 2) addSticker('caffeine_queen');
        sfx.coffeeSip();
        api.addSanity(+16);
        api.floatPop('⚡ 1.45× SPEED +16 SANITY!', 'good', 28, 24);
        api.narrate('HOT COFFEE ACHIEVED! +16 Sanity & 12 seconds of caffeinated super-speed!', 'good');
        return;
      }

      if (prog.breakfastPhase === 'cooking' && prog.breakfastChoice) {
        prog.unattendedCookSec = 0;
        prog.cookPct += (100 / prog.breakfastChoice.timeSec) * dt * speedMult;
        mom.workingTask = `${prog.breakfastChoice.emoji} Cooking ${Math.min(100, Math.round(prog.cookPct))}%`;
        if (prog.cookPct >= 100) {
          prog.cookPct = 100;
          prog.breakfastPhase = 'serve';
          mom.carry = {
            type: 'breakfast',
            emoji: prog.breakfastChoice.emoji,
            choice: prog.breakfastChoice,
          };
          sfx.zipPack();
          api.floatPop(`${mom.carry.emoji} Ready! → Table`, 'good', 30, 24);
          api.narrate('Breakfast is plated! Tap the Breakfast Table to serve Leo & Maya!', 'good');
        }
        return;
      }

      if (prog.lunchPhase === 'prepping' && prog.lunchChoice) {
        prog.prepPct += (100 / prog.lunchChoice.timeSec) * dt * speedMult;
        mom.workingTask = `${prog.lunchChoice.emoji} Prepping ${Math.min(100, Math.round(prog.prepPct))}%`;
        if (prog.prepPct >= 100) {
          prog.prepPct = 100;
          prog.lunchPhase = 'pack';
          mom.carry = {
            type: 'lunch',
            emoji: prog.lunchChoice.emoji,
            choice: prog.lunchChoice,
          };
          sfx.zipPack();
          api.floatPop(`${mom.carry.emoji} Ready! → Hallway`, 'good', 30, 24);
          api.narrate('Lunchbox ready! Tap Hallway Bench to pack it into their bags!', 'good');
        }
        return;
      }
    }

    if (r === 'table') {
      if (mom.carry?.type === 'breakfast') {
        const ch = mom.carry.choice;
        mom.carry = null;
        if (ch.eatCoaxNeeded) {
          prog.breakfastPhase = 'coax';
          prog.coaxPct = 0;
          sfx.boing();
          api.narrate('Leo yells: “IT LOOKS LIKE FROG POND!!” Stay at Table to coax him into eating!', 'bad');
        } else {
          prog.breakfastPhase = 'done';
          state.kidsFed = true;
          prog.lunchPhase = 'choose';
          sfx.momPointsUp();
          api.addPoints(+25, 'Kids actually ate breakfast!', '+25 Kids Fed!');
          api.narrate(
            ch.id === 'sugar'
              ? 'They inhaled the Sugar Crunch in 2 seconds! Now return to Kitchen for Lunch & Hallway for Shoes!'
              : 'Diagonal toast accepted! Now head to Kitchen for Lunchboxes & Hallway for Shoes!',
            'good'
          );
          sendKidToRoom('leo', 'hallway', -7);
          sendKidToRoom('maya', 'hallway', 7);
          lastDockSignature = '';
        }
        return;
      }

      if (prog.breakfastPhase === 'coax') {
        prog.coaxPct += (100 / 3.8) * dt * speedMult;
        mom.workingTask = `🥄 Coaxing ${Math.min(100, Math.round(prog.coaxPct))}%`;
        if (prog.coaxPct >= 100) {
          prog.coaxPct = 100;
          prog.breakfastPhase = 'done';
          state.kidsFed = true;
          prog.lunchPhase = 'choose';
          sfx.momPointsUp();
          api.addPoints(+35, 'Coaxed picky kids through organic chia', '+35 Organic Win!');
          api.narrate('THEY ATE THE CHIA!! Now hit Kitchen for Lunchboxes & Hallway for Shoes!', 'good');
          sendKidToRoom('leo', 'hallway', -7);
          sendKidToRoom('maya', 'hallway', 7);
          lastDockSignature = '';
        }
        return;
      }
    }

    if (r === 'hallway') {
      // Drop off lunch & pack bags
      if (mom.carry?.type === 'lunch') {
        mom.carry = null;
        prog.lunchPhase = 'pack';
      }
      if (prog.lunchPhase === 'pack') {
        prog.packPct += (100 / 2.6) * dt * speedMult;
        mom.workingTask = `🎒 Packing ${Math.min(100, Math.round(prog.packPct))}%`;
        if (prog.packPct >= 100) {
          prog.packPct = 100;
          prog.lunchPhase = 'done';
          state.bagsPacked = true;
          sfx.zipPack();
          api.addPoints(+30, 'Packed school bags, PE kit & lunchboxes', '+30 Bags Ready!');
          api.narrate(
            prog.shoesDone
              ? 'Bags AND shoes done!! Sprint to the Front Door!'
              : 'Backpacks packed! Stay right here to tie shoes (unless a fire breaks out…)!',
            'good'
          );
          lastDockSignature = '';
        }
        return;
      }

      // Tie both kids' shoes (classic Overcooked commitment — 4.6s!)
      if (!prog.shoesDone) {
        prog.shoesPct += (100 / 4.6) * dt * speedMult;
        mom.workingTask = `👟 Tying ${Math.min(100, Math.round(prog.shoesPct))}%`;
        if (prog.shoesPct >= 100) {
          prog.shoesPct = 100;
          prog.shoesDone = true;
          state.shoesDone = true;
          sfx.momPointsUp();
          api.addPoints(+35, 'Both kids have shoes & coats on!', '+35 Shoes Tied!');
          api.narrate(
            allMainGoalsDone()
              ? 'EVERYONE IS READY!! Tap the Front Door NOW to beat the 8:30 bell!'
              : 'Double-knotted shoes! Now finish the remaining checklist items!',
            'good'
          );
          lastDockSignature = '';
        }
        return;
      }
    }

    if (r === 'stairs' && prog.tobyActive) {
      prog.tobyActive.pct += (100 / 1.9) * dt * speedMult;
      mom.workingTask = `🧦 Helping Toby ${Math.min(100, Math.round(prog.tobyActive.pct))}%`;
      if (prog.tobyActive.pct >= 100) {
        const t = prog.tobyActive;
        prog.tobyActive = null;
        state.tobyHelped = true;
        sfx.momPointsUp();
        api.addPoints(+20, 'Solved husband’s missing sock/key crisis', '+20 Omniscience!');
        api.addSanity(-8);
        api.narrate(d(t.helpRes), 'neutral');
        lastDockSignature = '';
      }
      return;
    }

    if (r === 'door' && allMainGoalsDone()) {
      finishMorning(true);
    }
  }

  function finishMorning(beatBell) {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(rafId);

    const remaining = Math.max(0, Math.round(TOTAL_SECONDS - elapsed));
    state.leftHouseEarly = beatBell;
    state.secondsRemainingAtExit = remaining;
    state.kidsFed = prog.breakfastPhase === 'done';
    state.bagsPacked = prog.lunchPhase === 'done';
    state.shoesDone = prog.shoesDone;

    if (state.crisesResolved >= 3) addSticker('crisis_juggler');

    if (beatBell) {
      addSticker('early_bell');
      const bonus = 30 + Math.min(40, Math.round(remaining * 0.8));
      api.addPoints(bonus, 'Got everyone out the door BEFORE 8:30 AM!', `+${bonus} Beat Bell!`);
      sfx.fanfare();
    } else {
      const missing = [];
      if (!state.kidsFed) missing.push('breakfast');
      if (!state.bagsPacked) missing.push('lunch/bags');
      if (!state.shoesDone) missing.push('a shoe');
      if (missing.length > 0) {
        api.addPoints(-missing.length * 25, `Rushed out at 8:30 AM missing ${missing.join(' & ')}`, `-${missing.length * 25} Missed!`);
        api.addSanity(-10);
      } else {
        api.addPoints(+15, 'Squeezed out the door right on 8:30 AM!', '+15 Just In Time!');
      }
      sfx.honk();
    }

    const summaryLine = beatBell
      ? d('YOU BEAT THE 8:30 BELL!! Everyone piled into the minivan with time to spare — now brace yourself for Brenda & Ms. Clara at the School Gate!')
      : !state.shoesDone
        ? d('8:30 AM!! You bolted out the door with Maya wearing one trainer and one slipper — hope Brenda doesn’t notice at the School Gate…')
        : !state.bagsPacked
          ? d('8:30 AM!! You dashed to the car with a half-packed backpack — brace yourself for Ms. Clara at the School Gate!')
          : d('8:30 AM!! Everyone is in the car! Now survive Brenda, Ms. Clara, and the Class WhatsApp group!');

    setTimeout(() => {
      api.transitionTo('schoolgate', {
        time: '8:30 AM',
        act: 'ACT II • THE SCHOOL GATE',
        title: 'Social Survival Gauntlet',
        art: `<div style="display:flex;justify-content:center;">${brendaSVG(88)}</div>`,
        quip: summaryLine,
      });
    }, 550);
  }

  let lastTs = performance.now();

  function tick(ts) {
    if (finished) return;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    // Pause clock gently until player makes their very first Breakfast choice (no unfair pre-start pressure!)
    if (prog.breakfastPhase !== 'choose') {
      elapsed += dt;
      updateClock();
    }

    // 1. Move Mom smoothly toward targetRoom
    const dest = ROOMS[mom.targetRoom];
    const dx = dest.x - mom.x;
    const dy = dest.y - mom.y;
    const dist = Math.hypot(dx, dy);
    const moveSpeed = mom.caffeineLeft > 0 ? 82 : 56; // % per second

    if (dist > 1.2) {
      mom.walking = true;
      const step = Math.min(dist, moveSpeed * dt);
      mom.x += (dx / dist) * step;
      mom.y += (dy / dist) * step;
    } else {
      mom.x = dest.x;
      mom.y = dest.y;
      mom.walking = false;
      mom.room = mom.targetRoom;
    }

    dom.actorMom.style.left = `${mom.x}%`;
    dom.actorMom.style.top = `${mom.y}%`;

    // 2. Process Mom's active station work
    processMomWork(dt);

    // 3. Task Abandonment Decay! (True Overcooked trade-off!)
    if (!prog.shoesDone && prog.shoesPct > 0 && (mom.walking || mom.room !== 'hallway')) {
      prog.shoesPct = Math.max(0, prog.shoesPct - 7.5 * dt);
    }
    if (prog.breakfastPhase === 'coax' && prog.coaxPct > 0 && (mom.walking || mom.room !== 'table')) {
      prog.coaxPct = Math.max(0, prog.coaxPct - 5.5 * dt);
    }
    if (prog.lunchPhase === 'prepping' && prog.prepPct > 0 && (mom.walking || mom.room !== 'kitchen')) {
      prog.prepPct = Math.max(0, prog.prepPct - 4.5 * dt);
    }

    // Unattended stove boil-over crisis if Mom abandons cooking Chia/Toast!
    if (
      prog.breakfastPhase === 'cooking' &&
      prog.breakfastChoice?.id !== 'sugar' &&
      (mom.walking || mom.room !== 'kitchen') &&
      !crises.kitchen
    ) {
      prog.unattendedCookSec += dt;
      if (prog.unattendedCookSec >= 2.6) {
        prog.unattendedCookSec = 0;
        crises.kitchen = {
          id: 'boil_over',
          room: 'kitchen',
          emoji: '🔥',
          title: prog.breakfastChoice.id === 'chia' ? 'CHIA BOILING OVER!' : 'TOAST SMOKING!',
          fuse: 6.0,
          maxFuse: 6.0,
          workDur: 1.3,
          workPct: 0,
          onResolve: () => {
            state.crisesResolved += 1;
            sfx.zipPack();
            api.addPoints(+15, null, '+15 Saved Stove!');
            api.narrate('Rescued breakfast before the smoke alarm went off!', 'good');
          },
          onFail: () => {
            state.crisesMissed += 1;
            sfx.momPointsDown();
            prog.cookPct = Math.max(20, prog.cookPct - 40);
            api.addPoints(-25, 'Set off kitchen smoke alarm during breakfast', '-25 Smoke Alarm!');
            api.addSanity(-12);
            api.narrate('BEEP BEEP BEEP! Smoke alarm woke the whole street! -25 Mom Pts!', 'bad');
          },
        };
        sfx.boing();
        api.narrate('KITCHEN ALERT: You abandoned the stove and it’s boiling over!!', 'bad');
      }
    }

    // 4. Timers: Caffeine, iPad Pacifier, Hot Coffee windows, Toby pop-ins
    if (mom.caffeineLeft > 0) mom.caffeineLeft = Math.max(0, mom.caffeineLeft - dt);

    if (prog.ipadLeft > 0) {
      prog.ipadLeft = Math.max(0, prog.ipadLeft - dt);
      if (prog.ipadLeft === 0) {
        api.narrate('iPad battery died! The kids are loose again!!', 'bad');
        sfx.boing();
        sendKidToRoom('leo', 'hallway', -7);
        sendKidToRoom('maya', 'hallway', 7);
      }
    }

    if (prog.coffeeWindow > 0) {
      prog.coffeeWindow = Math.max(0, prog.coffeeWindow - dt);
    }
    if (prog.coffeeScheduled.length > 0 && elapsed >= prog.coffeeScheduled[0]) {
      prog.coffeeScheduled.shift();
      prog.coffeeWindow = 12;
      api.narrate('☕ Fresh hot coffee in the Kitchen (12s)! Grab it for a 1.45× speed boost!', 'good');
    }

    if (prog.tobyScheduled.length > 0 && elapsed >= prog.tobyScheduled[0] && !prog.tobyActive) {
      prog.tobyScheduled.shift();
      const pick = TOBY_INTERRUPTIONS[Math.floor(Math.random() * TOBY_INTERRUPTIONS.length)];
      prog.tobyActive = { ...pick, pct: 0 };
      sfx.whatsappPing();
      api.narrate(`STAIRS: Toby calls out: ${pick.line} Walk over OR tap Ignore below!`, 'bad');
      lastDockSignature = '';
    }

    if (prog.tobyActive) {
      // Gentle sanity pressure while Toby stands there helplessly
      if (Math.random() < dt * 0.65) {
        api.addSanity(-1);
      }
    }

    // 5. Crisis spawner & fuse countdowns
    if (prog.breakfastPhase !== 'choose') {
      nextCrisisIn -= dt;
      if (nextCrisisIn <= 0) {
        spawnCrisis();
        nextCrisisIn = state.sugar >= 60 ? 7.5 + Math.random() * 2.5 : 10.5 + Math.random() * 3.5;
      }
    }

    Object.keys(crises).forEach((roomId) => {
      const c = crises[roomId];
      // Pause fuse while Mom is actively fixing it
      if (!mom.walking && mom.room === roomId) return;
      c.fuse -= dt;
      if (c.fuse <= 0) {
        delete crises[roomId];
        c.onFail();
      }
    });

    // 6. Sync visuals & dock
    setMomVisualIfChanged();
    setKidsVisualIfChanged();
    updateRoomCards();
    renderDock();

    // 7. Time's up at 8:30 AM!
    if (elapsed >= TOTAL_SECONDS) {
      finishMorning(false);
      return;
    }

    rafId = requestAnimationFrame(tick);
  }

  // Initial sync & kick off loop
  setMomVisualIfChanged();
  setKidsVisualIfChanged();
  updateRoomCards();
  renderDock();
  rafId = requestAnimationFrame(tick);

  return () => {
    finished = true;
    cancelAnimationFrame(rafId);
  };
}
