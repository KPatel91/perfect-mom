import { state, d, addSticker } from '../state.js';
import { BREAKFAST_OPTIONS, MILK_OPTIONS, KITCHEN_CRAVINGS } from '../data/content.js';
import { cerealBoxSVG, kidSVG } from '../art.js';
import { sfx } from '../audio.js';

export function renderBreakfast(container, api) {
  let cleanups = [];
  let chosenMeal = null;
  let chosenMilk = MILK_OPTIONS[0]; // default oat

  api.setClock('7:45 AM');
  api.narrate(d('Choose breakfast wisely! Remember: processed sugar has… consequences.'), 'neutral');

  function renderMenuPhase() {
    container.innerHTML = `
      <div class="scene-pad">
        <div class="scene-header">
          <div class="act-kicker">ACT I • THE KITCHEN COUNTER</div>
          <h2 class="scene-title">What’s for Breakfast?</h2>
          <p class="scene-sub">Fast &amp; sugary vs. organic &amp; dramatic. Pick a meal + milk!</p>
        </div>

        <div class="choice-grid">
          ${BREAKFAST_OPTIONS.map(
            (opt) => `
            <button class="breakfast-option ${chosenMeal?.id === opt.id ? 'selected' : ''}" data-meal="${opt.id}" type="button">
              <div class="breakfast-art">${cerealBoxSVG(opt.kind, 54)}</div>
              <div class="breakfast-info">
                <div class="breakfast-name">${d(opt.name)}</div>
                <p class="breakfast-desc">${d(opt.desc)}</p>
                <div class="tag-row">
                  ${opt.tags.map((t) => `<span class="mini-tag ${t.cls}">${d(t.text)}</span>`).join('')}
                </div>
              </div>
            </button>
          `
          ).join('')}
        </div>

        <div>
          <div class="tray-label" style="margin-bottom:6px;">Step 2: Pick The Milk Pour</div>
          <div class="milk-row">
            ${MILK_OPTIONS.map(
              (m) => `
              <button class="milk-btn ${chosenMilk.id === m.id ? 'selected' : ''}" data-milk="${m.id}" type="button">
                <span style="font-size:1.35rem;">${m.emoji}</span>
                <span>${m.name}</span>
                <span style="font-size:0.66rem;color:var(--ink-soft);">${d(m.sub)}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>

        <button id="btn-serve-start" class="btn btn-primary btn-lg" type="button" ${chosenMeal ? '' : 'disabled'}>
          ${chosenMeal ? '🥣 SERVE BREAKFAST!' : '👆 PICK A BREAKFAST ABOVE'}
        </button>
      </div>
    `;

    container.querySelectorAll('[data-meal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.pop();
        chosenMeal = BREAKFAST_OPTIONS.find((o) => o.id === btn.dataset.meal);
        renderMenuPhase();
      });
    });

    container.querySelectorAll('[data-milk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfx.pop();
        chosenMilk = MILK_OPTIONS.find((m) => m.id === btn.dataset.milk);
        renderMenuPhase();
      });
    });

    container.querySelector('#btn-serve-start').addEventListener('click', () => {
      if (!chosenMeal) return;
      state.breakfastChoice = chosenMeal;
      state.milkChoice = chosenMilk;

      // Apply immediate meal & milk judgment (classic 'Her' beat!)
      api.addPoints(chosenMeal.momPoints, d(chosenMeal.ledgerLabel));
      api.addSugar(chosenMeal.sugar);
      api.addSanity(chosenMeal.sanity);

      if (chosenMeal.id === 'sugar') {
        sfx.sugarRush();
        addSticker('sugar_goblin');
        api.narrate(d(chosenMeal.narrator), 'bad');
      } else if (chosenMeal.id === 'chia') {
        sfx.momPointsUp();
        addSticker('chia_saint');
        api.narrate(d(chosenMeal.narrator), 'good');
      } else {
        sfx.pop();
        api.narrate(d(chosenMeal.narrator), 'neutral');
      }

      // Apply milk delta slightly delayed for hilarious double-tap feedback
      const tMilk = setTimeout(() => {
        api.addPoints(chosenMilk.momPoints, d(chosenMilk.ledgerLabel));
        api.addSugar(chosenMilk.sugar);
        api.addSanity(chosenMilk.sanity);
      }, 650);
      cleanups.push(() => clearTimeout(tMilk));

      startBreakfastRush(chosenMeal);
    });
  }

  function startBreakfastRush(meal) {
    api.setClock('7:51 AM');
    const DURATION = 20; // snappy 20-second feeding rush
    let timeLeft = DURATION;
    let finished = false;
    let spillActive = false;
    let spillTriggered = false;
    let coffeeAvailable = false;
    let coffeeTriggered = false;

    const isSugar = meal.id === 'sugar';
    const isChia = meal.id === 'chia';

    const kids = {
      leo: { name: 'Leo (7)', fullness: 0, craving: pickCraving(), mood: isChia ? 'picky' : 'hungry' },
      maya: { name: 'Maya (4)', fullness: 0, craving: pickCraving(), mood: isChia ? 'picky' : 'hungry' },
    };

    function pickCraving() {
      // Weight spoon/milk higher so it feels natural
      const pool = isChia
        ? [KITCHEN_CRAVINGS[0], KITCHEN_CRAVINGS[0], KITCHEN_CRAVINGS[3], KITCHEN_CRAVINGS[1]]
        : meal.id === 'toast'
          ? [KITCHEN_CRAVINGS[0], KITCHEN_CRAVINGS[2], KITCHEN_CRAVINGS[1], KITCHEN_CRAVINGS[2]]
          : KITCHEN_CRAVINGS;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function renderKitchen() {
      const bothFull = kids.leo.fullness >= 100 && kids.maya.fullness >= 100;
      const neededIds = new Set();
      if (kids.leo.fullness < 100) neededIds.add(kids.leo.craving.id);
      if (kids.maya.fullness < 100) neededIds.add(kids.maya.craving.id);

      container.innerHTML = `
        <div class="scene-pad">
          <div class="act-timer-wrap">
            <span style="font-weight:900;font-size:0.8rem;">🥣 BREAKFAST RUSH</span>
            <div class="act-timer-track">
              <div id="bf-timer-bar" class="act-timer-fill ${timeLeft <= 5 ? 'urgent' : ''}" style="width:${(timeLeft / DURATION) * 100}%"></div>
            </div>
            <span id="bf-timer-num" class="act-timer-num">${Math.ceil(timeLeft)}s</span>
          </div>

          <div class="kitchen-stage">
            <div class="kids-table">
              ${['leo', 'maya']
                .map((key) => {
                  const k = kids[key];
                  const done = k.fullness >= 100;
                  const mood = done ? (isSugar ? 'hyper' : 'happy') : k.mood;
                  const hyperClass = (done && isSugar) || state.sugar >= 65 ? 'hyper-shake' : '';
                  return `
                  <div class="kid-seat ${done ? '' : 'hungry-pulse'} ${hyperClass}" data-kid-card="${key}">
                    <div class="kid-craving ${done ? 'done' : ''}">
                      ${done ? (isSugar ? '⚡ SUGAR ZOOM!!' : '😋 ALL FULL!') : `${k.craving.emoji} ${k.craving.kidLine}`}
                    </div>
                    <div class="kid-avatar">${kidSVG(key, mood, 92)}</div>
                    <div class="kid-name-plate">${k.name}</div>
                    <div class="kid-fullness">
                      <div class="kid-fullness-fill" style="width:${Math.min(100, k.fullness)}%"></div>
                    </div>
                  </div>
                `;
                })
                .join('')}
            </div>

            ${
              spillActive
                ? `<button id="btn-spill" class="spill-banner" type="button">
                    <span>💦 MILK SPILL ON THE RUG!</span>
                    <span class="btn btn-sm btn-primary" style="pointer-events:none;">WIPE FAST!</span>
                  </button>`
                : ''
            }

            ${
              coffeeAvailable && !spillActive
                ? `<button id="btn-coffee" class="spill-banner" style="background:var(--sage-soft);border-color:var(--sage);" type="button">
                    <span>☕ YOUR COFFEE IS STILL WARM!!</span>
                    <span class="btn btn-sm btn-sage" style="pointer-events:none;">SIP (+12 Sanity)</span>
                  </button>`
                : ''
            }

            <div class="counter-tray">
              <div class="tray-label">Tap matching action to feed both kids!</div>
              <div class="action-grid-4">
                ${KITCHEN_CRAVINGS.map(
                  (c) => `
                  <button class="serve-btn ${neededIds.has(c.id) ? 'highlight' : ''}" data-action="${c.id}" type="button" ${bothFull ? 'disabled' : ''}>
                    <span style="font-size:1.2rem;">${c.emoji}</span>
                    <span>${c.label}</span>
                  </button>
                `
                ).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      const spillBtn = container.querySelector('#btn-spill');
      if (spillBtn) {
        spillBtn.addEventListener('click', () => {
          spillActive = false;
          sfx.zipPack();
          api.addPoints(+15, null, '+15 Quick Wipe!');
          api.narrate('Ninja kitchen-roll reflexes! Crisis averted!', 'good');
          renderKitchen();
        });
      }

      const coffeeBtn = container.querySelector('#btn-coffee');
      if (coffeeBtn) {
        coffeeBtn.addEventListener('click', () => {
          coffeeAvailable = false;
          state.coffeeSips += 1;
          sfx.coffeeSip();
          api.addSanity(+12);
          api.floatPop('☕ +12 Sanity!', 'good', 50, 56);
          api.narrate('Oh sweet nectar. You actually drank warm coffee!', 'good');
          renderKitchen();
        });
      }

      container.querySelectorAll('[data-kid-card]').forEach((card) => {
        card.addEventListener('click', () => {
          const k = kids[card.dataset.kidCard];
          if (!k || k.fullness >= 100) return;
          sfx.pop();
          api.floatPop(`👇 Tap ${k.craving.emoji} ${k.craving.label} below!`, 'info', 50, 56);
        });
      });

      container.querySelectorAll('[data-action]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (finished) return;
          const actionId = btn.dataset.action;
          let matched = false;
          const gain = Math.round(25 * meal.feedSpeed);

          ['leo', 'maya'].forEach((key) => {
            const k = kids[key];
            if (k.fullness < 100 && k.craving.id === actionId) {
              matched = true;
              k.fullness = Math.min(100, k.fullness + gain);
              k.mood = k.fullness >= 100 ? (isSugar ? 'hyper' : 'happy') : 'happy';
              k.craving = pickCraving();
            }
          });

          if (matched) {
            sfx.pop();
            api.floatPop(isSugar ? '⚡ CHOMP!' : '🥣 +10', 'good', 48 + Math.random() * 14, 34);
            api.addPoints(+10, null);
            if (isSugar) api.addSugar(+3);
            if (kids.leo.fullness >= 100 && kids.maya.fullness >= 100) {
              finishBreakfast(true);
              return;
            }
          } else {
            sfx.momPointsDown();
            api.addSanity(-4);
            api.floatPop('“NOT THAT ONE!!”', 'bad', 50, 34);
            api.narrate('Maya yells: “I SAID NO CRUSTS, NOT MORE MILK!” (-4 Sanity)', 'bad');
          }
          renderKitchen();
        });
      });
    }

    function finishBreakfast(completedAll) {
      if (finished) return;
      finished = true;
      cleanups.forEach((fn) => fn());
      cleanups = [];

      if (completedAll) {
        const bonus = Math.round(timeLeft * 3);
        api.addPoints(bonus, `Both kids actually ate breakfast!`, `+${bonus} Fed!`);
        sfx.momPointsUp();
      } else {
        api.addPoints(-15, 'Left half a bowl of breakfast behind', '-15 Unfinished!');
        api.addSanity(-6);
        sfx.momPointsDown();
      }

      const nextQuip =
        state.sugar >= 65
          ? d('UH-OH! The sugar has hit their bloodstreams! They are vibrating like tiny caffeinated squirrels—good luck packing their bags!')
          : d('Breakfast survived! Now get 6 school essentials into the backpacks before 8:14 AM!');

      setTimeout(() => {
        api.transitionTo('backpack', {
          time: '8:00 AM',
          act: 'ACT II • THE HALLWAY',
          title: 'Operation Backpack & Shoes',
          art: `<div style="display:flex;gap:8px;justify-content:center;">${kidSVG('leo', state.sugar >= 60 ? 'hyper' : 'happy', 78)}${kidSVG('maya', state.sugar >= 60 ? 'hyper' : 'goblin', 78)}</div>`,
          quip: nextQuip,
        });
      }, 450);
    }

    renderKitchen();

    // Countdown + surprise spill / coffee beat
    const tick = setInterval(() => {
      if (finished) return;
      timeLeft = Math.max(0, timeLeft - 0.2);
      const bar = container.querySelector('#bf-timer-bar');
      const num = container.querySelector('#bf-timer-num');
      if (bar) {
        bar.style.width = `${(timeLeft / DURATION) * 100}%`;
        bar.classList.toggle('urgent', timeLeft <= 5);
      }
      if (num) num.textContent = `${Math.ceil(timeLeft)}s`;

      // Trigger one spill at ~13s left
      if (timeLeft <= 13 && !spillTriggered) {
        spillTriggered = true;
        spillActive = true;
        sfx.boing();
        api.narrate('SPILLED MILK ALERT! Wipe it before it hits the Montessori rug!', 'bad');
        renderKitchen();
      }
      // Trigger warm coffee chance at ~7s left
      if (timeLeft <= 7 && !coffeeTriggered) {
        coffeeTriggered = true;
        coffeeAvailable = true;
        renderKitchen();
      }

      if (timeLeft <= 0) {
        finishBreakfast(false);
      }
    }, 200);

    cleanups.push(() => clearInterval(tick));
  }

  renderMenuPhase();

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
