// Más fotos
window.SCENE = ({ L, el, pop, wa, wt, closing, shot, duenio, nego, counter, card, punch, flash, anim, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;
  { const h = el(`<div class="abs" style="left:70px; right:70px; top:470px; text-align:center; z-index:5"><span style="display:inline-block; background:#FFE14D; color:#14121C; font-weight:900; font-size:78px; line-height:1.05; padding:18px 34px; border-radius:22px; transform:rotate(-2deg); box-shadow:0 14px 0 #7A5A00, 0 30px 60px rgba(0,0,0,.5); text-transform:uppercase">Le mandé esto<br>y desapareció</span></div>`, document.getElementById('world'));
    pop(h, 0.05, true, L[1].a); punch(0.05); }
  { const s = shot(0, b(0), { zoom: 1.15, y: -40 }); duenio(s.L, 560, 1240, 1.35, [[0, 'curioso']]);
    wa(s.L, '¿Tenés más fotos? 📸', 70, 690, 560, 0.3, false, b(0), -2); { const g = el(`<div class="abs" style="left:380px; top:800px; font-size:52px; font-weight:900; color:#fff; background:#5A6275; padding:12px 30px; border-radius:18px; white-space:nowrap; transform:rotate(-3deg)">Última vez hace 3 días</div>`, s.L); pop(g, wt(0, /desapareció/)); punch(wt(0, /desapareció/)); } }
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 }); nego(s.L, 'senala', 120, 900, 1050); }
  { const s = shot(a(2), b(2), { zoom: 1.35, y: -120, push: 0.12 }); duenio(s.L, 540, 1100, 1.7, [[0, 'preocupado']], false);
    { const g = el(`<div class="abs" style="left:690px; top:380px; display:grid; grid-template-columns:repeat(4,80px); gap:8px">${'<div style="width:80px;height:80px;background:#cfd6dd;border-radius:10px"></div>'.repeat(20)}</div>`, s.L); pop(g, wt(2, /Veinte/)); } }
  { const s = shot(a(3), b(3), { zoom: 1.1, x: -40 }); nego(s.L, 'sorpresa', 300, 880, 1000);
    { const g = el(`<div class="abs" style="left:160px; top:470px; font-size:52px; font-weight:900; color:#fff; background:#E23B3B; padding:12px 30px; border-radius:18px; white-space:nowrap; transform:rotate(-3deg)">🤯 Se marea</div>`, s.L); pop(g, wt(3, /marea/)); punch(wt(3, /marea/)); } }
  { const s = shot(a(4), b(4), { zoom: 1.5, y: -200, push: 0.1 }); duenio(s.L, 540, 1200, 2.1, [[0, 'curioso']], false); }
  { const s = shot(a(5), b(5), { zoom: 1.05 }); nego(s.L, 'senala', -60, 1080, 860, true);
    { ['De frente','De cerca','En uso'].forEach((t, k) => card(s.L, `<div style="padding:20px 28px;font-size:44px">📸 ${t}</div>`, 400, 470 + k * 130, 520, wt(5, [/frente/, /cerca/, /uso/][k]), k % 2 ? 2 : -2, b(5))); } }
  { const s = shot(a(6), b(6), { zoom: 1.25, x: 60, y: -60 }); duenio(s.L, 500, 1120, 1.6, [[0, 'curioso']]); }
  { const s = shot(a(7), b(7), { zoom: 1.1, x: 40 }); nego(s.L, 'pulgar', 330, 1050, 900);
    wa(s.L, '¿Cuál te gusta más, la negra o la marrón? 😊', 70, 430, 640, a(7) + 0.1, true, b(7), -1); wa(s.L, '¡La negra! ¿Cuánto sale? 🙌', 300, 690, 560, wt(7, /seguro/), false, b(7), 2); window.SFX.push([wt(7, /seguro/), 'cash']); }
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 }); duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }
  closing(9, 'QUIERO', /Comentá/);
};
