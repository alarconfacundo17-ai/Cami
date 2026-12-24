// Historia curiosa #1 · la cárcel rosa (palabra clave COLOR)
window.SCENE = ({ w, el, svg, pop, fadeIn, hideAt, scene, title, stamp, bubble, person, move, nego, anim, eo, clamp, INK }) => {
  const PINK = '#FF7EB6', PINK2 = '#F25C9E', PINKF = '#E04A8C', GRAY = '#8E949E', GRAY2 = '#737985', GRAYF = '#5E6470';
  const END = w(W.length - 1) + 3;
  // celda: pared de fondo, paredes laterales en perspectiva, techo, piso, ventanita con rejas y banco
  const cell = (p, wall, side, floor, ceil) => svg(p, `
    <rect x="0" y="140" width="1080" height="1320" fill="${side}"/>
    <path d="M0 140 L1080 140 L860 330 L220 330 Z" fill="${ceil}" stroke="${INK}" stroke-width="8"/>
    <rect x="220" y="330" width="640" height="700" fill="${wall}" stroke="${INK}" stroke-width="8"/>
    <path d="M220 1030 L860 1030 L1080 1460 L0 1460 Z" fill="${floor}" stroke="${INK}" stroke-width="8"/>
    <path d="M0 140 L220 330 L220 1030 L0 1460 M1080 140 L860 330 L860 1030 L1080 1460" fill="none" stroke="${INK}" stroke-width="8"/>
    <rect x="450" y="420" width="180" height="130" rx="10" fill="#1E2A44" stroke="${INK}" stroke-width="8"/>
    <path d="M490 420 V550 M530 420 V550 M570 420 V550 M610 420 V550" stroke="${INK}" stroke-width="10"/>
    <rect x="260" y="880" width="300" height="50" rx="10" fill="${side}" stroke="${INK}" stroke-width="8"/>
    <path d="M285 930 V1000 M535 930 V1000" stroke="${INK}" stroke-width="12"/>`, 0, 0, 1080, 1460);
  const pinkCell = p => cell(p, PINK, PINK2, PINKF, '#FF9CC8');

  // 1 · la celda gris que pintan de rosa
  const S1 = scene(0, w(25));
  cell(S1, GRAY, GRAY2, GRAYF, '#A3A9B2');
  const paint = el(`<div class="abs" style="left:0; top:0; width:1080px; height:1460px"></div>`, S1); pinkCell(paint);
  anim.push(t => { const k = eo(t, w(15), w(22) - w(15)); const c = t >= w(23) ? 0 : 1; paint.style.clipPath = `inset(${c ? 330 : 0}px ${100 - k * 100}% 0 0)`; });
  const painter = person(S1, 180, 830, { shirt: '#FFFFFF', pants: '#4C6EF5', hat: 'pintor', moods: [[0, 'neutral'], [w(15), 'feliz']],
    extra: `<path d="M92 150 L140 40" stroke="${INK}" stroke-width="10"/><rect x="104" y="0" width="80" height="44" rx="14" fill="${PINK}" stroke="${INK}" stroke-width="8"/>` });
  move(painter, [[0, -200, 830], [w(12), 180, 830], [w(15), 180, 830], [w(22), 860, 830]]);
  hideAt(stamp(S1, '1979 · EE.UU. 🇺🇸', '#4C6EF5', 90, 1050, -4, w(2), 66), w(19));
  title(S1, 'La cárcel que pintaron<br>de <span style="color:#FF7EB6">ROSA</span> 🩷', 170, 0.05, 104, w(15));
  stamp(S1, 'ROSA CHICLE 🩷', PINK2, 300, 1080, 4, w(20), 74);

  // 2 · el investigador y el preso más violento
  const S2 = scene(w(25), w(48)); pinkCell(S2);
  person(S2, 270, 820, { shirt: '#FFFFFF', pants: '#555', hat: 'lentes', moods: [[0, 'serio'], [w(32), 'feliz']] });
  bubble(S2, 'El rosa calma<br>a cualquiera 🩷', 120, 360, w(31), 90, w(36));
  const pr = person(S2, 760, 830, { shirt: '#FF8A1F', pants: '#FF8A1F', hat: 'rapado', moods: [[0, 'enojado'], [w(47), 'calma']] });
  move(pr, [[0, 1300, 830], [w(36), 1300, 830], [w(37) + 0.4, 760, 830]]);
  hideAt(stamp(S2, 'EL MÁS VIOLENTO 😡', '#E03131', 170, 1120, -3, w(40), 70), w(43));
  const clock = svg(S2, `<circle cx="0" cy="0" r="110" fill="#fff" stroke="${INK}" stroke-width="10"/><path class="sec" d="M0 0 L0 0" fill="#3DDC84" stroke="${INK}" stroke-width="6"/><circle r="10" fill="${INK}"/><text y="170" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" fill="#fff" stroke="${INK}" stroke-width="12" paint-order="stroke" class="lbl">0 min</text>`, 650, 400, 220, 320, '-110 -110 220 320');
  anim.push(t => { const k = eo(t, w(44), w(46) + 0.6 - w(44)); const ang = k * 0.25 * 2 * Math.PI, R = 96;
    const x = R * Math.sin(ang), y = -R * Math.cos(ang), big = ang > Math.PI ? 1 : 0;
    clock.querySelector('.sec').setAttribute('d', k < 0.01 ? 'M0 0' : `M0 0 L0 ${-R} A${R} ${R} 0 ${big} 1 ${x} ${y} Z`);
    clock.querySelector('.lbl').textContent = Math.round(k * 15) + ' min'; clock.style.opacity = t >= w(43) ? 1 : 0; });
  stamp(S2, 'TRANQUILO 😌', '#2FB866', 280, 1120, 3, w(47), 80);

  // 3 · moda mundial
  const S3 = scene(w(48), w(65), 'linear-gradient(#22305A 0 1460px, #141A22 1460px)');
  title(S3, 'Se puso de <span style="color:#FF7EB6">MODA</span> 🌎', 190, w(50), 110);
  ['🇺🇸', '🇨🇭', '🇩🇪', '🇬🇧', '🇵🇱', '🇦🇹'].forEach((f, i) => {
    const x = 90 + (i % 3) * 310, y = 470 + Math.floor(i / 3) * 450;
    const c = el(`<div class="abs" style="left:${x}px; top:${y}px; width:280px; height:400px"></div>`, S3);
    svg(c, `<rect x="0" y="0" width="280" height="400" rx="24" fill="${PINK}" stroke="${INK}" stroke-width="8"/><rect x="0" y="300" width="280" height="100" rx="0" fill="${PINKF}" stroke="${INK}" stroke-width="8"/>
      <path d="M40 0 V300 M240 0 V300" stroke="${INK}" stroke-width="6" opacity=".35"/>`, 0, 0, 280, 400);
    person(c, 140, 200, { shirt: '#FF8A1F', pants: '#FF8A1F', hat: 'rapado', size: 0.6, moods: [[0, 'calma']] });
    el(`<div class="abs" style="left:-20px; top:-40px; font-size:90px">${f}</div>`, c);
    pop(c, w(53) + i * 0.25);
  });

  // 4 · el problema
  const S4 = scene(w(65), w(83)); pinkCell(S4);
  title(S4, '¿EL PROBLEMA?', 180, w(65), 112);
  const p4 = person(S4, 540, 830, { shirt: '#FF8A1F', pants: '#FF8A1F', hat: 'rapado', moods: [[0, 'calma'], [w(79), 'enojado']] });
  const meter = el(`<div class="abs" style="left:140px; top:470px; width:800px; opacity:0">
    <div style="font-weight:900; font-size:52px; color:#fff; -webkit-text-stroke:10px ${INK}; paint-order:stroke fill; margin-bottom:14px">EFECTO CALMA 😌</div>
    <div style="height:70px; border:8px solid ${INK}; border-radius:40px; background:#fff; overflow:hidden"><i style="display:block; height:100%; width:100%; background:#2FB866"></i></div></div>`, S4);
  anim.push(t => { meter.style.opacity = t >= w(71) ? 1 : 0; const k = eo(t, w(72), w(74) + 0.5 - w(72)); const bar = meter.querySelector('i');
    bar.style.width = (100 - 88 * k) + '%'; bar.style.background = k > 0.6 ? '#E03131' : '#2FB866'; });
  const flash = el(`<div class="abs" style="left:0; top:0; width:1080px; height:1460px; background:#E03131; opacity:0; mix-blend-mode:multiply"></div>`, S4);
  anim.push(t => { flash.style.opacity = t >= w(80) ? 0.25 + 0.15 * Math.sin(t * 14) : 0; });
  stamp(S4, 'MÁS ENOJADOS 😡', '#E03131', 280, 1120, -4, w(81), 76);
  anim.push(t => { p4.style.translate = t >= w(79) ? `${Math.sin(t * 50) * 6}px 0` : '0 0'; });

  // 5 · tu local
  const S5 = scene(w(83), w(108), 'linear-gradient(#8FD3FF 0 1460px, #141A22 1460px)');
  const shop = svg(S5, `
    <rect x="0" y="1180" width="1080" height="280" fill="#C9CDD3" stroke="${INK}" stroke-width="8"/>
    <rect x="150" y="430" width="780" height="760" fill="#FFF4E0" stroke="${INK}" stroke-width="8"/>
    <rect x="200" y="460" width="680" height="110" rx="16" fill="#fff" stroke="${INK}" stroke-width="8"/>
    <text x="540" y="538" text-anchor="middle" font-family="Inter" font-weight="900" font-size="68" fill="${INK}">TU LOCAL</text>
    <path class="aw" d="M130 600 H950 L910 720 H170 Z" fill="${PINK}" stroke="${INK}" stroke-width="8"/>
    <path d="M250 600 L235 720 M370 600 L360 720 M490 600 L485 720 M610 600 L615 720 M730 600 L740 720 M850 600 L865 720" stroke="#fff" stroke-width="26" opacity=".55"/>
    <rect x="210" y="780" width="300" height="300" rx="12" fill="#BFE6FF" stroke="${INK}" stroke-width="8"/>
    <rect x="590" y="780" width="250" height="410" rx="12" fill="#7B4A2A" stroke="${INK}" stroke-width="8"/><circle cx="805" cy="990" r="14" fill="#FFD23F" stroke="${INK}" stroke-width="5"/>`, 0, 0, 1080, 1460);
  anim.push(t => { const cols = [PINK, '#E03131', '#2FB866', '#FFD23F', '#4C6EF5']; let i = 0; if (t >= w(89)) i = Math.min(4, Math.floor((t - w(89)) / 0.55) + 1); if (t >= w(101)) i = 0;
    shop.querySelector('.aw').setAttribute('fill', cols[i % 5]); });
  const cl = person(S5, -200, 1000, { shirt: '#7048E8', pants: '#2E3A55', moods: [[0, 'neutral'], [w(99), 'feliz']] });
  move(cl, [[0, -200, 1000], [w(96), -200, 1000], [w(99), 520, 1000]]);
  el(`<div class="abs" style="left:430px; top:700px; font-size:120px; opacity:0">😍</div>`, S5).dataset.k = 1;
  pop(S5.lastElementChild, w(99) + 0.2);
  title(S5, 'El color cambia<br>cómo se siente 🎨', 180, w(88), 96, w(101));
  title(S5, '¿Qué color tiene<br><span style="color:#FFE14D">el tuyo</span>? 🤔', 180, w(102), 100);

  // 6 · cierre
  const S6 = scene(w(108), END, '#141A22');
  el(`<div class="abs" style="left:90px; top:300px; width:900px; text-align:center; opacity:0" id="kw">
      <div style="font-weight:800; font-size:56px; color:#fff">Comenta</div>
      <div style="margin-top:16px; background:${PINK}; border:9px solid #fff; border-radius:34px; font-weight:900; font-size:170px; letter-spacing:4px; color:${INK}; padding:10px 0">COLOR</div>
      <div style="margin-top:34px; font-weight:800; font-size:54px; color:#fff; line-height:1.2">Te mando qué colores usar<br>según lo que vendes 🎨</div></div>`, S6);
  pop(document.getElementById('kw'), w(108));
  nego(S6, 'senala', 560, 860, 560, w(110));
};
