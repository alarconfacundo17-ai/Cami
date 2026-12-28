// Diálogo #5 · "Reseñas en Google" (palabra clave GOOGLE)
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  const stars = n => `<span style="color:#FBBC04">${'★'.repeat(n)}</span>`;
  // 0 · 120 contra 3
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 });
    duenio(s.L, 560, 1240, 1.35, [[0, 'preocupado'], [wt(0, /tres/), 'sorpresa']]);
    card(s.L, `<div style="padding:22px 30px;font-size:40px;line-height:1.3">Barbería de enfrente<br>${stars(5)} <b>120 reseñas</b></div>`, 60, 450, 620, wt(0, /enfrente/), -2, b(0));
    card(s.L, `<div style="padding:22px 30px;font-size:40px;line-height:1.3">Tu barbería<br>${stars(5)} <b style="color:#E23B3B">3 reseñas</b></div>`, 380, 680, 600, wt(0, /tres/), 2, b(0));
    punch(wt(0, /tres/) + 0.05); }
  // 1 · Nego: ¿cuántas pediste?
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 });
    nego(s.L, 'senala', 120, 900, 1050); }
  // 2 · dueño: ninguna
  { const s = shot(a(2), b(2), { zoom: 1.5, y: -200, push: 0.1 });
    duenio(s.L, 540, 1200, 2.1, [[0, 'curioso']], false);
    const z = el(`<div class="num" style="top:300px; font-size:300px; color:#E23B3B; text-shadow:0 10px 0 #5A1010">0</div>`, s.L); pop(z, wt(2, /ninguna/)); punch(wt(2, /ninguna/)); }
  // 3 · Nego: pedila en el momento justo
  { const s = shot(a(3), b(3), { zoom: 1.05 });
    nego(s.L, 'pulgar', 330, 1050, 900);
    counter(s.L, 3, 120, a(3) + 0.4, 1.6, 430, 280, 'RESEÑAS'); }
  // 4 · dueño curioso
  { const s = shot(a(4), b(4), { zoom: 1.25, x: 60, y: -60 });
    duenio(s.L, 500, 1120, 1.6, [[0, 'curioso']]); }
  // 5 · "¡quedó bárbaro!" → link
  { const s = shot(a(5), b(5), { zoom: 1.1, x: -40 });
    nego(s.L, 'saluda', 400, 1050, 880);
    wa(s.L, '¡Quedó bárbaro! 🔥', 70, 450, 560, wt(5, /quedó/), false, b(5), -2);
    wa(s.L, '¡Gracias! ¿Me dejás una reseña? Me ayuda un montón 🙏<br><span style="color:#2D7BF0;font-size:40px">g.page/r/tu-barberia</span>', 200, 650, 760, wt(5, /link/), true, b(5), 1);
    window.SFX.push([wt(5, /link/), 'cash']); }
  // 6 · dueño serio
  { const s = shot(a(6), b(6), { zoom: 1.35, y: -120, push: 0.12 });
    duenio(s.L, 540, 1100, 1.7, [[0, 'serio']], false); }
  // 7 · perfil de Google
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 });
    nego(s.L, 'senala', -60, 1080, 860, true);
    card(s.L, `<div style="padding:30px 34px;font-size:42px;line-height:1.45"><b style="font-size:48px"><span style="color:#4285F4">G</span><span style="color:#EA4335">o</span><span style="color:#FBBC04">o</span><span style="color:#4285F4">g</span><span style="color:#34A853">l</span><span style="color:#EA4335">e</span></b> · Tu perfil<br>${stars(5)}<br><span style="background:#4285F4;color:#fff;padding:8px 20px;border-radius:40px;font-size:38px">Pedir reseñas</span></div>`, 400, 500, 580, wt(7, /perfil/), 2, b(7));
    const c = el(`<div class="abs" style="left:440px; top:920px; font-size:46px; font-weight:900; color:#fff; background:#14121C; padding:14px 28px; border-radius:18px">📋 Link copiado</div>`, s.L); pop(c, wt(7, /copiás/)); }
  // 8 · dueño feliz
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 });
    duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  closing(9, 'QUIERO', /Comentá/);
};
