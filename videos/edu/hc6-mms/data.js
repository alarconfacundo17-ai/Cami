// Historia curiosa #6 · Van Halen y los M&M's marrones (palabra clave DETALLES)
window.SCENE = ({ w, el, svg, pop, fadeIn, hideAt, scene, title, stamp, bubble, person, move, nego, anim, eo, clamp, INK }) => {
  const BROWN = '#6B3E1E', GREEN = '#2FB866', RED = '#E03131', GOLD = '#FFD23F';
  const END = w(W.length - 1) + 3;
  const COLS = ['#E03131', '#FFD23F', '#2FB866', '#4C6EF5', '#FF8A1F'];
  const bowl = (p, x, y, brown, a) => { const b = el(`<div class="abs" style="left:${x}px; top:${y}px; width:520px; height:300px"></div>`, p);
    let s = ''; for (let i = 0; i < 26; i++) { const cx = 70 + (i * 71) % 380, cy = 40 + Math.floor(i / 6) * 40 + (i % 2) * 14; const c = brown && i === 13 ? BROWN : COLS[i % 5];
      s += `<ellipse cx="${cx}" cy="${cy}" rx="30" ry="22" fill="${c}" stroke="${INK}" stroke-width="5"/><text x="${cx}" y="${cy + 8}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="#fff">m</text>`; }
    svg(b, `${s}<path d="M10 120 Q260 340 510 120 Z" fill="#fff" stroke="${INK}" stroke-width="9"/><rect x="200" y="260" width="120" height="30" rx="10" fill="#fff" stroke="${INK}" stroke-width="8"/>`, 0, 0, 520, 300);
    pop(b, a); return b; };
  const stage = (p, c) => svg(p, `<rect x="0" y="140" width="1080" height="1320" fill="${c}"/><path d="M0 140 H1080 V260 Q540 330 0 260 Z" fill="#9B1C31" stroke="${INK}" stroke-width="8"/>
    <rect x="0" y="1140" width="1080" height="320" fill="#3A2A1E" stroke="${INK}" stroke-width="8"/>`, 0, 0, 1080, 1460);
  const rocker = { shirt: '#141A22', pants: '#3A3A3A', extra: `<path d="M-60 120 L80 60 L110 80 L-30 150 Z" fill="${RED}" stroke="${INK}" stroke-width="7"/><path d="M80 60 L170 20" stroke="${INK}" stroke-width="10"/>` };

  // 1 · el pedido raro
  const S1 = scene(0, w(20)); stage(S1, '#2B1D3A');
  title(S1, 'La banda que prohibía<br>los M&M\'s <span style="color:#C98B5B">MARRONES</span> 🍫', 300, 0.05, 92);
  person(S1, 270, 930, Object.assign({ moods: [[0, 'feliz']] }, rocker));
  bowl(S1, 500, 820, false, w(13));
  stamp(S1, 'SIN MARRONES ❌', RED, 520, 1180, 3, w(19), 58);

  // 2 · ¿capricho?
  const S2 = scene(w(20), w(30)); stage(S2, '#2B1D3A');
  person(S2, 540, 930, Object.assign({ hat: 'lentes', moods: [[0, 'serio']] }, rocker));
  hideAt(bubble(S2, '¿Capricho de<br>estrella? 💅', 120, 450, w(21), 160), w(27));
  stamp(S2, 'ERA UNA PRUEBA 🕵️', GREEN, 220, 470, -3, w(28), 76);

  // 3 · el contrato
  const S3 = scene(w(30), w(51), '#22305A');
  const doc = el(`<div class="abs" style="left:150px; top:300px; width:780px; height:1060px; background:#fff; border:8px solid ${INK}; border-radius:20px; box-shadow:0 14px 0 ${INK}; overflow:hidden"><div class="in" style="padding:40px 50px"></div></div>`, S3);
  let lines = '<div style="font-weight:900; font-size:52px; margin-bottom:20px">CONTRATO 📄</div>';
  for (let i = 0; i < 60; i++) lines += i === 34 ? `<div class="cl" style="font-weight:900; font-size:34px; padding:12px; margin:10px 0; border-radius:10px">Art. 126: M&M's, SIN NINGUNO MARRÓN</div>`
    : `<div style="height:16px; margin:16px 0; background:#D5D9E0; border-radius:8px; width:${60 + (i * 37) % 40}%"></div>`;
  doc.querySelector('.in').innerHTML = lines;
  anim.push(t => { const k = eo(t, w(32), w(45) - w(32)); doc.querySelector('.in').style.transform = `translateY(${-k * 1240}px)`; const cl = doc.querySelector('.cl'); cl.style.background = t >= w(46) ? GOLD : 'transparent'; });
  pop(el(`<div class="abs" style="left:80px; top:200px; width:920px; text-align:center; font-weight:900; font-size:58px; color:#fff; -webkit-text-stroke:12px ${INK}; paint-order:stroke fill">⚠️ Seguridad del escenario</div>`, S3), w(38));

  // 4 · encontraron uno marrón
  const S4 = scene(w(51), w(71)); stage(S4, '#2B1D3A');
  bowl(S4, 280, 640, true, w(51));
  const lupa = el(`<div class="abs" style="left:520px; top:540px; font-size:240px; opacity:0">🔍</div>`, S4); pop(lupa, w(55));
  stamp(S4, 'NADIE LEYÓ EL CONTRATO 😬', RED, 60, 330, -2, w(59), 56);
  stamp(S4, '¡REVISAR TODO! 🔧', GREEN, 260, 1120, 3, w(67), 72);

  // 5 · tus detalles
  const S5 = scene(w(71), w(95), 'linear-gradient(#8FD3FF 0 1460px, #141A22 1460px)');
  title(S5, 'Tus clientes<br>hacen lo mismo 👀', 170, w(71), 100, w(86));
  [['🚽', 'Baño sucio', w(77)], ['📷', 'Foto borrosa', w(80)], ['💬', 'Mensaje sin responder', w(83)]].forEach(([ic, tx, a], i) => pop(el(`<div class="abs" style="left:110px; top:${470 + i * 200}px; width:860px; display:flex; gap:24px; align-items:center; background:#fff; border:8px solid ${INK}; border-radius:28px; box-shadow:0 10px 0 ${INK}; padding:22px 30px; font-weight:900; font-size:48px"><span style="font-size:76px">${ic}</span>${tx} ❌</div>`, S5), a));
  title(S5, 'Por un detalle,<br>deciden si <span style="color:#FFE14D">confían</span>', 170, w(86), 100);

  // 6 · cierre
  const S6 = scene(w(95), END, '#141A22');
  pop(el(`<div class="abs" style="left:70px; top:300px; width:940px; text-align:center">
      <div style="font-weight:800; font-size:56px; color:#fff">Comenta</div>
      <div style="margin-top:16px; background:${GOLD}; border:9px solid #fff; border-radius:34px; font-weight:900; font-size:150px; color:${INK}; padding:12px 0">DETALLES</div>
      <div style="margin-top:34px; font-weight:800; font-size:52px; color:#fff; line-height:1.2">Te mando los 7 detalles<br>que hacen que te elijan ⭐</div></div>`, S6), w(95));
  nego(S6, 'senala', 560, 860, 560, w(97));
};
