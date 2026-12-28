// Historia curiosa #3 · el árbol más solitario del mundo (palabra clave CLIENTES)
window.SCENE = ({ w, el, svg, pop, fadeIn, hideAt, scene, title, stamp, bubble, person, move, nego, anim, eo, clamp, INK, PUNCH }) => {
  const SAND = '#F2C46D', SAND2 = '#E0A84E', SKY = '#FFB86B', GREEN = '#2FB866', RED = '#E03131';
  const END = w(W.length - 1) + 3;
  const desert = p => svg(p, `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9A5A"/><stop offset="1" stop-color="#FFD9A0"/></linearGradient></defs>
    <rect x="0" y="140" width="1080" height="1320" fill="url(#sk)"/><circle cx="820" cy="420" r="110" fill="#FFF3B0" stroke="${INK}" stroke-width="8"/>
    <path d="M0 980 Q270 900 540 960 T1080 940 V1460 H0 Z" fill="${SAND2}" stroke="${INK}" stroke-width="8"/>
    <path d="M0 1080 Q300 1010 620 1070 T1080 1060 V1460 H0 Z" fill="${SAND}" stroke="${INK}" stroke-width="8"/>`, 0, 0, 1080, 1460);
  const TREE = (trunk, leaf) => `<path d="M-14 0 L-10 -170 Q-60 -220 -110 -230 M-10 -170 Q20 -240 90 -250 M-6 -120 Q40 -150 70 -160" stroke="${trunk}" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M-14 0 L14 0 L8 -170 L-10 -170 Z" fill="${trunk}" stroke="${INK}" stroke-width="7"/>
    <ellipse cx="-30" cy="-260" rx="190" ry="60" fill="${leaf}" stroke="${INK}" stroke-width="8"/><ellipse cx="60" cy="-290" rx="120" ry="45" fill="${leaf}" stroke="${INK}" stroke-width="8"/>`;
  const tree = (p, x, y, trunk = '#7B4A2A', leaf = GREEN) => svg(p, `<g>${TREE(trunk, leaf)}</g>`, x - 220, y - 360, 440, 380, '-220 -360 440 380');

  // 1 · el árbol solo
  const S1 = scene(0, w(22)); desert(S1);
  tree(S1, 540, 1060);
  title(S1, 'El árbol más<br><span style="color:#2FB866">SOLITARIO</span> del mundo 🌳', 170, 0.05, 100);
  const km = el(`<div class="abs" style="left:40px; top:1180px; width:1000px; display:flex; justify-content:space-between; font-weight:900; font-size:62px; color:#fff; -webkit-text-stroke:12px ${INK}; paint-order:stroke fill; opacity:0"><span>⬅️ 400 km</span><span>400 km ➡️</span></div>`, S1);
  pop(km, w(19));
  hideAt(stamp(S1, 'DESIERTO DEL SAHARA 🏜️', '#B5651D', 120, 470, -3, w(4), 60), w(11));

  // 2 · caravanas y mapas
  const S2 = scene(w(22), w(37)); desert(S2); tree(S2, 540, 1060);
  const cam = el(`<div class="abs" style="top:960px; font-size:130px; white-space:nowrap">🐪🐪🐪</div>`, S2);
  move(cam, [[0, -500, 960], [w(22), -500, 960], [w(36), 1100, 960]]);
  const map = el(`<div class="abs" style="left:150px; top:330px; width:780px; height:520px; background:#F7E7C4; border:8px solid ${INK}; border-radius:24px; box-shadow:0 12px 0 ${INK}; opacity:0">
      <svg width="764" height="504" viewBox="0 0 764 504"><path d="M40 420 Q200 300 380 330 T720 120" stroke="#B5651D" stroke-width="8" stroke-dasharray="18 14" fill="none"/>
      <circle cx="380" cy="330" r="22" fill="${RED}" stroke="${INK}" stroke-width="6"/><text x="380" y="290" text-anchor="middle" font-family="Inter" font-weight="900" font-size="40" fill="${INK}">Árbol del Teneré</text>
      <text x="40" y="70" font-family="Inter" font-weight="900" font-size="44" fill="${INK}">🗺️ MAPA</text></svg></div>`, S2);
  pop(map, w(33));

  // 3 · el camión
  const S3 = scene(w(37), w(65)); desert(S3);
  const fall = el(`<div class="abs" style="left:0; top:0; width:1080px; height:1460px"></div>`, S3); tree(fall, 540, 1060);
  anim.push(t => { const k = eo(t, w(52), 0.5); fall.style.transformOrigin = '540px 1060px'; fall.style.transform = `rotate(${k * 82}deg)`; });
  const truck = svg(S3, `<rect x="0" y="40" width="300" height="150" rx="14" fill="#4C6EF5" stroke="${INK}" stroke-width="8"/><path d="M300 80 H390 L440 140 V190 H300 Z" fill="#FFD23F" stroke="${INK}" stroke-width="8"/><rect x="320" y="95" width="60" height="45" rx="6" fill="#BFE6FF" stroke="${INK}" stroke-width="6"/>
    <circle cx="80" cy="200" r="38" fill="#333" stroke="${INK}" stroke-width="8"/><circle cx="360" cy="200" r="38" fill="#333" stroke="${INK}" stroke-width="8"/>`, -500, 830, 450, 250);
  move(truck, [[0, -520, 840], [w(46), -520, 840], [w(52), 130, 840], [w(53), 160, 840]]);
  hideAt(stamp(S3, '1973 🚚', '#4C6EF5', 360, 330, -3, w(40), 90), w(52));
  stamp(S3, '¡PUM! 💥', RED, 330, 330, 4, w(52), 110);
  title(S3, 'El único árbol…<br>y le pegó a <span style="color:#E03131">ESE</span> 🤦', 520, w(61), 90);

  // 4 · árbol de metal
  const S4 = scene(w(65), w(74)); desert(S4);
  tree(S4, 540, 1060, '#8E949E', '#B9C0CC');
  stamp(S4, 'HOY: ÁRBOL DE METAL 🔩', '#555B66', 110, 360, -2, w(71), 64);

  // 5 · tus clientes fijos
  const S5 = scene(w(74), w(104), 'linear-gradient(#8FD3FF 0 1460px, #141A22 1460px)');
  svg(S5, `<rect x="0" y="1180" width="1080" height="280" fill="#C9CDD3" stroke="${INK}" stroke-width="8"/><rect x="120" y="500" width="840" height="690" fill="#FFF4E0" stroke="${INK}" stroke-width="8"/>
    <path d="M100 640 H980 L940 750 H140 Z" fill="${GREEN}" stroke="${INK}" stroke-width="8"/><rect x="200" y="530" width="680" height="90" rx="14" fill="#fff" stroke="${INK}" stroke-width="8"/>
    <text x="540" y="595" text-anchor="middle" font-family="Inter" font-weight="900" font-size="58" fill="${INK}">TU NEGOCIO</text>
    <rect x="610" y="800" width="250" height="390" rx="12" fill="#7B4A2A" stroke="${INK}" stroke-width="8"/>`, 0, 0, 1080, 1460);
  const fijo = person(S5, 380, 1010, { shirt: '#7048E8', moods: [[0, 'feliz'], [w(93), 'serio']] });
  const tagF = el(`<div class="abs" style="left:250px; top:770px; background:#FFD23F; border:7px solid ${INK}; border-radius:18px; font-weight:900; font-size:46px; padding:8px 20px">⭐ EL FIJO</div>`, S5); pop(tagF, w(84));
  anim.push(t => { const k = clamp((t - w(96)) / 0.8); fijo.style.opacity = 1 - k; tagF.style.opacity = t >= w(84) ? 1 - k : 0; fijo.style.translate = `${-k * 300}px 0`; });
  title(S5, 'Parece que<br>nunca se va a ir 🙂', 170, w(80), 96, w(93));
  title(S5, 'Hasta que<br>un día <span style="color:#E03131">no vuelve</span> 😶', 170, w(93), 96);
  stamp(S5, '¿NADIE SE DIO CUENTA?', RED, 90, 880, -3, w(100), 60);

  // 6 · cierre
  const S6 = scene(w(104), END, '#141A22');
  const kw = el(`<div class="abs" style="left:70px; top:300px; width:940px; text-align:center; opacity:0">
      <div style="font-weight:800; font-size:56px; color:#fff">Comenta</div>
      <div style="margin-top:16px; background:${GREEN}; border:9px solid #fff; border-radius:34px; font-weight:900; font-size:150px; letter-spacing:2px; color:${INK}; padding:12px 0">CLIENTES</div>
      <div style="margin-top:34px; font-weight:800; font-size:54px; color:#fff; line-height:1.2">Te mando el mensaje para que<br>tus clientes fijos vuelvan 📲</div></div>`, S6);
  pop(kw, w(104));
  nego(S6, 'senala', 560, 860, 560, w(106));
};
