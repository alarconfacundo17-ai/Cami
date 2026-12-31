// Subir precios
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  { const h = el(`<div class="abs" style="left:70px; right:70px; top:470px; text-align:center; z-index:5"><span style="display:inline-block; background:#FFE14D; color:#14121C; font-weight:900; font-size:78px; line-height:1.05; padding:18px 34px; border-radius:22px; transform:rotate(-2deg); box-shadow:0 14px 0 #7A5A00, 0 30px 60px rgba(0,0,0,.5); text-transform:uppercase">Subí los precios<br>y pasó esto</span></div>`, document.getElementById('world'));
    pop(h, 0.05, true, L[1].a); punch(0.05); }
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 }); duenio(s.L, 560, 1240, 1.35, [[0, 'preocupado']]);
    counter(s.L, 30, 15, wt(0, /mitad/), .8, 680, 150, 'CLIENTES POR SEMANA'); }
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 }); nego(s.L, 'senala', 120, 900, 1050); }
  { const s = shot(a(2), b(2), { zoom: 1.35, y: -120, push: 0.12 }); duenio(s.L, 540, 1100, 1.7, [[0, 'serio']], false);
    { const c = el(`<div class="abs" style="left:450px; top:400px; background:#fff; border-radius:24px; padding:20px 30px; font-size:50px; font-weight:900; color:#14121C; transform:rotate(4deg)">Corte <s style="color:#999">$8.000</s> <span style="color:#E23B3B">$10.000</span></div>`, s.L); pop(c, wt(2, /cambié/)); } }
  { const s = shot(a(3), b(3), { zoom: 1.1, x: -40 }); nego(s.L, 'sorpresa', 300, 880, 1000);
    { const g = el(`<div class="abs" style="left:170px; top:470px; font-size:52px; font-weight:900; color:#fff; background:#E23B3B; padding:12px 30px; border-radius:18px; white-space:nowrap; transform:rotate(-3deg)">😱 Sorpresa</div>`, s.L); pop(g, wt(3, /sorpresa/)); punch(wt(3, /sorpresa/)); } }
  { const s = shot(a(4), b(4), { zoom: 1.5, y: -200, push: 0.1 }); duenio(s.L, 540, 1200, 2.1, [[0, 'curioso']], false); }
  { const s = shot(a(5), b(5), { zoom: 1.05 }); nego(s.L, 'senala', -60, 1080, 860, true);
    wa(s.L, '📢 Desde el lunes 13 el corte pasa a $10.000. Esta semana todavía está a $8.000: ¿te guardo un turno?', 300, 470, 720, a(5) + 0.1, true, b(5), 2); }
  { const s = shot(a(6), b(6), { zoom: 1.25, x: 60, y: -60 }); duenio(s.L, 500, 1120, 1.6, [[0, 'preocupado']]); }
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 }); nego(s.L, 'pulgar', 330, 1050, 900);
    { const g = el(`<div class="abs" style="left:70px; top:430px; background:#fff; border-radius:24px; padding:22px 28px; box-shadow:0 20px 40px #0007"><div style="font-size:40px;font-weight:900;color:#14121C;margin-bottom:10px">📅 Agenda</div>${[0,1,2,3,4].map(k => `<div class="sl" style="width:420px;height:46px;border-radius:12px;margin:8px 0;background:#E8ECEF"></div>`).join('')}</div>`, s.L); pop(g, a(7) + 0.1); const sl = [...g.querySelectorAll('.sl')]; const t0 = wt(7, /agenda/); anim.push(t => sl.forEach((x, k) => { x.style.background = t >= t0 + k * 0.12 ? '#3DDC84' : '#E8ECEF'; })); window.SFX.push([t0 + 0.5, 'cash']); } }
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 }); duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  closing(9, 'QUIERO', /Comentá/);
};
