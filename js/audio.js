/* 羊羊庙会 · WebAudio 合成音效与背景音乐（零外部资源） */
window.Sound = (function () {
  'use strict';

  let ctx = null, master = null, sfxBus = null, musicBus = null, noiseBuf = null;
  let enabled = localStorage.getItem('yy_sound') !== 'off';
  let unlocked = false, musicTimer = null, nextT = 0, stepIdx = 0;

  const N = {
    C3: 130.81, D3: 146.83, E3: 164.81, G3: 196.0, A3: 220.0,
    C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.0, A4: 440.0,
    C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0, C6: 1046.5
  };

  // 五声音阶小曲（每小节 8 个八分音符）
  const MELODY = [
    'E5', 'G5', 'A5', 'G5', 'E5', 'D5', 'C5', '-',
    'D5', 'E5', 'G5', 'E5', 'D5', 'C5', 'D5', '-',
    'E5', 'G5', 'A5', 'C6', 'A5', 'G5', 'E5', 'G5',
    'A5', 'G5', 'E5', 'D5', 'E5', 'D5', 'C5', '-',
    'E5', 'G5', 'A5', 'G5', 'E5', 'D5', 'C5', '-',
    'D5', 'E5', 'G5', 'E5', 'D5', 'C5', 'D5', '-',
    'C5', 'D5', 'E5', 'G5', 'A5', 'G5', 'E5', 'D5',
    'C5', 'D5', 'E5', 'D5', 'C5', '-', 'C5', '-'
  ];
  const BAR_BASS = ['C3', 'D3', 'E3', 'A3', 'C3', 'D3', 'A3', 'C3'];
  const STEP_DUR = 60 / 86 / 2;

  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = enabled ? 1 : 0;
    master.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.9; sfxBus.connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = 0.17; musicBus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }

  const live = () => unlocked && ctx;

  /* ---------- 基础发声 ---------- */
  function tone(f, t, dur, opt) {
    opt = opt || {};
    const type = opt.type || 'sine', gain = opt.gain || 0.15, attack = opt.attack || 0.006;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (opt.to) o.frequency.exponentialRampToValueAtTime(Math.max(20, opt.to), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(opt.bus || sfxBus);
    o.start(t); o.stop(t + dur + 0.04);
  }

  function noise(t, dur, opt) {
    opt = opt || {};
    const gain = opt.gain || 0.2, freq = opt.freq || 1200;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = opt.type || 'lowpass';
    f.frequency.setValueAtTime(freq, t);
    if (opt.slideTo) f.frequency.exponentialRampToValueAtTime(Math.max(30, opt.slideTo), t + dur);
    f.Q.value = opt.q || 0.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.025, dur * 0.3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(sfxBus);
    src.start(t); src.stop(t + dur + 0.05);
  }

  /* ---------- 背景音乐 ---------- */
  function pluck(freq, t, gain, dur) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator();
    const g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = 'triangle'; o.frequency.setValueAtTime(freq, t);
    o2.type = 'sine'; o2.frequency.setValueAtTime(freq * 2, t);
    f.type = 'lowpass'; f.frequency.value = 2600;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); o2.connect(f); f.connect(g); g.connect(musicBus);
    o.start(t); o2.start(t);
    o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }

  function schedule() {
    if (!ctx) return;
    while (nextT < ctx.currentTime + 0.32) {
      const name = MELODY[stepIdx % MELODY.length];
      if (name !== '-') {
        pluck(N[name], nextT, 0.2, 1.05);
        if (stepIdx % 8 === 0) pluck(N[name] * 2, nextT + 0.01, 0.05, 0.5);
      }
      if (stepIdx % 8 === 0) {
        const bn = BAR_BASS[Math.floor(stepIdx / 8) % BAR_BASS.length];
        tone(N[bn], nextT, 1.6, { type: 'sine', gain: 0.09, bus: musicBus, attack: 0.03 });
      }
      nextT += STEP_DUR;
      stepIdx++;
    }
  }

  function startMusic() {
    if (musicTimer) return;
    nextT = ctx.currentTime + 0.15;
    stepIdx = 0;
    schedule();
    musicTimer = setInterval(schedule, 90);
  }

  /* ---------- 对外接口 ---------- */
  function unlock() {
    if (!ensure()) return;
    if (!unlocked) {
      unlocked = true;
      if (ctx.state === 'suspended') ctx.resume();
      startMusic();
    }
  }

  function toggle() {
    enabled = !enabled;
    localStorage.setItem('yy_sound', enabled ? 'on' : 'off');
    if (ctx && master) master.gain.setTargetAtTime(enabled ? 1 : 0, ctx.currentTime, 0.04);
    return enabled;
  }
  const isEnabled = () => enabled;
  const T = () => ctx.currentTime + 0.001;

  const sfx = {
    click() { if (!live()) return; const t = T(); tone(760, t, 0.07, { type: 'triangle', gain: 0.1, to: 1140 }); },
    pop() { if (!live()) return; const t = T(); tone(480, t, 0.09, { type: 'triangle', gain: 0.14, to: 860 }); },
    coin() {
      if (!live()) return; const t = T();
      tone(1318.5, t, 0.14, { gain: 0.14 });
      tone(1760, t + 0.055, 0.2, { gain: 0.1 });
    },
    envelope() {
      if (!live()) return; const t = T();
      tone(987.8, t, 0.1, { gain: 0.12 });
      tone(1318.5, t + 0.06, 0.12, { gain: 0.12 });
      tone(1568, t + 0.12, 0.2, { gain: 0.12 });
    },
    gold() {
      if (!live()) return; const t = T();
      [784, 988, 1175, 1568].forEach((f, i) => tone(f, t + i * 0.055, 0.22, { type: 'triangle', gain: 0.13 }));
    },
    combo(level) {
      if (!live()) return; const t = T();
      const f = 880 + Math.min(level, 8) * 70;
      tone(f, t, 0.1, { type: 'triangle', gain: 0.09, to: f * 1.4 });
    },
    bomb() {
      if (!live()) return; const t = T();
      noise(t, 0.42, { gain: 0.5, freq: 900, slideTo: 160, type: 'lowpass' });
      tone(150, t, 0.34, { type: 'sawtooth', gain: 0.22, to: 44 });
    },
    trap() {
      if (!live()) return; const t = T();
      tone(392, t, 0.14, { type: 'square', gain: 0.08, to: 196 });
      tone(233, t + 0.1, 0.28, { type: 'sawtooth', gain: 0.1, to: 82 });
    },
    merge(level) {
      if (!live()) return; const t = T();
      const base = [523.25, 587.33, 659.25, 783.99][Math.min(level, 3)];
      tone(base, t, 0.12, { type: 'triangle', gain: 0.16, to: base * 1.5 });
      tone(base * 1.5, t + 0.05, 0.26, { gain: 0.1 });
      tone(base * 2, t + 0.11, 0.3, { gain: 0.08 });
    },
    bleat(t, f0, dur) {
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      const lfo = ctx.createOscillator(); lfo.frequency.value = 24;
      const lfoG = ctx.createGain(); lfoG.gain.value = 26;
      lfo.connect(lfoG).connect(o.frequency);
      o.frequency.setValueAtTime(f0 * 0.85, t);
      o.frequency.linearRampToValueAtTime(f0 * 1.2, t + dur * 0.35);
      o.frequency.linearRampToValueAtTime(f0 * 0.78, t + dur);
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1050; f.Q.value = 1.5;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.2, t + 0.045);
      g.gain.setValueAtTime(0.18, t + dur * 0.55);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(f).connect(g).connect(sfxBus);
      o.start(t); lfo.start(t);
      o.stop(t + dur + 0.04); lfo.stop(t + dur + 0.04);
    },
    sheep() {
      if (!live()) return; const t = T();
      this.bleat(t, 640, 0.32);
      this.bleat(t + 0.22, 560, 0.3);
    },
    door() {
      if (!live()) return; const t = T();
      noise(t, 0.9, { gain: 0.15, freq: 240, type: 'bandpass', q: 0.7, slideTo: 560 });
      tone(196, t, 0.7, { gain: 0.1, to: 392 });
      tone(1174.7, t + 0.6, 0.32, { gain: 0.07 });
      tone(1568, t + 0.72, 0.45, { gain: 0.06 });
    },
    spark() {
      if (!live()) return; const t = T();
      noise(t, 0.06, { gain: 0.28, freq: 3200, type: 'highpass' });
      tone(1900, t, 0.04, { type: 'square', gain: 0.05 });
    },
    ignite() {
      if (!live()) return; const t = T();
      noise(t, 0.6, { gain: 0.2, freq: 1300, type: 'bandpass', q: 1.2 });
      tone(660, t, 0.5, { gain: 0.1, to: 990 });
      tone(1318.5, t + 0.28, 0.5, { gain: 0.08 });
    },
    bow(i) {
      if (!live()) return; const t = T();
      tone(105, t, 0.42, { gain: 0.38, to: 46 });
      noise(t, 0.18, { gain: 0.1, freq: 320, type: 'lowpass' });
      tone(1568, t + 0.04, 0.8, { gain: 0.06 });
    },
    chunk(i) {
      if (!live()) return; const t = T();
      const notes = [659.25, 783.99, 880.0, 1046.5];
      const f = notes[i % 4];
      tone(f, t, 0.5, { type: 'triangle', gain: 0.14 });
      tone(f * 2, t + 0.012, 0.28, { gain: 0.055 });
      tone(f * 0.5, t, 0.22, { gain: 0.06 });
    },
    win() {
      if (!live()) return; const t = T();
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, t + i * 0.11, 0.36, { type: 'triangle', gain: 0.16 }));
      [1046.5, 1318.5, 1568].forEach((f, i) => tone(f, t + 0.48 + i * 0.09, 0.75, { gain: 0.09 }));
      noise(t + 0.5, 0.6, { gain: 0.08, freq: 5200, type: 'highpass' });
    },
    lose() {
      if (!live()) return; const t = T();
      [392, 329.63, 261.63].forEach((f, i) => tone(f, t + i * 0.14, 0.32, { type: 'triangle', gain: 0.12 }));
    },
    tick() { if (!live()) return; const t = T(); tone(620, t, 0.07, { type: 'triangle', gain: 0.12 }); },
    go() { if (!live()) return; const t = T(); tone(880, t, 0.2, { type: 'triangle', gain: 0.16, to: 1320 }); },
    toast() { if (!live()) return; const t = T(); tone(660, t, 0.1, { type: 'triangle', gain: 0.1 }); }
  };

  return { unlock, toggle, isEnabled, sfx };
})();
