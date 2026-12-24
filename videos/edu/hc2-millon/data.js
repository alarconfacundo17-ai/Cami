// Historia curiosa #2 · el basurero que ganó la lotería (palabra clave GANANCIA)
window.SCENE = ({ w, el, svg, pop, fadeIn, hideAt, scene, title, stamp, bubble, person, move, nego, anim, eo, clamp, INK }) => {
  const GOLD = '#FFD23F', GREEN = '#2FB866', RED = '#E03131';
  const END = w(W.length - 1) + 3;
  const ground = (p, sky, floor) => svg(p, `<rect x="0" y="140" width="1080" height="1320" fill="${sky}"/><rect x="0" y="1180" width="1080" height="280" fill="${floor}" stroke="${INK}" stroke-width="8"/>`, 0, 0, 1080, 1460);
  const fmt = v => '£ ' + Math.round(v).toLocaleString('es-AR');
  const VEST = { shirt: '#FF8A1F', pants: '#2E3A55', hat: 'gorra' };

  // 1 · ganó la lotería
  const S1 = scene(0, w(18)); ground(S1, '#4C6EF5', '#3B4FC4');
  title(S1, 'Ganó la <span style="color:#FFD23F">LOTERÍA</span><br>a los 19 años 🎰', 170, 0.05, 104);
  hideAt(stamp(S1, '2002 · INGLATERRA 🇬🇧', '#E03131', 120, 470, -3, w(1), 62), w(10));
  const tk = el(`<div class="abs" style="left:610px; top:760px; width:330px; height:190px; background:${GOLD}; border:8px solid ${INK}; border-radius:22px; box-shadow:0 12px 0 ${INK}; display:flex; align-items:center; justify-content:center; font-weight:900; font-size:54px; color:${INK}; transform:rotate(-8deg)">🎟️ LOTTO</div>`, S1);
  pop(tk, w(10));
  person(S1, 360, 900, Object.assign({ moods: [[0, 'neutral'], [w(5), 'serio'], [w(10), 'sorpresa'], [w(14), 'feliz']] }, VEST));
  stamp(S1, 'BASURERO 🗑️', '#555B66', 90, 1220, 3, w(5), 60);
  const money = el(`<div class="abs" style="left:60px; width:960px; top:520px; text-align:center; font-weight:900; font-size:120px; color:${GOLD}; -webkit-text-stroke:16px ${INK}; paint-order:stroke fill; opacity:0"></div>`, S1);
  anim.push(t => { money.style.opacity = t >= w(13) ? 1 : 0; money.textContent = fmt(9700000 * eo(t, w(13), 1.6)); });
  for (let i = 0; i < 26; i++) { const c = el(`<div class="abs" style="left:${(i * 137) % 1040}px; top:0; width:26px; height:40px; background:${['#FFD23F', '#FF7EB6', '#3DDC84', '#fff'][i % 4]}; border:4px solid ${INK}; opacity:0"></div>`, S1);
    anim.push(t => { const d = t - w(14); c.style.opacity = d > 0 ? 1 : 0; c.style.top = (150 + d * (260 + (i % 5) * 60)) + 'px'; c.style.transform = `rotate(${d * 300 + i * 40}deg)`; }); }

  // 2 · lo gastó en todo
  const S2 = scene(w(18), w(35)); ground(S2, '#FFE8A3', '#E8C66A');
  person(S2, 540, 900, Object.assign({ moods: [[0, 'feliz']] }, VEST));
  [['🏰', 'MANSIÓN', 70, 330, 21], ['🏎️', 'AUTOS', 720, 330, 22], ['🎉', 'FIESTAS', 70, 640, 23], ['💸', 'REGALOS', 720, 640, 29]].forEach(([ic, tx, x, y, i]) =>
    pop(el(`<div class="abs" style="left:${x}px; top:${y}px; width:290px; padding:18px 0; background:#fff; border:8px solid ${INK}; border-radius:28px; box-shadow:0 10px 0 ${INK}; text-align:center"><div style="font-size:120px; line-height:1.1">${ic}</div><div style="font-weight:900; font-size:46px">${tx}</div></div>`, S2), w(i)));
  const bar = el(`<div class="abs" style="left:90px; top:1240px; width:900px"><div style="font-weight:900; font-size:46px; color:${INK}; margin-bottom:10px">LE QUEDA: <span class="v"></span></div><div style="height:56px; border:8px solid ${INK}; border-radius:30px; background:#fff; overflow:hidden"><i style="display:block; height:100%; background:${GREEN}"></i></div></div>`, S2);
  anim.push(t => { const k = clamp((t - w(19)) / (w(34) - w(19) + 0.5)); const v = 1 - 0.55 * k; bar.querySelector('i').style.width = v * 100 + '%'; bar.querySelector('.v').textContent = fmt(9700000 * v); });

  // 3 · solo miraba lo que entraba
  const S3 = scene(w(35), w(48)); ground(S3, '#22305A', '#18244A');
  title(S3, 'Solo miraba<br>lo que <span style="color:#3DDC84">ENTRABA</span> 👀', 170, w(43), 100);
  const col = (x, label, color, arrow, a) => pop(el(`<div class="abs" style="left:${x}px; top:470px; width:400px; height:560px; background:${color}; border:8px solid ${INK}; border-radius:34px; box-shadow:0 12px 0 ${INK}; text-align:center; color:#fff"><div style="font-weight:900; font-size:64px; margin-top:30px; -webkit-text-stroke:10px ${INK}; paint-order:stroke fill">${label}</div><div style="font-size:220px; line-height:1.3">${arrow}</div></div>`, S3), a);
  col(80, 'ENTRA', GREEN, '⬇️', w(44));
  const sale = col(600, 'SALE', RED, '⬆️', w(37));
  anim.push(t => { sale.style.filter = t >= w(43) ? 'blur(10px) grayscale(.6)' : 'none'; });
  bubble(S3, '¿Cuánto me queda? 🤷', 250, 1080, w(39), 120, w(43));

  // 4 · sin nada, a la fábrica de galletitas
  const S4 = scene(w(48), w(62)); ground(S4, '#B9C0CC', '#8E949E');
  hideAt(stamp(S4, 'LE QUEDA: £ 0', RED, 220, 330, -3, w(53), 92), w(54));
  person(S4, 540, 900, Object.assign({ moods: [[0, 'serio'], [w(56), 'neutral']] }, { shirt: '#FFFFFF', pants: '#2E3A55', hat: 'pintor' }));
  const belt = el(`<div class="abs" style="left:0; top:1110px; width:1080px; height:90px; background:#555B66; border-top:8px solid ${INK}; border-bottom:8px solid ${INK}; overflow:hidden; opacity:0"><div class="r" style="white-space:nowrap; font-size:72px; line-height:80px">${'🍪 '.repeat(40)}</div></div>`, S4);
  anim.push(t => { belt.style.opacity = t >= w(58) ? 1 : 0; belt.querySelector('.r').style.transform = `translateX(${-((t * 180) % 260)}px)`; });
  stamp(S4, 'FÁBRICA DE GALLETITAS 🍪', '#B5651D', 70, 360, 2, w(59), 62);

  // 5 · tu negocio: caja llena no es ganancia
  const S5 = scene(w(62), w(93)); ground(S5, '#8FD3FF', '#C9CDD3');
  title(S5, 'Caja llena ≠ <span style="color:#3DDC84">ganancia</span>', 170, w(69), 100);
  const rows = [['💰 Entró en el mes', '$ 1.000.000', '#fff', w(75)], ['🧾 Costos y gastos', '− $ 820.000', '#FFD6D6', w(78)], ['✅ Ganaste', '$ 180.000', '#C9F5DA', w(88)]];
  rows.forEach(([a, b, bg, at], i) => pop(el(`<div class="abs" style="left:80px; top:${420 + i * 190}px; width:920px; display:flex; justify-content:space-between; align-items:center; background:${bg}; border:8px solid ${INK}; border-radius:28px; box-shadow:0 10px 0 ${INK}; padding:28px 36px; font-weight:900; font-size:50px"><span>${a}</span><span style="white-space:nowrap">${b}</span></div>`, S5), at));
  const reg = el(`<div class="abs" style="left:250px; top:470px; font-size:300px; opacity:0">🧾</div>`, S5);
  anim.push(t => { reg.style.opacity = 0; });
  person(S5, 820, 1000, { shirt: '#7048E8', moods: [[0, 'feliz'], [w(84), 'sorpresa']] });
  el(`<div class="abs" style="left:80px; top:1010px; font-weight:800; font-size:30px; color:${INK}; opacity:.7">Números de ejemplo</div>`, S5);

  // 6 · cierre
  const S6 = scene(w(93), END, '#141A22');
  const kw = el(`<div class="abs" style="left:70px; top:300px; width:940px; text-align:center; opacity:0">
      <div style="font-weight:800; font-size:56px; color:#fff">Comenta</div>
      <div style="margin-top:16px; background:${GOLD}; border:9px solid #fff; border-radius:34px; font-weight:900; font-size:140px; letter-spacing:2px; color:${INK}; padding:14px 0">GANANCIA</div>
      <div style="margin-top:34px; font-weight:800; font-size:54px; color:#fff; line-height:1.2">Te mando cómo calcular<br>cuánto ganas de verdad 💰</div></div>`, S6);
  pop(kw, w(93));
  nego(S6, 'senala', 560, 860, 560, w(95));
};
