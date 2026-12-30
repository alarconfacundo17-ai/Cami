// Diálogo #7 · "Solo estoy mirando"
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  // gancho en pantalla (primeros segundos)
  { const h = el(`<div class="abs" style="left:70px; right:70px; top:470px; text-align:center; z-index:5"><span style="display:inline-block; background:#FFE14D; color:#14121C; font-weight:900; font-size:78px; line-height:1.05; padding:18px 34px; border-radius:22px; transform:rotate(-2deg); box-shadow:0 14px 0 #7A5A00, 0 30px 60px rgba(0,0,0,.5); text-transform:uppercase">Perdí una venta<br>en 2 segundos</span></div>`, document.getElementById('world'));
    pop(h, 0.05, true, L[1].a); punch(0.05); }
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 });
    duenio(s.L, 560, 1240, 1.35, [[0, 'sorpresa']]); }
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 }); nego(s.L, 'senala', 120, 900, 1050);
    wa(s.L, 'Solo estoy mirando 👀', 520, 500, 480, wt(1, /solo/), false, b(1), 2); }
  { const s = shot(a(2), b(2), { zoom: 1.35, y: -120, push: 0.12 });
    duenio(s.L, 540, 1100, 1.7, [[0, 'feliz']], false);
    wa(s.L, 'Dale, cualquier cosa avisame 👍', 200, 540, 700, a(2) + 0.1, true, b(2), 1); }
  { const s = shot(a(3), b(3), { zoom: 1.1, x: -40 }); nego(s.L, 'sorpresa', 300, 880, 1000);
    const x = el(`<div class="abs" style="left:170px; top:400px; font-size:300px; font-weight:900; color:#E23B3B; line-height:1">✕</div>`, s.L);
    pop(x, wt(3, /perdiste/)); punch(wt(3, /perdiste/)); flash(wt(3, /perdiste/)); }
  { const s = shot(a(4), b(4), { zoom: 1.5, y: -200, push: 0.1 }); duenio(s.L, 540, 1200, 2.1, [[0, 'curioso']], false); }
  { const s = shot(a(5), b(5), { zoom: 1.05 }); nego(s.L, 'senala', -60, 1080, 860, true);
    wa(s.L, '¿Es para vos o para regalar? 🎁', 330, 540, 680, wt(5, /vos/) - 0.2, true, b(5), 2); punch(wt(5, /regalar/)); }
  { const s = shot(a(6), b(6), { zoom: 1.25, x: 60, y: -60 }); duenio(s.L, 500, 1120, 1.6, [[0, 'serio']]); }
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 }); nego(s.L, 'pulgar', 330, 1050, 900);
    wa(s.L, '¡Para regalar! Es para mi novio', 70, 440, 620, wt(7, /contesta/), false, b(7), -2);
    card(s.L, '<div style="padding:22px 30px;font-size:42px;line-height:1.35">🎁 Opción 1: Cera + peine <b style="color:#1E8A4C">$8.000</b><br>🎁 Opción 2: Kit barba <b style="color:#1E8A4C">$14.000</b></div>', 90, 680, 720, wt(7, /opciones/), 2, b(7));
    window.SFX.push([wt(7, /opciones/), 'cash']); }
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 }); duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  closing(9, 'QUIERO', /Comentá/);
};
