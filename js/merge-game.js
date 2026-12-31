/* 羊羊庙会 · 羊羊得亿（合成元宝：小元宝 → 大元宝 → 聚宝盆 → 羊羊财神） */
window.MergeGame = (function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const overlay = $('overlay-merge');
  const cv = $('merge-canvas');
  const ctx = cv.getContext('2d');

  // 等级：0 小元宝 / 1 大元宝 / 2 聚宝盆 / 3 羊羊财神
  const LV = [
    { key: 'mIngot0',   r: 21,   drawW: 57,  name: '小元宝' },
    { key: 'mIngot1',   r: 29.5, drawW: 80,  name: '大元宝' },
    { key: 'mBasin',    r: 41,   drawW: 110, name: '聚宝盆' },
    { key: 'mSheepGod', r: 56,   drawW: 152, name: '羊羊财神' }
  ];
  const MERGE_GAIN = [0, 12, 36, 110, 360];
  const SPAWN_WEIGHTS = [0.58, 0.33, 0.09];
  const G = 2300;

  const IMG = {};
  let imgsReady = false;
  function ensureImgs() {
    if (imgsReady) return;
    LV.forEach(d => {
      const im = new Image();
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(Sprites.sp[d.key]);
      IMG[d.key] = im;
    });
    imgsReady = true;
  }

  let W = 0, H = 0, S = 1, DPR = 1;
  let x0 = 0, x1 = 0, jarTop = 0, mouthY = 0, overflowY = 0, floorY = 0;

  let state = 'idle';        // play | win | fail
  let bodies = [], texts = [], rings = [];
  let score = 0, drops = 0, gods = 0;
  let nextLvl = 0, dropX = 0, dropCd = 0, godT = 0, warned = false, maxOverT = 0;
  let raf = 0, lastTs = 0, running = false, tAcc = 0;
  let onFinishCb = null;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const nowSec = () => performance.now() / 1000;

  /* ---------- 尺寸 ---------- */
  function resizeCanvas() {
    const r = cv.getBoundingClientRect();
    if (!r.width || !r.height) return;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    S = clamp(W / 390, 0.8, 1.16);
    const topH = $('merge-top').offsetHeight || 112;
    x0 = 10 * S + 4;
    x1 = W - 10 * S - 4;
    jarTop = topH + 6;
    mouthY = topH + 52 * S;
    overflowY = mouthY + 36 * S;
    floorY = H - 12 * S;
    LV.forEach(d => { d.rs = d.r * S; d.dw = d.drawW * S; });
    if (!dropX) dropX = W / 2;
    dropX = clamp(dropX, x0 + 40 * S, x1 - 40 * S);
  }

  /* ---------- HUD ---------- */
  function updateHud() {
    $('merge-gods').textContent = '×' + gods;
    $('merge-score').textContent = score;
  }

  function renderChain() {
    const box = $('merge-chain');
    const keys = ['mIngot0', 'mIngot1', 'mBasin', 'mSheepGod'];
    box.innerHTML = keys.map((k, i) => {
      const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(Sprites.sp[k]);
      const arrow = i < keys.length - 1 ? '<i>›</i>' : '';
      return `<img src="${src}" alt="${LV[i].name}" class="${i === 3 ? 'lv3' : ''}">${arrow}`;
    }).join('');
  }

  /* ---------- 流程 ---------- */
  function open(opts) {
    ensureImgs();
    if (!overlay.dataset.init) initOnce();
    onFinishCb = (opts && opts.onFinish) || null;
    overlay.classList.add('on');
    $('merge-victory').classList.remove('on');
    $('merge-fail').classList.remove('on');
    requestAnimationFrame(() => {
      resizeCanvas();
      resetRound();
      startLoop();
    });
  }

  function close() {
    overlay.classList.remove('on');
    $('merge-victory').classList.remove('on');
    $('merge-fail').classList.remove('on');
    state = 'idle';
    stopLoop();
  }

  function resetRound() {
    bodies = []; texts = []; rings = [];
    score = 0; drops = 0; gods = 0;
    dropX = W / 2; dropCd = 0; godT = 0; warned = false; maxOverT = 0;
    nextLvl = pickNext();
    state = 'play';
    $('merge-victory').classList.remove('on');
    $('merge-fail').classList.remove('on');
    updateHud();
  }

  function pickNext() {
    let r = Math.random(), acc = 0;
    for (let i = 0; i < SPAWN_WEIGHTS.length; i++) {
      acc += SPAWN_WEIGHTS[i];
      if (r <= acc) return i;
    }
    return 0;
  }

  function makeBody(lvl, x, y) {
    const d = LV[lvl];
    const rs = d.r * S;
    return {
      l: lvl, x, y, vx: 0, vy: 0, r: rs,
      rot: rnd(-0.25, 0.25), vr: 0,
      age: 0, overT: 0, spawnT: 0, pop: 0, dead: false
    };
  }

  function drop() {
    if (state !== 'play' || dropCd > 0) return;
    const d = LV[nextLvl];
    const x = clamp(dropX, x0 + d.r * S + 1, x1 - d.r * S - 1);
    const b = makeBody(nextLvl, x, mouthY);
    b.vy = 240 * S;
    b.vr = rnd(-0.6, 0.6);
    bodies.push(b);
    drops++;
    dropCd = 0.42;
    nextLvl = pickNext();
    Sound.sfx.pop();
    updateHud();
  }

  function mergeBodies(a, b) {
    a.dead = true; b.dead = true;
    const nl = a.l + 1;
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const nb = makeBody(nl, mx, my);
    nb.vx = (a.vx + b.vx) * 0.5;
    nb.vy = Math.min((a.vy + b.vy) * 0.5 - 70 * S, -70 * S);
    nb.pop = 1;
    nb.spawnT = 0.22;
    nb.age = 0.2; // 新合成体立刻可继续参与合成
    bodies.push(nb);

    const gain = MERGE_GAIN[nl] || 0;
    score += gain;
    texts.push({ x: mx, y: my - 8 * S, text: '+' + gain, life: 0.9, max: 0.9, color: '#ffe27a', size: 19 * S });
    rings.push({ x: mx, y: my, r: Math.max(a.r, b.r) * 0.8, maxR: (LV[nl].r * S) * 2.05, life: 0.45, max: 0.45, color: '#ffe9a0' });
    if (nl >= 3) {
      gods++;
      godT = 0;
      state = 'win';
      nb.age = 0;
      texts.push({ x: mx, y: my - 54 * S, text: '羊羊得亿！', life: 1.5, max: 1.5, color: '#ffe08a', size: 30 * S, big: true });
      rings.push({ x: mx, y: my, r: 20 * S, maxR: 190 * S, life: 0.8, max: 0.8, color: '#ffd75e' });
      Sound.sfx.merge(3);
      Sound.sfx.sheep();
      if (window.FX) {
        FX.burst(mx, my, { count: 42, power: 430, life: 1.7 });
        FX.rain(1600, { interval: 130, count: 4 });
      }
    } else {
      Sound.sfx.merge(nl - 1);
    }
    updateHud();
  }

  function win() {
    $('mv-score').textContent = score;
    $('mv-drops').textContent = drops;
    $('merge-victory').classList.add('on');
    Sound.sfx.win();
    Sound.sfx.sheep();
    if (window.FX) {
      FX.rain(2400, { interval: 110, count: 4 });
      FX.burst(W / 2, H * 0.42, { count: 46, power: 460, life: 1.8 });
    }
  }

  function fail() {
    state = 'fail';
    $('mf-score').textContent = score;
    $('mf-drops').textContent = drops;
    $('merge-fail').classList.add('on');
    Sound.sfx.lose();
  }

  /* ---------- 物理 ---------- */
  function physics(dt) {
    const sub = 4, h = dt / sub;
    const g = G * S;
    for (let s = 0; s < sub; s++) {
      // 积分 + 边界
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (b.dead) continue;
        b.vy += g * h;
        b.x += b.vx * h;
        b.y += b.vy * h;
        b.rot += (b.vx / b.r) * 0.22 * h;
        if (b.x - b.r < x0) {
          b.x = x0 + b.r;
          if (b.vx < 0) b.vx = -b.vx * 0.22;
        } else if (b.x + b.r > x1) {
          b.x = x1 - b.r;
          if (b.vx > 0) b.vx = -b.vx * 0.22;
        }
        if (b.y + b.r > floorY) {
          b.y = floorY - b.r;
          if (b.vy > 0) {
            b.vy = b.vy < 70 * S ? 0 : -b.vy * 0.1;
            b.vx *= 0.86;
          }
        }
      }
      // 两两碰撞 + 合成检测
      const queue = [];
      for (let i = 0; i < bodies.length; i++) {
        const a = bodies[i];
        if (a.dead) continue;
        for (let j = i + 1; j < bodies.length; j++) {
          const b = bodies[j];
          if (b.dead) continue;
          let dx = b.x - a.x, dy = b.y - a.y;
          const minD = a.r + b.r;
          const d2 = dx * dx + dy * dy;
          if (d2 >= minD * minD) continue;
          let d = Math.sqrt(d2);
          if (d < 0.001) { dx = 0.01; dy = -1; d = 1; }
          const nx = dx / d, ny = dy / d;
          const ma = a.r * a.r, mb = b.r * b.r, mSum = ma + mb;

          // 同级 → 合成
          if (a.l === b.l && a.l < 3 && a.age > 0.07 && b.age > 0.07 && d < minD * 0.94) {
            queue.push([a, b]);
            a.dead = true; b.dead = true;
            break;
          }

          // 位置分离
          const overlap = minD - d;
          a.x -= nx * overlap * (mb / mSum);
          a.y -= ny * overlap * (mb / mSum);
          b.x += nx * overlap * (ma / mSum);
          b.y += ny * overlap * (ma / mSum);

          // 冲量
          const rvx = b.vx - a.vx, rvy = b.vy - a.vy;
          const vn = rvx * nx + rvy * ny;
          if (vn < 0) {
            const e = 0.06;
            const jImp = -(1 + e) * vn / (1 / ma + 1 / mb);
            a.vx -= jImp * nx / ma; a.vy -= jImp * ny / ma;
            b.vx += jImp * nx / mb; b.vy += jImp * ny / mb;
          }
          // 切向摩擦
          const tx = -ny, ty = nx;
          const vt = rvx * tx + rvy * ty;
          const jt = clamp(-vt * 0.12, -Math.abs(vt), Math.abs(vt)) / (1 / ma + 1 / mb);
          a.vx -= jt * tx / ma; a.vy -= jt * ty / ma;
          b.vx += jt * tx / mb; b.vy += jt * ty / mb;
        }
      }
      if (queue.length) {
        for (let k = 0; k < queue.length; k++) {
          // 可能同一物体被排队两次，二次确认
          const a = queue[k][0], b = queue[k][1];
          if (a.l === b.l && a.l < 3) mergeBodies(a, b);
        }
      }
    }
    // 清理
    if (bodies.some(b => b.dead)) bodies = bodies.filter(b => !b.dead);
  }

  function update(dt) {
    tAcc += dt;
    // 飘字与光环
    for (let i = texts.length - 1; i >= 0; i--) {
      const t = texts[i];
      t.life -= dt; t.y -= 44 * S * dt;
      if (t.life <= 0) texts.splice(i, 1);
    }
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.life -= dt;
      if (r.life <= 0) rings.splice(i, 1);
    }

    if (state === 'idle') return;

    if (dropCd > 0) dropCd = Math.max(0, dropCd - dt);

    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      b.age += dt;
      if (b.spawnT > 0) b.spawnT = Math.max(0, b.spawnT - dt);
      if (b.pop > 0) b.pop = Math.max(0, b.pop - dt * 4.2);
    }

    const prevState = state;
    physics(dt);

    if (state === 'play') {
      // 溢出判定
      let worst = 0;
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (b.l >= 3) continue;
        if (b.age > 1.3 && (b.y - b.r) < overflowY) {
          b.overT += dt;
          if (b.overT > worst) worst = b.overT;
        } else {
          b.overT = Math.max(0, b.overT - dt * 2.5);
        }
      }
      maxOverT = worst;
      if (worst > 0.32 && !warned) { warned = true; Sound.sfx.toast(); }
      if (worst < 0.05) warned = false;
      if (worst > 1.7) fail();
    } else if (state === 'win') {
      maxOverT = 0;
      godT += dt;
      if (prevState === 'win' && godT >= 1.15 && !$('merge-victory').classList.contains('on')) {
        win();
      }
    }
  }

  /* ---------- 绘制 ---------- */
  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawJar(t) {
    const jx = x0 - 7 * S, jw = (x1 - x0) + 14 * S;
    const jy = jarTop, jb = H + 24;
    const jr = 24 * S;

    // 财库玻璃底
    rr(jx, jy, jw, jb - jy, jr);
    const jg = ctx.createLinearGradient(0, jy, 0, H);
    jg.addColorStop(0, 'rgba(34,7,12,.52)');
    jg.addColorStop(0.5, 'rgba(22,4,8,.62)');
    jg.addColorStop(1, 'rgba(12,2,5,.78)');
    ctx.fillStyle = jg;
    ctx.fill();

    // 内墙高光
    ctx.save();
    ctx.strokeStyle = 'rgba(255,224,138,.2)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x0, jy + 26 * S); ctx.lineTo(x0, floorY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x1, jy + 26 * S); ctx.lineTo(x1, floorY); ctx.stroke();
    ctx.restore();

    // 底部财气光
    const fg = ctx.createRadialGradient(W / 2, floorY, 10, W / 2, floorY, W * 0.6);
    fg.addColorStop(0, 'rgba(255,196,80,.22)');
    fg.addColorStop(1, 'rgba(255,196,80,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(jx, floorY - 130 * S, jw, 150 * S);

    // 金色边框
    rr(jx, jy, jw, jb - jy, jr);
    const bg = ctx.createLinearGradient(0, jy, 0, H);
    bg.addColorStop(0, '#ffe9a0');
    bg.addColorStop(0.5, '#f5c453');
    bg.addColorStop(1, '#b8802a');
    ctx.strokeStyle = bg;
    ctx.lineWidth = 3.5 * S;
    ctx.stroke();

    // 顶部库口装饰
    ctx.fillStyle = '#f5c453';
    rr(jx - 4 * S, jy - 7 * S, 34 * S, 12 * S, 6 * S); ctx.fill();
    rr(jx + jw - 30 * S, jy - 7 * S, 34 * S, 12 * S, 6 * S); ctx.fill();
    ctx.fillStyle = 'rgba(124,16,22,.9)';
    rr(jx - 1 * S, jy - 4 * S, 28 * S, 4 * S, 2 * S); ctx.fill();
    rr(jx + jw - 27 * S, jy - 4 * S, 28 * S, 4 * S, 2 * S); ctx.fill();

    // 警戒线
    const warn = maxOverT > 0.05;
    ctx.save();
    ctx.setLineDash([9 * S, 7 * S]);
    ctx.lineWidth = warn ? 3 * S : 2 * S;
    if (warn) {
      const a = 0.45 + 0.5 * Math.abs(Math.sin(t * 8));
      ctx.strokeStyle = `rgba(255,96,72,${a})`;
    } else {
      ctx.strokeStyle = 'rgba(255,224,138,.28)';
    }
    ctx.beginPath();
    ctx.moveTo(x0, overflowY); ctx.lineTo(x1, overflowY);
    ctx.stroke();
    ctx.restore();

    ctx.font = `700 ${11.5 * S}px "PingFang SC","Microsoft YaHei",sans-serif`;
    ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
    ctx.fillStyle = warn ? `rgba(255,150,130,${0.7 + 0.3 * Math.sin(t * 10)})` : 'rgba(255,224,138,.42)';
    ctx.fillText(warn ? '财库要满啦！' : '财库警戒线', x1 - 8 * S, overflowY - 5 * S);

    // 空库提示
    if (bodies.length === 0 && state === 'play' && drops === 0) {
      ctx.save();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255,233,160,.62)';
      ctx.font = `800 ${16 * S}px "PingFang SC","Microsoft YaHei",sans-serif`;
      ctx.fillText('移动光标选位置，点击 / 轻触投放', W / 2, H * 0.55);
      ctx.fillStyle = 'rgba(255,233,160,.4)';
      ctx.font = `600 ${12.5 * S}px "PingFang SC","Microsoft YaHei",sans-serif`;
      ctx.fillText('两个相同等级相遇，就会合成更高一级', W / 2, H * 0.55 + 26 * S);
      ctx.restore();
    }
  }

  function drawBody(b, t) {
    const d = LV[b.l];
    const im = IMG[d.key];
    if (!im || !im.complete || !im.naturalWidth) return;
    const dw = d.dw, dh = dw * im.naturalHeight / im.naturalWidth;
    let sc = 1 + b.pop * 0.22;
    if (b.spawnT > 0) sc *= 0.82 + 0.18 * (1 - b.spawnT / 0.22);

    if (b.l === 3) {
      // 羊羊财神光晕
      const bob = Math.sin(t * 2.2) * 4 * S;
      const pulse = 0.5 + 0.5 * Math.sin(t * 3.4);
      const gg = ctx.createRadialGradient(b.x, b.y, b.r * 0.4, b.x, b.y, b.r * 2.1);
      gg.addColorStop(0, `rgba(255,224,130,${0.55 + 0.25 * pulse})`);
      gg.addColorStop(0.55, 'rgba(255,190,90,.22)');
      gg.addColorStop(1, 'rgba(255,190,90,0)');
      ctx.fillStyle = gg;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 2.1, 0, Math.PI * 2); ctx.fill();
      // 旋转光环
      ctx.save();
      ctx.translate(b.x, b.y + bob);
      ctx.rotate(t * 0.9);
      ctx.strokeStyle = `rgba(255,224,138,${0.55 + 0.3 * pulse})`;
      ctx.lineWidth = 3 * S;
      ctx.setLineDash([10 * S, 12 * S]);
      ctx.beginPath(); ctx.arc(0, 0, b.r * 1.42, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(b.x, b.y + bob);
      ctx.rotate(Math.sin(t * 1.7) * 0.05);
      ctx.scale(sc, sc);
      ctx.drawImage(im, -dw / 2, -dh / 2, dw, dh);
      ctx.restore();
      return;
    }

    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.rot);
    ctx.scale(sc, sc);
    ctx.drawImage(im, -dw / 2, -dh / 2, dw, dh);
    ctx.restore();
  }

  function drawPreview(t) {
    if (state !== 'play' || dropCd > 0.16) return;
    const d = LV[nextLvl];
    const im = IMG[d.key];
    if (!im || !im.complete || !im.naturalWidth) return;
    const x = clamp(dropX, x0 + d.r * S + 1, x1 - d.r * S - 1);
    const fade = clamp((dropCd) / 0.16, 0, 1); // 冷却末尾淡入
    ctx.save();
    ctx.globalAlpha = 0.35 + 0.6 * fade;

    // 瞄准虚线
    ctx.strokeStyle = 'rgba(255,224,138,.24)';
    ctx.lineWidth = 2 * S;
    ctx.setLineDash([6 * S, 8 * S]);
    ctx.beginPath();
    ctx.moveTo(x, mouthY + d.r * S + 6 * S);
    ctx.lineTo(x, floorY - 4 * S);
    ctx.stroke();
    ctx.setLineDash([]);

    const bob = Math.sin(t * 3.2) * 2.5 * S;
    const dw = d.dw, dh = dw * im.naturalHeight / im.naturalWidth;
    ctx.drawImage(im, x - dw / 2, mouthY - dh / 2 + bob, dw, dh);
    // 小箭头
    ctx.fillStyle = 'rgba(255,224,138,.7)';
    ctx.beginPath();
    ctx.moveTo(x, mouthY + d.r * S * 0.62 + 8 * S + bob);
    ctx.lineTo(x - 6 * S, mouthY + d.r * S * 0.62 - 2 * S + bob);
    ctx.lineTo(x + 6 * S, mouthY + d.r * S * 0.62 - 2 * S + bob);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawFx(t) {
    // 光环
    for (let i = 0; i < rings.length; i++) {
      const r = rings[i];
      const p = 1 - r.life / r.max;
      const rad = r.r + (r.maxR - r.r) * (1 - Math.pow(1 - p, 2));
      ctx.save();
      ctx.globalAlpha = (1 - p) * 0.9;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = (4.5 - p * 3) * S;
      ctx.beginPath(); ctx.arc(r.x, r.y, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    // 飘字
    for (let i = 0; i < texts.length; i++) {
      const f = texts[i];
      const a = clamp(f.life / f.max, 0, 1);
      ctx.save();
      ctx.globalAlpha = Math.min(1, a * 1.8);
      ctx.translate(f.x, f.y);
      const pop = f.big ? 1 + 0.35 * Math.max(0, 1 - (1 - a) * 6) : 1;
      ctx.scale(pop, pop);
      ctx.font = `900 ${f.size}px ${f.big ? '"STKaiti","KaiTi",serif' : '"PingFang SC","Microsoft YaHei",sans-serif'}`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = (f.big ? 7 : 4.5) * S;
      ctx.strokeStyle = f.big ? '#7c1016' : 'rgba(50,6,10,.9)';
      ctx.strokeText(f.text, 0, 0);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, 0, 0);
      ctx.restore();
    }
  }

  function draw(t) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    drawJar(t);
    // 先画非财神，再画财神
    for (let i = 0; i < bodies.length; i++) if (bodies[i].l < 3) drawBody(bodies[i], t);
    for (let i = 0; i < bodies.length; i++) if (bodies[i].l === 3) drawBody(bodies[i], t);
    drawPreview(t);
    drawFx(t);
  }

  function tick(now) {
    if (!running) return;
    if (!lastTs) lastTs = now;
    const dt = Math.min(0.045, (now - lastTs) / 1000);
    lastTs = now;
    if (W > 0) {
      update(dt);
      draw(now / 1000);
    }
    raf = requestAnimationFrame(tick);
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

  /* ---------- 输入 ---------- */
  function pointerX(e) {
    const r = cv.getBoundingClientRect();
    return e.clientX - r.left;
  }
  function bindInput() {
    cv.addEventListener('pointermove', e => {
      if (state !== 'play') return;
      dropX = clamp(pointerX(e), x0 + 14 * S, x1 - 14 * S);
    });
    cv.addEventListener('pointerdown', e => {
      if (state !== 'play') return;
      e.preventDefault();
      dropX = clamp(pointerX(e), x0 + 14 * S, x1 - 14 * S);
      drop();
    });
    window.addEventListener('keydown', e => {
      if (!overlay.classList.contains('on') || state !== 'play') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { dropX = clamp(dropX - 34 * S, x0 + 14 * S, x1 - 14 * S); e.preventDefault(); }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { dropX = clamp(dropX + 34 * S, x0 + 14 * S, x1 - 14 * S); e.preventDefault(); }
      if (e.key === ' ' || e.key === 'ArrowDown' || e.key === 'Enter') { drop(); e.preventDefault(); }
    });
    window.addEventListener('resize', () => {
      if (overlay.classList.contains('on')) resizeCanvas();
    });
  }

  function initOnce() {
    overlay.dataset.init = '1';
    renderChain();
    $('mv-sheep').innerHTML = Sprites.sheepGodSVG();
    bindInput();
    $('btn-merge-restart').addEventListener('click', () => { Sound.sfx.click(); resetRound(); });
    $('btn-mv-again').addEventListener('click', () => { Sound.sfx.click(); resetRound(); });
    $('btn-mf-again').addEventListener('click', () => { Sound.sfx.click(); resetRound(); });
    $('btn-mv-finish').addEventListener('click', () => {
      Sound.sfx.click();
      const cb = onFinishCb;
      const stats = { score, drops, gods };
      close();
      if (cb) cb(stats);
    });
  }

  return { open, close, resetRound };
})();
