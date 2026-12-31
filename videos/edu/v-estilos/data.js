// "Diseñador vs IA": la publicidad de una barbería en 8 estilos
window.SCENE = ({ L, el, pop, wt, closing, shot, duenio, nego, card, punch, flash, anim, eo, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  const IMG = ['e1-crayon','e2-toycity','e3-libreta','e4-comic','e5-anime','e6-collage','e7-acuarela','e8-pixel'].map(f => `../../estilos/${f}.png`);
  const NAMES = ['Dibujito','Ciudad de juguete','Libreta','Cómic','Anime','Collage','Acuarela','Videojuego'];
  const W = window.WHOOSH;
  // capa propia, visible entre a y b
  const layer = (a0, b0, bg = '#120E1C') => { const d = el(`<div class="layer" style="background:${bg}"></div>`); anim.push(t => { d.style.opacity = t >= a0 && t < b0 ? 1 : 0; }); return d; };

  // 0 · el presupuesto del diseñador
  { const s = layer(0, b(1));
    // collage borroso de fondo
    el(`<div class="abs" style="inset:-40px; display:grid; grid-template-columns:repeat(4,1fr); gap:10px; filter:blur(14px) brightness(.45); transform:rotate(-4deg) scale(1.15)">${IMG.map(u => `<img src="${u}" style="width:100%;height:480px;object-fit:cover">`).join('')}</div>`, s);
    const c = el(`<div class="card" style="left:110px; top:560px; width:860px; padding:44px 54px; transform:rotate(-3deg)">
      <div style="font-size:38px; color:#6B6478; font-weight:800">Presupuesto · Diseñador</div>
      <div style="font-size:54px; margin-top:14px; line-height:1.15">Publicidad para la barbería</div>
      <div style="height:4px; background:#EEE; margin:26px 0"></div>
      <div style="display:flex; justify-content:space-between; align-items:baseline"><span style="font-size:44px">Total</span><span class="pr" style="font-size:120px; font-weight:900; letter-spacing:-4px; position:relative">$80.000<i style="position:absolute; left:-10px; right:-10px; top:52%; height:16px; background:#E23B3B; border-radius:8px; transform-origin:left; transform:scaleX(0) rotate(-6deg)"></i></span></div></div>`, s);
    pop(c, 0.15); punch(wt(0, /ochenta/));
    duenio(s, 540, 1500, 1.15, [[0, 'preocupado'], [wt(0, /barbería/), 'serio']], false);
    const strike = c.querySelector('i'); const ta = wt(1, /IA/);
    anim.push(t => { strike.style.transform = `scaleX(${eo(t, ta, .25)}) rotate(-6deg)`; });
    const ia = el(`<div class="abs" style="left:90px; top:1060px; white-space:nowrap; background:#3DDC84; color:#0B3B22; font-weight:900; font-size:64px; padding:20px 40px; border-radius:26px; transform:rotate(4deg); box-shadow:0 14px 0 #0B3B22, 0 30px 60px rgba(0,0,0,.5)">IA: 8 estilos en 1 minuto ⚡</div>`, s);
    pop(ia, wt(1, /ocho/) - 0.1); punch(ta); window.SFX.push([ta, 'cash']);
    const ng = el(`<div class="abs" style="left:0; top:0"></div>`, s); nego(ng, 'senala', 560, 1330, 620);
    anim.push(t => { ng.style.opacity = t >= a(1) ? 1 : 0; });
    window.SFX.push([wt(1, /ocho/) + 0.5, 'riser']); }

  // 2 · los 8 estilos, con la lista al costado
  const T = [/Dibujito/, /Ciudad/, /Libreta/, /Cómic/, /Anime/, /Collage/, /Acuarela/, /videojuego/].map(r => wt(2, r) - 0.08);
  T.forEach((t0, k) => { const t1 = k < 7 ? T[k + 1] : b(2);
    const s = layer(t0, t1, '#000');
    const im = el(`<img src="${IMG[k]}" class="abs" style="left:0; top:0; width:1080px; height:1920px; object-fit:cover">`, s);
    anim.push(t => { const x = clamp((t - t0) / Math.max(.4, t1 - t0)); im.style.transform = `scale(${1.12 - 0.08 * x})`; });
    el(`<div class="abs" style="left:0; right:0; bottom:0; height:700px; background:linear-gradient(transparent, rgba(0,0,0,.75))"></div>`, s);
    const tag = el(`<div class="abs" style="left:60px; bottom:300px; font-size:96px; font-weight:900; color:#fff; letter-spacing:-2px; -webkit-text-stroke:14px #14101E; paint-order:stroke fill">${k + 1}. ${NAMES[k]}</div>`, s);
    pop(tag, t0, false); W.push(t0); if (k === 7) { flash(t0); punch(t0); } });
  // lista de estilos (como checklist)
  { const list = el(`<div class="abs" style="left:34px; top:560px; background:rgba(10,8,16,.72); border-radius:26px; padding:22px 26px; z-index:5">${NAMES.map((n, k) => `<div class="row" style="font-size:36px; font-weight:800; line-height:1.55; color:#fff; opacity:.45; white-space:nowrap"><span class="ck" style="display:inline-block; width:44px">○</span>${n}</div>`).join('')}</div>`);
    const rows = [...list.querySelectorAll('.row')];
    anim.push(t => { list.style.opacity = t >= T[0] && t < b(2) ? 1 : 0;
      rows.forEach((r, k) => { const on = t >= T[k], cur = on && (k === 7 || t < T[k + 1]);
        r.style.opacity = on ? 1 : .45; r.style.color = cur ? '#3DDC84' : '#fff'; r.querySelector('.ck').textContent = on ? '✔' : '○'; }); }); }

  // 3 · los 8 juntos: ¿cuál elijo?
  { const s = layer(a(3), b(3));
    const g = el(`<div class="abs" style="left:30px; right:30px; top:420px; display:grid; grid-template-columns:repeat(4,1fr); gap:14px">${IMG.map((u, k) => `<div style="position:relative"><img src="${u}" style="width:100%; height:440px; object-fit:cover; border-radius:18px"><b style="position:absolute; left:10px; top:8px; background:#3DDC84; color:#0B3B22; font-size:40px; font-weight:900; border-radius:12px; padding:2px 14px">${k + 1}</b></div>`).join('')}</div>`, s);
    pop(g, a(3)); duenio(s, 540, 1640, 0.95, [[0, 'curioso']], false); }

  closing(4, 'QUIERO', /Comentá/);
};
