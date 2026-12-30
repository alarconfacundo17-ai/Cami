// Diálogo #9 · "¿No tenés algo más barato?"
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  // gancho en pantalla (primeros segundos)
  { const h = el(`<div class="abs" style="left:70px; right:70px; top:470px; text-align:center; z-index:5"><span style="display:inline-block; background:#FFE14D; color:#14121C; font-weight:900; font-size:78px; line-height:1.05; padding:18px 34px; border-radius:22px; transform:rotate(-2deg); box-shadow:0 14px 0 #7A5A00, 0 30px 60px rgba(0,0,0,.5); text-transform:uppercase">El error que<br>espanta clientes</span></div>`, document.getElementById('world'));
    pop(h, 0.05, true, L[1].a); punch(0.05); }
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 });
    duenio(s.L, 560, 1240, 1.35, [[0, 'preocupado']]); }
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 }); nego(s.L, 'senala', 120, 900, 1050);
    wa(s.L, '¿No tenés algo más barato? 😕', 380, 470, 620, wt(1, /barato/), false, b(1), -2);
    wa(s.L, 'Es lo que hay', 560, 680, 420, wt(1, /hay/), true, b(1), 2); punch(wt(1, /hay/)); }
  { const s = shot(a(2), b(2), { zoom: 1.5, y: -200, push: 0.1 }); duenio(s.L, 540, 1200, 2.1, [[0, 'preocupado']], false);
    const g = el(`<div class="abs" style="left:300px; top:420px; font-size:50px; font-weight:800; color:#fff; background:#5A6275; padding:12px 30px; border-radius:16px">Cliente salió del chat</div>`, s.L); pop(g, a(2) + 0.2); }
  { const s = shot(a(3), b(3), { zoom: 1.1, x: -40 }); nego(s.L, 'senala', 400, 1000, 900);
    card(s.L, '<div style="padding:30px 40px;font-size:110px;font-weight:900">A</div>', 90, 520, 220, wt(3, /elegir/), -4, b(3));
    card(s.L, '<div style="padding:30px 40px;font-size:110px;font-weight:900;color:#1E8A4C">B</div>', 330, 560, 220, wt(3, /dos/), 4, b(3)); punch(wt(3, /dos/)); }
  { const s = shot(a(4), b(4), { zoom: 1.35, y: -120, push: 0.12 }); duenio(s.L, 540, 1100, 1.7, [[0, 'curioso']], false); }
  { const s = shot(a(5), b(5), { zoom: 1.05 }); nego(s.L, 'pulgar', -40, 1100, 860, true);
    card(s.L, '<div style="padding:26px 32px;font-size:46px">✂️ Solo corte <b style="color:#1E8A4C">$9.000</b></div>', 380, 500, 600, wt(5, /corte/), -2, b(5));
    card(s.L, '<div style="padding:26px 32px;font-size:46px">✂️🧔 Corte y barba <b style="color:#1E8A4C">$12.000</b></div>', 330, 680, 680, wt(5, /barba/), 2, b(5));
    wa(s.L, '¿Cuál preferís?', 520, 880, 440, wt(5, /preferís/), true, b(5), 1); }
  { const s = shot(a(6), b(6), { zoom: 1.25, x: 60, y: -60 }); duenio(s.L, 500, 1120, 1.6, [[0, 'serio']]); }
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 }); nego(s.L, 'saluda', 380, 1010, 900);
    const v = el(`<div class="abs" style="left:80px; top:470px; font-size:64px; font-weight:900; color:#0B3B22; background:#3DDC84; padding:16px 34px; border-radius:22px; transform:rotate(-4deg)">✔ VENDISTE</div>`, s.L);
    pop(v, wt(7, /vendiste/)); window.SFX.push([wt(7, /vendiste/), 'cash']); punch(wt(7, /vendiste/)); }
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 }); duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  closing(9, 'QUIERO', /Comentá/);
};
