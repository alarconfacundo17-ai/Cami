// Diálogo #4 · "Lo pienso" (palabra clave PIENSO)
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  // 0 · el cliente: "lo pienso" y se va
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 });
    duenio(s.L, 560, 1240, 1.35, [[0, 'preocupado'], [wt(0, /nunca/), 'sorpresa']]);
    wa(s.L, 'Lo pienso y te aviso 🤔', 70, 470, 640, 0.3, false, b(0), -2);
    const g = el(`<div class="abs" style="left:520px; top:660px; font-size:44px; font-weight:800; color:#fff; background:#5A6275; padding:10px 26px; border-radius:16px">Última vez: hace 2 semanas</div>`, s.L);
    pop(g, wt(0, /nunca/)); punch(wt(0, /nunca/) + 0.05); }
  // 1 · Nego: sin fecha
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 });
    nego(s.L, 'senala', 120, 900, 1050);
    const c = el(`<div class="abs" style="left:560px; top:430px; width:380px; background:#fff; border-radius:30px; overflow:hidden; box-shadow:0 24px 50px rgba(0,0,0,.45); text-align:center; font-weight:900"><div style="background:#E23B3B;color:#fff;font-size:44px;padding:12px">FECHA</div><div style="font-size:150px;color:#14121C;line-height:1.2">?</div></div>`, s.L);
    pop(c, wt(1, /fecha/)); punch(wt(1, /fecha/)); }
  // 2 · dueño curioso
  { const s = shot(a(2), b(2), { zoom: 1.35, y: -120, push: 0.12 });
    duenio(s.L, 540, 1100, 1.7, [[0, 'curioso']], false); }
  // 3 · la pregunta: ¿precio o horario?
  { const s = shot(a(3), b(3), { zoom: 1.05 });
    nego(s.L, 'senala', -60, 1080, 860, true);
    wa(s.L, '¿Qué te hace dudar, el precio o el horario?', 330, 520, 680, wt(3, /dudar/) - 0.3, true, b(3), 2);
    card(s.L, '<div style="padding:22px 34px;font-size:52px;white-space:nowrap">💲 Precio</div>', 360, 860, 320, wt(3, /precio/), -3, b(3));
    card(s.L, '<div style="padding:22px 34px;font-size:52px">🕒 Horario</div>', 640, 880, 340, wt(3, /horario/), 3, b(3)); }
  // 4 · dueño serio
  { const s = shot(a(4), b(4), { zoom: 1.5, y: -200, push: 0.1 });
    duenio(s.L, 540, 1200, 2.1, [[0, 'serio']], false); punch(a(4) + 0.3); }
  // 5 · dos caminos
  { const s = shot(a(5), b(5), { zoom: 1.1, x: -40 });
    nego(s.L, 'saluda', 400, 1050, 880);
    card(s.L, '<div style="padding:24px 30px;font-size:44px;line-height:1.3">💲 Precio →<br><b style="color:#1E8A4C">Solo corte $9.000</b></div>', 60, 470, 600, wt(5, /simple/), -2, b(5));
    card(s.L, '<div style="padding:24px 30px;font-size:44px;line-height:1.3">🕒 Horario →<br><b style="color:#1E8A4C">¿Jueves 18 o sábado 10?</b></div>', 110, 720, 640, wt(5, /turnos/), 2, b(5)); window.SFX.push([wt(5, /turnos/), 'cash']); }
  // 6 · dueño preocupado
  { const s = shot(a(6), b(6), { zoom: 1.25, x: 60, y: -60 });
    duenio(s.L, 500, 1120, 1.6, [[0, 'preocupado']]); }
  // 7 · "te escribo el jueves" + calendario
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 });
    nego(s.L, 'pulgar', 330, 1050, 900);
    wa(s.L, 'Dale, te escribo el jueves 👌', 120, 450, 700, a(7) + 0.1, true, b(7), -1);
    const c = el(`<div class="abs" style="left:110px; top:660px; width:300px; background:#fff; border-radius:30px; overflow:hidden; box-shadow:0 24px 50px rgba(0,0,0,.45); text-align:center; font-weight:900"><div style="background:#3DDC84;color:#0B3B22;font-size:40px;padding:10px">JUEVES</div><div style="font-size:120px;color:#14121C;line-height:1.2">✔</div></div>`, s.L);
    pop(c, wt(7, /escribís/)); punch(wt(7, /escribís/)); }
  // 8 · dueño feliz
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 });
    duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  closing(9, 'QUIERO', /Comentá/);
};
