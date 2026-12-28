// Historia curiosa #5 · Blockbuster y Netflix (palabra clave ONLINE)
window.SCENE = ({ w, el, svg, pop, fadeIn, hideAt, scene, title, stamp, bubble, person, move, nego, anim, eo, clamp, INK }) => {
  const BLUE = '#1B3FAE', YEL = '#FFD23F', RED = '#E50914', GREEN = '#2FB866';
  const END = w(W.length - 1) + 3;
  const office = p => svg(p, `<rect x="0" y="140" width="1080" height="1320" fill="#DCE4F7"/><rect x="0" y="1180" width="1080" height="280" fill="#9AA6C4" stroke="${INK}" stroke-width="8"/>
    <rect x="620" y="980" width="400" height="60" rx="10" fill="#7B4A2A" stroke="${INK}" stroke-width="8"/><path d="M660 1040 V1180 M980 1040 V1180" stroke="${INK}" stroke-width="14"/>
    <rect x="380" y="470" width="320" height="200" rx="16" fill="${BLUE}" stroke="${INK}" stroke-width="8"/><text x="540" y="555" text-anchor="middle" font-family="Inter" font-weight="900" font-size="46" fill="${YEL}">VIDEOCLUB</text><text x="540" y="620" text-anchor="middle" font-size="56">📼🎬</text>`, 0, 0, 1080, 1460);
  const suit = { shirt: '#2E3A55', pants: '#1A1F3A' };

  // 1 · la oferta
  const S1 = scene(0, w(32)); office(S1);
  title(S1, 'Le ofrecieron <span style="color:#E50914">NETFLIX</span>…<br>y dijo que no 😳', 170, 0.05, 96);
  hideAt(stamp(S1, 'AÑO 2000', BLUE, 340, 1240, -4, w(2), 70), w(11));
  person(S1, 820, 860, Object.assign({ moods: [[0, 'serio']] }, suit));
  stamp(S1, 'EL JEFE DEL VIDEOCLUB 📼', '#555B66', 300, 1220, 2, w(11), 52);
  const e1 = person(S1, -200, 940, { shirt: '#FFFFFF', moods: [[0, 'feliz']] }), e2 = person(S1, -200, 940, { shirt: '#FF8A1F', moods: [[0, 'feliz']] });
  move(e1, [[0, -300, 940], [w(5), -300, 940], [w(9), 200, 940]]); move(e2, [[0, -300, 940], [w(5), -300, 940], [w(9.5 | 0) + 0.3, 420, 940]]);
  bubble(S1, '¿Nos compras por<br><b>US$ 50 millones</b>? 💼', 60, 600, w(27), 160);

  // 2 · se rieron
  const S2 = scene(w(32), w(49)); office(S2);
  person(S2, 820, 860, Object.assign({ moods: [[0, 'feliz']] }, suit));
  person(S2, 200, 940, { shirt: '#FFFFFF', moods: [[0, 'sorpresa']] }); person(S2, 420, 940, { shirt: '#FF8A1F', moods: [[0, 'sorpresa']] });
  ['JA', 'JA', 'JA'].forEach((j, i) => pop(el(`<div class="abs" style="left:${640 + i * 120}px; top:${600 - i * 60}px; font-weight:900; font-size:90px; color:${YEL}; -webkit-text-stroke:14px ${INK}; paint-order:stroke fill; transform:rotate(${-10 + i * 10}deg)">${j}</div>`, S2), w(36) + i * 0.2));
  bubble(S2, '¿Películas por<br>internet? 😂', 440, 330, w(41), 300);

  // 3 · era Netflix
  const S3 = scene(w(49), w(54), '#000');
  pop(el(`<div class="abs" style="left:0; width:1080px; top:560px; text-align:center; font-weight:900; font-size:190px; letter-spacing:6px; color:${RED}">NETFLIX</div>`, S3), w(52));
  title(S3, 'Esa empresa chiquita era…', 330, w(49), 76);

  // 4 · quebró
  const S4 = scene(w(54), w(69), '#4A4F5A');
  svg(S4, `<rect x="120" y="430" width="840" height="760" fill="#C9CDD3" stroke="${INK}" stroke-width="8"/><rect x="180" y="470" width="720" height="130" rx="14" fill="${BLUE}" stroke="${INK}" stroke-width="8"/>
    <text x="540" y="560" text-anchor="middle" font-family="Inter" font-weight="900" font-size="64" fill="${YEL}">VIDEOCLUB</text>
    <rect x="200" y="660" width="680" height="530" fill="#6B7280" stroke="${INK}" stroke-width="8"/><path d="M200 720 H880 M200 790 H880 M200 860 H880 M200 930 H880 M200 1000 H880 M200 1070 H880 M200 1140 H880" stroke="${INK}" stroke-width="6"/>`, 0, 0, 1080, 1460);
  const yr = el(`<div class="abs" style="left:0; width:1080px; top:200px; text-align:center; font-weight:900; font-size:130px; color:#fff; -webkit-text-stroke:16px ${INK}; paint-order:stroke fill"></div>`, S4);
  anim.push(t => { yr.textContent = 2000 + Math.round(10 * eo(t, w(54), w(56) + 0.3 - w(54))); });
  stamp(S4, 'QUEBRÓ 📉', '#E03131', 300, 820, -4, w(58), 110);
  pop(el(`<div class="abs" style="left:110px; top:1220px; width:860px; background:#fff; border:8px solid ${INK}; border-radius:24px; box-shadow:0 10px 0 ${INK}; text-align:center; font-weight:900; font-size:52px; padding:16px 0">Hoy: 1 solo local en el mundo 🏪</div>`, S4), w(60));

  // 5 · tus clientes compran desde el celular
  const S5 = scene(w(69), w(95), 'linear-gradient(#8FD3FF 0 1460px, #141A22 1460px)');
  const phone = el(`<div class="abs" style="left:620px; top:420px; width:330px; height:620px; background:#141A22; border-radius:50px; padding:16px; box-shadow:0 14px 0 rgba(0,0,0,.25)"><div style="width:100%; height:100%; border-radius:36px; background:#fff; text-align:center; padding-top:60px">
      <div style="font-size:110px">🛒</div><div style="font-weight:900; font-size:40px; margin-top:10px">Tu tienda</div><div style="margin:30px auto 0; width:220px; background:${GREEN}; color:#fff; font-weight:900; font-size:40px; border-radius:20px; padding:14px 0">COMPRAR</div></div></div>`, S5);
  pop(phone, w(72));
  person(S5, 330, 1010, { shirt: '#7048E8', moods: [[0, 'neutral'], [w(88), 'serio']] });
  [['🏪', 'Ir al local', w(81)], ['⏳', 'Esperar respuesta', w(85)]].forEach(([ic, tx, a], i) => pop(el(`<div class="abs" style="left:60px; top:${430 + i * 160}px; width:520px; display:flex; gap:16px; align-items:center; background:#FFD6D6; border:8px solid ${INK}; border-radius:26px; box-shadow:0 10px 0 ${INK}; padding:18px 22px; font-weight:900; font-size:42px"><span style="font-size:60px">${ic}</span>${tx} ❌</div>`, S5), a));
  stamp(S5, 'SE VAN CON EL QUE VENDE ONLINE', '#E03131', 40, 1200, -2, w(89), 44);

  // 6 · cierre
  const S6 = scene(w(95), END, '#141A22');
  pop(el(`<div class="abs" style="left:70px; top:300px; width:940px; text-align:center">
      <div style="font-weight:800; font-size:56px; color:#fff">Comenta</div>
      <div style="margin-top:16px; background:${GREEN}; border:9px solid #fff; border-radius:34px; font-weight:900; font-size:160px; color:${INK}; padding:12px 0">ONLINE</div>
      <div style="margin-top:34px; font-weight:800; font-size:52px; color:#fff; line-height:1.2">Te mando cómo empezar<br>a vender por internet, gratis 📱</div></div>`, S6), w(95));
  nego(S6, 'senala', 560, 860, 560, w(97));
};
