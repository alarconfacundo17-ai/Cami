// Diálogo #2 · "Te clavó el visto" (palabra clave VISTO)
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  // 0 · el dueño mira el chat: precio mandado y "visto"
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 });
    duenio(s.L, 560, 1240, 1.35, [[0, 'preocupado'], [wt(0, /visto/), 'sorpresa']]);
    wa(s.L, 'El corte sale $12.000 <span style="color:#53BDEB;font-size:40px">✓✓</span>', 300, 470, 700, 0.3, true, b(0), 1);
    const v = el(`<div class="abs" style="left:560px; top:640px; font-size:44px; font-weight:800; color:#fff; background:#E23B3B; padding:10px 26px; border-radius:16px">Visto 22:41</div>`, s.L);
    pop(v, wt(0, /visto/)); punch(wt(0, /visto/) + 0.05); }
  // 1 · Nego: "Le mandaste el precio solo." + mensaje tachado
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 });
    nego(s.L, 'senala', 120, 900, 1050);
    wa(s.L, '$12.000', 560, 500, 420, a(1) + 0.3, true, b(1), -3);
    const x = el(`<div class="abs" style="left:610px; top:420px; font-size:240px; font-weight:900; color:#E23B3B; line-height:1">✕</div>`, s.L);
    pop(x, wt(1, /solo/)); punch(wt(1, /solo/)); }
  // 2 · dueño curioso
  { const s = shot(a(2), b(2), { zoom: 1.35, y: -120, push: 0.12 });
    duenio(s.L, 540, 1100, 1.7, [[0, 'curioso']], false); }
  // 3 · Nego: la receta en 3 pasos
  { const s = shot(a(3), b(3), { zoom: 1.05 });
    nego(s.L, 'senala', -60, 1080, 860, true);
    [['💲', 'Precio', /Precio/], ['📦', 'Qué incluye', /incluye/], ['❓', 'Una pregunta al final', /pregunta/]].forEach(([ic, tx, re], k) =>
      card(s.L, `<div style="padding:26px 30px;font-size:46px;display:flex;gap:18px;align-items:center"><span>${ic}</span>${tx}</div>`, 400, 520 + k * 150, 620, wt(3, re), k % 2 ? 2 : -2, b(3))); }
  // 4 · dueño sorprendido
  { const s = shot(a(4), b(4), { zoom: 1.5, y: -200, push: 0.1 });
    duenio(s.L, 540, 1200, 2.1, [[0, 'sorpresa']], false); punch(a(4) + 0.05); flash(a(4)); }
  // 5 · el chat bien hecho: pregunta y respuesta
  { const s = shot(a(5), b(5), { zoom: 1.1, x: -40 });
    nego(s.L, 'pulgar', 330, 1050, 900);
    wa(s.L, '¿Te reservo el jueves o el viernes?', 200, 470, 760, a(5) + 0.05, true, b(5), 1);
    wa(s.L, '¡El jueves! 🙌', 70, 700, 500, wt(5, /contestar/), false, b(5), -2); window.SFX.push([wt(5, /contestar/), 'cash']); }
  // 6 · dueño serio
  { const s = shot(a(6), b(6), { zoom: 1.25, x: 60, y: -60 });
    duenio(s.L, 500, 1120, 1.6, [[0, 'serio']]); }
  // 7 · 24 horas
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 });
    nego(s.L, 'saluda', 380, 1010, 900);
    counter(s.L, 0, 24, a(7) + 0.2, 0.9, 470, 300, 'HORAS DESPUÉS');
    wa(s.L, '¿Pudiste verlo? 😊', 90, 880, 560, wt(7, /cortito/), true, b(7), -2); }
  // 8 · dueño feliz
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 });
    duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  // 9 · cierre
  closing(9, 'VISTO');
};
