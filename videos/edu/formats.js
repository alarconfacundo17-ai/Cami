// Formatos reutilizables de la tanda 5 (plantilla template-marca.html).
// Cada video define window.SPEC = { fmt:'chat'|'reto'|'lista', ... } en su data.js y llama window.SCENE = FMT.run.
// Los tiempos se dan como índice de palabra (w(i)); -1 = visible desde el cuadro 0.
window.SFX = window.SFX || [];
window.FMT = (function () {
  const at = (api, i) => (i === -1 ? -1 : api.w(i));

  // --- llamada a la acción: suscribirse (botón que se toca) ---
  function sub(api, L, a, text) {
    const { el, pop, anim, eo, clamp, head, nego, INK } = api;
    head(L, text, 250, a, 76);
    const btn = el(`<div class="abs" style="left:190px; top:700px; width:700px; height:150px; border-radius:75px; background:#FF0033; color:#fff; font-weight:900; font-size:66px; display:flex; align-items:center; justify-content:center; gap:22px; box-shadow:0 18px 40px rgba(0,0,0,.45)"><span class="lb">SUSCRIBIRSE</span><span class="bell" style="font-size:60px; display:none">🔔</span></div>`, L);
    pop(btn, a + 0.3);
    const hand = el('<div class="abs deco" style="font-size:150px; left:620px; top:1000px; opacity:0">👆</div>', L);
    const tc = a + 1.4; window.SFX.push([tc, 'tick']);
    anim.push(t => {
      const k = eo(t, a + 0.8, 0.5); hand.style.opacity = t >= a + 0.8 ? 1 : 0;
      hand.style.translate = `${-40 * k}px ${-170 * k + (t >= tc && t < tc + 0.15 ? 20 : 0)}px`;
      const on = t >= tc; btn.style.background = on ? '#3b3b3b' : '#FF0033';
      btn.querySelector('.lb').textContent = on ? 'SUSCRITO ✓' : 'SUSCRIBIRSE';
      const bell = btn.querySelector('.bell'); bell.style.display = on ? 'inline' : 'none';
      bell.style.rotate = on ? `${Math.sin((t - tc) * 18) * 25 * Math.exp(-(t - tc) * 2)}deg` : '0deg';
      btn.style.scale = on && t < tc + 0.12 ? 0.94 : 1;
    });
    nego(L, 'senala', 60, 930, 440, a + 0.2);
  }
  // --- llamada a la acción: recurso gratis (lleva al perfil) ---
  function lead(api, L, a) {
    const { el, pop, anim, head, nego, G, INK } = api;
    head(L, '🎁 <span style="color:#3DDC84">GRATIS</span>', 230, a, 110);
    const c = el(`<div class="abs" style="left:110px; top:420px; width:860px; background:#F2F0E9; border-radius:34px; padding:46px; text-align:center; box-shadow:0 24px 50px rgba(0,0,0,.4)"><div style="font-weight:900; font-size:76px; line-height:1.05; color:${INK}">Las 20 respuestas para WhatsApp</div><div style="font-family:JetBrains Mono,monospace; font-weight:700; font-size:34px; letter-spacing:3px; color:#1E7B55; margin-top:22px">LISTAS PARA COPIAR</div></div>`, L);
    pop(c, a + 0.3);
    const ar = el(`<div class="abs" style="left:60px; width:960px; top:860px; text-align:center; font-weight:900; font-size:64px; color:#F2F0E9">👆 Link en mi perfil</div>`, L);
    pop(ar, a + 0.8); anim.push(t => { ar.style.translate = `0 ${Math.sin(t * 6) * 12}px`; });
    nego(L, 'senala', 640, 1000, 420, a + 0.5);
  }
  // --- llamada a la acción: video largo ---
  function long(api, L, a) {
    const { el, pop, head, nego } = api;
    head(L, 'El video completo 👇', 230, a, 96);
    const c = el(`<div class="abs" style="left:90px; top:420px; width:900px; border-radius:30px; overflow:hidden; box-shadow:0 0 0 8px #FF2E88, 0 24px 50px rgba(0,0,0,.5)"><img src="../../largo-gta/miniatura-a.png" style="width:900px; display:block"><div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center"><div style="width:150px; height:150px; border-radius:50%; background:rgba(0,0,0,.65); color:#fff; font-size:80px; display:flex; align-items:center; justify-content:center">▶</div></div></div>`, L);
    pop(c, a + 0.3);
    head(L, 'en mi canal · 5 min', 960, a + 0.8, 60);
  }
  function cta(api, L, s) { const a = at(api, s.at); if (s.type === 'sub') sub(api, L, a, s.text); else if (s.type === 'lead') lead(api, L, a); else long(api, L, a); }

  // --- temporizador para los retos ---
  function timer(api, a, d) {
    const { el, anim } = api;
    const bar = el('<div class="abs" style="left:140px; width:800px; top:1340px; height:26px; border-radius:13px; background:#24392f; overflow:hidden; opacity:0"><i style="display:block; height:100%; background:linear-gradient(90deg,#FF5A3C,#FFB13D)"></i></div>');
    anim.push(t => { const on = t >= a && t < a + d; bar.style.opacity = on ? 1 : 0; if (on) bar.firstChild.style.width = (100 * (1 - (t - a) / d)) + '%'; });
    for (let k = 0; k < Math.floor(d); k++) window.SFX.push([a + k, 'tick']);
  }

  function chat(api, s) {
    const { w, layer, bgAt, phone, bubble, stamp, nego, head, tag, row, ask, captions, G, GD, BONE, INK, CORAL } = api;
    const T = i => at(api, i);
    window.DURATION = w(s.last) + 1.6;
    const cuts = [0, T(s.good.at) - 0.05, T(s.tip.at) - 0.05, s.cta ? T(s.cta.at) - 0.05 : null, T(s.ask.at) - 0.05].filter(x => x !== null);
    bgAt([[0, INK], [cuts[1], BONE], [cuts[2], INK]]);
    // 1 · el problema (cuadro 0)
    const A = layer(0, cuts[1]);
    head(A, s.hook, 110, -1, s.hookSize || 84);
    const p = phone(A, s.name || 'Cliente'); p.root.style.left = '80px'; p.root.style.top = '310px';
    (s.pre || []).forEach(([who, tx]) => { bubble(p, who, tx, -1, false).style.opacity = 1; });
    if (s.bad) { bubble(p, 'out', s.bad[0], T(s.bad[1])); const st = s.bad[2] || 'No'; stamp(A, st, CORAL, st.length > 8 ? 130 : 200, 1110, -8, st.length > 8 ? 60 : 96, T(s.bad[3] ?? s.bad[1]) + 0.3); }
    nego(A, 'sorpresa', 690, 820, 520, -1);
    // 2 · la respuesta que vende
    const B = layer(cuts[1], cuts[2]);
    head(B, s.good.head, 120, T(s.good.at), s.good.head.replace(/<[^>]+>/g, '').length > 18 ? 70 : 88, INK);
    const q = phone(B, s.name || 'Cliente'); q.root.style.left = '80px'; q.root.style.top = '310px';
    (s.good.pre || []).forEach(([who, tx]) => { bubble(q, who, tx, T(s.good.at) - 0.05, false).style.opacity = 1; });
    s.good.msgs.forEach(([who, tx, i]) => bubble(q, who, tx, T(i)));
    if (s.good.stamp) stamp(B, s.good.stamp[0], GD, 200, 1150, -6, 80, T(s.good.stamp[1]));
    nego(B, 'senala', 690, 820, 520, T(s.good.at) + 0.4);
    // 3 · por qué funciona
    const C = layer(cuts[2], cuts[3]);
    s.tip.rows.forEach(([ic, tx, i], k) => row(C, ic, tx, 380 + k * 200, T(i), BONE, '#16271F'));
    nego(C, 'pulgar', 330, 900, 480, T(s.tip.at) + 0.3);
    // 4 · llamada a la acción
    if (s.cta) { const D = layer(cuts[3], cuts[4]); cta(api, D, s.cta); }
    // 5 · pregunta para comentar
    const E = layer(cuts[cuts.length - 1], 999);
    ask(E, s.ask.q, s.ask.opts, T(s.ask.at));
    captions(s.keys);
  }

  function reto(api, s) {
    const { w, el, pop, layer, bgAt, stamp, nego, head, row, ask, captions, anim, G, GD, BONE, INK, CORAL } = api;
    const T = i => at(api, i);
    window.DURATION = w(s.last) + 1.6;
    const tA = T(s.explain.at) - 0.05, tC = s.cta ? T(s.cta.at) - 0.05 : null, tQ = T(s.ask.at) - 0.05;
    bgAt([[0, INK]]);
    const card = (L, o, y, h) => el(`<div class="abs" style="left:90px; top:${y}px; width:900px; height:${h}px; border-radius:30px; background:#F2F0E9; display:flex; align-items:center; gap:30px; padding:0 40px; box-shadow:0 20px 44px rgba(0,0,0,.4)"><div style="flex:none; width:110px; height:110px; border-radius:24px; background:${INK}; color:${G}; font-weight:900; font-size:80px; display:flex; align-items:center; justify-content:center">${o.k}</div><div style="font-weight:800; font-size:${o.size || 50}px; line-height:1.18; color:${INK}">${o.html}</div></div>`, L);
    // 1 · la pregunta con las dos opciones (A y B visibles desde el cuadro 0 si s.instant)
    const A = layer(0, tA);
    head(A, s.q, 150, -1, s.qSize || 90);
    const cA = card(A, s.A, s.yA || 380, s.hA || 300), cB = card(A, s.B, s.yB || 720, s.hB || 360);
    pop(cA, T(s.A.at)); pop(cB, T(s.B.at));
    timer(api, T(s.timer) + 0.4, 2.8);
    const win = s.win === 'A' ? cA : cB, ra = T(s.reveal[1]);
    anim.push(t => { win.style.boxShadow = t >= ra ? `0 0 0 12px ${G}, 0 0 50px ${G}` : '0 20px 44px rgba(0,0,0,.4)'; });
    stamp(A, s.reveal[0], s.reveal[2] || CORAL, s.win === 'A' ? 560 : 560, s.win === 'A' ? 330 : 670, -6, 70, ra);
    nego(A, 'senala', 700, 1120, 300, -1);
    // 2 · la explicación
    const C = layer(tA, tC ?? tQ);
    s.explain.rows.forEach(([ic, tx, i], k) => row(C, ic, tx, 330 + k * 200, T(i), BONE, '#16271F'));
    nego(C, 'pulgar', 330, 960, 420, T(s.explain.at) + 0.3);
    if (s.cta) { const D = layer(tC, tQ); cta(api, D, s.cta); }
    const E = layer(tQ, 999);
    ask(E, s.ask.q, s.ask.opts, T(s.ask.at));
    captions(s.keys);
  }

  function lista(api, s) {
    const { w, el, pop, layer, bgAt, nego, head, row, ask, captions, G, BONE, INK } = api;
    const T = i => at(api, i);
    window.DURATION = w(s.last) + 1.6;
    const tL = T(s.items[0][2]) - 0.05, tC = s.cta ? T(s.cta.at) - 0.05 : null, tQ = T(s.ask.at) - 0.05;
    bgAt([[0, INK], [tL, BONE], [tC ?? tQ, INK]]);
    const A = layer(0, tL);
    head(A, s.hook, 260, -1, s.hookSize || 110);
    nego(A, s.hookNego || 'sorpresa', 290, 800, 560, -1);
    const L = layer(tL, tC ?? tQ);
    head(L, s.title, 150, tL + 0.05, 76, INK);
    const many = s.items.length > 3, step = many ? 175 : 250;
    s.items.forEach(([ic, tx, i], k) => row(L, ic, tx, 300 + k * step, T(i)));
    if (many) nego(L, 'senala', 760, 1110, 300, tL + 0.3); else nego(L, 'senala', 340, 1010, 400, tL + 0.3);
    if (s.cta) { const D = layer(tC, tQ); cta(api, D, s.cta); }
    const E = layer(tQ, 999);
    ask(E, s.ask.q, s.ask.opts, T(s.ask.at));
    captions(s.keys);
  }

  return { run: api => ({ chat, reto, lista })[window.SPEC.fmt](api, window.SPEC) };
})();
