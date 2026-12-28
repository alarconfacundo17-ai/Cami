// Diálogo #1 · "Mientras dormías" (palabra clave KIT). Plano y contraplano: cada frase es un corte.
window.SCENE = ({ L, el, pop, shot, duenio, nego, counter, card, punch, flash, anim, eo, back, clamp, END }) => {
  const a = i => L[i].a, b = i => L[i].b;

  // 0 · Dueño de noche, primer plano con el celular: "¿qué hiciste con mi WhatsApp anoche?"
  { const s = shot(0, b(0), { night: true, zoom: 1.15, y: -40 });
    duenio(s.L, 560, 1240, 1.35, [[0, 'preocupado']]);
    // notificaciones que no paran
    [0.35, 0.7, 1.05, 1.4, 1.75].forEach((t, k) => card(s.L, `<div style="display:flex;gap:16px;align-items:center;padding:20px 26px;font-size:34px"><span style="width:54px;height:54px;border-radius:14px;background:#25D366;display:grid;place-items:center;color:#fff;font-size:30px">✆</span><div>WhatsApp<div style="font-weight:600;font-size:28px;color:#555">${['¿Tenés turno hoy?', '¿Cuánto sale el corte?', '¿Abren el sábado?', 'Hola!! precio?', '¿Hacen barba?'][k]}</div></div></div>`, 70 + (k % 2) * 90, 400 + k * 105, 700, t, k % 2 ? 2 : -2, b(0)));
    punch(0.05); }

  // 1 · Nego tranquilo: "Respondí 47 mensajes" + contador
  { const s = shot(a(1), b(1), { zoom: 1.1, x: 40 });
    nego(s.L, 'senala', 120, 900, 1050);
    counter(s.L, 0, 47, a(1) + 0.5, 1.0, 560, 300, 'MENSAJES RESPONDIDOS'); }

  // 2 · Dueño sorprendido, zoom fuerte: "¿Cuarenta y siete? ¡Si yo estaba durmiendo!"
  { const s = shot(a(2), b(2), { zoom: 1.35, y: -120, push: 0.12 });
    duenio(s.L, 540, 1100, 1.7, [[0, 'sorpresa']], false);
    punch(a(2) + 0.05); flash(a(2)); }

  // 3 · Nego con el pulgar + turnos que se apilan: "Por eso. Y te agendé seis turnos."
  { const s = shot(a(3), b(3), { zoom: 1.1, x: -40 });
    nego(s.L, 'pulgar', 330, 1000, 950);
    ['Lunes 10:00 · Juan', 'Lunes 11:30 · Marcos', 'Martes 9:00 · Leo', 'Martes 17:00 · Facu', 'Miércoles 18:00 · Nico', 'Jueves 10:30 · Tomi'].forEach((txt, k) =>
      card(s.L, `<div style="padding:18px 26px;font-size:36px;display:flex;gap:14px;align-items:center"><span style="color:#25D366;font-size:40px">✔</span>${txt}</div>`, 60 + (k % 2) * 40, 420 + k * 92, 620, a(3) + 0.7 + k * 0.14, (k % 2 ? 2 : -2), b(3))); }

  // 4 · Dueño, primerísimo plano: "Pará, pará… ¿cómo?"
  { const s = shot(a(4), b(4), { zoom: 1.5, y: -200, push: 0.1 });
    duenio(s.L, 540, 1200, 2.1, [[0, 'curioso']], false); punch(a(4) + 0.4); }

  // 5 · Nego explica: el celular con las 3 funciones que se tildan + GRATIS
  { const s = shot(a(5), b(5), { zoom: 1.05 });
    nego(s.L, 'senala', -60, 1080, 860, true);
    const ph = el(`<div class="abs" style="left:420px; top:560px; width:560px; height:1000px; border-radius:70px; background:#111; border:14px solid #2B2B33; box-shadow:0 40px 80px rgba(0,0,0,.5); padding:70px 34px; display:flex; flex-direction:column; gap:30px"></div>`, s.L);
    pop(ph, a(5) + 0.05);
    const items = [['👋', 'Bienvenida automática'], ['⚡', 'Respuestas rápidas'], ['🌙', 'Aviso de ausencia']];
    const tw = L[5].words; const at = k => tw[[0, 2, 5][k]][1];
    items.forEach(([ic, tx], k) => { const it = el(`<div style="background:#1F2C34;color:#E9EDEF;border-radius:28px;padding:30px 26px;font-size:38px;font-weight:800;display:flex;gap:18px;align-items:center"><span style="font-size:44px">${ic}</span><span style="flex:1">${tx}</span><span class="ok" style="width:56px;height:56px;border-radius:50%;background:#25D366;color:#fff;display:grid;place-items:center;font-size:36px">✔</span></div>`, ph);
      pop(it, at(k), true); const ok = it.querySelector('.ok'); anim.push(t => { ok.style.transform = `scale(${back(t, at(k) + 0.5, .35)})`; }); window.SFX.push([at(k) + 0.5, 'cash']); });
    const g = el(`<div class="abs" style="left:470px; top:1330px; transform:rotate(-8deg); background:#3DDC84; color:#0B3B22; font-weight:900; font-size:96px; padding:10px 40px; border-radius:24px; border:8px solid #0B3B22">GRATIS</div>`, s.L);
    const tg = tw.find(w => /Gratis/.test(w[0]))[1]; pop(g, tg); punch(tg + 0.05); }

  // 6 · Dueño: "¿Y yo qué tengo que hacer?"
  { const s = shot(a(6), b(6), { zoom: 1.25, x: 60, y: -60 });
    duenio(s.L, 500, 1120, 1.6, [[0, 'serio']]); }

  // 7 · Nego: "Nada. Copiar y pegar." con dos botones que aparecen
  { const s = shot(a(7), b(7), { zoom: 1.15, x: -60 });
    nego(s.L, 'saluda', 380, 1010, 900);
    const tw = L[7].words;
    card(s.L, `<div style="padding:26px 40px;font-size:56px">📋 Copiar</div>`, 70, 620, 420, tw[1][1], -4, b(7));
    card(s.L, `<div style="padding:26px 40px;font-size:56px">📥 Pegar</div>`, 120, 800, 400, tw[3][1], 3, b(7)); }

  // 8 · Dueño feliz: "¿Y de dónde lo saco?"
  { const s = shot(a(8), b(8), { zoom: 1.3, y: -80 });
    duenio(s.L, 540, 1120, 1.7, [[0, 'feliz']]); }

  // 9 · Cierre: Nego con el pulgar y el comentario "KIT" que se escribe
  { const s = shot(a(9), END, { zoom: 1.05 });
    nego(s.L, 'pulgar', 250, 1050, 1000);
    const box = el(`<div class="abs" style="left:70px; right:70px; top:620px; background:#fff; border-radius:60px; padding:30px 40px; display:flex; align-items:center; gap:24px; box-shadow:0 30px 60px rgba(0,0,0,.45); font-size:58px; font-weight:800; color:#14121C"><span style="width:76px;height:76px;border-radius:50%;background:#3DDC84;flex:none"></span><span class="tx" style="flex:1"></span><span style="color:#2D7BF0;font-size:44px">Publicar</span></div>`, s.L);
    const kw = L[9].words.find(w => /KIT/.test(w[0]))[1];
    pop(box, a(9) + 0.05); const tx = box.querySelector('.tx');
    anim.push(t => { const n = Math.floor(clamp((t - kw) / 0.45) * 3); tx.innerHTML = n ? 'KIT'.slice(0, n) + (n < 3 ? '|' : '') : '<span style="color:#999">Comentá…</span>'; });
    for (let k = 0; k < 3; k++) window.SFX.push([kw + k * 0.15, 'tick']);
    punch(kw + 0.5); flash(kw + 0.45); }
};
