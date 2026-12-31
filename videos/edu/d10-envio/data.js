// ¿Hacen envío?
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  { const h = el(`<div class="abs" style="left:70px; right:70px; top:470px; text-align:center; z-index:5"><span style="display:inline-block; background:#FFE14D; color:#14121C; font-weight:900; font-size:78px; line-height:1.05; padding:18px 34px; border-radius:22px; transform:rotate(-2deg); box-shadow:0 14px 0 #7A5A00, 0 30px 60px rgba(0,0,0,.5); text-transform:uppercase">Con 1 palabra<br>perdí la venta</span></div>`, document.getElementById('world'));
    pop(h, 0.05, true, L[1].a); punch(0.05); }
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 }); duenio(s.L, 560, 1240, 1.35, [[0, 'curioso']]);
    wa(s.L, '¿Hacen envío? 📦', 70, 700, 560, 0.4, false, b(0), -2); { const g = el(`<div class="abs" style="left:560px; top:720px; font-size:52px; font-weight:900; color:#fff; background:#E23B3B; padding:12px 30px; border-radius:18px; white-space:nowrap; transform:rotate(-3deg)">Venta perdida</div>`, s.L); pop(g, wt(0, /perdí/)); punch(wt(0, /perdí/)); } }
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 }); nego(s.L, 'senala', 120, 900, 1050);
    wa(s.L, 'Sí', 600, 520, 300, wt(1, /sí/), true, b(1), 2); }
  { const s = shot(a(2), b(2), { zoom: 1.35, y: -120, push: 0.12 }); duenio(s.L, 540, 1100, 1.7, [[0, 'preocupado']], false); }
  { const s = shot(a(3), b(3), { zoom: 1.1, x: -40 }); nego(s.L, 'sorpresa', 300, 880, 1000);
    wa(s.L, '¿Y cuánto sale?<br>¿Cuándo llega?<br>¿Cómo pago?', 70, 420, 520, wt(3, /preguntar/), false, b(3), -2); }
  { const s = shot(a(4), b(4), { zoom: 1.5, y: -200, push: 0.1 }); duenio(s.L, 540, 1200, 2.1, [[0, 'curioso']], false); }
  { const s = shot(a(5), b(5), { zoom: 1.05 }); nego(s.L, 'senala', -60, 1080, 860, true);
    wa(s.L, '¡Sí! 📦 Llega mañana y sale $2.000. ¿Te lo mando hoy?', 320, 480, 700, a(5) + 0.1, true, b(5), 2); }
  { const s = shot(a(6), b(6), { zoom: 1.25, x: 60, y: -60 }); duenio(s.L, 500, 1120, 1.6, [[0, 'serio']]); }
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 }); nego(s.L, 'pulgar', 330, 1050, 900);
    card(s.L, '<div style="padding:24px 32px;font-size:46px;line-height:1.5">💲 Precio<br>📅 Cuándo llega<br>❓ Una pregunta</div>', 90, 430, 560, wt(7, /Precio/), -2, b(7)); wa(s.L, '¡Dale, mandámelo! 🙌', 120, 820, 560, wt(7, /compra/), false, b(7), 2); window.SFX.push([wt(7, /compra/), 'cash']); }
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 }); duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  closing(9, 'QUIERO', /Comentá/);
};
