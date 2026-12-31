/* 羊羊庙会 · WebAudio 合成音效与背景音乐（零外部资源）
 * 背景音乐《小团圆》：原创国风电音纯音乐，C 宫五声音阶，116 BPM，32 小节无缝循环
 */
window.Sound = (function () {
  'use strict';

  let ctx = null, master = null, sfxBus = null, musicBus = null, leadBus = null, noiseBuf = null;
  let enabled = localStorage.getItem('yy_sound') !== 'off';
  let unlocked = false, musicTimer = null, nextT = 0, stepIdx = 0;

  const N = {
    E2: 82.41, G2: 98.0, A2: 110.0,
    C3: 130.81, D3: 146.83, E3: 164.81, G3: 196.0, A3: 220.0,
    C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.0, A4: 440.0,
    C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0,
    C6: 1046.5, D6: 1174.66, E6: 1318.51
  };

  /* ---------- 《小团圆》曲谱（每小节 8 个八分音符，"-" 为延音） ----------
   * 结构：A 主题 → A2 变奏 → B 副歌抬升 → A' 主题回归收束
   */
  const TUNE_A = [
    'E5 - G5 A5 - G5 E5 -',
    'D5 - E5 G5 - E5 D5 -',
    'C5 - D5 E5 - G5 A5 G5',
    'E5 - D5 C5 - D5 - -',
    'G5 - A5 C6 - A5 G5 -',
    'E5 - G5 A5 - G5 E5 -',
    'D5 - E5 G5 A5 G5 E5 D5',
    'C5 - - E5 G5 - - -'
  ];
  const TUNE_A2 = [
    'E5 - G5 A5 - G5 E5 -',
    'D5 - E5 G5 - E5 D5 -',
    'C5 - D5 E5 - G5 A5 G5',
    'E5 - D5 C5 - D5 - -',
    'G5 - A5 C6 - A5 G5 -',
    'A5 - C6 D6 - C6 A5 -',
    'E5 - G5 A5 - G5 E5 G5',
    'A5 - G5 E5 - D5 - -'
  ];
  const TUNE_B = [
    'C6 - A5 G5 - A5 C6 -',
    'D6 - C6 A5 - G5 A5 -',
    'C6 - A5 G5 - E5 G5 -',
    'A5 - G5 E5 - D5 E5 -',
    'G5 - A5 C6 - D6 C6 A5',
    'G5 - E5 G5 - A5 G5 -',
    'E5 - G5 A5 - C6 A5 G5',
    'A5 - G5 E5 - D5 - -'
  ];
  const TUNE_A3 = [
    'E5 - G5 A5 - G5 E5 -',
    'D5 - E5 G5 - E5 D5 -',
    'C5 - D5 E5 - G5 A5 G5',
    'E5 - D5 C5 - D5 - -',
    'G5 - A5 C6 - A5 G5 -',
    'A5 - C6 D6 - C6 A5 -',
    'G5 - A5 G5 E5 D5 E5 D5',
    'C5 - E5 G5 - C6 - -'
  ];
  const CHORDS = [
    'C', 'G', 'Am', 'C', 'C', 'Em', 'G', 'C',
    'C', 'G', 'Am', 'C', 'C', 'Am', 'Em', 'G',
    'C', 'G', 'Am', 'Em', 'C', 'G', 'Am', 'G',
    'C', 'G', 'Am', 'C', 'C', 'Am', 'G', 'C'
  ];
  const BASS_ROOT = { C: 'C3', G: 'G2', Am: 'A2', Em: 'E2' };
  const CHORD_TONES = {
    C: ['C4', 'E4', 'G4'],
    G: ['G3', 'D4', 'A4'],
    Am: ['A3', 'C4', 'E4'],
    Em: ['E3', 'G3', 'E4']
  };
  const MELODY = [].concat(TUNE_A, TUNE_A2, TUNE_B, TUNE_A3).join(' ').split(/\s+/);
  const BARS = CHORDS.length;
  const STEPS = BARS * 8;
  const STEP_DUR = 60 / 116 / 2;          // 116 BPM 的八分音符
  const BAR_DUR = STEP_DUR * 8;
  const BASS_LIGHT = [1, 0, 0, 0, 1, 0, 'o', 0];
  const BASS_FULL = [1, 0, 1, 'o', 1, 0, 1, 'o'];

  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = enabled ? 1 : 0;
    master.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.9; sfxBus.connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = 0.34; musicBus.connect(master);
    // 主旋律总线 + 附点八分延迟，给古筝音色加一点空灵尾韵
    leadBus = ctx.createGain(); leadBus.gain.value = 1; leadBus.connect(musicBus);
    const dly = ctx.createDelay(1.5); dly.delayTime.value = STEP_DUR * 3;
    const dSend = ctx.createGain(); dSend.gain.value = 0.28;
    const dFb = ctx.createGain(); dFb.gain.value = 0.22;
    const dLp = ctx.createBiquadFilter(); dLp.type = 'lowpass'; dLp.frequency.value = 2400;
    leadBus.connect(dSend); dSend.connect(dly); dly.connect(dLp); dLp.connect(dFb); dFb.connect(dly); dLp.connect(musicBus);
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
    src.connect(f).connect(g).connect(opt.bus || sfxBus);
    src.start(t); src.stop(t + dur + 0.05);
  }

  /* ---------- 背景音乐《小团圆》：国风电音编曲 ---------- */
  function leadPluck(freq, t, gain, dur) {
    // 古筝/琵琶感的主音：锯齿波经快速下扫的低通，叠一层三角波高八度泛音
    const o = ctx.createOscillator(), o2 = ctx.createOscillator();
    const g = ctx.createGain(), f = ctx.createBiquadFilter(), g2 = ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(freq * 0.994, t);
    o.frequency.exponentialRampToValueAtTime(freq, t + 0.035);
    o2.type = 'triangle'; o2.frequency.setValueAtTime(freq * 2, t);
    f.type = 'lowpass';
    f.frequency.setValueAtTime(4200, t);
    f.frequency.exponentialRampToValueAtTime(900, t + Math.min(0.35, dur));
    f.Q.value = 1.1;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g2.gain.value = 0.32;
    o.connect(f); o2.connect(g2); g2.connect(f);
    f.connect(g); g.connect(leadBus);
    o.start(t); o2.start(t);
    o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }

  function chime(freq, t, gain) {
    // 碰铃：正弦泛音叠加，敲在重拍上提亮
    [1, 2.01, 3.02].forEach((m, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(freq * m, t);
      const gg = gain * [1, 0.45, 0.2][i];
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gg, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9 / (1 + i * 0.6));
      o.connect(g).connect(leadBus);
      o.start(t); o.stop(t + 1.4);
    });
  }

  function bassNote(freq, t, dur, gain) {
    // 电子低音：锯齿波经低通 + 正弦基频
    const o = ctx.createOscillator(), o2 = ctx.createOscillator();
    const f = ctx.createBiquadFilter(), g = ctx.createGain(), g2 = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(freq, t);
    o2.type = 'sine'; o2.frequency.setValueAtTime(freq, t);
    f.type = 'lowpass';
    f.frequency.setValueAtTime(560, t);
    f.frequency.exponentialRampToValueAtTime(220, t + dur);
    f.Q.value = 1.8;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g2.gain.value = 0.8;
    o.connect(f).connect(g);
    o2.connect(g2).connect(g);
    g.connect(musicBus);
    o.start(t); o2.start(t);
    o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }

  function kick(t, gain) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.11);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    o.connect(g).connect(musicBus);
    o.start(t); o.stop(t + 0.25);
  }

  function clap(t, gain) {
    // 拍手/小军鼓：带通噪声 + 一点鼓腔音
    noise(t, 0.032, { gain: gain * 0.7, freq: 1900, type: 'bandpass', q: 1.4, bus: musicBus });
    noise(t + 0.014, 0.13, { gain, freq: 1700, type: 'bandpass', q: 1.1, bus: musicBus });
    tone(190, t, 0.08, { type: 'triangle', gain: gain * 0.5, bus: musicBus });
  }

  function hat(t, gain) {
    noise(t, 0.045, { gain, freq: 7800, type: 'highpass', q: 0.7, bus: musicBus });
  }

  function wood(t, gain) {
    // 木鱼/梆子
    tone(1050, t, 0.055, { type: 'triangle', gain, to: 760, bus: musicBus });
    noise(t, 0.03, { gain: gain * 0.4, freq: 1800, type: 'bandpass', q: 2.5, bus: musicBus });
  }

  function crash(t, gain) {
    noise(t, 1.1, { gain, freq: 5200, type: 'highpass', q: 0.5, bus: musicBus });
  }

  function pad(names, t, dur, gain) {
    // 和弦铺底：每个音两把轻微失谐的振荡器，经低通慢起慢落
    const a = 0.16, r = 0.28;
    names.forEach(nm => {
      const freq = N[nm];
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = 1200; f.Q.value = 0.5;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gain, t + a);
      g.gain.setValueAtTime(gain, t + dur - r);
      g.gain.linearRampToValueAtTime(0.0001, t + dur);
      [-7, 7].forEach((cents, i) => {
        const o = ctx.createOscillator();
        o.type = i === 0 ? 'triangle' : 'sawtooth';
        o.frequency.setValueAtTime(freq, t);
        o.detune.setValueAtTime(cents, t);
        const og = ctx.createGain(); og.gain.value = i === 0 ? 0.7 : 0.3;
        o.connect(og).connect(f);
        o.start(t); o.stop(t + dur + 0.05);
      });
      f.connect(g).connect(musicBus);
    });
  }

  function schedule() {
    if (!ctx) return;
    while (nextT < ctx.currentTime + 0.34) {
      const step = stepIdx % STEPS;
      const bar = (step / 8) | 0;
      const s = step % 8;
      const sec = (bar / 8) | 0;          // 0:A 1:A2 2:B 3:A'
      const t = nextT;

      // 主旋律（重拍叠高八度碰铃）
      const m = MELODY[step];
      if (m !== '-') {
        leadPluck(N[m], t, 0.3, STEP_DUR * 2.4);
        if (sec >= 1 && s === 0) chime(N[m] * 2, t + 0.008, 0.06);
        else if (sec >= 2 && s === 4) chime(N[m] * 2, t + 0.008, 0.04);
      }

      // 低音线
      const bp = sec === 0 ? BASS_LIGHT[s] : BASS_FULL[s];
      if (bp) {
        const root = N[BASS_ROOT[CHORDS[bar]]];
        bassNote(bp === 'o' ? root * 2 : root, t, (bp === 'o' ? 0.9 : 1.5) * STEP_DUR, 0.26);
      }

      // 每小节第一拍：铺和弦，副歌与回归段加镲
      if (s === 0) {
        pad(CHORD_TONES[CHORDS[bar]], t, BAR_DUR, [0.045, 0.06, 0.075, 0.075][sec]);
        if (sec >= 2 || bar === 0) crash(t, bar === 0 ? 0.05 : 0.07);
      }

      // 鼓组
      if (s === 0 || s === 4 || (sec >= 2 && (s === 2 || s === 6))) kick(t, 0.34);
      if ((s === 2 || s === 6) && sec >= 1) clap(t, 0.13);
      if (s % 2 === 1) hat(t, [0.045, 0.055, 0.07, 0.07][sec]);
      else if (sec >= 2) hat(t, 0.03);
      if (sec === 0 && (s === 2 || s === 6)) wood(t, 0.09);
      if (sec === 1 && s === 5) wood(t, 0.06);
      if (bar === BARS - 1 && s >= 6) clap(t, 0.085);     // 循环收尾小过门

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
