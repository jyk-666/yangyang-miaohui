/* 羊羊庙会 · 全局特效层（金粉飘浮 + 彩带礼花） */
window.FX = (function () {
  'use strict';

  const cv = document.getElementById('fx');
  const ctx = cv.getContext('2d');

  let W = 0, H = 0, DPR = 1;
  let dust = [], parts = [], emitters = [], last = 0, started = false;

  const COLORS = ['#ffe08a', '#f5c453', '#ff6b57', '#e84a3a', '#fff3d6', '#ffb347', '#ff9ecb', '#9fe3a8', '#ffe9a0'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[(Math.random() * arr.length) | 0];

  function resize() {
    const r = cv.getBoundingClientRect();
    if (!r.width || !r.height) return;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * DPR);
    cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    seedDust();
  }

  function seedDust() {
    dust = [];
    const n = Math.round((W * H) / 17000);
    for (let i = 0; i < n; i++) {
      dust.push({
        x: rnd(0, W), y: rnd(0, H),
        r: rnd(0.8, 2.3), vy: rnd(5, 16), sway: rnd(6, 18),
        tw: rnd(1.2, 3.2), ph: rnd(0, Math.PI * 2), a: rnd(0.22, 0.65),
        star: Math.random() < 0.35
      });
    }
  }

  function drawDust(now) {
    const t = now / 1000;
    for (let i = 0; i < dust.length; i++) {
      const d = dust[i];
      const a = d.a * (0.5 + 0.5 * Math.sin(t * d.tw + d.ph));
      if (a <= 0.02) continue;
      ctx.globalAlpha = a;
      ctx.fillStyle = '#ffe9a6';
      if (d.star) {
        const s = d.r * 2.1;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y - s);
        ctx.quadraticCurveTo(d.x, d.y, d.x + s, d.y);
        ctx.quadraticCurveTo(d.x, d.y, d.x, d.y + s);
        ctx.quadraticCurveTo(d.x, d.y, d.x - s, d.y);
        ctx.quadraticCurveTo(d.x, d.y, d.x, d.y - s);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawParts(now, dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      const age = (now - p.t0) / 1000;
      p.life -= dt;
      p.vy += p.g * dt;
      p.vx *= Math.max(0, 1 - p.drag * dt);
      p.x += (p.vx + Math.sin(age * p.sw + p.ph) * p.swA) * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      if (p.life <= 0 || p.y > H + 40) { parts.splice(i, 1); continue; }
      const alpha = Math.max(0, Math.min(1, p.life / 0.55));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (p.shape === 'rect') {
        const sq = 0.35 + 0.65 * Math.abs(Math.cos(age * p.flip + p.ph)); // 翻面飘动
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h * sq / 2, p.w, p.h * sq);
      } else if (p.shape === 'circle') {
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2); ctx.fill();
      } else if (p.shape === 'star') {
        ctx.fillStyle = p.color;
        const s = p.w;
        ctx.beginPath();
        ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0);
        ctx.quadraticCurveTo(0, 0, 0, s); ctx.quadraticCurveTo(0, 0, -s, 0);
        ctx.quadraticCurveTo(0, 0, 0, -s);
        ctx.fill();
      } else {
        ctx.font = `900 ${p.w}px "PingFang SC","Microsoft YaHei",sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';
        ctx.lineWidth = Math.max(2.5, p.w * 0.16);
        ctx.strokeStyle = 'rgba(74, 10, 12, .85)';
        ctx.strokeText(p.text, 0, 0);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, 0, 0);
      }
      ctx.restore();
    }
  }

  function step(now) {
    if (!last) last = now;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    // 更新金粉
    const t = now / 1000;
    for (let i = 0; i < dust.length; i++) {
      const d = dust[i];
      d.y -= d.vy * dt;
      d.x += Math.sin(t * 0.6 + d.ph) * d.sway * dt;
      if (d.y < -8) { d.y = H + 8; d.x = rnd(0, W); }
      if (d.x < -8) d.x = W + 8; else if (d.x > W + 8) d.x = -8;
    }
    ctx.clearRect(0, 0, W, H);
    drawDust(now);
    drawParts(now, dt);
    // 礼花发射器
    for (let i = emitters.length - 1; i >= 0; i--) {
      const e = emitters[i];
      if (now >= e.until) { emitters.splice(i, 1); continue; }
      if (now - e.lastEmit >= e.interval) {
        e.lastEmit = now;
        spawnRain(e.count);
      }
    }
  }

  function loop(now) {
    step(now);
    requestAnimationFrame(loop);
  }

  function addPart(o) {
    parts.push(Object.assign({
      x: 0, y: 0, vx: 0, vy: 0, g: 520, drag: 1.2,
      w: 8, h: 12, rot: rnd(0, 6.28), vr: rnd(-8, 8),
      color: pick(COLORS), shape: 'rect', life: 1.6,
      sw: rnd(2, 6), swA: rnd(10, 40), flip: rnd(4, 10), ph: rnd(0, 6.28),
      t0: performance.now()
    }, o));
    if (parts.length > 420) parts.splice(0, parts.length - 420);
  }

  /* 在 (x, y) 处爆开一团彩带 */
  function burst(x, y, opt) {
    opt = opt || {};
    const count = opt.count || 26;
    const power = opt.power || 330;
    const colors = opt.colors || COLORS;
    const now = performance.now();
    for (let i = 0; i < count; i++) {
      const ang = rnd(0, Math.PI * 2);
      const sp = rnd(0.35, 1) * power;
      const shapeR = Math.random();
      const shape = shapeR < 0.55 ? 'rect' : (shapeR < 0.8 ? 'circle' : (shapeR < 0.94 ? 'star' : 'text'));
      const o = {
        t0: now,
        x: x + rnd(-4, 4), y: y + rnd(-4, 4),
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp - rnd(40, 140),
        g: opt.g != null ? opt.g : rnd(420, 640),
        life: opt.life || rnd(1.1, 1.9),
        color: pick(colors),
        shape,
        w: shape === 'rect' ? rnd(6, 11) : (shape === 'text' ? rnd(15, 22) : rnd(4, 8)),
        h: rnd(9, 15)
      };
      if (shape === 'text') {
        // 文字礼花只轻轻歪一点，保证「福/财/喜」认得出
        o.text = pick(['福', '财', '喜', '旺', '发', '羊']);
        o.g = 320; o.drag = 2;
        o.w = rnd(18, 25);
        o.rot = rnd(-0.22, 0.22);
        o.vr = rnd(-1.8, 1.8);
      }
      if (shape === 'circle' && Math.random() < 0.45) o.color = '#ffe08a';
      addPart(o);
    }
  }

  /* 顶部飘落的彩带（礼花雨） */
  function spawnRain(count) {
    const now = performance.now();
    for (let i = 0; i < count; i++) {
      const fromLeft = Math.random() < 0.5;
      const shapeR = Math.random();
      const shape = shapeR < 0.62 ? 'rect' : (shapeR < 0.84 ? 'circle' : 'star');
      addPart({
        t0: now,
        x: rnd(0, W) , y: rnd(-30, -8),
        vx: (fromLeft ? 1 : -1) * rnd(10, 70),
        vy: rnd(-40, 60),
        g: rnd(140, 260),
        drag: 0.4,
        life: rnd(2.4, 4),
        color: pick(COLORS),
        shape,
        w: shape === 'rect' ? rnd(6, 10) : rnd(4, 8),
        h: rnd(8, 14),
        vr: rnd(-5, 5), sw: rnd(1.5, 4), swA: rnd(20, 60), flip: rnd(3, 8)
      });
    }
  }

  function rain(ms, opt) {
    opt = opt || {};
    const now = performance.now();
    emitters.push({
      until: now + (ms || 3000),
      interval: opt.interval || 110,
      count: opt.count || 4,
      lastEmit: now - 1000
    });
  }

  function start() {
    if (started) return;
    started = true;
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', () => setTimeout(resize, 200));
    if (window.ResizeObserver) {
      try { new ResizeObserver(resize).observe(document.getElementById('stage')); } catch (e) {}
    }
    requestAnimationFrame(loop);
  }

  // 延迟到 DOM 布局稳定后再初始化
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  return { burst, rain, resize, spawnRain };
})();
