// Cuotas
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  { const h = el(`<div class="abs" style="left:70px; right:70px; top:470px; text-align:center; z-index:5"><span style="display:inline-block; background:#FFE14D; color:#14121C; font-weight:900; font-size:78px; line-height:1.05; padding:18px 34px; border-radius:22px; transform:rotate(-2deg); box-shadow:0 14px 0 #7A5A00, 0 30px 60px rgba(0,0,0,.5); text-transform:uppercase">Casi pierdo<br>la venta del mes</span></div>`, document.getElementById('world'));
    pop(h, 0.05, true, L[1].a); punch(0.05); }
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 }); duenio(s.L, 560, 1240, 1.35, [[0, 'sorpresa']]);
    wa(s.L, '¿Lo puedo pagar en 6 cuotas? 💳', 70, 700, 640, 0.3, false, b(0), -2); }
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 }); nego(s.L, 'senala', 120, 900, 1050);
    { const c = el(`<div class="abs" style="left:0; right:0; top:440px; text-align:center; font-size:170px; font-weight:900; color:#3DDC84; letter-spacing:-6px; text-shadow:0 10px 0 #0B3B22, 0 30px 60px rgba(0,0,0,.5)">$45.000</div>`, s.L); pop(c, wt(1, /venta/)); punch(wt(1, /venta/)); window.SFX.push([wt(1, /venta/), 'cash']); } }
  { const s = shot(a(2), b(2), { zoom: 1.35, y: -120, push: 0.12 }); duenio(s.L, 540, 1100, 1.7, [[0, 'serio']], false); }
  { const s = shot(a(3), b(3), { zoom: 1.1, x: -40 }); nego(s.L, 'sorpresa', 300, 880, 1000);
    { const g = el(`<div class="abs" style="left:150px; top:470px; font-size:52px; font-weight:900; color:#0B3B22; background:#3DDC84; padding:12px 30px; border-radius:18px; white-space:nowrap; transform:rotate(-3deg)">+ recargo chiquito</div>`, s.L); pop(g, wt(3, /recargo/)); punch(wt(3, /recargo/)); } }
  { const s = shot(a(4), b(4), { zoom: 1.5, y: -200, push: 0.1 }); duenio(s.L, 540, 1200, 2.1, [[0, 'curioso']], false); }
  { const s = shot(a(5), b(5), { zoom: 1.05 }); nego(s.L, 'senala', -60, 1080, 860, true);
    card(s.L, '<div style="padding:24px 32px;font-size:48px;line-height:1.5">💵 Efectivo: <b style="color:#1E8A4C">$40.000</b><br>💳 6 cuotas de <b style="color:#1E8A4C">$7.500</b></div>', 300, 500, 720, wt(5, /efectivo/), 2, b(5)); }
  { const s = shot(a(6), b(6), { zoom: 1.25, x: 60, y: -60 }); duenio(s.L, 500, 1120, 1.6, [[0, 'curioso']]); }
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 }); nego(s.L, 'pulgar', 330, 1050, 900);
    card(s.L, '<div style="padding:22px 30px;font-size:46px">✔ Efectivo: ganás</div>', 80, 450, 520, wt(7, /sirva/), -2, b(7)); card(s.L, '<div style="padding:22px 30px;font-size:46px">✔ Cuotas: ganás</div>', 80, 600, 520, wt(7, /dos/), 2, b(7)); window.SFX.push([wt(7, /dos/), 'cash']); }
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 }); duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  closing(9, 'QUIERO', /Comentá/);
};
