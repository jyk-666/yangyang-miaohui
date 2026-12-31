/* 羊羊庙会 · 迎财神 —— 总控：美术注入、场景切换、对话、上香流程、结局 */
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const stage = $('stage');
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  const sceneGate = $('scene-gate');
  const sceneHall = $('scene-hall');
  const ovCatch = $('overlay-catch');
  const ovIncense = $('overlay-incense');
  const ovMerge = $('overlay-merge');
  const ovWish = $('overlay-wish');
  const ovEnding = $('overlay-ending');

  const app = {
    hallEntered: false,
    dialogueStarted: false,
    dialogueDone: false,
    incenseDone: false,
    wishShown: false,
    endingShown: false
  };

  /* ============================================================
   * 1. 注入 SVG 美术
   * ============================================================ */
  function injectArt() {
    $('roof-slot').innerHTML = Sprites.roofSVG();
    $('leaf-l').innerHTML = Sprites.doorLeaf(false);
    $('leaf-r').innerHTML = Sprites.doorLeaf(true);
    $('lantern-l').innerHTML = Sprites.lanternSVG('福');
    $('lantern-r').innerHTML = Sprites.lanternSVG('财');
    document.querySelectorAll('.hall-lantern.hl-l').forEach(el => { el.innerHTML = Sprites.lanternSVG('福'); });
    document.querySelectorAll('.hall-lantern.hl-r').forEach(el => { el.innerHTML = Sprites.lanternSVG('财'); });
    $('lion-l-art').innerHTML = Sprites.sheepLion('ball');
    $('lion-r-art').innerHTML = Sprites.sheepLion('ingot');

    $('hall-god').innerHTML = Sprites.godSVG();
    $('hall-table').innerHTML = Sprites.tableSVG();

    $('inc-god').innerHTML = Sprites.godSVG();
    $('pov-ding-slot').innerHTML = Sprites.povDingSVG();
    // 把“香头定位点”移进大鼎容器
    $('pov-ding-slot').appendChild($('inc-target'));
    $('lighter-body').innerHTML = Sprites.lighterSVG();

    $('wish-mascot').innerHTML = Sprites.sheepGodSVG();

    $('ending-cast').innerHTML =
      `<div class="ec-sl l">${Sprites.sheepLion('ball')}</div>` +
      `<div class="ec-god">${Sprites.godSVG()}</div>` +
      `<div class="ec-sg">${Sprites.sheepGodSVG()}</div>` +
      `<div class="ec-sl r">${Sprites.sheepLion('ingot')}</div>`;
  }

  /* ============================================================
   * 2. 舞台尺寸变量（热区定位用）
   * ============================================================ */
  function syncStageVars() {
    stage.style.setProperty('--sw', stage.clientWidth + 'px');
  }

  /* ============================================================
   * 3. 声音
   * ============================================================ */
  const btnSound = $('btn-sound');
  let soundUnlocked = false;
  function unlockSound() {
    if (soundUnlocked) return;
    soundUnlocked = true;
    Sound.unlock();
  }
  function initSound() {
    btnSound.classList.toggle('muted', !Sound.isEnabled());
    window.addEventListener('pointerdown', unlockSound, { capture: true, passive: true });
    window.addEventListener('keydown', unlockSound, { capture: true });
    btnSound.addEventListener('click', e => {
      e.stopPropagation();
      unlockSound();
      const on = Sound.toggle();
      btnSound.classList.toggle('muted', !on);
      if (on) Sound.sfx.click();
    });
  }

  /* ============================================================
   * 4. 庙门 + 羊羊石狮
   * ============================================================ */
  let gateOpening = false;

  function lionTalk(lion) {
    lion.classList.remove('talk');
    void lion.offsetWidth;
    lion.classList.add('talk');
    clearTimeout(lion._t);
    lion._t = setTimeout(() => lion.classList.remove('talk'), 1020);
  }

  function initGate() {
    ['lion-l', 'lion-r'].forEach(id => {
      const el = $(id);
      el.addEventListener('click', e => {
        e.stopPropagation();
        Sound.sfx.sheep();
        lionTalk(el);
      });
    });

    // 开场：两只羊羊石狮先后打招呼
    setTimeout(() => lionTalk($('lion-l')), 500);
    setTimeout(() => { lionTalk($('lion-r')); Sound.sfx.sheep(); }, 1050);
    setTimeout(() => lionTalk($('lion-l')), 3200);

    const doorway = $('doorway');
    doorway.addEventListener('click', () => {
      if (gateOpening) return;
      gateOpening = true;
      Sound.sfx.door();
      doorway.classList.add('open');
      $('gate-hint').classList.add('hide');
      const w = stage.clientWidth, h = stage.clientHeight;
      if (window.FX) {
        FX.burst(w / 2, h * 0.52, { count: 26, power: 300, life: 1.3 });
      }
      setTimeout(enterHall, 1020);
    });
  }

  function enterHall() {
    if (app.hallEntered) return;
    app.hallEntered = true;
    sceneHall.classList.add('active');
    setTimeout(() => sceneGate.classList.remove('active'), 650);
    startIntroDialogue();
  }

  /* ============================================================
   * 5. 财神爷对话（打字机）
   * ============================================================ */
  const bubble = $('god-bubble');
  const btext = $('bubble-text');
  const toastEl = $('hall-toast');
  let toastTimer = 0;

  function showToast(msg, ms) {
    toastEl.textContent = msg;
    toastEl.classList.remove('show');
    void toastEl.offsetWidth;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms || 2200);
  }

  function typeLine(text, cps) {
    return new Promise(resolve => {
      cps = cps || 27;
      const per = 1000 / cps;
      btext.textContent = '';
      btext.classList.add('typing');
      let i = 0;
      const step = () => {
        i++;
        btext.textContent = text.slice(0, i);
        if (i % 2 === 0 && i < text.length) Sound.sfx.tick();
        if (i < text.length) {
          setTimeout(step, per);
        } else {
          btext.classList.remove('typing');
          resolve();
        }
      };
      step();
    });
  }

  async function startIntroDialogue() {
    if (app.dialogueStarted) return;
    app.dialogueStarted = true;
    await sleep(680);
    if (app.hallEntered === false) return;

    bubble.classList.add('show');
    await typeLine('新年迎财运，新年涨牌运！', 25);
    await sleep(2400);
    bubble.classList.remove('show');      // 前面的话消失
    await sleep(700);

    bubble.classList.add('show');
    await typeLine('今年老儿我亲自帮你看着钱口袋，财源广进，保障生活幸福健康，家庭和睦，工作顺遂。', 27);
    await sleep(380);
    app.dialogueDone = true;
    enableHotspots();
  }

  function enableHotspots() {
    $('hs-ding').classList.add('on', 'ready');
    $('hs-food').classList.add('on');
    Sound.sfx.pop();
  }

  /* ============================================================
   * 6. 庙内热区：鼎（元宝接接乐） / 食物（羊羊得亿）
   * ============================================================ */
  function initHall() {
    $('hs-ding').addEventListener('click', () => {
      if (!app.dialogueDone) return;
      bubble.classList.remove('show');
      Sound.sfx.click();
      CatchGame.open(() => {
        if (!app.incenseDone) {
          openIncense();
        } else {
          showToast('香火正旺，供品随心挑～');
        }
      });
    });

    $('hs-food').addEventListener('click', () => {
      if (!app.dialogueDone) return;
      if (!app.incenseDone) {
        Sound.sfx.toast();
        showToast('先给老儿上柱香，供品更灵验～');
        const ding = $('hs-ding');
        ding.classList.remove('ready');
        void ding.offsetWidth;
        ding.classList.add('ready');
        return;
      }
      bubble.classList.remove('show');
      Sound.sfx.click();
      MergeGame.open({ onFinish: openWish });
    });
  }

  /* ============================================================
   * 7. 上香（第一人称）：打火机点香 → 拜一拜 → 财神赐福
   * ============================================================ */
  const incStage = $('incense-stage');
  const incView = $('inc-view');
  const lighter = $('lighter');
  const incTarget = $('inc-target');
  const incHint = $('incense-hint');
  const btnBow = $('btn-bow');
  const btnBack = $('btn-back-hall');
  const blessL1 = $('bless-l1');
  const blessL2 = $('bless-l2');

  const HOLD_MS = 920;
  let incState = 'aim';          // aim | holding | lit | bowing | blessed
  let holdStart = 0, holdRaf = 0, holdActive = false;
  let bowTimers = [];
  let incOpen = false;

  function openIncense() {
    // 重置
    incState = 'aim';
    holdActive = false;
    bowTimers.forEach(clearTimeout); bowTimers = [];
    if (holdRaf) cancelAnimationFrame(holdRaf);
    const pov = $('pov-ding');
    if (pov) pov.classList.remove('lit');
    lighter.classList.remove('holding', 'done');
    lighter.style.setProperty('--lx', '0px');
    lighter.style.setProperty('--ly', '0px');
    lighter.style.setProperty('--p', '0');
    incView.classList.remove('bowing');
    incStage.classList.remove('blessing');
    btnBow.classList.remove('on', 'off');
    btnBack.classList.remove('on');
    blessL1.innerHTML = ''; blessL2.innerHTML = '';
    incHint.textContent = '按住打火机 · 点燃供香';
    incHint.classList.remove('hide', 'warn');
    ovIncense.classList.add('on');
    incOpen = true;
  }

  function closeIncense() {
    ovIncense.classList.remove('on');
    incOpen = false;
  }

  function lighterToTarget() {
    const lr = lighter.getBoundingClientRect();
    const tr = incTarget.getBoundingClientRect();
    const tx = tr.left + tr.width / 2;
    const ty = tr.top + tr.height / 2;
    // 让打火机火苗中心（约在元素顶部偏上）对准香头
    const fx = lr.left + lr.width / 2;
    const fy = lr.top + 4;
    return { dx: tx - fx, dy: ty + 14 - fy, tx, ty };
  }

  function startHold(e) {
    if (!incOpen || incState !== 'aim') return;
    incState = 'holding';
    holdActive = true;
    holdStart = performance.now();
    const pos = lighterToTarget();
    lighter.style.setProperty('--lx', pos.dx.toFixed(1) + 'px');
    lighter.style.setProperty('--ly', pos.dy.toFixed(1) + 'px');
    lighter.classList.add('holding');
    incHint.textContent = '别松手，火苗正在点燃供香…';
    incHint.classList.remove('hide', 'warn');
    Sound.sfx.spark();
    const loop = now => {
      if (!holdActive) return;
      const p = Math.min(1, (now - holdStart) / HOLD_MS);
      lighter.style.setProperty('--p', p.toFixed(3));
      if (p >= 1) { completeIgnite(pos); return; }
      holdRaf = requestAnimationFrame(loop);
    };
    holdRaf = requestAnimationFrame(loop);
  }

  function cancelHold() {
    if (!holdActive) return;
    holdActive = false;
    if (holdRaf) cancelAnimationFrame(holdRaf);
    holdRaf = 0;
    if (incState === 'holding') incState = 'aim';
    lighter.classList.remove('holding');
    lighter.style.setProperty('--p', '0');
    lighter.style.setProperty('--lx', '0px');
    lighter.style.setProperty('--ly', '0px');
    incHint.textContent = '按住别松手，把香点着～';
    incHint.classList.remove('hide');
    incHint.classList.remove('warn');
    void incHint.offsetWidth;
    incHint.classList.add('warn');
    Sound.sfx.toast();
  }

  function completeIgnite(pos) {
    holdActive = false;
    if (holdRaf) cancelAnimationFrame(holdRaf);
    holdRaf = 0;
    incState = 'lit';
    lighter.classList.remove('holding');
    lighter.classList.add('done');
    lighter.style.setProperty('--p', '1');
    const pov = $('pov-ding');
    if (pov) pov.classList.add('lit');
    Sound.sfx.ignite();
    if (window.FX) {
      FX.burst(pos.tx, pos.ty, { count: 16, power: 210, life: 1.1, colors: ['#ffe08a', '#fff3d6', '#ffb347'] });
    }
    incHint.textContent = '供香已燃 · 点击「拜一拜」';
    incHint.classList.remove('warn', 'hide');
    btnBow.classList.add('on');
  }

  function startBow() {
    if (incState !== 'lit') return;
    incState = 'bowing';
    Sound.sfx.click();
    btnBow.classList.add('off');
    incHint.classList.add('hide');
    incView.classList.remove('bowing');
    void incView.offsetWidth;
    incView.classList.add('bowing');
    Sound.sfx.bow(0);
    bowTimers.push(setTimeout(() => Sound.sfx.bow(1), 880));
    bowTimers.push(setTimeout(() => beginBlessing(), 1980));
  }

  function beginBlessing() {
    if (incState !== 'bowing') return;
    incState = 'blessing';
    incStage.classList.add('blessing');
    const chunks = ['供香起，', '财运迎；', '健康到，', '漂亮染！'];
    const targets = [blessL1, blessL1, blessL2, blessL2];
    chunks.forEach((txt, i) => {
      bowTimers.push(setTimeout(() => {
        if (!incOpen) return;
        const sp = document.createElement('span');
        sp.className = 'chunk' + (i === chunks.length - 1 ? ' big' : '');
        sp.textContent = txt;
        targets[i].appendChild(sp);
        void sp.offsetWidth;
        sp.classList.add('show');
        Sound.sfx.chunk(i);
        if (window.FX) {
          const r = sp.getBoundingClientRect();
          const sr = stage.getBoundingClientRect();
          FX.burst(r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2, {
            count: 8, power: 170, life: 0.9, colors: ['#ffe08a', '#fff6d8', '#ffb347']
          });
        }
        if (i === chunks.length - 1) {
          bowTimers.push(setTimeout(() => {
            if (!incOpen) return;
            incState = 'blessed';
            btnBack.classList.add('on');
            Sound.sfx.pop();
          }, 950));
        }
      }, i * 640));
    });
  }

  function initIncense() {
    lighter.addEventListener('pointerdown', e => {
      e.preventDefault();
      unlockSound();
      try { lighter.setPointerCapture(e.pointerId); } catch (_) {}
      startHold(e);
    });
    const up = e => {
      try { lighter.releasePointerCapture(e.pointerId); } catch (_) {}
      if (incState === 'holding') cancelHold();
    };
    lighter.addEventListener('pointerup', up);
    lighter.addEventListener('pointercancel', up);

    btnBow.addEventListener('click', startBow);

    btnBack.addEventListener('click', () => {
      if (incState !== 'blessed') return;
      Sound.sfx.click();
      closeIncense();
      app.incenseDone = true;
      const ts = $('table-svg');
      if (ts) ts.classList.add('lit');
      $('hs-ding').classList.remove('ready');
      $('hs-food').classList.add('ready');
      setTimeout(() => showToast('香火已通，供品随心挑～'), 420);
    });

    // 键盘辅助：按住空格 / 回车 点香
    window.addEventListener('keydown', e => {
      if (!incOpen) return;
      if ((e.key === ' ' || e.key === 'Enter') && incState === 'aim' && !e.repeat) {
        e.preventDefault();
        startHold(e);
      }
    });
    window.addEventListener('keyup', e => {
      if (!incOpen) return;
      if ((e.key === ' ' || e.key === 'Enter') && incState === 'holding') {
        cancelHold();
      }
    });
  }

  /* ============================================================
   * 8. 愿望券 & 终幕
   * ============================================================ */
  function openWish(stats) {
    if (app.wishShown) return;
    app.wishShown = true;
    bubble.classList.remove('show');
    const serial = 'YY-' + Math.floor(100000 + Math.random() * 900000);
    $('wish-no').textContent = serial;
    $('wish-score').textContent = (stats && stats.score) || 0;
    ovWish.classList.add('on');
    Sound.sfx.gold();
    if (window.FX) {
      FX.rain(4200, { interval: 130, count: 3 });
      setTimeout(() => FX.burst(stage.clientWidth * 0.16, stage.clientHeight * 0.22, { count: 30, power: 340 }), 320);
      setTimeout(() => FX.burst(stage.clientWidth * 0.84, stage.clientHeight * 0.22, { count: 30, power: 340 }), 820);
      setTimeout(() => FX.burst(stage.clientWidth * 0.5, stage.clientHeight * 0.3, { count: 40, power: 380 }), 1400);
    }
    setTimeout(() => Sound.sfx.sheep(), 700);
  }

  function openEnding() {
    if (app.endingShown) return;
    app.endingShown = true;
    bubble.classList.remove('show');
    ovEnding.classList.add('on');
    Sound.sfx.win();
    const burstAt = (x, y, o) => { if (window.FX) FX.burst(x, y, o); };
    if (window.FX) {
      FX.rain(5200, { interval: 130, count: 3 });
      setTimeout(() => burstAt(stage.clientWidth * 0.25, stage.clientHeight * 0.3, { count: 34, power: 360 }), 350);
      setTimeout(() => burstAt(stage.clientWidth * 0.75, stage.clientHeight * 0.28, { count: 34, power: 360 }), 1100);
      setTimeout(() => burstAt(stage.clientWidth * 0.5, stage.clientHeight * 0.34, { count: 46, power: 420 }), 2000);
      setTimeout(() => FX.rain(2600, { interval: 160, count: 3 }), 3600);
    }
    setTimeout(() => Sound.sfx.sheep(), 900);
  }

  function initEnding() {
    $('btn-wish-next').addEventListener('click', () => {
      Sound.sfx.click();
      ovWish.classList.remove('on');
      openEnding();
    });
    $('btn-restart-all').addEventListener('click', () => {
      Sound.sfx.click();
      location.reload();
    });
  }

  /* ============================================================
   * 9. 启动
   * ============================================================ */
  function init() {
    injectArt();
    syncStageVars();
    window.addEventListener('resize', syncStageVars);
    initSound();
    initGate();
    initHall();
    initIncense();
    initEnding();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
