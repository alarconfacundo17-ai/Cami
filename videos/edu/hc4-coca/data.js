// Historia curiosa #4 · la nueva receta de Coca-Cola (palabra clave CAMBIOS)
window.SCENE = ({ w, el, svg, pop, fadeIn, hideAt, scene, title, stamp, bubble, person, move, nego, anim, eo, clamp, INK }) => {
  const RED = '#E4002B', GREEN = '#2FB866', GOLD = '#FFD23F';
  const END = w(W.length - 1) + 3;
  const floor = (p, sky, fl) => svg(p, `<rect x="0" y="140" width="1080" height="1320" fill="${sky}"/><rect x="0" y="1180" width="1080" height="280" fill="${fl}" stroke="${INK}" stroke-width="8"/>`, 0, 0, 1080, 1460);
  const can = (p, x, y, label, col, a) => pop(el(`<div class="abs" style="left:${x}px; top:${y}px; width:220px; height:360px; background:${col}; border:8px solid ${INK}; border-radius:30px 30px 24px 24px; box-shadow:0 12px 0 ${INK}; text-align:center; color:#fff">
      <div style="height:34px; background:#C9CDD3; border-bottom:8px solid ${INK}; border-radius:22px 22px 0 0"></div>
      <div style="font-weight:900; font-size:44px; margin-top:70px; font-style:italic">Cola</div><div style="font-size:90px">🥤</div>
      <div style="position:absolute; left:-20px; right:-20px; bottom:-70px; background:#fff; color:${INK}; border:7px solid ${INK}; border-radius:18px; font-weight:900; font-size:40px; padding:4px 0">${label}</div></div>`, p), a);

  // 1 · cambiaron la receta
  const S1 = scene(0, w(23)); floor(S1, '#FFE3E3', '#F3B6B6');
  title(S1, 'Coca-Cola cambió<br>su <span style="color:#E4002B">RECETA</span> 🥤', 170, 0.05, 104);
  hideAt(stamp(S1, '1985', RED, 400, 440, -4, w(1), 96), w(12));
  can(S1, 150, 620, 'LA DE SIEMPRE', '#B3001F', w(12));
  can(S1, 710, 620, 'LA NUEVA', RED, w(13));
  const taster = person(S1, 540, 900, { shirt: '#4C6EF5', moods: [[0, 'neutral'], [w(21), 'feliz']],
    extra: `<rect x="-86" y="-30" width="172" height="34" rx="14" fill="${INK}" transform="translate(0 0)"/>` });
  taster.style.opacity = 0; anim.push(t => { taster.style.opacity = t >= w(16) ? 1 : 0; });
  stamp(S1, 'GANA LA NUEVA ✅', GREEN, 300, 1240, 3, w(21), 62);

  // 2 · la gente se enojó
  const S2 = scene(w(23), w(48)); floor(S2, '#FFD9A0', '#E8B565');
  title(S2, 'La gente se <span style="color:#E03131">ENOJÓ</span> 😡', 170, w(27), 110);
  [[220, 'ʟᴀ ᴠɪᴇᴊᴀ'], [540, ''], [860, '']].forEach(([x], i) => person(S2, x, 920, { shirt: ['#7048E8', '#FF8A1F', '#2FB866'][i], moods: [[0, 'enojado']] }));
  pop(el(`<div class="abs" style="left:110px; top:430px; width:860px; background:#fff; border:8px solid ${INK}; border-radius:20px; box-shadow:0 10px 0 ${INK}; text-align:center; font-weight:900; font-size:60px; padding:14px 0; transform:rotate(-2deg)">¡DEVUELVAN LA VIEJA! 📢</div>`, S2), w(28));
  ['☎️', '✉️', '☎️', '✉️', '☎️', '✉️', '☎️', '✉️'].forEach((ic, i) => pop(el(`<div class="abs" style="left:${60 + (i % 4) * 250}px; top:${600 + Math.floor(i / 4) * 140}px; font-size:100px">${ic}</div>`, S2), w(30) + i * 0.12, i % 2 === 0));
  const crates = el(`<div class="abs" style="left:660px; top:1170px; font-size:100px; line-height:.9; text-align:center; opacity:0">📦📦<br>📦📦📦</div>`, S2);
  pop(crates, w(38));
  anim.push(t => { if (t >= w(38)) S2.querySelectorAll('div').forEach(d => { if (/☎️|✉️/.test(d.textContent) && d.textContent.length < 4) d.style.opacity = 0; }); });
  stamp(S2, 'POR SI SE ACABABA 📦', '#B5651D', 60, 1250, -3, w(43), 54);

  // 3 · 79 días después
  const S3 = scene(w(48), w(61), '#22305A');
  const cal = el(`<div class="abs" style="left:290px; top:320px; width:500px; height:520px; background:#fff; border:8px solid ${INK}; border-radius:30px; box-shadow:0 14px 0 ${INK}; text-align:center; overflow:hidden">
      <div style="background:${RED}; color:#fff; font-weight:900; font-size:56px; padding:18px 0; border-bottom:8px solid ${INK}">DÍAS</div><div class="d" style="font-weight:900; font-size:250px; line-height:1.4; color:${INK}">0</div></div>`, S3);
  anim.push(t => { cal.querySelector('.d').textContent = Math.round(79 * eo(t, w(48), w(51) + 0.4 - w(48))); });
  stamp(S3, 'VOLVIÓ LA DE SIEMPRE 🔙', GREEN, 120, 980, -3, w(55), 54);

  // 4 · la costumbre
  const S4 = scene(w(61), w(84)); floor(S4, '#8FD3FF', '#C9CDD3');
  person(S4, 260, 1000, { shirt: '#7048E8', moods: [[0, 'feliz']] });
  bubble(S4, 'Lo de siempre,<br>por favor ☕', 60, 560, w(64), 140, w(73));
  title(S4, 'Te compran<br>la <span style="color:#FFE14D">COSTUMBRE</span>', 170, w(70), 100);
  [['📢', 'Avísales antes', w(78)], ['💬', 'Explícales por qué', w(81)]].forEach(([ic, tx, a], i) => pop(el(`<div class="abs" style="left:430px; top:${560 + i * 190}px; width:600px; display:flex; gap:20px; align-items:center; background:#fff; border:8px solid ${INK}; border-radius:28px; box-shadow:0 10px 0 ${INK}; padding:22px 28px; font-weight:900; font-size:48px"><span style="font-size:70px">${ic}</span>${tx}</div>`, S4), a));

  // 5 · cierre
  const S5 = scene(w(84), END, '#141A22');
  pop(el(`<div class="abs" style="left:70px; top:300px; width:940px; text-align:center">
      <div style="font-weight:800; font-size:56px; color:#fff">Comenta</div>
      <div style="margin-top:16px; background:${GOLD}; border:9px solid #fff; border-radius:34px; font-weight:900; font-size:150px; color:${INK}; padding:12px 0">CAMBIOS</div>
      <div style="margin-top:34px; font-weight:800; font-size:52px; color:#fff; line-height:1.2">Te mando cómo subir precios<br>sin perder clientes 📈</div></div>`, S5), w(84));
  nego(S5, 'senala', 560, 860, 560, w(86));
};
