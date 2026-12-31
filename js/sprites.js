/* 羊羊庙会 · 全部 SVG 美术素材 */
window.Sprites = (function () {
  'use strict';
  let _n = 0;
  const uid = p => p + (++_n);

  const star4 = (x, y, s, c = '#ffe9a6', o = 1) =>
    `<path d="M${x},${y - s} Q${x},${y} ${x + s},${y} Q${x},${y} ${x},${y + s} Q${x},${y} ${x - s},${y} Q${x},${y} ${x},${y - s} Z" fill="${c}" opacity="${o}"/>`;

  /* ============ 迷你元宝（本地坐标，宽约 88） ============ */
  function ingotGroup(u, x, y, s = 1, rot = 0, cls = '') {
    return `<g class="${cls}" transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
      <path d="M-44,2 C-38,24 -22,32 0,32 C22,32 38,24 44,2 C34,12 20,15 0,15 C-20,15 -34,12 -44,2 Z" fill="url(#${u}i)" stroke="#9a6512" stroke-width="2.5" stroke-linejoin="round"/>
      <ellipse cx="0" cy="3" rx="21" ry="14" fill="url(#${u}ib)" stroke="#9a6512" stroke-width="2.5"/>
      <path d="M-28,12 Q-20,24 -8,26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/>
    </g>`;
  }

  /* ============================================================
   * 1. 羊羊石狮
   * ============================================================ */
  function sheepLion(prop) {
    const u = uid('sl');
    const propArt = prop === 'ball'
      ? `<circle cx="70" cy="204" r="15" fill="#cfdcd4" stroke="#7b8f86" stroke-width="2.5"/>
         <path d="M62,200 Q70,192 79,199 M64,209 Q72,215 78,208" fill="none" stroke="#8fa198" stroke-width="2.2" stroke-linecap="round"/>
         <ellipse cx="90" cy="202" rx="15" ry="10" fill="#c3d2c8" stroke="#7b8f86" stroke-width="2.5"/>`
      : `<g transform="translate(136,206) scale(0.42)">
           <path d="M-44,2 C-38,24 -22,32 0,32 C22,32 38,24 44,2 C34,12 20,15 0,15 C-20,15 -34,12 -44,2 Z" fill="#f5bd3e" stroke="#9a6512" stroke-width="5" stroke-linejoin="round"/>
           <ellipse cx="0" cy="3" rx="21" ry="14" fill="#ffe27a" stroke="#9a6512" stroke-width="5"/>
         </g>
         <ellipse cx="131" cy="201" rx="14" ry="10" fill="#c3d2c8" stroke="#7b8f86" stroke-width="2.5"/>`;

    return `<svg viewBox="0 0 220 262" xmlns="http://www.w3.org/2000/svg" class="svg-sheep-lion">
  <defs>
    <linearGradient id="${u}p" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#9fb1a8"/><stop offset="1" stop-color="#6f8179"/>
    </linearGradient>
    <linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d7e3da"/><stop offset="1" stop-color="#b3c5bb"/>
    </linearGradient>
  </defs>

  <!-- 底座 -->
  <rect x="16" y="236" width="188" height="24" rx="8" fill="#5c6e67"/>
  <rect x="26" y="222" width="168" height="20" rx="7" fill="url(#${u}p)"/>
  <rect x="34" y="210" width="152" height="18" rx="7" fill="#a9bbb1"/>
  <path d="M40,216 H180" stroke="#e9b84a" stroke-width="3" stroke-linecap="round" opacity=".75"/>
  <path d="M50,232 q6,-5 12,0 q6,5 12,0 M146,232 q6,-5 12,0 q6,5 12,0" fill="none" stroke="#4d5f58" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>

  <!-- 尾巴 -->
  <circle cx="170" cy="180" r="13" fill="#c3d2c8" stroke="#7b8f86" stroke-width="2.5"/>

  <!-- 身体羊毛 -->
  <circle cx="68" cy="186" r="21" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
  <circle cx="152" cy="186" r="21" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
  <circle cx="90" cy="176" r="23" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
  <circle cx="130" cy="176" r="23" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
  <circle cx="110" cy="192" r="25" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
  <ellipse cx="110" cy="172" rx="36" ry="34" fill="#e2ebe2" stroke="#7b8f86" stroke-width="2.5"/>

  <!-- 前腿 -->
  <rect x="82" y="172" width="22" height="38" rx="10" fill="#cfdcd3" stroke="#7b8f86" stroke-width="2.5"/>
  <rect x="116" y="172" width="22" height="38" rx="10" fill="#cfdcd3" stroke="#7b8f86" stroke-width="2.5"/>
  <path d="M88,206 v-6 M96,206 v-6 M122,206 v-6 M130,206 v-6" stroke="#7b8f86" stroke-width="2.2" stroke-linecap="round"/>

  <!-- 道具 -->
  ${propArt}

  <!-- 铃铛项圈 -->
  <path d="M76,142 Q110,164 144,142 L140,154 Q110,174 80,154 Z" fill="#c8241f" stroke="#7c1010" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="110" cy="161" r="8.5" fill="#f5c453" stroke="#9a6512" stroke-width="2.5"/>
  <path d="M104,161 h12 M110,161 v4" stroke="#9a6512" stroke-width="2" stroke-linecap="round"/>
  <circle cx="110" cy="163.5" r="1.8" fill="#9a6512"/>

  <!-- 头 -->
  <g class="sl-head">
    <!-- 耳朵 -->
    <g transform="rotate(-24 62 112)"><ellipse cx="60" cy="112" rx="15" ry="10" fill="#c3d2c8" stroke="#7b8f86" stroke-width="2.5"/><ellipse cx="60" cy="112" rx="8" ry="5" fill="#f4b7ac"/></g>
    <g transform="rotate(24 158 112)"><ellipse cx="160" cy="112" rx="15" ry="10" fill="#c3d2c8" stroke="#7b8f86" stroke-width="2.5"/><ellipse cx="160" cy="112" rx="8" ry="5" fill="#f4b7ac"/></g>
    <!-- 羊角 -->
    <path d="M78,82 C60,80 50,64 60,52 C70,42 86,50 84,64 C83,71 74,72 70,66" fill="none" stroke="#c9a25c" stroke-width="8" stroke-linecap="round"/>
    <path d="M78,82 C60,80 50,64 60,52 C70,42 86,50 84,64" fill="none" stroke="#ffe08a" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <path d="M142,82 C160,80 170,64 160,52 C150,42 134,50 136,64 C137,71 146,72 150,66" fill="none" stroke="#c9a25c" stroke-width="8" stroke-linecap="round"/>
    <path d="M142,82 C160,80 170,64 160,52 C150,42 134,50 136,64" fill="none" stroke="#ffe08a" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <!-- 羊毛鬃圈 -->
    <circle cx="110" cy="56" r="21" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
    <circle cx="82" cy="66" r="18" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
    <circle cx="138" cy="66" r="18" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
    <circle cx="66" cy="88" r="17" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
    <circle cx="154" cy="88" r="17" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
    <circle cx="62" cy="112" r="14" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
    <circle cx="158" cy="112" r="14" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
    <circle cx="72" cy="134" r="15" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
    <circle cx="148" cy="134" r="15" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
    <circle cx="90" cy="144" r="14" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
    <circle cx="130" cy="144" r="14" fill="url(#${u}w)" stroke="#7b8f86" stroke-width="2.5"/>
    <!-- 脸 -->
    <ellipse cx="110" cy="108" rx="36" ry="32" fill="#f4f7ee" stroke="#7b8f86" stroke-width="2.5"/>
    <!-- 眼睛 -->
    <g class="sl-eyes">
      <circle cx="95" cy="106" r="6.5" fill="#2e2620"/>
      <circle cx="92.8" cy="103.5" r="2.3" fill="#fff"/>
      <circle cx="97.2" cy="108.4" r="1.1" fill="#fff" opacity=".85"/>
      <circle cx="125" cy="106" r="6.5" fill="#2e2620"/>
      <circle cx="122.8" cy="103.5" r="2.3" fill="#fff"/>
      <circle cx="127.2" cy="108.4" r="1.1" fill="#fff" opacity=".85"/>
    </g>
    <ellipse cx="84" cy="120" rx="7" ry="4" fill="#ff9d8a" opacity=".6"/>
    <ellipse cx="136" cy="120" rx="7" ry="4" fill="#ff9d8a" opacity=".6"/>
    <path d="M106,114 Q110,112 114,114 L110,119 Z" fill="#a8705f"/>
    <path d="M110,119 Q106,125 100,122 M110,119 Q114,125 120,122" fill="none" stroke="#5a4034" stroke-width="2.4" stroke-linecap="round"/>
    <!-- 刘海 -->
    <circle cx="101" cy="81" r="9" fill="#dbe6dd" stroke="#7b8f86" stroke-width="2.2"/>
    <circle cx="111" cy="77" r="10" fill="#dbe6dd" stroke="#7b8f86" stroke-width="2.2"/>
    <circle cx="121" cy="82" r="8" fill="#dbe6dd" stroke="#7b8f86" stroke-width="2.2"/>
  </g>
</svg>`;
  }

  /* ============================================================
   * 2. 庙门屋顶
   * ============================================================ */
  function roofSVG() {
    const u = uid('rf');
    let ribs = '', tiles = '';
    for (let xb = 58; xb <= 462; xb += 22) {
      const xt = 260 + (xb - 260) * 0.68;
      ribs += `<path d="M${xt},30 L${xb},106" stroke="#b97a1e" stroke-width="2.4" opacity=".5" stroke-linecap="round"/>`;
      ribs += `<path d="M${xt + 5},30 L${xb + 5},106" stroke="#fff3c4" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>`;
      tiles += `<circle cx="${xb}" cy="117" r="7" fill="#f3c453" stroke="#a8701f" stroke-width="2"/><circle cx="${xb}" cy="117" r="2.4" fill="#b97a1e"/>`;
    }
    return `<svg viewBox="0 0 520 150" xmlns="http://www.w3.org/2000/svg" class="svg-roof">
  <defs>
    <linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe08a"/><stop offset=".45" stop-color="#eeb23c"/><stop offset="1" stop-color="#c07f1f"/>
    </linearGradient>
    <linearGradient id="${u}r" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d92b22"/><stop offset="1" stop-color="#9c1414"/>
    </linearGradient>
  </defs>
  <!-- 飞檐主体 -->
  <path d="M96,26 L424,26 L468,84 Q486,96 516,88 Q504,114 468,116 L52,116 Q16,114 4,88 Q34,96 52,84 Z" fill="url(#${u}g)" stroke="#8a5514" stroke-width="3" stroke-linejoin="round"/>
  <path d="M96,26 L424,26 L432,38 L88,38 Z" fill="#fff0b8" opacity=".45"/>
  ${ribs}
  ${tiles}
  <!-- 檐口 -->
  <path d="M40,104 L480,104 L472,118 L48,118 Z" fill="#7a1712"/>
  <path d="M44,106 L476,106" stroke="#f5c453" stroke-width="3" opacity=".9"/>
  <!-- 屋脊 -->
  <rect x="88" y="12" width="344" height="18" rx="9" fill="url(#${u}r)" stroke="#7c0c10" stroke-width="2.5"/>
  <path d="M100,21 H420" stroke="#f5c453" stroke-width="3" stroke-dasharray="3 10" stroke-linecap="round" opacity=".9"/>
  <!-- 脊兽 -->
  <circle cx="164" cy="11" r="6" fill="#f5c453" stroke="#8a5514" stroke-width="2"/>
  <circle cx="188" cy="11" r="6" fill="#f5c453" stroke="#8a5514" stroke-width="2"/>
  <circle cx="332" cy="11" r="6" fill="#f5c453" stroke="#8a5514" stroke-width="2"/>
  <circle cx="356" cy="11" r="6" fill="#f5c453" stroke="#8a5514" stroke-width="2"/>
  <!-- 鸱吻 -->
  <path d="M94,24 C80,22 72,10 80,0 C92,4 98,12 102,16 Z" fill="#f5c453" stroke="#8a5514" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M426,24 C440,22 448,10 440,0 C428,4 422,12 418,16 Z" fill="#f5c453" stroke="#8a5514" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- 宝顶 -->
  <circle cx="260" cy="10" r="12" fill="url(#${u}g)" stroke="#8a5514" stroke-width="2.5"/>
  <circle cx="260" cy="10" r="4.5" fill="#e6392c"/>
  ${star4(260, 10, 22, '#fff3c4', 0.35)}
</svg>`;
  }

  /* ============================================================
   * 3. 门扇
   * ============================================================ */
  function doorLeaf(isRight) {
    const u = uid('dl');
    let studs = '';
    [46, 80, 114].forEach(cx => {
      [54, 108, 162, 216, 270].forEach(cy => {
        studs += `<circle cx="${cx}" cy="${cy}" r="9.5" fill="url(#${u}s)" stroke="#8a5514" stroke-width="2"/>
                  <circle cx="${cx - 3}" cy="${cy - 3}" r="2.6" fill="#fff" opacity=".75"/>`;
      });
    });
    // 右门扇 SVG 在 CSS 里做了 scaleX(-1) 镜像，两扇都用 130 才能在门缝两侧对称
    const kx = 130;
    return `<svg viewBox="0 0 160 340" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" class="svg-leaf">
  <defs>
    <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c52620"/><stop offset=".5" stop-color="#a51819"/><stop offset="1" stop-color="#841012"/>
    </linearGradient>
    <linearGradient id="${u}o" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/>
    </linearGradient>
    <radialGradient id="${u}s" cx=".35" cy=".3" r=".8">
      <stop offset="0" stop-color="#fff0b8"/><stop offset=".55" stop-color="#eab646"/><stop offset="1" stop-color="#a8701f"/>
    </radialGradient>
    <linearGradient id="${u}k" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#c08a2a"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="160" height="340" fill="url(#${u}b)"/>
  <rect x="0" y="0" width="160" height="340" fill="url(#${u}o)"/>
  <rect x="9" y="9" width="142" height="322" rx="5" fill="none" stroke="#f3c453" stroke-width="3.5" opacity=".85"/>
  <rect x="18" y="18" width="124" height="304" rx="4" fill="#000" opacity=".08" stroke="#7c0e10" stroke-width="2"/>
  ${studs}
  <!-- 铺首衔环 -->
  <circle cx="${kx}" cy="176" r="21" fill="url(#${u}k)" stroke="#8a5514" stroke-width="2.5"/>
  <circle cx="${kx}" cy="176" r="14" fill="#d99a2e" stroke="#8a5514" stroke-width="2"/>
  <circle cx="${kx - 4}" cy="172" r="2.4" fill="#7c4a10"/><circle cx="${kx + 4}" cy="172" r="2.4" fill="#7c4a10"/>
  <circle cx="${kx}" cy="193" r="15" fill="none" stroke="#ffe08a" stroke-width="5.5"/>
  <path d="M${kx},208 v16" stroke="#f3c453" stroke-width="3" stroke-linecap="round"/>
  <path d="M${kx - 6},226 L${kx},236 L${kx + 6},226 Z" fill="#e6392c" stroke="#8a1414" stroke-width="1.5"/>
  <rect x="10" y="320" width="140" height="12" fill="#5f0e10" opacity=".65"/>
</svg>`;
  }

  /* ============================================================
   * 4. 灯笼
   * ============================================================ */
  function lanternSVG(ch = '福') {
    const u = uid('ln');
    return `<svg viewBox="0 0 100 176" xmlns="http://www.w3.org/2000/svg" class="svg-lantern">
  <defs>
    <radialGradient id="${u}b" cx=".42" cy=".36" r=".75">
      <stop offset="0" stop-color="#ff6a4a"/><stop offset=".45" stop-color="#d92b22"/><stop offset="1" stop-color="#8f1014"/>
    </radialGradient>
    <linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#c98f2c"/>
    </linearGradient>
  </defs>
  <path d="M50,0 V16" stroke="#f3c453" stroke-width="3"/>
  <rect x="34" y="14" width="32" height="11" rx="4" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2"/>
  <ellipse cx="50" cy="70" rx="40" ry="46" fill="url(#${u}b)" stroke="#7c0c10" stroke-width="2.5"/>
  <path d="M50,26 C36,42 36,98 50,114 M50,26 C64,42 64,98 50,114 M28,34 C14,52 14,88 28,106 M72,34 C86,52 86,88 72,106" fill="none" stroke="#7c0c10" stroke-width="2" opacity=".35"/>
  <circle cx="50" cy="70" r="19" fill="#ffe08a" opacity=".92"/>
  <text x="50" y="80" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="26" fill="#b3161b">${ch}</text>
  <rect x="34" y="114" width="32" height="11" rx="4" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2"/>
  <path d="M50,125 V140" stroke="#f3c453" stroke-width="3.5"/>
  <circle cx="50" cy="143" r="6" fill="#f3c453" stroke="#a8701f" stroke-width="2"/>
  <path d="M43,150 L50,174 L57,150 Z" fill="#e6392c" stroke="#8a1414" stroke-width="1.8"/>
  <path d="M50,152 V170" stroke="#ffb37a" stroke-width="1.6"/>
</svg>`;
  }

  /* ============================================================
   * 5. 财神爷
   * ============================================================ */
  function godSVG() {
    const u = uid('gd');
    return `<svg viewBox="0 0 300 450" xmlns="http://www.w3.org/2000/svg" class="svg-god">
  <defs>
    <linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3c2"/><stop offset="1" stop-color="#f6c193"/></linearGradient>
    <linearGradient id="${u}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#de2e23"/><stop offset=".55" stop-color="#bb1b1c"/><stop offset="1" stop-color="#8f1014"/></linearGradient>
    <linearGradient id="${u}rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c21d1d"/><stop offset="1" stop-color="#861014"/></linearGradient>
    <linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#f5c453"/><stop offset="1" stop-color="#cd8f2c"/></linearGradient>
    <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b382f"/><stop offset="1" stop-color="#261915"/></linearGradient>
    <linearGradient id="${u}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".6" stop-color="#f5bd3e"/><stop offset="1" stop-color="#d68c1c"/></linearGradient>
    <radialGradient id="${u}ib" cx=".4" cy="3" r=".8" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6c4"/><stop offset=".6" stop-color="#fbcf55"/><stop offset="1" stop-color="#e19a23"/></radialGradient>
  </defs>

  <!-- 帽翅 -->
  <g class="god-wing wing-l">
    <path d="M110,64 C90,54 60,56 40,66 C30,71 33,84 46,84 C68,82 92,82 112,86 Z" fill="url(#${u}rd)" stroke="#7c0c10" stroke-width="3"/>
    <path d="M104,71 C86,63 64,65 48,74" fill="none" stroke="#f5c453" stroke-width="3" stroke-linecap="round" opacity=".9"/>
    <circle cx="44" cy="75" r="5" fill="url(#${u}g)"/>
  </g>
  <g transform="translate(300,0) scale(-1,1)"><g class="god-wing wing-r">
    <path d="M110,64 C90,54 60,56 40,66 C30,71 33,84 46,84 C68,82 92,82 112,86 Z" fill="url(#${u}rd)" stroke="#7c0c10" stroke-width="3"/>
    <path d="M104,71 C86,63 64,65 48,74" fill="none" stroke="#f5c453" stroke-width="3" stroke-linecap="round" opacity=".9"/>
    <circle cx="44" cy="75" r="5" fill="url(#${u}g)"/>
  </g></g>

  <!-- 鞋 -->
  <ellipse cx="106" cy="437" rx="26" ry="11" fill="#2f2622"/>
  <ellipse cx="194" cy="437" rx="26" ry="11" fill="#2f2622"/>

  <!-- 红袍 -->
  <path d="M108,222 C82,232 68,268 60,310 C52,352 42,386 36,420 Q150,444 264,420 C258,386 248,352 240,310 C232,268 218,232 192,222 Q150,240 108,222 Z" fill="url(#${u}r)" stroke="#7c0c10" stroke-width="3"/>
  <path d="M108,222 C82,232 68,268 60,310 C52,352 42,386 36,420 Q70,428 96,430 C82,380 88,300 118,236 Z" fill="#5f0a0d" opacity=".22"/>
  <path d="M40,398 Q150,420 260,398 L264,420 Q150,444 36,420 Z" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2"/>
  <path d="M52,410 Q150,428 248,410" fill="none" stroke="#a8701f" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round" opacity=".8"/>
  <!-- 袍上铜钱纹 -->
  <g opacity=".5">
    <g transform="translate(92,356)"><circle r="11" fill="#ffe08a" stroke="#b8802a" stroke-width="2"/><rect x="-4" y="-4" width="8" height="8" fill="#a51417"/></g>
    <g transform="translate(208,356)"><circle r="11" fill="#ffe08a" stroke="#b8802a" stroke-width="2"/><rect x="-4" y="-4" width="8" height="8" fill="#a51417"/></g>
    <g transform="translate(96,394)"><circle r="10" fill="#ffe08a" stroke="#b8802a" stroke-width="2"/><rect x="-3.5" y="-3.5" width="7" height="7" fill="#a51417"/></g>
    <g transform="translate(204,394)"><circle r="10" fill="#ffe08a" stroke="#b8802a" stroke-width="2"/><rect x="-3.5" y="-3.5" width="7" height="7" fill="#a51417"/></g>
  </g>
  <!-- 福字团花 -->
  <circle cx="150" cy="334" r="43" fill="url(#${u}g)" stroke="#a8701f" stroke-width="3"/>
  <circle cx="150" cy="334" r="33" fill="#c01c1c" stroke="#ffe9a0" stroke-width="2.5"/>
  <text x="150" y="351" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="46" fill="#ffe9a0">财</text>

  <!-- 左袖 + 元宝 -->
  <path d="M112,226 C74,232 42,262 34,304 C30,330 46,348 72,342 C96,336 110,308 116,276 Z" fill="url(#${u}rd)" stroke="#7c0c10" stroke-width="3"/>
  <path d="M36,306 C40,330 54,345 74,342 L77,330 C58,332 48,320 46,302 Z" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2"/>
  <g class="god-ingot">
    <circle cx="64" cy="314" r="15" fill="#ffd7b3" stroke="#d99a6e" stroke-width="2.5"/>
    ${ingotGroup(u, 58, 292, 0.98, -8)}
  </g>

  <!-- 右袖 + 卷轴 -->
  <g transform="translate(300,0) scale(-1,1)">
    <path d="M112,226 C74,232 42,262 34,304 C30,330 46,348 72,342 C96,336 110,308 116,276 Z" fill="url(#${u}rd)" stroke="#7c0c10" stroke-width="3"/>
    <path d="M36,306 C40,330 54,345 74,342 L77,330 C58,332 48,320 46,302 Z" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2"/>
  </g>
  <g class="god-scroll" transform="rotate(5 240 280)">
    <rect x="220" y="234" width="40" height="98" fill="#fff1d0" stroke="#b98a3c" stroke-width="2.5"/>
    <rect x="214" y="224" width="52" height="13" rx="6.5" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2"/>
    <rect x="214" y="329" width="52" height="13" rx="6.5" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2"/>
    <g font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="19" fill="#b3161b" text-anchor="middle">
      <text x="240" y="262">招</text><text x="240" y="284">财</text><text x="240" y="306">进</text><text x="240" y="327">宝</text>
    </g>
    <circle cx="224" cy="302" r="13" fill="#ffd7b3" stroke="#d99a6e" stroke-width="2.5"/>
  </g>

  <!-- 领口 -->
  <path d="M114,220 L150,264 L138,274 L100,232 Z" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M186,220 L150,264 L162,274 L200,232 Z" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="150" cy="270" r="7" fill="#ffe9a0" stroke="#a8701f" stroke-width="2"/>

  <!-- 耳朵 -->
  <ellipse cx="86" cy="160" rx="11" ry="15" fill="#f6c193" stroke="#d99a6e" stroke-width="2"/>
  <ellipse cx="214" cy="160" rx="11" ry="15" fill="#f6c193" stroke="#d99a6e" stroke-width="2"/>

  <!-- 头 -->
  <g class="god-head">
    <ellipse cx="150" cy="158" rx="65" ry="60" fill="url(#${u}s)"/>
    <ellipse cx="150" cy="180" rx="46" ry="34" fill="url(#${u}s)"/>
    <ellipse cx="105" cy="178" rx="14" ry="9" fill="#ff8f7e" opacity=".5"/>
    <ellipse cx="195" cy="178" rx="14" ry="9" fill="#ff8f7e" opacity=".5"/>
    <g class="god-eyes">
      <ellipse cx="123" cy="158" rx="9.5" ry="11" fill="#2e211b"/>
      <circle cx="120" cy="154" r="3.6" fill="#fff"/>
      <circle cx="126.5" cy="162.5" r="1.8" fill="#fff" opacity=".85"/>
      <ellipse cx="177" cy="158" rx="9.5" ry="11" fill="#2e211b"/>
      <circle cx="174" cy="154" r="3.6" fill="#fff"/>
      <circle cx="180.5" cy="162.5" r="1.8" fill="#fff" opacity=".85"/>
    </g>
    <path d="M108,139 Q123,130 137,137" fill="none" stroke="#3a2a24" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M192,139 Q177,130 163,137" fill="none" stroke="#3a2a24" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="150" cy="170" rx="5.5" ry="4.5" fill="#f0a67f"/>
    <path d="M136,188 Q150,206 164,188 Q150,195 136,188 Z" fill="#9c2f2a" stroke="#7a2a22" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M149,183 Q135,178 127,187 Q120,194 129,194" fill="none" stroke="#3a2a24" stroke-width="5" stroke-linecap="round"/>
    <path d="M151,183 Q165,178 173,187 Q180,194 171,194" fill="none" stroke="#3a2a24" stroke-width="5" stroke-linecap="round"/>
    <g class="god-beard">
      <path d="M127,208 Q150,218 173,208 Q183,234 168,256 Q158,270 150,272 Q142,270 132,256 Q117,234 127,208 Z" fill="url(#${u}b)" stroke="#241713" stroke-width="2.5"/>
      <path d="M138,226 Q150,234 162,226 M140,242 Q150,250 160,242" fill="none" stroke="#6f5647" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
    </g>
  </g>

  <!-- 财神帽 -->
  <g class="god-hat">
    <path d="M92,86 C88,52 112,32 150,32 C188,32 212,52 208,86 Z" fill="url(#${u}rd)" stroke="#7c0c10" stroke-width="3"/>
    <path d="M99,74 C98,54 117,42 150,42 C183,42 202,54 201,74" fill="none" stroke="#f5c453" stroke-width="3" opacity=".55"/>
    <rect x="90" y="70" width="120" height="16" rx="7" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2"/>
    <circle cx="102" cy="78" r="4" fill="#5fc7b0" stroke="#2c7a68" stroke-width="1.5"/>
    <circle cx="198" cy="78" r="4" fill="#5fc7b0" stroke="#2c7a68" stroke-width="1.5"/>
    <circle cx="150" cy="60" r="17" fill="#ffe9a0" stroke="#a8701f" stroke-width="2.5"/>
    <text x="150" y="67.5" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="22" fill="#b3161b">财</text>
    <circle cx="150" cy="29" r="11" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2.5"/>
    <circle cx="150" cy="29" r="4.5" fill="#e6392c"/>
    <path d="M86,84 Q108,94 130,88 Q150,102 170,88 Q192,94 214,84 Q222,102 196,106 Q150,120 104,106 Q78,102 86,84 Z" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2.5" stroke-linejoin="round"/>
    <ellipse cx="150" cy="100" rx="13" ry="8" fill="#ffe9a0" stroke="#a8701f" stroke-width="1.5"/>
    <text x="150" y="104" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="12" fill="#b3161b">宝</text>
  </g>

  ${star4(48, 152, 7, '#ffe9a6', 0.9)}
  ${star4(252, 122, 8, '#ffe9a6', 0.9)}
  ${star4(264, 226, 5, '#ffe9a6', 0.8)}
  ${star4(36, 252, 5, '#ffe9a6', 0.8)}
</svg>`;
  }

  /* ============================================================
   * 6. 供桌（含鼎、供品）
   * ============================================================ */
  function tableSVG() {
    const u = uid('tb');
    // 香灰 / 香
    function dumpling(x, y, s = 1, r = 0) {
      return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})">
        <path d="M-14,4 Q-12,-9 0,-12 Q12,-9 14,4 Q0,11 -14,4 Z" fill="#fff8e8" stroke="#d3ab7c" stroke-width="2"/>
        <path d="M-6,-9 Q-5,-4 -3,-2 M0,-11 V-3 M6,-9 Q5,-4 3,-2" fill="none" stroke="#d3ab7c" stroke-width="1.6" stroke-linecap="round"/>
      </g>`;
    }
    let fringe = '';
    for (let x = 20; x <= 460; x += 16) {
      fringe += `<rect x="${x}" y="228" width="9" height="9" rx="2" fill="${(x / 16) % 2 < 1 ? '#f3c453' : '#e8a82e'}" opacity=".95"/>`;
    }
    let smoke = '';
    const smokePaths = [
      'M217,-28 C207,-44 227,-56 216,-76 C208,-92 224,-102 218,-120',
      'M240,-40 C230,-58 252,-70 240,-92 C232,-108 250,-118 244,-138',
      'M263,-28 C273,-44 253,-56 264,-76 C272,-92 256,-102 262,-120'
    ];
    smokePaths.forEach((d, i) => {
      smoke += `<path class="inc-smoke s${i + 1}" d="${d}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="4.5" stroke-linecap="round"/>`;
    });
    const tips = [[217, -28], [240, -40], [263, -28]];
    let tipGlow = '', tipDot = '';
    tips.forEach(t => {
      tipGlow += `<circle class="inc-glow" cx="${t[0]}" cy="${t[1]}" r="11" fill="url(#${u}fg)"/>`;
      tipDot += `<circle class="inc-tip" cx="${t[0]}" cy="${t[1]}" r="3.6" fill="#8a4638"/>`;
    });

    return `<svg id="table-svg" viewBox="-10 -64 500 300" xmlns="http://www.w3.org/2000/svg" class="svg-table">
  <defs>
    <linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a2a1c"/><stop offset="1" stop-color="#6f1712"/></linearGradient>
    <linearGradient id="${u}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d92b22"/><stop offset=".6" stop-color="#b3161b"/><stop offset="1" stop-color="#8a1014"/></linearGradient>
    <linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".55" stop-color="#f3c453"/><stop offset="1" stop-color="#c08a2a"/></linearGradient>
    <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c366"/><stop offset=".45" stop-color="#c58f36"/><stop offset="1" stop-color="#7d4f1a"/></linearGradient>
    <radialGradient id="${u}fg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffb347" stop-opacity=".9"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
    <radialGradient id="${u}o" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffc266"/><stop offset=".6" stop-color="#ff8f1f"/><stop offset="1" stop-color="#d96a08"/></radialGradient>
    <radialGradient id="${u}a" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ff8a70"/><stop offset=".55" stop-color="#e6392f"/><stop offset="1" stop-color="#a81a1a"/></radialGradient>
    <linearGradient id="${u}f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f5b04a"/><stop offset=".5" stop-color="#e2801f"/><stop offset="1" stop-color="#b85a12"/></linearGradient>
  </defs>

  <!-- 桌面 -->
  <path d="M30,54 L450,54 L478,92 L2,92 Z" fill="url(#${u}w)" stroke="#5f120f" stroke-width="2.5"/>
  <path d="M52,60 L428,60" stroke="#fff" stroke-width="2" opacity=".12"/>
  <rect x="2" y="88" width="476" height="11" rx="4" fill="url(#${u}g)" stroke="#8a5514" stroke-width="2"/>

  <!-- 桌布 -->
  <rect x="10" y="98" width="460" height="132" rx="6" fill="url(#${u}c)" stroke="#7c0c10" stroke-width="2.5"/>
  <path d="M70,100 V226 M140,100 V226 M340,100 V226 M410,100 V226" stroke="#000" stroke-width="2" opacity=".08"/>
  <!-- 桌布金色包角 -->
  <path d="M10,98 L74,98 L10,146 Z" fill="url(#${u}g)" opacity=".9"/>
  <path d="M470,98 L406,98 L470,146 Z" fill="url(#${u}g)" opacity=".9"/>
  <!-- 祥云纹 -->
  <g fill="none" stroke="#f3c453" stroke-width="2.5" stroke-linecap="round" opacity=".55">
    <path d="M96,168 q10,-14 22,-4 q8,-12 20,-2 M384,168 q-10,-14 -22,-4 q-8,-12 -20,-2"/>
    <path d="M116,196 q8,-10 18,-3 M364,196 q-8,-10 -18,-3"/>
  </g>
  <!-- 中央福字 -->
  <circle cx="240" cy="164" r="42" fill="#8f1114" stroke="url(#${u}g)" stroke-width="4.5"/>
  <circle cx="240" cy="164" r="33" fill="none" stroke="#f3c453" stroke-width="1.8" stroke-dasharray="4 5"/>
  <text x="240" y="182" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="50" fill="#ffe9a0">福</text>
  <!-- 流苏 -->
  ${fringe}

  <!-- ======== 供品：左后 橘子 ======== -->
  <g id="food-left-back">
    <ellipse cx="114" cy="70" rx="48" ry="12" fill="#fff3dd" stroke="#e2b85c" stroke-width="2.5"/>
    <ellipse cx="114" cy="69" rx="36" ry="7.5" fill="#f5e0b8"/>
    <circle cx="115" cy="50" r="15" fill="url(#${u}o)" stroke="#b85a08" stroke-width="2"/>
    <circle cx="91" cy="58" r="13" fill="url(#${u}o)" stroke="#b85a08" stroke-width="2"/>
    <circle cx="138" cy="58" r="13" fill="url(#${u}o)" stroke="#b85a08" stroke-width="2"/>
    <ellipse cx="110" cy="44" rx="4" ry="2.4" fill="#fff" opacity=".55" transform="rotate(-25 110 44)"/>
    <ellipse cx="86" cy="53" rx="3.4" ry="2" fill="#fff" opacity=".5" transform="rotate(-25 86 53)"/>
    <path d="M120,36 q8,-9 14,-4 q-6,4 -8,10 Z" fill="#3f9b5a" stroke="#256b3c" stroke-width="1.5"/>
    <circle cx="115" cy="35" r="2.4" fill="#7a4a1a"/>
  </g>

  <!-- ======== 供品：右后 苹果 ======== -->
  <g id="food-right-back">
    <ellipse cx="366" cy="70" rx="48" ry="12" fill="#fff3dd" stroke="#e2b85c" stroke-width="2.5"/>
    <ellipse cx="366" cy="69" rx="36" ry="7.5" fill="#f5e0b8"/>
    <circle cx="367" cy="50" r="15" fill="url(#${u}a)" stroke="#8f1414" stroke-width="2"/>
    <circle cx="343" cy="58" r="13" fill="url(#${u}a)" stroke="#8f1414" stroke-width="2"/>
    <circle cx="390" cy="58" r="13" fill="url(#${u}a)" stroke="#8f1414" stroke-width="2"/>
    <ellipse cx="362" cy="44" rx="4" ry="2.4" fill="#fff" opacity=".6" transform="rotate(-25 362 44)"/>
    <path d="M367,37 q1,-8 5,-10" fill="none" stroke="#6b421c" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M372,34 q10,-6 14,0 q-8,5 -14,2 Z" fill="#3f9b5a" stroke="#256b3c" stroke-width="1.5"/>
  </g>

  <!-- ======== 鼎 ======== -->
  <g id="ding-g" class="g-ding">
    <rect x="176" y="-46" width="128" height="140" fill="transparent"/>
    <!-- 后腿 -->
    <path d="M234,64 L246,64 L244,84 L236,84 Z" fill="#7a4d16"/>
    <!-- 身体 -->
    <path d="M197,26 C195,56 210,76 240,76 C270,76 285,56 283,26 Z" fill="url(#${u}b)" stroke="#7d4f1a" stroke-width="2.5"/>
    <path d="M206,42 Q240,56 274,42" fill="none" stroke="#ffe9a0" stroke-width="2.5" opacity=".7"/>
    <circle cx="217" cy="52" r="3.4" fill="#ffe9a0" opacity=".85"/>
    <circle cx="263" cy="52" r="3.4" fill="#ffe9a0" opacity=".85"/>
    <!-- 前腿 -->
    <path d="M207,58 C202,66 198,76 196,84 L207,84 C209,76 213,68 218,62 Z" fill="url(#${u}b)" stroke="#7d4f1a" stroke-width="2"/>
    <path d="M273,58 C278,66 282,76 284,84 L273,84 C271,76 267,68 262,62 Z" fill="url(#${u}b)" stroke="#7d4f1a" stroke-width="2"/>
    <!-- 双耳 -->
    <path d="M202,22 C194,-10 212,-12 220,-8 L222,1 C215,-2 208,-1 211,18 Z" fill="url(#${u}b)" stroke="#7d4f1a" stroke-width="2"/>
    <path d="M278,22 C286,-10 268,-12 260,-8 L258,1 C265,-2 272,-1 269,18 Z" fill="url(#${u}b)" stroke="#7d4f1a" stroke-width="2"/>
    <!-- 口沿 -->
    <ellipse cx="240" cy="25" rx="45" ry="12.5" fill="#f0c366" stroke="#8a5a1c" stroke-width="2.5"/>
    <ellipse cx="240" cy="25" rx="36" ry="8.6" fill="#cfc2a8"/>
    <ellipse cx="240" cy="26" rx="28" ry="5.5" fill="#b9ab90" opacity=".7"/>
    <!-- 三炷香 -->
    <line x1="229" y1="25" x2="217" y2="-28" stroke="#c05a4a" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="240" y1="23" x2="240" y2="-40" stroke="#c05a4a" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="251" y1="25" x2="263" y2="-28" stroke="#c05a4a" stroke-width="3.2" stroke-linecap="round"/>
    ${tipGlow}${tipDot}
    ${smoke}
  </g>

  <!-- ======== 供品：左前 饺子 ======== -->
  <g id="food-left-front">
    <ellipse cx="52" cy="84" rx="38" ry="10.5" fill="#fff3dd" stroke="#e2b85c" stroke-width="2.5"/>
    <ellipse cx="52" cy="83" rx="28" ry="6.5" fill="#f5e0b8"/>
    ${dumpling(38, 78, 0.95, -8)}
    ${dumpling(68, 78, 0.95, 8)}
    ${dumpling(52, 71, 1, 0)}
  </g>

  <!-- ======== 供品：右前 鱼 ======== -->
  <g id="food-right-front">
    <ellipse cx="428" cy="84" rx="38" ry="10.5" fill="#fff3dd" stroke="#e2b85c" stroke-width="2.5"/>
    <ellipse cx="428" cy="83" rx="28" ry="6.5" fill="#f5e0b8"/>
    <g transform="translate(428,74) rotate(-6)">
      <path d="M22,0 L40,-12 Q36,0 40,12 Z" fill="#e2801f" stroke="#9a4f0e" stroke-width="2" stroke-linejoin="round"/>
      <path d="M-26,0 C-22,-12 -4,-14 12,-8 C22,-4 26,0 26,2 C26,4 22,8 12,11 C-4,16 -22,12 -26,0 Z" fill="url(#${u}f)" stroke="#9a4f0e" stroke-width="2"/>
      <path d="M-4,-9 Q0,0 -4,9 M6,-8 Q10,0 6,9" fill="none" stroke="#ffe9a0" stroke-width="1.8" opacity=".7"/>
      <circle cx="-16" cy="-2" r="2.6" fill="#3a2416"/>
      <circle cx="-16.8" cy="-2.8" r="0.9" fill="#fff"/>
      <path d="M6,-8 L10,-16 L16,-7 Z" fill="#e2801f" stroke="#9a4f0e" stroke-width="1.6" stroke-linejoin="round"/>
    </g>
  </g>

  <!-- 点击热区（由 JS 绑定事件） -->
  <g id="foods-g" class="g-foods"></g>
</svg>`;
  }

  /* ============================================================
   * 7. 第一人称大鼎（上香场景）
   * ============================================================ */
  function povDingSVG() {
    const u = uid('pv');
    let smokePaths = '';
    const sm = [
      'M186,54 C170,26 200,4 182,-28 C168,-54 196,-72 186,-104',
      'M240,30 C222,-2 262,-26 240,-62 C224,-90 256,-112 246,-150',
      'M294,54 C310,26 280,4 298,-28 C312,-54 284,-72 294,-104'
    ];
    sm.forEach((d, i) => {
      smokePaths += `<path class="inc-smoke s${i + 1}" d="${d}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="7" stroke-linecap="round"/>`;
    });
    const tips = [[186, 54], [240, 30], [294, 54]];
    let tipGlow = '', tipDot = '';
    tips.forEach(t => {
      tipGlow += `<circle class="inc-glow" cx="${t[0]}" cy="${t[1]}" r="24" fill="url(#${u}fg)"/>`;
      tipDot += `<circle class="inc-tip" cx="${t[0]}" cy="${t[1]}" r="7.5" fill="#7e4335"/>`;
    });
    let fringe = '';
    for (let x = 8; x <= 470; x += 18) {
      fringe += `<rect x="${x}" y="392" width="10" height="10" rx="2" fill="${Math.floor(x / 18) % 2 ? '#f3c453' : '#e8a82e'}"/>`;
    }
    return `<svg id="pov-ding" viewBox="0 0 480 420" xmlns="http://www.w3.org/2000/svg" class="svg-pov-ding">
  <defs>
    <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5cd76"/><stop offset=".45" stop-color="#c58f36"/><stop offset="1" stop-color="#744815"/></linearGradient>
    <linearGradient id="${u}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d92b22"/><stop offset="1" stop-color="#8a1014"/></linearGradient>
    <linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f2318"/><stop offset="1" stop-color="#5f120f"/></linearGradient>
    <radialGradient id="${u}fg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffb347" stop-opacity=".95"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
  </defs>

  <!-- 桌布 -->
  <rect x="0" y="304" width="480" height="116" fill="url(#${u}c)" stroke="#7c0c10" stroke-width="3"/>
  <rect x="0" y="304" width="480" height="12" fill="#f3c453"/>
  <circle cx="240" cy="372" r="46" fill="#8f1114" stroke="#f3c453" stroke-width="5"/>
  <text x="240" y="392" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="56" fill="#ffe9a0">福</text>
  <path d="M60,344 q12,-16 26,-5 q10,-14 24,-3 M396,344 q-12,-16 -26,-5 q-10,-14 -24,-3" fill="none" stroke="#f3c453" stroke-width="3" stroke-linecap="round" opacity=".6"/>
  ${fringe}
  <!-- 桌面 -->
  <path d="M0,280 L480,280 L480,310 L0,310 Z" fill="url(#${u}w)" stroke="#5f120f" stroke-width="2.5"/>
  <path d="M0,302 L480,302" stroke="#f3c453" stroke-width="3" opacity=".8"/>

  <!-- 大鼎 -->
  <g class="pov-ding-g">
    <!-- 后腿 -->
    <path d="M226,270 L254,270 L250,304 L230,304 Z" fill="#6e4514"/>
    <!-- 鼎身 -->
    <path d="M132,172 C126,244 168,292 240,292 C312,292 354,244 348,172 Z" fill="url(#${u}b)" stroke="#6e4514" stroke-width="4"/>
    <path d="M148,206 Q240,238 332,206" fill="none" stroke="#ffe9a0" stroke-width="4" opacity=".7"/>
    <path d="M160,232 Q240,262 320,232" fill="none" stroke="#ffe9a0" stroke-width="3" opacity=".45" stroke-dasharray="10 8"/>
    <circle cx="188" cy="222" r="11" fill="#ffe9a0" opacity=".8" stroke="#8a5a1c" stroke-width="2.5"/>
    <circle cx="292" cy="222" r="11" fill="#ffe9a0" opacity=".8" stroke="#8a5a1c" stroke-width="2.5"/>
    <!-- 前腿 -->
    <path d="M160,258 C148,280 136,302 128,326 L158,332 C166,306 180,282 194,268 Z" fill="url(#${u}b)" stroke="#6e4514" stroke-width="3.5"/>
    <path d="M320,258 C332,280 344,302 352,326 L322,332 C314,306 300,282 286,268 Z" fill="url(#${u}b)" stroke="#6e4514" stroke-width="3.5"/>
    <!-- 双耳 -->
    <path d="M140,164 C122,92 156,84 178,92 L182,116 C164,110 150,116 160,158 Z" fill="url(#${u}b)" stroke="#6e4514" stroke-width="3.5"/>
    <path d="M340,164 C358,92 324,84 302,92 L298,116 C316,110 330,116 320,158 Z" fill="url(#${u}b)" stroke="#6e4514" stroke-width="3.5"/>
    <!-- 口沿 -->
    <ellipse cx="240" cy="170" rx="114" ry="28" fill="#f5cd76" stroke="#8a5a1c" stroke-width="4"/>
    <ellipse cx="240" cy="170" rx="93" ry="20" fill="#cfc2a8"/>
    <ellipse cx="240" cy="172" rx="74" ry="13" fill="#b9ab90" opacity=".7"/>
    <!-- 三炷大香 -->
    <line x1="206" y1="170" x2="186" y2="54" stroke="#b14a40" stroke-width="8" stroke-linecap="round"/>
    <line x1="240" y1="164" x2="240" y2="30" stroke="#b14a40" stroke-width="8" stroke-linecap="round"/>
    <line x1="274" y1="170" x2="294" y2="54" stroke="#b14a40" stroke-width="8" stroke-linecap="round"/>
    <line x1="206" y1="170" x2="186" y2="54" stroke="#e0897a" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>
    <line x1="240" y1="164" x2="240" y2="30" stroke="#e0897a" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>
    <line x1="274" y1="170" x2="294" y2="54" stroke="#e0897a" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>
    ${tipGlow}${tipDot}
    ${smokePaths}
  </g>
</svg>`;
  }

  /* ============================================================
   * 8. 打火机
   * ============================================================ */
  function lighterSVG() {
    const u = uid('lt');
    return `<svg viewBox="0 0 120 190" xmlns="http://www.w3.org/2000/svg" class="svg-lighter">
  <defs>
    <linearGradient id="${u}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff9a76"/><stop offset=".45" stop-color="#ee4d3d"/><stop offset="1" stop-color="#b8241f"/></linearGradient>
    <linearGradient id="${u}m" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7f9fb"/><stop offset=".5" stop-color="#c3ccd6"/><stop offset="1" stop-color="#8792a0"/></linearGradient>
  </defs>
  <rect x="28" y="66" width="64" height="110" rx="16" fill="url(#${u}b)" stroke="#7c1a14" stroke-width="3.5"/>
  <rect x="37" y="78" width="11" height="78" rx="5.5" fill="#fff" opacity=".28"/>
  <text x="62" y="134" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="30" fill="#ffe08a" opacity=".95">财</text>
  <rect x="28" y="158" width="64" height="18" rx="8" fill="#000" opacity=".14"/>
  <rect x="31" y="32" width="58" height="38" rx="8" fill="url(#${u}m)" stroke="#4c545e" stroke-width="3"/>
  <rect x="40" y="42" width="5" height="12" rx="2" fill="#5c6670"/>
  <rect x="49" y="42" width="5" height="12" rx="2" fill="#5c6670"/>
  <circle cx="64" cy="54" r="10" fill="#dde3ea" stroke="#4c545e" stroke-width="2.5"/>
  <circle cx="64" cy="54" r="2.4" fill="#4c545e"/>
  <rect x="44" y="16" width="34" height="17" rx="7" fill="#e23a30" stroke="#7c1a14" stroke-width="3"/>
  <path d="M52,21 v7 M60,21 v7 M68,21 v7" stroke="#ffd0b8" stroke-width="2" stroke-linecap="round" opacity=".7"/>
</svg>`;
  }

  /* ============================================================
   * 9. 羊羊财神
   * ============================================================ */
  function sheepGodSVG() {
    const u = uid('sg');
    return `<svg viewBox="0 0 220 236" xmlns="http://www.w3.org/2000/svg" class="svg-sheep-god">
  <defs>
    <linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f3e2c2"/></linearGradient>
    <linearGradient id="${u}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#de2e23"/><stop offset="1" stop-color="#96131a"/></linearGradient>
    <linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".55" stop-color="#f3c453"/><stop offset="1" stop-color="#c08a2a"/></linearGradient>
    <linearGradient id="${u}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".6" stop-color="#f5bd3e"/><stop offset="1" stop-color="#d68c1c"/></linearGradient>
    <radialGradient id="${u}ib" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff6c4"/><stop offset=".6" stop-color="#fbcf55"/><stop offset="1" stop-color="#e19a23"/></radialGradient>
  </defs>

  <!-- 祥云底座 -->
  <g fill="#ffe9b8" stroke="#d9a441" stroke-width="3">
    <circle cx="62" cy="212" r="16"/><circle cx="92" cy="216" r="19"/><circle cx="128" cy="216" r="19"/><circle cx="158" cy="212" r="16"/>
  </g>
  <circle cx="92" cy="219" r="13" fill="#fff3d6"/><circle cx="128" cy="219" r="13" fill="#fff3d6"/>

  <!-- 小袍子 -->
  <path d="M72,152 Q60,182 52,208 Q110,226 168,208 Q160,182 148,152 Z" fill="url(#${u}r)" stroke="#7c0c10" stroke-width="3"/>
  <path d="M52,204 Q110,222 168,204 L170,212 Q110,232 50,212 Z" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2"/>
  <!-- 小袖子 -->
  <ellipse cx="56" cy="172" rx="14" ry="18" fill="url(#${u}r)" stroke="#7c0c10" stroke-width="3" transform="rotate(24 56 172)"/>
  <ellipse cx="164" cy="172" rx="14" ry="18" fill="url(#${u}r)" stroke="#7c0c10" stroke-width="3" transform="rotate(-24 164 172)"/>
  <circle cx="46" cy="184" r="10" fill="#ffe0bf" stroke="#d99a6e" stroke-width="2.2"/>
  <circle cx="174" cy="184" r="10" fill="#ffe0bf" stroke="#d99a6e" stroke-width="2.2"/>

  <!-- 怀里的小元宝 -->
  ${ingotGroup(u, 110, 170, 0.62, 0)}

  <!-- 羊毛头 -->
  <circle cx="110" cy="56" r="26" fill="url(#${u}w)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="80" cy="68" r="20" fill="url(#${u}w)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="140" cy="68" r="20" fill="url(#${u}w)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="64" cy="94" r="18" fill="url(#${u}w)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="156" cy="94" r="18" fill="url(#${u}w)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="68" cy="118" r="16" fill="url(#${u}w)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="152" cy="118" r="16" fill="url(#${u}w)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="88" cy="130" r="16" fill="url(#${u}w)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="132" cy="130" r="16" fill="url(#${u}w)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="110" cy="136" r="17" fill="url(#${u}w)" stroke="#d9c49c" stroke-width="2.5"/>

  <!-- 羊角（金） -->
  <path d="M74,74 C56,72 46,56 56,44 C66,34 82,42 80,56 C79,63 70,64 66,58" fill="none" stroke="#c9932c" stroke-width="9" stroke-linecap="round"/>
  <path d="M74,74 C56,72 46,56 56,44 C66,34 82,42 80,56" fill="none" stroke="#ffe08a" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
  <path d="M146,74 C164,72 174,56 164,44 C154,34 138,42 140,56 C141,63 150,64 154,58" fill="none" stroke="#c9932c" stroke-width="9" stroke-linecap="round"/>
  <path d="M146,74 C164,72 174,56 164,44 C154,34 138,42 140,56" fill="none" stroke="#ffe08a" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>

  <!-- 脸 -->
  <ellipse cx="110" cy="100" rx="35" ry="31" fill="#ffe6cd" stroke="#d99a6e" stroke-width="2.5"/>
  <ellipse cx="85" cy="113" rx="7" ry="4.2" fill="#ff9d8a" opacity=".6"/>
  <ellipse cx="135" cy="113" rx="7" ry="4.2" fill="#ff9d8a" opacity=".6"/>
  <ellipse cx="95" cy="100" rx="6.6" ry="7.6" fill="#2e211b"/>
  <circle cx="92.8" cy="97.4" r="2.4" fill="#fff"/>
  <circle cx="97" cy="102.6" r="1.2" fill="#fff" opacity=".85"/>
  <ellipse cx="125" cy="100" rx="6.6" ry="7.6" fill="#2e211b"/>
  <circle cx="122.8" cy="97.4" r="2.4" fill="#fff"/>
  <circle cx="127" cy="102.6" r="1.2" fill="#fff" opacity=".85"/>
  <path d="M105,110 Q110,108 115,110 L110,115 Z" fill="#b9796a"/>
  <path d="M110,115 Q106,121 100,118 M110,115 Q114,121 120,118" fill="none" stroke="#5a4034" stroke-width="2.4" stroke-linecap="round"/>

  <!-- 迷你财神帽 -->
  <g>
    <path d="M90,44 C84,40 72,40 64,46 C58,50 60,58 68,58 C78,58 86,56 94,58 Z" fill="url(#${u}r)" stroke="#7c0c10" stroke-width="2.5"/>
    <path d="M130,44 C136,40 148,40 156,46 C162,50 160,58 152,58 C142,58 134,56 126,58 Z" fill="url(#${u}r)" stroke="#7c0c10" stroke-width="2.5"/>
    <path d="M86,56 C84,32 98,20 110,20 C122,20 136,32 134,56 Z" fill="url(#${u}r)" stroke="#7c0c10" stroke-width="2.5"/>
    <rect x="84" y="46" width="52" height="11" rx="5" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2"/>
    <circle cx="110" cy="38" r="11" fill="#ffe9a0" stroke="#a8701f" stroke-width="2"/>
    <text x="110" y="43.5" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="15" fill="#b3161b">财</text>
    <circle cx="110" cy="17" r="7.5" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2"/>
    <circle cx="110" cy="17" r="3" fill="#e6392c"/>
    <path d="M82,54 Q96,60 110,56 Q124,60 138,54 Q142,66 124,68 Q110,76 96,68 Q78,66 82,54 Z" fill="url(#${u}g)" stroke="#a8701f" stroke-width="2" stroke-linejoin="round"/>
  </g>

  ${star4(38, 100, 7, '#ffe9a6', 0.9)}
  ${star4(184, 92, 8, '#ffe9a6', 0.9)}
  ${star4(190, 140, 5, '#ffe9a6', 0.8)}
  ${star4(30, 148, 5, '#ffe9a6', 0.8)}
</svg>`;
  }

  /* ============================================================
   * 10. Canvas 游戏精灵（独立 SVG，带 xmlns / 宽高）
   * ============================================================ */
  const sp = {
    ingotSmall: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="58" viewBox="0 0 64 58">
  <defs>
    <linearGradient id="i1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".6" stop-color="#f5bd3e"/><stop offset="1" stop-color="#d68c1c"/></linearGradient>
    <radialGradient id="i2" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff6c4"/><stop offset=".6" stop-color="#fbcf55"/><stop offset="1" stop-color="#e19a23"/></radialGradient>
  </defs>
  <path d="M5,26 C10,46 22,53 32,53 C42,53 54,46 59,26 C50,36 41,39 32,39 C23,39 14,36 5,26 Z" fill="url(#i1)" stroke="#9a6512" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="32" cy="27" rx="17" ry="12" fill="url(#i2)" stroke="#9a6512" stroke-width="3"/>
  <path d="M15,36 Q20,45 27,47" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>
  <path d="M52,8 l2.4,5.2 5.2,2.4 -5.2,2.4 -2.4,5.2 -2.4,-5.2 -5.2,-2.4 5.2,-2.4 z" fill="#fff6c4"/>
</svg>`,

    ingotBig: `<svg xmlns="http://www.w3.org/2000/svg" width="92" height="82" viewBox="0 0 92 82">
  <defs>
    <linearGradient id="b1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe98c"/><stop offset=".55" stop-color="#f7c043"/><stop offset="1" stop-color="#d18a1a"/></linearGradient>
    <radialGradient id="b2" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff9d4"/><stop offset=".6" stop-color="#fcd257"/><stop offset="1" stop-color="#e09a22"/></radialGradient>
  </defs>
  <path d="M6,40 C12,66 28,76 46,76 C64,76 80,66 86,40 C74,52 60,55 46,55 C32,55 18,52 6,40 Z" fill="url(#b1)" stroke="#94600f" stroke-width="3.5" stroke-linejoin="round"/>
  <ellipse cx="46" cy="41" rx="25" ry="17" fill="url(#b2)" stroke="#94600f" stroke-width="3.5"/>
  <path d="M20,52 Q27,65 38,68" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>
  <path d="M46,18 C38,26 32,28 26,26 C26,32 34,34 46,26 C58,34 66,32 66,26 C60,28 54,26 46,18 Z" fill="#e6392c" stroke="#8f1414" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="46" cy="24" r="6" fill="#ffe08a" stroke="#94600f" stroke-width="2"/>
  <path d="M74,10 l2.6,5.8 5.8,2.6 -5.8,2.6 -2.6,5.8 -2.6,-5.8 -5.8,-2.6 5.8,-2.6 z" fill="#fff6c4"/>
  <path d="M14,16 l2,4.4 4.4,2 -4.4,2 -2,4.4 -2,-4.4 -4.4,-2 4.4,-2 z" fill="#fff6c4" opacity=".9"/>
</svg>`,

    redPacket: `<svg xmlns="http://www.w3.org/2000/svg" width="58" height="80" viewBox="0 0 58 80">
  <defs>
    <linearGradient id="r1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef4136"/><stop offset=".6" stop-color="#cf2323"/><stop offset="1" stop-color="#a51419"/></linearGradient>
    <linearGradient id="r2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#d99a2e"/></linearGradient>
  </defs>
  <rect x="6" y="5" width="46" height="70" rx="8" fill="url(#r1)" stroke="#7c0f12" stroke-width="3"/>
  <path d="M7,13 Q29,46 51,13" fill="none" stroke="#ffd76a" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M7,13 Q29,46 51,13 L51,22 Q29,54 7,22 Z" fill="#ffffff" opacity=".1"/>
  <circle cx="29" cy="40" r="14" fill="url(#r2)" stroke="#9a6512" stroke-width="2.5"/>
  <text x="29" y="46.5" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="18" fill="#b3161b">福</text>
  <path d="M47,68 l1.8,4 4,1.8 -4,1.8 -1.8,4 -1.8,-4 -4,-1.8 4,-1.8 z" fill="#fff6c4" transform="translate(0,-58)"/>
</svg>`,

    goldBrick: `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="60" viewBox="0 0 80 60">
  <defs>
    <linearGradient id="k1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset="1" stop-color="#f2bc3e"/></linearGradient>
    <linearGradient id="k2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2bc3e"/><stop offset="1" stop-color="#c07f1c"/></linearGradient>
    <linearGradient id="k3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e0a028"/><stop offset="1" stop-color="#b0741a"/></linearGradient>
  </defs>
  <path d="M8,34 L19,15 Q21,12 25,12 L68,12 Q72,12 73,16 L66,34 Z" fill="url(#k1)" stroke="#94600f" stroke-width="3" stroke-linejoin="round"/>
  <path d="M8,34 L66,34 L66,49 Q66,52 62,52 L12,52 Q8,52 8,48 Z" fill="url(#k2)" stroke="#94600f" stroke-width="3" stroke-linejoin="round"/>
  <path d="M66,34 L73,16 Q74,13 74,18 L74,44 Q74,49 70,50 L66,50 Z" fill="url(#k3)" stroke="#94600f" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="36" y="47" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="16" fill="#9a6512">金</text>
  <path d="M16,24 L30,20" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <path d="M72,6 l2.2,4.8 4.8,2.2 -4.8,2.2 -2.2,4.8 -2.2,-4.8 -4.8,-2.2 4.8,-2.2 z" fill="#fff6c4"/>
</svg>`,

    cracker: `<svg xmlns="http://www.w3.org/2000/svg" width="60" height="86" viewBox="0 0 60 86">
  <defs>
    <linearGradient id="c1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f04a3c"/><stop offset=".5" stop-color="#d92b22"/><stop offset="1" stop-color="#a51419"/></linearGradient>
  </defs>
  <path d="M30,30 C30,18 42,20 44,8" fill="none" stroke="#6b4a2a" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="44" cy="8" r="7" fill="#ffb347" opacity=".55"/>
  <path d="M44,1 l1.8,4.2 4.2,1.8 -4.2,1.8 -1.8,4.2 -1.8,-4.2 -4.2,-1.8 4.2,-1.8 z" fill="#fff6c4"/>
  <rect x="13" y="28" width="34" height="52" rx="8" fill="url(#c1)" stroke="#7c0f12" stroke-width="3"/>
  <rect x="13" y="38" width="34" height="7" fill="#ffd76a"/>
  <rect x="13" y="63" width="34" height="7" fill="#ffd76a"/>
  <circle cx="30" cy="54" r="9.5" fill="#ffe08a" stroke="#94600f" stroke-width="2"/>
  <text x="30" y="59.5" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="13" fill="#b3161b">爆</text>
</svg>`,

    trap: `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="84" viewBox="0 0 96 84">
  <defs>
    <linearGradient id="t1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3f86"/><stop offset="1" stop-color="#341a44"/></linearGradient>
  </defs>
  <circle cx="26" cy="50" r="20" fill="url(#t1)" stroke="#22102e" stroke-width="3"/>
  <circle cx="70" cy="50" r="20" fill="url(#t1)" stroke="#22102e" stroke-width="3"/>
  <circle cx="48" cy="34" r="22" fill="url(#t1)" stroke="#22102e" stroke-width="3"/>
  <circle cx="34" cy="62" r="16" fill="url(#t1)" stroke="#22102e" stroke-width="3"/>
  <circle cx="62" cy="62" r="16" fill="url(#t1)" stroke="#22102e" stroke-width="3"/>
  <circle cx="47" cy="50" r="26" fill="#4a2a62"/>
  <circle cx="47" cy="50" r="26" fill="none" stroke="#22102e" stroke-width="3"/>
  <text x="47" y="60" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="26" fill="#ffd76a" stroke="#22102e" stroke-width="4" paint-order="stroke" stroke-linejoin="round">破财</text>
  <path d="M84,26 l4,8 -6,0 5,10" fill="none" stroke="#ffe27a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M10,24 l3,6 -4,0 4,8" fill="none" stroke="#ffe27a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,

    player: `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="232" viewBox="0 0 220 232">
  <defs>
    <linearGradient id="ps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3c2"/><stop offset="1" stop-color="#f6c193"/></linearGradient>
    <linearGradient id="pr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#de2e23"/><stop offset="1" stop-color="#96131a"/></linearGradient>
    <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".55" stop-color="#f5c453"/><stop offset="1" stop-color="#cd8f2c"/></linearGradient>
    <linearGradient id="pb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5cd76"/><stop offset=".45" stop-color="#c58f36"/><stop offset="1" stop-color="#7d4f1a"/></linearGradient>
    <linearGradient id="pi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".6" stop-color="#f5bd3e"/><stop offset="1" stop-color="#d68c1c"/></linearGradient>
    <radialGradient id="pib" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff6c4"/><stop offset=".6" stop-color="#fbcf55"/><stop offset="1" stop-color="#e19a23"/></radialGradient>
  </defs>

  <!-- 帽翅 -->
  <g class="pp-wing">
    <path d="M88,46 C74,38 54,40 40,48 C31,53 34,64 46,64 C60,62 78,62 92,64 Z" fill="url(#pr)" stroke="#7c0c10" stroke-width="2.5"/>
    <path d="M140,46 C154,38 174,40 188,48 C197,53 194,64 182,64 C168,62 150,62 136,64 Z" fill="url(#pr)" stroke="#7c0c10" stroke-width="2.5"/>
  </g>

  <!-- 身体 -->
  <path d="M48,156 Q58,130 86,124 L134,124 Q162,130 172,156 Z" fill="url(#pr)" stroke="#7c0c10" stroke-width="3"/>
  <path d="M92,124 L110,142 L128,124" fill="none" stroke="#f5c453" stroke-width="5" stroke-linejoin="round"/>

  <!-- 帽子 -->
  <path d="M74,64 C72,38 88,24 110,24 C132,24 148,38 146,64 Z" fill="url(#pr)" stroke="#7c0c10" stroke-width="3"/>
  <rect x="72" y="50" width="76" height="13" rx="6" fill="url(#pg)" stroke="#a8701f" stroke-width="2"/>
  <circle cx="110" cy="43" r="13" fill="#ffe9a0" stroke="#a8701f" stroke-width="2"/>
  <text x="110" y="48.5" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="17" fill="#b3161b">财</text>
  <circle cx="110" cy="20" r="8.5" fill="url(#pg)" stroke="#a8701f" stroke-width="2"/>
  <circle cx="110" cy="20" r="3.2" fill="#e6392c"/>
  <path d="M68,62 Q82,70 96,66 Q110,78 124,66 Q138,70 152,62 Q158,78 136,82 Q110,92 84,82 Q62,78 68,62 Z" fill="url(#pg)" stroke="#a8701f" stroke-width="2.5" stroke-linejoin="round"/>

  <!-- 脸 -->
  <ellipse cx="110" cy="94" rx="44" ry="39" fill="url(#ps)" stroke="#d99a6e" stroke-width="2.5"/>
  <ellipse cx="80" cy="105" rx="10" ry="6.5" fill="#ff8f7e" opacity=".5"/>
  <ellipse cx="140" cy="105" rx="10" ry="6.5" fill="#ff8f7e" opacity=".5"/>
  <ellipse cx="93" cy="92" rx="7" ry="8.5" fill="#2e211b"/>
  <circle cx="90.6" cy="89" r="2.8" fill="#fff"/>
  <ellipse cx="127" cy="92" rx="7" ry="8.5" fill="#2e211b"/>
  <circle cx="124.6" cy="89" r="2.8" fill="#fff"/>
  <path d="M80,79 Q90,73 100,78" fill="none" stroke="#3a2a24" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M140,79 Q130,73 120,78" fill="none" stroke="#3a2a24" stroke-width="3.5" stroke-linecap="round"/>
  <ellipse cx="110" cy="101" rx="4.5" ry="3.6" fill="#f0a67f"/>
  <path d="M99,113 Q110,126 121,113 Q110,119 99,113 Z" fill="#9c2f2a" stroke="#7a2a22" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M109,109 Q98,105 92,112 Q88,117 94,117" fill="none" stroke="#3a2a24" stroke-width="4" stroke-linecap="round"/>
  <path d="M111,109 Q122,105 128,112 Q132,117 126,117" fill="none" stroke="#3a2a24" stroke-width="4" stroke-linecap="round"/>
  <path d="M92,124 Q110,132 128,124 Q134,144 110,158 Q86,144 92,124 Z" fill="#3a2a24" stroke="#241713" stroke-width="2.5"/>

  <!-- 聚宝盆（接宝区域） -->
  <path d="M26,158 C30,202 62,224 110,224 C158,224 190,202 194,158 Z" fill="url(#pb)" stroke="#7d4f1a" stroke-width="3.5"/>
  <path d="M36,180 Q110,204 184,180" fill="none" stroke="#ffe9a0" stroke-width="3.5" opacity=".6"/>
  <circle cx="110" cy="192" r="16" fill="#b3161b" stroke="#ffe08a" stroke-width="3"/>
  <text x="110" y="198" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="19" fill="#ffe08a">聚</text>
  <!-- 盆中财宝 -->
  <circle cx="72" cy="150" r="15" fill="#ffe08a" stroke="#a8701f" stroke-width="2.5"/><rect x="67" y="145" width="10" height="10" fill="#b3161b"/>
  <circle cx="104" cy="140" r="18" fill="#ffe08a" stroke="#a8701f" stroke-width="2.5"/><rect x="98" y="134" width="12" height="12" fill="#b3161b"/>
  <circle cx="140" cy="143" r="16" fill="#ffe08a" stroke="#a8701f" stroke-width="2.5"/><rect x="135" y="138" width="10" height="10" fill="#b3161b"/>
  <circle cx="164" cy="152" r="12" fill="#ffe08a" stroke="#a8701f" stroke-width="2.5"/>
  <circle cx="88" cy="156" r="8" fill="#e63946" stroke="#8f1414" stroke-width="2"/>
  <circle cx="130" cy="158" r="8" fill="#2fa88c" stroke="#14604e" stroke-width="2"/>
  <!-- 口沿 -->
  <ellipse cx="110" cy="158" rx="86" ry="22" fill="none" stroke="#ffe08a" stroke-width="8"/>
  <ellipse cx="110" cy="158" rx="86" ry="22" fill="none" stroke="#a8701f" stroke-width="2.5"/>
  <!-- 双手 -->
  <circle cx="28" cy="162" r="14" fill="#ffd7b3" stroke="#d99a6e" stroke-width="2.5"/>
  <circle cx="192" cy="162" r="14" fill="#ffd7b3" stroke="#d99a6e" stroke-width="2.5"/>
</svg>`,

    mIngot0: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="58" viewBox="0 0 64 58">
  <defs>
    <linearGradient id="m01" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe98c"/><stop offset=".6" stop-color="#f5bd3e"/><stop offset="1" stop-color="#d68c1c"/></linearGradient>
    <radialGradient id="m02" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff6c4"/><stop offset=".6" stop-color="#fbcf55"/><stop offset="1" stop-color="#e19a23"/></radialGradient>
  </defs>
  <path d="M5,26 C10,46 22,53 32,53 C42,53 54,46 59,26 C50,36 41,39 32,39 C23,39 14,36 5,26 Z" fill="url(#m01)" stroke="#9a6512" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="32" cy="27" rx="17" ry="12" fill="url(#m02)" stroke="#9a6512" stroke-width="3"/>
  <path d="M15,36 Q20,45 27,47" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>
</svg>`,

    mIngot1: `<svg xmlns="http://www.w3.org/2000/svg" width="92" height="82" viewBox="0 0 92 82">
  <defs>
    <linearGradient id="m11" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe98c"/><stop offset=".55" stop-color="#f7c043"/><stop offset="1" stop-color="#d18a1a"/></linearGradient>
    <radialGradient id="m12" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff9d4"/><stop offset=".6" stop-color="#fcd257"/><stop offset="1" stop-color="#e09a22"/></radialGradient>
  </defs>
  <path d="M6,40 C12,66 28,76 46,76 C64,76 80,66 86,40 C74,52 60,55 46,55 C32,55 18,52 6,40 Z" fill="url(#m11)" stroke="#94600f" stroke-width="3.5" stroke-linejoin="round"/>
  <ellipse cx="46" cy="41" rx="25" ry="17" fill="url(#m12)" stroke="#94600f" stroke-width="3.5"/>
  <path d="M20,52 Q27,65 38,68" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>
  <path d="M46,18 C38,26 32,28 26,26 C26,32 34,34 46,26 C58,34 66,32 66,26 C60,28 54,26 46,18 Z" fill="#e6392c" stroke="#8f1414" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="46" cy="24" r="6" fill="#ffe08a" stroke="#94600f" stroke-width="2"/>
  <path d="M74,10 l2.6,5.8 5.8,2.6 -5.8,2.6 -2.6,5.8 -2.6,-5.8 -5.8,-2.6 5.8,-2.6 z" fill="#fff6c4"/>
</svg>`,

    mBasin: `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="112" viewBox="0 0 120 112">
  <defs>
    <linearGradient id="mb1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#eab646"/><stop offset="1" stop-color="#9a6512"/></linearGradient>
    <linearGradient id="mb2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5cd76"/><stop offset=".5" stop-color="#c58f36"/><stop offset="1" stop-color="#744815"/></linearGradient>
  </defs>
  <!-- 双耳 -->
  <path d="M22,44 C4,36 4,22 16,18 C26,16 30,28 28,40 Z" fill="url(#mb1)" stroke="#8a5514" stroke-width="3"/>
  <path d="M98,44 C116,36 116,22 104,18 C94,16 90,28 92,40 Z" fill="url(#mb1)" stroke="#8a5514" stroke-width="3"/>
  <!-- 盆身 -->
  <path d="M10,46 C14,88 36,106 60,106 C84,106 106,88 110,46 Z" fill="url(#mb2)" stroke="#6e4514" stroke-width="3.5"/>
  <path d="M18,70 Q60,90 102,70" fill="none" stroke="#ffe9a0" stroke-width="3" opacity=".65"/>
  <circle cx="60" cy="82" r="11" fill="#b3161b" stroke="#ffe08a" stroke-width="2.5"/>
  <text x="60" y="87" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="13" fill="#ffe08a">宝</text>
  <!-- 财宝 -->
  <circle cx="34" cy="42" r="11" fill="#ffe08a" stroke="#a8701f" stroke-width="2.5"/><rect x="30" y="38" width="8" height="8" fill="#b3161b"/>
  <circle cx="60" cy="32" r="13" fill="#ffe08a" stroke="#a8701f" stroke-width="2.5"/><rect x="55.5" y="27.5" width="9" height="9" fill="#b3161b"/>
  <circle cx="86" cy="42" r="11" fill="#ffe08a" stroke="#a8701f" stroke-width="2.5"/><rect x="82" y="38" width="8" height="8" fill="#b3161b"/>
  <circle cx="47" cy="48" r="6" fill="#e63946" stroke="#8f1414" stroke-width="2"/>
  <circle cx="73" cy="48" r="6" fill="#2fa88c" stroke="#14604e" stroke-width="2"/>
  <!-- 口沿 -->
  <ellipse cx="60" cy="46" rx="52" ry="14" fill="none" stroke="#ffe9a0" stroke-width="6"/>
  <ellipse cx="60" cy="46" rx="52" ry="14" fill="none" stroke="#8a5514" stroke-width="2"/>
  <path d="M96,8 l2.6,5.8 5.8,2.6 -5.8,2.6 -2.6,5.8 -2.6,-5.8 -5.8,-2.6 5.8,-2.6 z" fill="#fff6c4"/>
</svg>`,

    mSheepGod: `<svg xmlns="http://www.w3.org/2000/svg" width="164" height="176" viewBox="0 0 220 236">
  <defs>
    <linearGradient id="ms1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f3e2c2"/></linearGradient>
    <linearGradient id="ms2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#de2e23"/><stop offset="1" stop-color="#96131a"/></linearGradient>
    <linearGradient id="ms3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".55" stop-color="#f3c453"/><stop offset="1" stop-color="#c08a2a"/></linearGradient>
    <linearGradient id="ms4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".6" stop-color="#f5bd3e"/><stop offset="1" stop-color="#d68c1c"/></linearGradient>
    <radialGradient id="ms5" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff6c4"/><stop offset=".6" stop-color="#fbcf55"/><stop offset="1" stop-color="#e19a23"/></radialGradient>
  </defs>
  <g fill="#ffe9b8" stroke="#d9a441" stroke-width="3">
    <circle cx="62" cy="212" r="16"/><circle cx="92" cy="216" r="19"/><circle cx="128" cy="216" r="19"/><circle cx="158" cy="212" r="16"/>
  </g>
  <circle cx="92" cy="219" r="13" fill="#fff3d6"/><circle cx="128" cy="219" r="13" fill="#fff3d6"/>
  <path d="M72,152 Q60,182 52,208 Q110,226 168,208 Q160,182 148,152 Z" fill="url(#ms2)" stroke="#7c0c10" stroke-width="3"/>
  <path d="M52,204 Q110,222 168,204 L170,212 Q110,232 50,212 Z" fill="url(#ms3)" stroke="#a8701f" stroke-width="2"/>
  <ellipse cx="56" cy="172" rx="14" ry="18" fill="url(#ms2)" stroke="#7c0c10" stroke-width="3" transform="rotate(24 56 172)"/>
  <ellipse cx="164" cy="172" rx="14" ry="18" fill="url(#ms2)" stroke="#7c0c10" stroke-width="3" transform="rotate(-24 164 172)"/>
  <circle cx="46" cy="184" r="10" fill="#ffe0bf" stroke="#d99a6e" stroke-width="2.2"/>
  <circle cx="174" cy="184" r="10" fill="#ffe0bf" stroke="#d99a6e" stroke-width="2.2"/>
  <g transform="translate(110,170) scale(0.62)">
    <path d="M-44,2 C-38,24 -22,32 0,32 C22,32 38,24 44,2 C34,12 20,15 0,15 C-20,15 -34,12 -44,2 Z" fill="url(#ms4)" stroke="#9a6512" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="0" cy="3" rx="21" ry="14" fill="url(#ms5)" stroke="#9a6512" stroke-width="4"/>
  </g>
  <circle cx="110" cy="56" r="26" fill="url(#ms1)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="80" cy="68" r="20" fill="url(#ms1)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="140" cy="68" r="20" fill="url(#ms1)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="64" cy="94" r="18" fill="url(#ms1)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="156" cy="94" r="18" fill="url(#ms1)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="68" cy="118" r="16" fill="url(#ms1)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="152" cy="118" r="16" fill="url(#ms1)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="88" cy="130" r="16" fill="url(#ms1)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="132" cy="130" r="16" fill="url(#ms1)" stroke="#d9c49c" stroke-width="2.5"/>
  <circle cx="110" cy="136" r="17" fill="url(#ms1)" stroke="#d9c49c" stroke-width="2.5"/>
  <path d="M74,74 C56,72 46,56 56,44 C66,34 82,42 80,56 C79,63 70,64 66,58" fill="none" stroke="#c9932c" stroke-width="9" stroke-linecap="round"/>
  <path d="M146,74 C164,72 174,56 164,44 C154,34 138,42 140,56 C141,63 150,64 154,58" fill="none" stroke="#c9932c" stroke-width="9" stroke-linecap="round"/>
  <ellipse cx="110" cy="100" rx="35" ry="31" fill="#ffe6cd" stroke="#d99a6e" stroke-width="2.5"/>
  <ellipse cx="85" cy="113" rx="7" ry="4.2" fill="#ff9d8a" opacity=".6"/>
  <ellipse cx="135" cy="113" rx="7" ry="4.2" fill="#ff9d8a" opacity=".6"/>
  <ellipse cx="95" cy="100" rx="6.6" ry="7.6" fill="#2e211b"/>
  <circle cx="92.8" cy="97.4" r="2.4" fill="#fff"/>
  <ellipse cx="125" cy="100" rx="6.6" ry="7.6" fill="#2e211b"/>
  <circle cx="122.8" cy="97.4" r="2.4" fill="#fff"/>
  <path d="M105,110 Q110,108 115,110 L110,115 Z" fill="#b9796a"/>
  <path d="M110,115 Q106,121 100,118 M110,115 Q114,121 120,118" fill="none" stroke="#5a4034" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M90,44 C84,40 72,40 64,46 C58,50 60,58 68,58 C78,58 86,56 94,58 Z" fill="url(#ms2)" stroke="#7c0c10" stroke-width="2.5"/>
  <path d="M130,44 C136,40 148,40 156,46 C162,50 160,58 152,58 C142,58 134,56 126,58 Z" fill="url(#ms2)" stroke="#7c0c10" stroke-width="2.5"/>
  <path d="M86,56 C84,32 98,20 110,20 C122,20 136,32 134,56 Z" fill="url(#ms2)" stroke="#7c0c10" stroke-width="2.5"/>
  <rect x="84" y="46" width="52" height="11" rx="5" fill="url(#ms3)" stroke="#a8701f" stroke-width="2"/>
  <circle cx="110" cy="38" r="11" fill="#ffe9a0" stroke="#a8701f" stroke-width="2"/>
  <text x="110" y="43.5" text-anchor="middle" font-family="STKaiti,KaiTi,serif" font-weight="bold" font-size="15" fill="#b3161b">财</text>
  <circle cx="110" cy="17" r="7.5" fill="url(#ms3)" stroke="#a8701f" stroke-width="2"/>
  <circle cx="110" cy="17" r="3" fill="#e6392c"/>
  <path d="M82,54 Q96,60 110,56 Q124,60 138,54 Q142,66 124,68 Q110,76 96,68 Q78,66 82,54 Z" fill="url(#ms3)" stroke="#a8701f" stroke-width="2" stroke-linejoin="round"/>
</svg>`
  };

  return {
    sheepLion, roofSVG, doorLeaf, lanternSVG, godSVG, tableSVG,
    povDingSVG, lighterSVG, sheepGodSVG, sp, star4
  };
})();
