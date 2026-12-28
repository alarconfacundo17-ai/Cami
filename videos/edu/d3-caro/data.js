// Diálogo #3 · "Está caro" (palabra clave CARO)
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  // 0 · el cliente escribe "está caro"
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 });
    duenio(s.L, 560, 1240, 1.35, [[0, 'preocupado']]);
    wa(s.L, 'Está caro 😕', 70, 480, 600, 0.25, false, b(0), -2);
    const d = el(`<div class="abs" style="left:560px; top:680px; font-size:120px; font-weight:900; color:#FFE14D; text-shadow:0 8px 0 #7A5A00">-20%?</div>`, s.L);
    pop(d, wt(0, /descuento/)); punch(0.05); }
  // 1 · Nego: ¡No!
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 });
    nego(s.L, 'sorpresa', 300, 880, 1000);
    const d = el(`<div class="abs" style="left:200px; top:480px; font-size:170px; font-weight:900; color:#FFE14D; text-shadow:0 8px 0 #7A5A00">-20%</div>`, s.L);
    pop(d, a(1) + 0.05); const x = el(`<div class="abs" style="left:260px; top:380px; font-size:300px; font-weight:900; color:#E23B3B; line-height:1">✕</div>`, s.L);
    pop(x, a(1) + 0.25); punch(a(1) + 0.25); flash(a(1) + 0.2); }
  // 2 · dueño curioso
  { const s = shot(a(2), b(2), { zoom: 1.35, y: -120, push: 0.12 });
    duenio(s.L, 540, 1100, 1.7, [[0, 'curioso']], false); }
  // 3 · la pregunta mágica
  { const s = shot(a(3), b(3), { zoom: 1.05 });
    nego(s.L, 'senala', -60, 1080, 860, true);
    wa(s.L, '¿Caro comparado con qué?', 330, 560, 680, a(3) + 0.05, true, b(3), 2); punch(a(3) + 0.1); }
  // 4 · dueño sorprendido
  { const s = shot(a(4), b(4), { zoom: 1.5, y: -200, push: 0.1 });
    duenio(s.L, 540, 1200, 2.1, [[0, 'sorpresa']], false); punch(a(4) + 0.05); }
  // 5 · la comparación
  { const s = shot(a(5), b(5), { zoom: 1.1, x: -40 });
    nego(s.L, 'saluda', 400, 1050, 880);
    wa(s.L, 'En otro lado sale $8.000', 70, 470, 620, wt(5, /compara/), false, b(5), -2);
    card(s.L, `<div style="padding:26px 32px;font-size:42px;line-height:1.35">Acá: <b>$12.000</b><br><span style="color:#1E8A4C">✔ corte + barba<br>✔ lavado<br>✔ turno sin espera</span></div>`, 330, 680, 640, wt(5, /diferencia/), 2, b(5));
    window.SFX.push([wt(5, /diferencia/), 'cash']); }
  // 6 · dueño serio
  { const s = shot(a(6), b(6), { zoom: 1.25, x: 60, y: -60 });
    duenio(s.L, 500, 1120, 1.6, [[0, 'serio']]); }
  // 7 · más chico, no más barato
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 });
    nego(s.L, 'pulgar', 330, 1050, 900);
    card(s.L, `<div style="padding:26px 34px;font-size:50px"><span style="color:#1E8A4C">✔</span> Más chico: solo corte $9.000</div>`, 60, 500, 860, wt(7, /chico/), -2, b(7));
    card(s.L, `<div style="padding:26px 34px;font-size:50px"><span style="color:#E23B3B">✕</span> <s>Más barato</s></div>`, 120, 690, 560, wt(7, /barato/), 3, b(7)); punch(wt(7, /barato/)); }
  // 8 · dueño feliz
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 });
    duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  // 9 · cierre
  closing(9, 'CARO');
};
