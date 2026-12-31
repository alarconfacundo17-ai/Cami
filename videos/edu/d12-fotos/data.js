// Fotos
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  { const h = el(`<div class="abs" style="left:70px; right:70px; top:470px; text-align:center; z-index:5"><span style="display:inline-block; background:#FFE14D; color:#14121C; font-weight:900; font-size:78px; line-height:1.05; padding:18px 34px; border-radius:22px; transform:rotate(-2deg); box-shadow:0 14px 0 #7A5A00, 0 30px 60px rgba(0,0,0,.5); text-transform:uppercase">Por esto<br>nadie te compra</span></div>`, document.getElementById('world'));
    pop(h, 0.05, true, L[1].a); punch(0.05); }
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 }); duenio(s.L, 560, 1240, 1.35, [[0, 'preocupado']]);
    { const f = el(`<div class="abs" style="left:110px; top:690px; width:240px; height:200px; border-radius:24px; background:linear-gradient(160deg,#3b3328,#14110d); box-shadow:0 20px 40px #0008; display:flex; align-items:center; justify-content:center; font-size:110px; filter:brightness(.6) blur(1px); transform:rotate(-4deg)">🧴</div>`, s.L); pop(f, 0.3); } { const g = el(`<div class="abs" style="left:420px; top:760px; font-size:52px; font-weight:900; color:#fff; background:#E23B3B; padding:12px 30px; border-radius:18px; white-space:nowrap; transform:rotate(-3deg)">0 ventas</div>`, s.L); pop(g, wt(0, /nadie/)); punch(wt(0, /nadie/)); } }
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 }); nego(s.L, 'senala', 120, 900, 1050); }
  { const s = shot(a(2), b(2), { zoom: 1.35, y: -120, push: 0.12 }); duenio(s.L, 540, 1100, 1.7, [[0, 'serio']], false); }
  { const s = shot(a(3), b(3), { zoom: 1.1, x: -40 }); nego(s.L, 'sorpresa', 300, 880, 1000);
    { const g = el(`<div class="abs" style="left:150px; top:470px; font-size:52px; font-weight:900; color:#14121C; background:#FFE14D; padding:12px 30px; border-radius:18px; white-space:nowrap; transform:rotate(-3deg)">💡 Luz + fondo</div>`, s.L); pop(g, wt(3, /luz/)); punch(wt(3, /luz/)); } }
  { const s = shot(a(4), b(4), { zoom: 1.5, y: -200, push: 0.1 }); duenio(s.L, 540, 1200, 2.1, [[0, 'curioso']], false); }
  { const s = shot(a(5), b(5), { zoom: 1.05 }); nego(s.L, 'senala', -60, 1080, 860, true);
    card(s.L, '<div style="padding:24px 32px;font-size:46px;line-height:1.5">🪟 Al lado de una ventana<br>📄 Sobre una hoja blanca</div>', 300, 520, 700, wt(5, /ventana/), 2, b(5)); }
  { const s = shot(a(6), b(6), { zoom: 1.25, x: 60, y: -60 }); duenio(s.L, 500, 1120, 1.6, [[0, 'curioso']]); }
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 }); nego(s.L, 'pulgar', 330, 1050, 900);
    { const f = el(`<div class="abs" style="left:60px; top:420px; width:380px; height:440px; border-radius:24px; background:radial-gradient(circle at 50% 40%,#fff,#e9eef2); box-shadow:0 20px 40px #0006; display:flex; align-items:center; justify-content:center; font-size:170px; transform:rotate(-3deg)">🧴</div>`, s.L); pop(f, wt(7, /catálogo/)); flash(wt(7, /catálogo/)); window.SFX.push([wt(7, /catálogo/), 'cash']); } { const g = el(`<div class="abs" style="left:70px; top:880px; font-size:52px; font-weight:900; color:#0B3B22; background:#3DDC84; padding:12px 30px; border-radius:18px; white-space:nowrap; transform:rotate(-3deg)">Gratis · 10 s</div>`, s.L); pop(g, wt(7, /Gratis/)); punch(wt(7, /Gratis/)); } }
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 }); duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  closing(9, 'QUIERO', /Comentá/);
};
