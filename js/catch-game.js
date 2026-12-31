/* 羊羊庙会 · 元宝接接乐（Canvas 接物小游戏） */
window.CatchGame = (function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const overlay = $('overlay-catch');
  const cv = $('catch-canvas');
  const ctx = cv.getContext('2d');

  const BEST_KEY = 'yy_catch_best';

  const KINDS = {
    ingot:   { key: 'ingotSmall', w: 58, r: 25, score: 10,  good: true,  sfx: 'coin',     weight: 0.44 },
    packet:  { key: 'redPacket',  w: 50, r: 23, score: 20,  good: true,  sfx: 'envelope', weight: 0.20 },
    brick:   { key: 'goldBrick',  w: 68, r: 30, score: 30,  good: true,  sfx: 'gold',     weight: 0.11 },
    cracker: { key: 'cracker',    w: 46, r: 21, score: -15, good: false, sfx: 'bomb',     weight: 0.15 },
    trap:    { key: 'trap',       w: 74, r: 32, score: -20, good: false, sfx: 'trap',     weight: 0.10 }
  };
  const KIND_LIST = Object.keys(KINDS);
  const RULES = [
    { k: 'ingot', label: '元宝 +10', neg: false },
    { k: 'packet', label: '红包 +20', neg: false },
    { k: 'brick', label: '金砖 +30', neg: false },
    { k: 'cracker', label: '爆竹 -15', neg: true },
    { k: 'trap', label: '破财 -20', neg: true }
  ];

  const IMG = {};
  let imgsReady = false;
  function ensureImgs() {
    if (imgsReady) return;
    ['ingotSmall', 'redPacket', 'goldBrick', 'cracker', 'trap', 'player'].forEach(k => {
      const im = new Image();
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(Sprites.sp[k]);
      IMG[k] = im;
    });
    imgsReady = true;
  }

  let W = 0, H = 0, S = 1, DPR = 1, bgGrad = null;

  let state = 'idle';            // idle | count | play | over
  let dur = 45, elapsed = 0, countT = 0, countPhase = -1;
  let score = 0, combo = 0, mult = 1, maxCombo = 0, caught = 0, best = 0, newBest = false;
  let items = [], floats = [], sparks = [];
  let spawnT = 0, lastGoodT = -10, lastTrapT = -10, lastHudScore = -1;
  let shake = 0, flash = 0;
  let px = 0, targetX = 0, prevPx = 0, velX = 0, pW = 0, pH = 0, playerTop = 0, catchY = 0, catchHalf = 0;
  let dragging = false, raf = 0, lastTs = 0, running = false;
  let onNextCb = null;
  let stars = [], motes = [];
  let playing = false;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- 尺寸 ---------- */
  function resizeCanvas() {
    const r = cv.getBoundingClientRect();
    if (!r.width || !r.height) return;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    S = clamp(W / 390, 0.78, 1.22);
    bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, '#1d0a26');
    bgGrad.addColorStop(0.42, '#44102e');
    bgGrad.addColorStop(0.78, '#781222');
    bgGrad.addColorStop(1, '#96191d');

    pW = 186 * S; pH = pW * 232 / 220;
    playerTop = H - pH - 6 * S;
    catchY = playerTop + pH * (158 / 232);
    catchHalf = pW * (86 / 220) * 0.92;
    px = clamp(px || W / 2, pW * 0.36, W - pW * 0.36);
    targetX = px;
    prevPx = px;

    stars = [];
    for (let i = 0; i < 28; i++) {
      stars.push({ x: rnd(0, W), y: rnd(0, H * 0.5), r: rnd(0.7, 1.9) * S, ph: rnd(0, 6.28), sp: rnd(1, 2.6) });
    }
    motes = [];
    for (let i = 0; i < 14; i++) {
      motes.push({ x: rnd(0, W), y: rnd(0, H), r: rnd(1.2, 2.6) * S, vy: rnd(8, 22), ph: rnd(0, 6.28) });
    }
  }

  /* ---------- 面板 / 规则渲染 ---------- */
  function renderRules() {
    const box = $('catch-rules');
    box.innerHTML = RULES.map(r => {
      const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(Sprites.sp[KINDS[r.k].key]);
      return `<div class="rule${r.neg ? ' neg' : ''}"><img src="${src}" alt=""><b>${r.label}</b></div>`;
    }).join('');
  }

  function updateDurUI() {
    document.querySelectorAll('#dur-pick button').forEach(b => {
      b.classList.toggle('on', Number(b.dataset.dur) === dur);
    });
  }

  function readBest() {
    const v = parseInt(localStorage.getItem(BEST_KEY) || '0', 10);
    return isNaN(v) ? 0 : v;
  }

  /* ---------- 流程 ---------- */
  function open(onNext) {
    ensureImgs();
    if (!overlay.dataset.init) initOnce();
    onNextCb = onNext || null;
    best = readBest();
    $('catch-best').textContent = best;
    state = 'idle';
    elapsed = 0;
    items = []; floats = []; sparks = [];
    shake = 0; flash = 0;
    overlay.classList.add('on');
    overlay.classList.remove('playing');
    $('catch-start').classList.add('on');
    $('catch-result').classList.remove('on');
    $('cr-newbest').classList.remove('on');
    resizeCanvas();
    px = targetX = W / 2;
    startLoop();
  }

  function close() {
    overlay.classList.remove('on', 'playing');
    state = 'idle';
    stopLoop();
  }

  function startLoop() {
    if (running) return;
    running = true;
    lastTs = 0;
    raf = requestAnimationFrame(tick);
  }
  function stopLoop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function startGame() {
    ensureImgs();
    resizeCanvas();
    dur = Number(dur) || 45;
    elapsed = 0; score = 0; combo = 0; mult = 1; maxCombo = 0; caught = 0;
    items = []; floats = []; sparks = [];
    spawnT = 0.35; lastGoodT = -10; lastTrapT = -10; lastHudScore = -1;
    shake = 0; flash = 0;
    px = targetX = W / 2; prevPx = px; velX = 0;
    state = 'count'; countT = 0; countPhase = -1;
    $('catch-start').classList.remove('on');
    $('catch-result').classList.remove('on');
    $('cr-newbest').classList.remove('on');
    overlay.classList.remove('playing');
    $('catch-time-fill').style.width = '100%';
    $('catch-score').textContent = '0';
    $('catch-combo').textContent = '连击 ×1';
    $('catch-combo').classList.remove('hot');
    $('catch-time-text').textContent = dur + 's';
    $('catch-time-text').classList.remove('urgent');
    Sound.sfx.click();
  }

  function endGame() {
    state = 'over';
    playing = false;
    overlay.classList.remove('playing');
    const n = score * 45 / dur;
    let rank, sub;
    if (n >= 850) { rank = '天选暴富命格'; sub = '财神爷看了都直呼内行，新年必定财源滚滚！'; }
    else if (n >= 500) { rank = '日进斗金'; sub = '盆满钵满！新年钱包鼓鼓、好运连连～'; }
    else if (n >= 240) { rank = '小有横财'; sub = '手气不错！再接再厉，把金砖都接回家～'; }
    else { rank = '财气初绽'; sub = '财神爷说：多练几局，明年一定发大财！'; }

    newBest = score > best && score > 0;
    if (newBest) { best = score; localStorage.setItem(BEST_KEY, String(best)); }

    $('cr-score').textContent = score;
    $('cr-rank').textContent = rank;
    $('cr-rank-sub').textContent = sub;
    $('cr-combo').textContent = maxCombo;
    $('cr-count').textContent = caught;
    $('cr-best').textContent = best;
    $('cr-newbest').classList.toggle('on', newBest);
    $('catch-result').classList.add('on');
    Sound.sfx.win();
    if (newBest && window.FX) {
      FX.rain(1800, { interval: 150, count: 3 });
    }
  }

  function backToStart() {
    state = 'idle';
    playing = false;
    elapsed = 0; items = []; floats = []; sparks = [];
    overlay.classList.remove('playing');
    $('catch-result').classList.remove('on');
    $('catch-start').classList.add('on');
    $('catch-best').textContent = readBest();
    $('cr-newbest').classList.remove('on');
  }

  /* ---------- 生成道具 ---------- */
  function pickKind() {
    let allowTrap = (elapsed - lastTrapT) > 1.5;
    for (let tries = 0; tries < 4; tries++) {
      let r = Math.random(), acc = 0;
      for (let i = 0; i < KIND_LIST.length; i++) {
        const k = KIND_LIST[i];
        acc += KINDS[k].weight;
        if (r <= acc) {
          if (k === 'trap' && !allowTrap) break; // 重摇
          return k;
        }
      }
    }
    return 'ingot';
  }

  function spawnItem() {
    const k = pickKind();
    const def = KINDS[k];
    const progress = dur ? clamp(elapsed / dur, 0, 1) : 0;
    const margin = 38 * S;
    const x = rnd(margin, W - margin);
    const fall = H * rnd(0.34, 0.46) * (1 + 0.3 * progress);
    items.push({
      kind: k, def,
      x, y: -60 * S,
      vy: fall,
      rot: rnd(-0.4, 0.4), vr: rnd(-1.6, 1.6),
      w: def.w * S,
      r: def.r * S,
      t: 0
    });
    if (k === 'trap') lastTrapT = elapsed;
  }

  function addFloat(x, y, text, color, big) {
    floats.push({ x, y, text, color, life: 0.95, max: 0.95, big: !!big });
  }

  function addSparks(x, y, color, n) {
    for (let i = 0; i < n; i++) {
      const a = rnd(0, Math.PI * 2), sp = rnd(60, 240) * S;
      sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60 * S, life: rnd(0.35, 0.7), max: 0.7, color, r: rnd(1.8, 4.2) * S });
    }
  }

  function catchItem(it) {
    const def = it.def;
    if (def.good) {
      combo++;
      if (combo > maxCombo) maxCombo = combo;
      mult = 1 + Math.min(2, Math.floor(combo / 3) * 0.5);
      lastGoodT = elapsed;
      caught++;
      const gained = Math.round(def.score * mult);
      score = clamp(score + gained, 0, 99999);
      addFloat(it.x, catchY - 16 * S, '+' + gained, '#ffe27a', gained >= 40);
      addSparks(it.x, catchY, '#ffe08a', 8);
      Sound.sfx[def.sfx]();
      if (combo >= 3 && combo % 3 === 0) Sound.sfx.combo(mult);
    } else {
      combo = 0; mult = 1;
      score = clamp(score + def.score, 0, 99999);
      addFloat(it.x, catchY - 16 * S, String(def.score), '#ff7a66', true);
      addSparks(it.x, catchY, def.kind === 'trap' ? '#c98bff' : '#ff8a5a', 12);
      shake = def.kind === 'trap' ? 13 : 9;
      flash = def.kind === 'trap' ? 0.32 : 0.22;
      Sound.sfx[def.sfx]();
    }
    updateHud(true);
  }

  /* ---------- HUD ---------- */
  function fmtMult(m) { return '×' + (Number.isInteger(m) ? m : m.toFixed(1)); }
  function updateHud(bump) {
    if (score !== lastHudScore) {
      lastHudScore = score;
      const el = $('catch-score');
      el.textContent = score;
      if (bump) {
        el.classList.add('bump');
        setTimeout(() => el.classList.remove('bump'), 110);
      }
    }
    const cb = $('catch-combo');
    cb.textContent = '连击 ' + fmtMult(mult);
    cb.classList.toggle('hot', mult > 1);
  }

  /* ---------- 更新 ---------- */
  function update(dt, now) {
    // 背景动画时间一直推进
    if (state === 'count') {
      countT += dt;
      const ph = Math.floor(countT / 0.62);
      if (ph !== countPhase) {
        countPhase = ph;
        if (ph <= 2) Sound.sfx.tick();
        else if (ph === 3) Sound.sfx.go();
      }
      if (countT >= 4 * 0.62) {
        state = 'play';
        playing = true;
        overlay.classList.add('playing');
        updateHud();
      }
      return;
    }
    if (state !== 'play') {
      // 结算/待机时让粒子与文字继续衰减
      decayFx(dt);
      return;
    }

    elapsed += dt;
    const remain = Math.max(0, dur - elapsed);
    $('catch-time-fill').style.width = (remain / dur * 100).toFixed(2) + '%';
    const secs = Math.ceil(remain);
    const tt = $('catch-time-text');
    if (tt.textContent !== secs + 's') tt.textContent = secs + 's';
    tt.classList.toggle('urgent', remain <= 5.2 && remain > 0);

    // 连击超时
    if (combo > 0 && elapsed - lastGoodT > 3.4) {
      combo = 0; mult = 1;
      updateHud();
    }

    // 生成
    const progress = clamp(elapsed / dur, 0, 1);
    spawnT -= dt;
    if (spawnT <= 0) {
      spawnItem();
      spawnT = Math.max(0.3, 0.68 - 0.28 * progress) * rnd(0.82, 1.18);
    }

    // 玩家移动
    const k = 1 - Math.exp(-dt * 17);
    px += (targetX - px) * k;
    px = clamp(px, pW * 0.36, W - pW * 0.36);
    velX = (px - prevPx) / Math.max(dt, 0.001);
    prevPx = px;

    // 道具
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.t += dt;
      it.vy += 26 * dt * S;
      it.y += it.vy * dt;
      it.rot += it.vr * dt;

      // 接住判定（碗口附近）
      if (it.y + it.r * 0.35 >= catchY && it.y - it.r * 0.35 <= catchY + 34 * S) {
        if (Math.abs(it.x - px) <= catchHalf + it.r * 0.3) {
          catchItem(it);
          items.splice(i, 1);
          continue;
        }
      }
      if (it.y - it.r > H + 30) items.splice(i, 1);
    }

    decayFx(dt);

    if (elapsed >= dur) {
      elapsed = dur;
      $('catch-time-fill').style.width = '0%';
      endGame();
    }
  }

  function decayFx(dt) {
    if (shake > 0) shake = Math.max(0, shake - 42 * dt);
    if (flash > 0) flash = Math.max(0, flash - 1.4 * dt);
    for (let i = floats.length - 1; i >= 0; i--) {
      const f = floats[i];
      f.life -= dt; f.y -= 62 * dt * S;
      if (f.life <= 0) floats.splice(i, 1);
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life -= dt; s.vy += 380 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      if (s.life <= 0) sparks.splice(i, 1);
    }
  }

  /* ---------- 绘制 ---------- */
  function drawBg(now) {
    const t = now / 1000;
    ctx.fillStyle = bgGrad;
    ctx.fillRect(-30, -30, W + 60, H + 60);

    // 星星
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      ctx.globalAlpha = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.sp + s.ph));
      ctx.fillStyle = '#fff1c8';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 月亮
    const mx = W * 0.74, my = H * 0.135, mr = 36 * S;
    const mg = ctx.createRadialGradient(mx, my, mr * 0.4, mx, my, mr * 3.4);
    mg.addColorStop(0, 'rgba(255,232,170,.5)');
    mg.addColorStop(0.4, 'rgba(255,210,130,.16)');
    mg.addColorStop(1, 'rgba(255,200,120,0)');
    ctx.fillStyle = mg;
    ctx.beginPath(); ctx.arc(mx, my, mr * 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(240,200,120,.45)';
    ctx.beginPath(); ctx.arc(mx - mr * 0.3, my - mr * 0.15, mr * 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(mx + mr * 0.25, my + mr * 0.3, mr * 0.26, 0, Math.PI * 2); ctx.fill();

    // 远处宫殿剪影
    const baseY = playerTop + pH * 0.22;
    const rg = ctx.createLinearGradient(0, baseY - 170 * S, 0, H);
    rg.addColorStop(0, '#5a0d1a');
    rg.addColorStop(0.55, '#3a0710');
    rg.addColorStop(1, '#23050a');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(-20, H + 30);
    ctx.lineTo(-20, baseY);
    ctx.lineTo(-20, baseY - 20 * S);
    ctx.lineTo(W * 0.14, baseY - 20 * S);
    ctx.lineTo(W * 0.14, baseY - 44 * S);
    ctx.lineTo(W * 0.32, baseY - 44 * S);
    ctx.lineTo(W * 0.36, baseY - 92 * S);
    ctx.lineTo(W * 0.46, baseY - 70 * S);
    ctx.lineTo(W * 0.5, baseY - 130 * S);
    ctx.lineTo(W * 0.54, baseY - 70 * S);
    ctx.lineTo(W * 0.64, baseY - 92 * S);
    ctx.lineTo(W * 0.68, baseY - 44 * S);
    ctx.lineTo(W * 0.86, baseY - 44 * S);
    ctx.lineTo(W * 0.86, baseY - 20 * S);
    ctx.lineTo(W + 20, baseY - 20 * S);
    ctx.lineTo(W + 20, H + 30);
    ctx.closePath();
    ctx.fill();
    // 屋脊金线
    ctx.strokeStyle = 'rgba(245,196,83,.5)';
    ctx.lineWidth = 2.5 * S;
    ctx.beginPath();
    ctx.moveTo(W * 0.32, baseY - 44 * S); ctx.lineTo(W * 0.36, baseY - 92 * S);
    ctx.lineTo(W * 0.46, baseY - 70 * S); ctx.lineTo(W * 0.5, baseY - 130 * S);
    ctx.lineTo(W * 0.54, baseY - 70 * S); ctx.lineTo(W * 0.64, baseY - 92 * S);
    ctx.lineTo(W * 0.68, baseY - 44 * S);
    ctx.stroke();

    // 屋檐下的小窗灯
    ctx.fillStyle = 'rgba(255,196,90,.75)';
    for (let i = 0; i < 5; i++) {
      const wx = W * (0.18 + i * 0.16), wy = baseY + 16 * S;
      ctx.fillRect(wx - 5 * S, wy - 8 * S, 10 * S, 15 * S);
    }

    // 两侧悬挂灯笼（挂在 HUD 下方，避免与得分/倒计时文字重叠）
    drawHangingLantern(W * 0.105, 0, 96 * S, t, 0);
    drawHangingLantern(W * 0.895, 0, 76 * S, t, 1.7);

    // 上升金尘
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      ctx.globalAlpha = 0.3 + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.6 + m.ph));
      ctx.fillStyle = '#ffe08a';
      ctx.beginPath();
      ctx.arc(m.x + Math.sin(t * 0.8 + m.ph) * 16 * S, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawHangingLantern(x, y, len, t, ph) {
    const sw = Math.sin(t * 1.3 + ph) * 0.1;
    const lx = x + Math.sin(t * 1.3 + ph) * 7 * S, ly = y + len;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(sw);
    ctx.strokeStyle = '#7c1016';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, len - 6 * S); ctx.stroke();
    // 灯身
    ctx.fillStyle = 'rgba(255,180,80,.28)';
    ctx.beginPath(); ctx.arc(0, len + 10 * S, 34 * S, 0, Math.PI * 2); ctx.fill();
    const lg = ctx.createLinearGradient(-16 * S, 0, 16 * S, 0);
    lg.addColorStop(0, '#a51419'); lg.addColorStop(0.5, '#f0432f'); lg.addColorStop(1, '#a51419');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.ellipse(0, len + 12 * S, 17 * S, 21 * S, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f5c453';
    ctx.fillRect(-9 * S, len - 9 * S, 18 * S, 5 * S);
    ctx.fillRect(-8 * S, len + 31 * S, 16 * S, 5 * S);
    ctx.strokeStyle = '#e8a52e';
    ctx.lineWidth = 2 * S;
    ctx.beginPath(); ctx.moveTo(0, len + 36 * S); ctx.lineTo(0, len + 52 * S); ctx.stroke();
    ctx.restore();
    void lx;
  }

  function drawItems(now) {
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const im = IMG[it.def.key];
      if (!im || !im.complete || !im.naturalWidth) continue;
      const w = it.w, h = w * im.naturalHeight / im.naturalWidth;
      // 危险物警示光晕
      if (!it.def.good && it.y > 0) {
        const pulse = 0.5 + 0.5 * Math.sin(now / 130 + i);
        ctx.globalAlpha = 0.28 + 0.25 * pulse;
        ctx.fillStyle = it.kind === 'trap' ? '#b45cff' : '#ff5a3c';
        ctx.beginPath();
        ctx.arc(it.x, it.y, it.r * (1.28 + 0.12 * pulse), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.save();
      ctx.translate(it.x, it.y);
      ctx.rotate(it.rot);
      ctx.drawImage(im, -w / 2, -h / 2, w, h);
      ctx.restore();
    }
  }

  function drawPlayer() {
    const im = IMG.player;
    if (!im || !im.complete || !im.naturalWidth) return;
    // 地面光圈
    ctx.save();
    ctx.globalAlpha = 0.42;
    const sg = ctx.createRadialGradient(px, playerTop + pH * 0.96, 6, px, playerTop + pH * 0.96, pW * 0.58);
    sg.addColorStop(0, 'rgba(255,214,120,.85)');
    sg.addColorStop(0.55, 'rgba(255,170,70,.3)');
    sg.addColorStop(1, 'rgba(255,170,70,0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.ellipse(px, playerTop + pH * 0.97, pW * 0.58, 16 * S, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 碗口接取范围提示（淡淡的金边）
    ctx.save();
    ctx.strokeStyle = 'rgba(255,224,138,.35)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5 * S, 5 * S]);
    ctx.beginPath();
    ctx.moveTo(px - catchHalf, catchY);
    ctx.lineTo(px + catchHalf, catchY);
    ctx.stroke();
    ctx.restore();

    const tilt = clamp(velX * 0.00042, -0.16, 0.16);
    ctx.save();
    ctx.translate(px, playerTop + pH);
    ctx.rotate(tilt);
    // 走路小颠簸
    const bob = Math.sin(performance.now() / 110) * Math.min(1, Math.abs(velX) / 700) * 4 * S;
    ctx.drawImage(im, -pW / 2, -pH + bob, pW, pH);
    ctx.restore();
  }

  function drawFx() {
    // 火花
    for (let i = 0; i < sparks.length; i++) {
      const s = sparks[i];
      ctx.globalAlpha = clamp(s.life / s.max, 0, 1);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * (0.4 + 0.6 * s.life / s.max), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // 飘字
    for (let i = 0; i < floats.length; i++) {
      const f = floats[i];
      const a = clamp(f.life / f.max, 0, 1);
      const sc = 1 + (1 - a) * 0.25;
      ctx.save();
      ctx.globalAlpha = Math.min(1, a * 1.6);
      ctx.translate(f.x, f.y);
      ctx.scale(sc, sc);
      ctx.font = `900 ${(f.big ? 30 : 23) * S}px "PingFang SC","Microsoft YaHei",sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 5 * S; ctx.strokeStyle = 'rgba(60,8,12,.9)';
      ctx.strokeText(f.text, 0, 0);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, 0, 0);
      ctx.restore();
    }
  }

  function drawCountdown() {
    const seq = ['3', '2', '1', '开始！'];
    const ph = clamp(Math.floor(countT / 0.62), 0, 3);
    const local = (countT - ph * 0.62) / 0.62;
    const label = seq[ph];
    const pop = 1 + 0.35 * Math.max(0, 1 - local * 4);
    ctx.save();
    ctx.fillStyle = 'rgba(12,3,8,.42)';
    ctx.fillRect(-20, -20, W + 40, H + 40);
    ctx.translate(W / 2, H * 0.44);
    ctx.scale(pop, pop);
    ctx.globalAlpha = clamp(1.2 - local * 0.6, 0, 1);
    ctx.font = `900 ${(ph === 3 ? 56 : 104) * S}px "STKaiti","KaiTi","Microsoft YaHei",serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 10 * S; ctx.strokeStyle = '#7c1016';
    ctx.strokeText(label, 0, 0);
    const g = ctx.createLinearGradient(0, -40 * S, 0, 40 * S);
    g.addColorStop(0, '#fff6c8'); g.addColorStop(0.5, '#ffd75e'); g.addColorStop(1, '#f09a22');
    ctx.fillStyle = g;
    ctx.fillText(label, 0, 0);
    ctx.restore();
  }

  function draw(now) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (shake > 0.2) {
      ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }
    drawBg(now);
    drawItems(now);
    if (state === 'play' || state === 'count' || state === 'over') drawPlayer();
    drawFx();
    ctx.restore();

    if (flash > 0.01) {
      ctx.fillStyle = `rgba(255,52,40,${flash})`;
      ctx.fillRect(0, 0, W, H);
    }
    if (state === 'count') drawCountdown();
  }

  function tick(now) {
    if (!running) return;
    if (!lastTs) lastTs = now;
    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    if (W > 0) {
      update(dt, now);
      draw(now);
    }
    raf = requestAnimationFrame(tick);
  }

  /* ---------- 输入 ---------- */
  function bindInput() {
    const setFromEvent = e => {
      const r = cv.getBoundingClientRect();
      targetX = clamp(e.clientX - r.left, pW * 0.36, W - pW * 0.36);
    };
    cv.addEventListener('pointerdown', e => {
      if (state !== 'play') return;
      e.preventDefault();
      dragging = true;
      try { cv.setPointerCapture(e.pointerId); } catch (err) {}
      setFromEvent(e);
    });
    cv.addEventListener('pointermove', e => {
      if (!dragging || state !== 'play') return;
      e.preventDefault();
      setFromEvent(e);
    });
    const end = e => {
      dragging = false;
      try { cv.releasePointerCapture(e.pointerId); } catch (err) {}
    };
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);

    window.addEventListener('keydown', e => {
      if (!overlay.classList.contains('on') || state !== 'play') return;
      const step = 46 * S;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { targetX = clamp(targetX - step, pW * 0.36, W - pW * 0.36); e.preventDefault(); }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { targetX = clamp(targetX + step, pW * 0.36, W - pW * 0.36); e.preventDefault(); }
    });
    window.addEventListener('resize', () => {
      if (overlay.classList.contains('on')) resizeCanvas();
    });
  }

  function initOnce() {
    overlay.dataset.init = '1';
    renderRules();
    updateDurUI();
    bindInput();

    $('dur-pick').addEventListener('click', e => {
      const b = e.target.closest('button[data-dur]');
      if (!b) return;
      dur = Number(b.dataset.dur);
      updateDurUI();
      Sound.sfx.click();
    });
    $('btn-catch-start').addEventListener('click', () => startGame());
    $('btn-catch-again').addEventListener('click', () => startGame());
    $('btn-catch-next').addEventListener('click', () => {
      Sound.sfx.click();
      const cb = onNextCb;
      close();
      if (cb) cb();
    });
  }

  return { open, close, startGame };
})();
