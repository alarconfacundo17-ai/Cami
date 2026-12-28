// Diálogo #6 · "Clientes que no vuelven" (palabra clave VUELVE)
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  // 0 · la lista de clientes que no volvieron
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 });
    duenio(s.L, 560, 1240, 1.35, [[0, 'preocupado']]);
    ['Juan · hace 2 meses', 'Marcos · hace 3 meses', 'Leo · hace 5 meses'].forEach((t, k) =>
      card(s.L, `<div style="padding:20px 28px;font-size:38px;display:flex;gap:14px;align-items:center"><span style="color:#E23B3B">●</span>${t}</div>`, 70 + (k % 2) * 80, 440 + k * 110, 620, 0.4 + k * 0.35, k % 2 ? 2 : -2, b(0)));
    punch(wt(0, /nunca/)); }
  // 1 · Nego: ¿les escribiste?
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 });
    nego(s.L, 'senala', 120, 900, 1050); }
  // 2 · dueño sorprendido
  { const s = shot(a(2), b(2), { zoom: 1.5, y: -200, push: 0.1 });
    duenio(s.L, 540, 1200, 2.1, [[0, 'sorpresa']], false); punch(a(2) + 0.05); flash(a(2)); }
  // 3 · 20 días + mensaje
  { const s = shot(a(3), b(3), { zoom: 1.05 });
    nego(s.L, 'pulgar', 330, 1050, 900);
    counter(s.L, 0, 20, a(3) + 0.2, 0.9, 380, 260, 'DÍAS DESPUÉS', wt(3, /toca/) - 0.1);
    wa(s.L, '¿Ya toca el corte? ✂️ Tengo lugar el jueves', 160, 560, 760, wt(3, /toca/), true, b(3), 1); }
  // 4 · dueño serio
  { const s = shot(a(4), b(4), { zoom: 1.25, x: 60, y: -60 });
    duenio(s.L, 500, 1120, 1.6, [[0, 'serio']]); }
  // 5 · promos todos los días ✕ / uno solo con fecha ✔
  { const s = shot(a(5), b(5), { zoom: 1.1, x: -40 });
    nego(s.L, 'saluda', 400, 1050, 880);
    card(s.L, '<div style="padding:24px 32px;font-size:46px"><span style="color:#E23B3B">✕</span> <s>PROMO todos los días</s></div>', 60, 480, 700, wt(5, /promos/), -2, b(5));
    card(s.L, '<div style="padding:24px 32px;font-size:46px"><span style="color:#1E8A4C">✔</span> Uno solo, con fecha</div>', 110, 680, 640, wt(5, /solo/), 2, b(5)); punch(wt(5, /solo/)); }
  // 6 · dueño curioso
  { const s = shot(a(6), b(6), { zoom: 1.35, y: -120, push: 0.12 });
    duenio(s.L, 540, 1100, 1.7, [[0, 'curioso']], false); }
  // 7 · etiquetas
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 });
    nego(s.L, 'senala', -60, 1080, 860, true);
    [['#3DDC84', 'Enero'], ['#FBBC04', 'Febrero'], ['#4285F4', 'Marzo']].forEach(([c, t], k) =>
      card(s.L, `<div style="padding:22px 30px;font-size:46px;display:flex;gap:18px;align-items:center"><span style="width:44px;height:44px;border-radius:12px;background:${c}"></span>🏷️ ${t}</div>`, 420, 500 + k * 140, 460, wt(7, /etiquetas/) + k * 0.25, k % 2 ? 2 : -2, b(7))); }
  // 8 · dueño feliz
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 });
    duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  closing(9, 'QUIERO', /Comentá/);
};
