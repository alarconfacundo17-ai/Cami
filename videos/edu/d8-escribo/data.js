// Diálogo #8 · "Después te escribo"
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  // gancho en pantalla (primeros segundos)
  { const h = el(`<div class="abs" style="left:70px; right:70px; top:470px; text-align:center; z-index:5"><span style="display:inline-block; background:#FFE14D; color:#14121C; font-weight:900; font-size:78px; line-height:1.05; padding:18px 34px; border-radius:22px; transform:rotate(-2deg); box-shadow:0 14px 0 #7A5A00, 0 30px 60px rgba(0,0,0,.5); text-transform:uppercase">2 palabras que te<br>hacen perder ventas</span></div>`, document.getElementById('world'));
    pop(h, 0.05, true, L[1].a); punch(0.05); }
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 });
    duenio(s.L, 560, 1240, 1.35, [[0, 'preocupado']]); }
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 }); nego(s.L, 'senala', 120, 900, 1050);
    wa(s.L, 'Después te escribo 🙌', 480, 470, 520, wt(1, /después/), false, b(1), 2);
    wa(s.L, 'Quedo atento 👍', 560, 660, 420, a(1) + 0.1, true, b(1), -3); }
  { const s = shot(a(2), b(2), { zoom: 1.35, y: -120, push: 0.12 }); duenio(s.L, 540, 1100, 1.7, [[0, 'curioso']], false); }
  { const s = shot(a(3), b(3), { zoom: 1.1, x: -40 }); nego(s.L, 'sorpresa', 300, 880, 1000);
    const c = el(`<div class="abs" style="left:110px; top:430px; width:400px; background:#fff; border-radius:30px; overflow:hidden; box-shadow:0 24px 50px rgba(0,0,0,.45); text-align:center; font-weight:900"><div style="background:#E23B3B;color:#fff;font-size:42px;padding:12px">MOTIVO</div><div style="font-size:150px;color:#14121C;line-height:1.2">?</div></div>`, s.L);
    pop(c, wt(3, /motivo/)); punch(wt(3, /motivo/)); }
  { const s = shot(a(4), b(4), { zoom: 1.5, y: -200, push: 0.1 }); duenio(s.L, 540, 1200, 2.1, [[0, 'serio']], false); }
  { const s = shot(a(5), b(5), { zoom: 1.05 }); nego(s.L, 'senala', -60, 1080, 860, true);
    wa(s.L, 'Dale. Tengo un solo lugar el viernes a las 18. ¿Te lo guardo hasta mañana?', 320, 500, 700, a(5) + 0.1, true, b(5), 2);
    const u = el(`<div class="abs" style="left:420px; top:900px; font-size:50px; font-weight:900; color:#14121C; background:#FFE14D; padding:12px 28px; border-radius:18px; transform:rotate(-4deg)">⏳ Queda 1 lugar</div>`, s.L);
    pop(u, wt(5, /solo/)); punch(wt(5, /solo/)); }
  { const s = shot(a(6), b(6), { zoom: 1.25, x: 60, y: -60 }); duenio(s.L, 500, 1120, 1.6, [[0, 'preocupado']]); }
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 }); nego(s.L, 'pulgar', 330, 1050, 900);
    wa(s.L, 'Te lo guardé hasta hoy, ¿lo confirmo? 😊', 80, 450, 700, a(7) + 0.4, true, b(7), -1);
    wa(s.L, '¡Sí! Confirmame 🙌', 380, 690, 520, wt(7, /sola/), false, b(7), 2); window.SFX.push([wt(7, /sola/), 'cash']); }
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 }); duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  closing(9, 'QUIERO', /Comentá/);
};
