// Formatos reutilizables de la tanda 5 (plantilla template-marca.html).
// Cada video define window.SPEC = { fmt:'chat'|'reto'|'lista', ... } en su data.js y llama window.SCENE = FMT.run.
// Los tiempos se dan como índice de palabra (w(i)); -1 = visible desde el cuadro 0.
window.SFX = window.SFX || [];
window.FMT = (function () {
  const at = (api, i) => (i === -1 ? -1 : api.w(i));

  // --- llamada a la acción: suscribirse (botón que se toca) ---
  function sub(api, L, a, text, noNego) {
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
    if (!noNego) nego(L, 'senala', 60, 930, 440, a + 0.2);
  }
  // --- suscribirse temprano: botón chico abajo a la izquierda que se toca y queda fijo hasta el final ---
  function miniSub(api, a, text) {
    const { el, anim, eo } = api;
    const S = document.getElementById('stage');
    const box = el(`<div class="abs" style="left:40px; top:1660px; width:520px; opacity:0">
      <div class="msb" style="height:112px; border-radius:56px; background:#FF0033; color:#fff; font-weight:900; font-size:48px; display:flex; align-items:center; justify-content:center; gap:14px; box-shadow:0 14px 30px rgba(0,0,0,.45)"><span class="lb">SUSCRIBIRSE</span><span class="bell" style="display:none">🔔</span></div>
      <div style="text-align:center; color:#F2F0E9; font-weight:800; font-size:36px; margin-top:14px">${text}</div></div>`, S);
    const hand = el('<div class="abs deco" style="font-size:110px; left:330px; top:1760px; opacity:0">👆</div>', S);
    const tc = a + 1.1; window.SFX.push([tc, 'tick']); window.POPS.push(a);
    anim.push(t => {
      const k = eo(t, a, 0.35); box.style.opacity = t >= a ? 1 : 0; box.style.scale = 0.6 + 0.4 * k;
      const hk = eo(t, a + 0.5, 0.45); hand.style.opacity = t >= a + 0.5 && t < tc + 0.9 ? 1 : 0;
      hand.style.translate = `${-60 * hk}px ${-90 * hk + (t >= tc && t < tc + 0.15 ? 16 : 0)}px`;
      const on = t >= tc, b = box.querySelector('.msb');
      b.style.background = on ? '#3b3b3b' : '#FF0033'; box.querySelector('.lb').textContent = on ? 'SUSCRITO ✓' : 'SUSCRIBIRSE';
      const bell = box.querySelector('.bell'); bell.style.display = on ? 'inline' : 'none';
      bell.style.rotate = on ? `${Math.sin((t - tc) * 18) * 25 * Math.exp(-(t - tc) * 2)}deg` : '0deg';
      b.style.scale = on && t < tc + 0.12 ? 0.94 : 1;
    });
  }
  // --- llamada a la acción: recurso gratis (lleva al perfil) ---
  function lead(api, L, a, noNego) {
    const { el, pop, anim, head, nego, G, INK } = api;
    head(L, '🎁 <span style="color:#3DDC84">GRATIS</span>', 230, a, 110);
    const c = el(`<div class="abs" style="left:110px; top:420px; width:860px; background:#F2F0E9; border-radius:34px; padding:46px; text-align:center; box-shadow:0 24px 50px rgba(0,0,0,.4)"><div style="font-weight:900; font-size:76px; line-height:1.05; color:${INK}">Las 20 respuestas para WhatsApp</div><div style="font-family:JetBrains Mono,monospace; font-weight:700; font-size:34px; letter-spacing:3px; color:#1E7B55; margin-top:22px">LISTAS PARA COPIAR</div></div>`, L);
    pop(c, a + 0.3);
    const ar = el(`<div class="abs" style="left:60px; width:960px; top:860px; text-align:center; font-weight:900; font-size:64px; color:#F2F0E9">👆 Link en mi perfil</div>`, L);
    pop(ar, a + 0.8); anim.push(t => { ar.style.translate = `0 ${Math.sin(t * 6) * 12}px`; });
    if (!noNego) nego(L, 'senala', 640, 1000, 420, a + 0.5);
  }
  // --- llamada a la acción: video largo ---
  function long(api, L, a) {
    const { el, pop, head, nego } = api;
    head(L, 'El video completo 👇', 230, a, 96);
    const c = el(`<div class="abs" style="left:90px; top:420px; width:900px; border-radius:30px; overflow:hidden; box-shadow:0 0 0 8px #FF2E88, 0 24px 50px rgba(0,0,0,.5)"><img src="../../largo-gta/miniatura-a.png" style="width:900px; display:block"><div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center"><div style="width:150px; height:150px; border-radius:50%; background:rgba(0,0,0,.65); color:#fff; font-size:80px; display:flex; align-items:center; justify-content:center">▶</div></div></div>`, L);
    pop(c, a + 0.3);
    head(L, 'en mi canal · 5 min', 960, a + 0.8, 60);
  }
  function cta(api, L, s) { const a = at(api, s.at); if (s.type === 'kw') kwCta(api, L, a, s); else if (s.type === 'sub') sub(api, L, a, s.text); else if (s.type === 'lead') lead(api, L, a); else long(api, L, a); }

  // --- temporizador para los retos ---
  function timer(api, a, d, x, wd, y) {  // x, ancho e y opcionales para no chocar con Nego
    const { el, anim } = api;
    const bar = el('<div class="abs" style="left:'+(x ?? 140)+'px; width:'+(wd ?? 800)+'px; top:'+(y ?? 1340)+'px; height:26px; border-radius:13px; background:#24392f; overflow:hidden; opacity:0"><i style="display:block; height:100%; background:linear-gradient(90deg,#FF5A3C,#FFB13D)"></i></div>');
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
    timer(api, T(s.timer) + 0.4, 2.8, 90, 560);  // Nego está a la derecha (x 700): la barra termina antes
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
    if (s.subAt != null) miniSub(api, T(s.subAt), s.subText || '1 prueba por día 🧠');
    captions(s.keys);
  }

  function lista(api, s) {
    const { w, el, pop, layer, bgAt, nego, head, row, ask, captions, G, BONE, INK } = api;
    const T = i => at(api, i);
    window.DURATION = w(s.last) + 1.6;
    const tL = T(s.items[0][2]) - 0.05, tC = s.cta ? T(s.cta.at) - 0.05 : null, tQ = s.ask ? T(s.ask.at) - 0.05 : 999;
    bgAt(s.red ? [[0, '#1A0E0E']] : [[0, INK], [tL, BONE], [tC ?? tQ, INK]]);
    if (s.red) { document.getElementById('b1').style.background = '#7a1f1f'; document.getElementById('b3').style.background = '#3a0f0f'; document.getElementById('b2').style.background = '#FF5A5F'; }
    const A = layer(0, tL);
    head(A, s.hook, 260, -1, s.hookSize || 110);
    nego(A, s.hookNego || 'sorpresa', 290, 800, 560, -1);
    const L = layer(tL, tC ?? tQ);
    head(L, s.title, 150, tL + 0.05, 76, s.red ? '#FF5A5F' : INK);
    const many = s.items.length > 3, step = many ? 175 : 250;
    s.items.forEach(([ic, tx, i], k) => { row(L, ic, tx, 300 + k * step, T(i), s.red ? '#F2F0E9' : INK, s.red ? '#3A1A1A' : '#fff'); if (s.red) window.SFX.push([T(i) + 0.05, 'boom']); });
    if (many) nego(L, 'senala', 760, 1110, 300, tL + 0.3); else nego(L, 'senala', 340, 1010, 400, tL + 0.3);
    if (s.cta) { const D = layer(tC, tQ); cta(api, D, s.cta); }
    if (s.ask) { const E = layer(tQ, 999); ask(E, s.ask.q, s.ask.opts, T(s.ask.at)); }
    captions(s.keys);
  }

  // --- HISTORIA DE CHAT (formato viral "texting story"): chat grande arriba, animación satisfactoria abajo ---
  function historia(api, s) {
    const { w, el, pop, layer, anim, eo, clamp, nego, head, stamp, captions, G, GD, BONE, INK, CORAL } = api;
    const T = i => at(api, i);
    window.DURATION = w(s.last) + 1.8;
    document.getElementById('bg').style.background = '#0B141A';
    ['blobs', 'dots', 'glow'].forEach(id => { const e = document.getElementById(id); if (e) e.style.display = 'none'; });
    const cap = document.getElementById('cap'); cap.style.top = '985px'; cap.style.fontSize = '66px';
    document.getElementById('wm').style.display = 'none';
    // chat estilo WhatsApp (modo oscuro), ocupa la mitad de arriba
    const C = el(`<div class="abs" style="left:0; top:0; width:1080px; height:960px; overflow:hidden; background:#0B141A">
      <div style="height:150px; background:#202C33; display:flex; align-items:center; gap:26px; padding:34px 40px 0; color:#E9EDEF">
        <div style="width:86px; height:86px; border-radius:50%; background:#6B7C85; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:42px">${(s.name || 'C')[0]}</div>
        <div><div style="font-weight:700; font-size:42px">${s.name || 'Cliente'}</div><div class="st" style="font-size:28px; color:#8696A0">en línea</div></div>
        ${s.series ? `<div style="margin-left:auto; background:#3DDC84; color:#0B141A; font-weight:900; font-size:34px; letter-spacing:1px; padding:12px 24px; border-radius:40px; font-family:JetBrains Mono,monospace">RESPUESTA #${s.series}</div>` : ''}</div>
      <div class="msgs" style="position:absolute; left:0; right:0; top:170px; padding:0 40px; display:flex; flex-direction:column; gap:22px"></div></div>`);
    const box = C.querySelector('.msgs');
    const ms = s.msgs.map(([who, tx, i]) => {
      const m = el(`<div style="max-width:78%; align-self:${who === 'out' ? 'flex-end' : 'flex-start'}; background:${who === 'out' ? '#005C4B' : '#202C33'}; color:#E9EDEF; padding:22px 28px; border-radius:${who === 'out' ? '26px 6px 26px 26px' : '6px 26px 26px 26px'}; font-size:46px; font-weight:500; line-height:1.25; opacity:0">${tx}<span style="display:block; text-align:right; font-size:24px; color:#8696A0; margin-top:4px">${who === 'out' ? '✓✓' : ''}</span></div>`, box);
      const a = T(i); window.POPS.push(a); return { m, a };
    });
    // escribiendo…
    const typing = el('<div style="align-self:flex-start; background:#202C33; color:#8696A0; padding:18px 28px; border-radius:6px 26px 26px 26px; font-size:40px; opacity:0">• • •</div>', box);
    anim.push(t => {
      ms.forEach(({ m, a }) => { m.style.display = t >= a ? 'block' : 'none'; const k = eo(t, a, 0.25); m.style.opacity = k; m.style.translate = `0 ${(1 - k) * 30}px`; });
      const next = ms.find(x => x.a > t && x.a - t < 0.9);
      typing.style.display = next ? 'block' : 'none'; typing.style.opacity = next ? 1 : 0;
      const hgt = box.scrollHeight, room = 960 - 190; box.style.translate = `0 ${Math.min(0, room - hgt)}px`;
      C.querySelector('.st').textContent = next ? 'escribiendo…' : 'en línea';
    });
    (s.stamps || []).forEach(([tx, col, i, x, y]) => { const L = layer(T(i), T(i) + 2.2); stamp(L, tx, col, tx.length > 14 ? 80 : (x ?? 260), y ?? 520, -4, tx.length > 14 ? 50 : 64, T(i)); });
    // animación satisfactoria abajo: pelotitas que rebotan dentro de un aro que gira y cambian de color
    const cv = el('<canvas class="abs" width="1080" height="960" style="left:0; top:960px"></canvas>'); const cx = cv.getContext('2d');
    const RING = { x: 540, y: 470, r: 360 }, cols = ['#3DDC84', '#1E7B55', '#F2F0E9', '#FF5A3C', '#FFB13D', '#00E5FF'];
    let st = null, last = -1;
    const reset = () => ({ t: 0, balls: [{ x: 540, y: 300, vx: 230, vy: 0, r: 34, c: 0, trail: [] }] });
    const step = (S, dt) => {
      S.balls.forEach(b => { b.vy += 1400 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        const dx = b.x - RING.x, dy = b.y - RING.y, d = Math.hypot(dx, dy);
        if (d + b.r > RING.r) { const nx = dx / d, ny = dy / d, dot = b.vx * nx + b.vy * ny; b.vx -= 2 * dot * nx; b.vy -= 2 * dot * ny;
          b.vx *= 1.015; b.vy *= 1.015; const sp = Math.hypot(b.vx, b.vy); if (sp > 1900) { b.vx *= 1900 / sp; b.vy *= 1900 / sp; }
          b.x = RING.x + nx * (RING.r - b.r - 1); b.y = RING.y + ny * (RING.r - b.r - 1); b.c = (b.c + 1) % cols.length; b.r = Math.min(70, b.r + 1.2);
          if (S.balls.length < 6 && Math.round(S.t * 10) % 37 === 0) S.balls.push({ x: 540, y: 300, vx: -b.vx * 0.6, vy: -200, r: 26, c: (b.c + 2) % cols.length, trail: [] }); }
        b.trail.push([b.x, b.y, b.c]); if (b.trail.length > 24) b.trail.shift(); });
      S.t += dt; };
    anim.push(t => {
      if (!st || t < last) { st = reset(); }
      while (st.t < t) step(st, 1 / 240); last = t;
      cx.fillStyle = '#0E1A15'; cx.fillRect(0, 0, 1080, 960);
      cx.save(); cx.translate(RING.x, RING.y); cx.rotate(t * 0.8); cx.lineWidth = 14;
      for (let k = 0; k < 6; k++) { cx.strokeStyle = cols[k]; cx.beginPath(); cx.arc(0, 0, RING.r, k * Math.PI / 3 + 0.05, (k + 1) * Math.PI / 3 - 0.05); cx.stroke(); }
      cx.restore();
      st.balls.forEach(b => { b.trail.forEach(([x, y, c], i) => { cx.globalAlpha = (i / b.trail.length) * 0.35; cx.fillStyle = cols[c]; cx.beginPath(); cx.arc(x, y, b.r * (0.4 + 0.6 * i / b.trail.length), 0, 7); cx.fill(); });
        cx.globalAlpha = 1; cx.fillStyle = cols[b.c]; cx.beginPath(); cx.arc(b.x, b.y, b.r, 0, 7); cx.fill(); cx.lineWidth = 6; cx.strokeStyle = '#0E1A15'; cx.stroke(); });
    });
    // gancho grande en el primer cuadro (sobre el chat) y cierre
    if (s.series) {
      // serie: el chat ya se mueve desde el cuadro 0; el gancho va en una franja chica abajo del chat
      const H = layer(0, T(s.hookUntil));
      el('<div class="abs deco" style="left:0; top:640px; width:1080px; height:320px; background:linear-gradient(180deg, rgba(11,20,26,0), rgba(11,20,26,.95) 35%)"></div>', H);
      head(H, s.hook, 740, -1, s.hookSize || 74);
    } else {
      const H = layer(0, T(s.hookUntil));
      el('<div class="abs deco" style="left:0; top:0; width:1080px; height:960px; background:linear-gradient(180deg, rgba(11,20,26,.92), rgba(11,20,26,.6))"></div>', H);
      head(H, s.hook, 330, -1, s.hookSize || 96);
    }
    nego(document.getElementById('stage'), 'senala', 700, 1400, 480, -1);
    if (s.subAt != null) miniSub(api, T(s.subAt), s.subText || '1 respuesta por día');
    if (s.cta) { const D = layer(T(s.cta.at) - 0.05, 999);
      el('<div class="abs deco" style="left:0; top:0; width:1080px; height:960px; background:rgba(11,20,26,.88)"></div>', D);
      if (s.cta.type === 'lead') lead(api, D, T(s.cta.at), true);
      else if (s.cta.type === 'kw') { kwCta(api, D, T(s.cta.at), s.cta); const cp = document.getElementById('cap'), a0 = T(s.cta.at); api.anim.push(t => { cp.style.visibility = t >= a0 ? 'hidden' : 'visible'; }); }
      else if (s.cta.type === 'next') { head(D, s.cta.text, 300, T(s.cta.at), 92); const ar = el('<div class="abs" style="left:0; width:1080px; top:720px; text-align:center; font-size:110px">👉</div>', D); pop(ar, T(s.cta.at) + 0.5); anim.push(t => { ar.style.translate = `${Math.sin(t * 7) * 18}px 0`; }); }
      else sub(api, D, T(s.cta.at), s.cta.text, true); }
    captions(s.keys);
  }

  // --- TIER LIST (S, A, B, C): cada opción entra volando a su fila ---
  function tier(api, s) {
    const { w, el, pop, layer, bgAt, anim, eo, back, clamp, nego, head, ask, captions, BONE, INK } = api;
    const T = i => at(api, i);
    window.DURATION = w(s.last) + 1.6;
    bgAt([[0, INK]]);
    const A = layer(0, T(s.ask.at) - 0.05);
    head(A, s.title, 120, -1, s.titleSize || 76);
    const TC = { S: '#FF5A5F', A: '#FFB13D', B: '#FFE14D', C: '#3DDC84' };
    ['S', 'A', 'B', 'C'].forEach((k, r) => {
      el(`<div class="abs deco" style="left:60px; top:${360 + r * 230}px; width:960px; height:210px; border-radius:26px; background:#16271F; display:flex; overflow:hidden"><div style="flex:none; width:180px; background:${TC[k]}; color:#0E1A15; font-weight:900; font-size:120px; display:flex; align-items:center; justify-content:center">${k}</div></div>`, A);
    });
    s.items.forEach(([k, ic, tx, i]) => {
      const r = ['S', 'A', 'B', 'C'].indexOf(k), a = T(i);
      const c = el(`<div class="abs" style="left:270px; top:${375 + r * 230}px; width:730px; height:180px; display:flex; align-items:center; gap:26px; color:#F2F0E9"><div style="font-size:96px">${ic}</div><div style="font-weight:800; font-size:52px; line-height:1.1">${tx}</div></div>`, A);
      anim.push(t => { const q = eo(t, a, 0.45); c.style.opacity = t >= a ? 1 : 0; c.style.translate = `${(1 - q) * 700}px ${(1 - q) * -300}px`; c.style.rotate = `${(1 - q) * 18}deg`; });
      window.POPS.push(a + 0.4); window.SFX.push([a + 0.42, 'tick']);
    });
    nego(A, 'senala', 70, 1555, 300, -1);
    const E = layer(T(s.ask.at) - 0.05, 999);
    ask(E, s.ask.q, s.ask.opts, T(s.ask.at));
    captions(s.keys);
  }

  // --- "SI ABRIERA UN…": escenario oscuro con reflectores, rubro gigante y 3 sistemas, uno por pantalla ---
  function abriera(api, s) {
    const { w, el, pop, layer, anim, eo, nego, captions, G, BONE } = api;
    const T = i => at(api, i);
    window.DURATION = w(s.last) + 1.6;
    if (!document.getElementById('anton')) document.head.insertAdjacentHTML('beforeend', `<style id="anton">@font-face{font-family:Anton;src:url(../../fonts/Anton.woff2) format('woff2')} .ant{font-family:Anton,Impact,sans-serif; letter-spacing:1px; line-height:.95; text-transform:uppercase}</style>`);
    document.getElementById('bg').style.background = '#07100C';
    ['blobs', 'dots'].forEach(id => { const e = document.getElementById(id); if (e) e.style.display = 'none'; });
    const S = document.getElementById('stage');
    // escenario: palabra fantasma, reflectores que se mueven y piso
    const ghost = el(`<div class="abs deco ant" style="left:0; width:1080px; top:150px; text-align:center; font-size:250px; color:transparent; -webkit-text-stroke:3px rgba(61,220,132,.22)">${s.ghost || s.niche}</div>`, S);
    const beams = [0, 1, 2].map(k => el(`<div class="abs deco" style="left:${150 + k * 300}px; top:-200px; width:260px; height:1700px; transform-origin:50% 0; background:linear-gradient(180deg, rgba(255,255,240,.28), rgba(255,255,240,.05) 70%, rgba(255,255,240,0)); clip-path:polygon(42% 0, 58% 0, 100% 100%, 0 100%); filter:blur(6px)"></div>`, S));
    el('<div class="abs deco" style="left:0; top:1330px; width:1080px; height:590px; background:linear-gradient(180deg, #13201A, #07100C 70%)"></div>', S);
    el('<div class="abs deco" style="left:190px; top:1300px; width:700px; height:70px; border-radius:50%; background:radial-gradient(rgba(61,220,132,.25), rgba(61,220,132,0) 70%)"></div>', S);
    anim.push(t => { beams.forEach((b, k) => { b.style.rotate = `${Math.sin(t * 0.9 + k * 2) * 9}deg`; }); ghost.style.opacity = 0.7 + 0.3 * Math.sin(t * 1.3); });
    const cap = document.getElementById('cap'); cap.style.top = '1470px'; cap.style.fontSize = '68px';
    const pill = (txt, bg = G, fg = '#07100C') => `<span style="display:inline-block; background:${bg}; color:${fg}; font-family:JetBrains Mono,monospace; font-weight:700; font-size:34px; letter-spacing:2px; padding:8px 20px; border-radius:10px">${txt}</span>`;
    const tItems = s.items.map(it => T(it.at)), tEnd = s.cta ? T(s.cta.at) : 999;
    // 1 · gancho
    const A = layer(0, tItems[0] - 0.05);
    pop(el(`<div class="abs" style="left:60px; width:960px; top:300px; text-align:center">${pill(s.label || '3 SISTEMAS PARA GANAR MÁS')}</div>`, A), -1);
    el(`<div class="abs ant" style="left:60px; width:960px; top:${(s.pre || '').length > 14 ? 410 : 390}px; text-align:center; font-size:${(s.pre || '').length > 14 ? 84 : 120}px; color:${BONE}">${s.pre || 'Si abriera una'}</div>`, A);
    const big = el(`<div class="abs ant" style="left:60px; width:960px; top:${(s.pre || '').length > 14 ? 550 : 510}px; text-align:center; font-size:${s.nicheSize || 230}px; color:${G}; text-shadow:0 0 30px rgba(61,220,132,.75), 0 0 80px rgba(61,220,132,.45)">${s.niche}</div>`, A);
    anim.push(t => { big.style.scale = 1 + 0.04 * Math.exp(-t * 3) * Math.cos(t * 12); });
    window.SFX.push([0.05, 'boom']);
    nego(A, s.pose || 'pulgar-abierta', 380, 800, 520, -1);
    const tg = (x, y, rot, top, bottom, a) => { const e = el(`<div class="abs" style="left:${x}px; top:${y}px; width:280px; padding:16px 20px; border:3px solid ${G}; border-radius:18px; background:rgba(7,16,12,.85); rotate:${rot}deg"><div style="font-family:JetBrains Mono,monospace; font-weight:700; font-size:24px; color:#9FB5AA; letter-spacing:1px">${top}</div><div class="ant" style="font-size:72px; color:${G}">${bottom}</div></div>`, A); pop(e, a); return e; };
    tg(50, 960, -6, s.tagL[0], s.tagL[1], 0.9); tg(750, 960, 6, s.tagR[0], s.tagR[1], 1.3);
    // 2 · un sistema por pantalla
    s.items.forEach((it, k) => {
      const a = tItems[k], b = k + 1 < s.items.length ? tItems[k + 1] - 0.05 : tEnd - 0.05;
      const L = layer(a - 0.05, b); (window.WHOOSH = window.WHOOSH || []).push(a - 0.05);
      el(`<div class="abs" style="left:60px; width:960px; top:250px; text-align:center">${pill(`SISTEMA ${k + 1} DE ${s.items.length}`, 'rgba(61,220,132,.15)', G)}</div>`, L);
      el(`<div class="abs ant" style="left:60px; width:960px; top:330px; text-align:center; font-size:${it.size || 130}px; color:${BONE}">${it.title}</div>`, L);
      pop(el(`<div class="abs" style="left:120px; width:840px; top:${it.top || 640}px">${it.html}</div>`, L), a + 0.35);
      nego(L, ['senala', 'pulgar-abierta', 'sorpresa'][k % 3], 400, 1150, 290, a + 0.5);
      if (it.stamp) { const st = el(`<div class="abs ant" style="left:60px; width:960px; top:${it.stampTop || 1040}px; text-align:center; font-size:76px; color:${G}; text-shadow:0 0 24px rgba(61,220,132,.6)">${it.stamp}</div>`, L); pop(st, T(it.stampAt ?? it.at) + 0.2); window.SFX.push([T(it.stampAt ?? it.at) + 0.2, 'cash']); }
    });
    // 3 · cierre
    if (s.cta) { const D = layer(tEnd - 0.05, 999); cta(api, D, s.cta); }
    captions(s.keys);
  }

  // --- llamada a la acción con palabra clave propia del video (estilo "Comentá PALABRA") ---
  function antonCss() { if (!document.getElementById('anton')) document.head.insertAdjacentHTML('beforeend', `<style id="anton">@font-face{font-family:Anton;src:url(../../fonts/Anton.woff2) format('woff2')} .ant{font-family:Anton,Impact,sans-serif; letter-spacing:1px; line-height:.95; text-transform:uppercase}</style>`); }
  function kwCta(api, L, a, c) {
    const { el, pop, anim, head, nego, G, BONE, INK } = api;
    antonCss();
    el('<div class="abs deco" style="left:0; top:0; width:1080px; height:1920px; background:rgba(7,16,12,.94)"></div>', L);
    head(L, c.q, 230, a, c.qSize || 92);
    const box = el(`<div class="abs" style="left:90px; width:900px; top:560px; background:${G}; border-radius:36px; padding:34px 30px 40px; text-align:center; box-shadow:0 0 60px rgba(61,220,132,.45)">
      <div style="font-family:JetBrains Mono,monospace; font-weight:700; font-size:40px; letter-spacing:3px; color:${INK}">COMENTA</div>
      <div class="ant" style="font-size:${c.kw.length > 8 ? 150 : 180}px; color:${INK}; margin-top:10px">${c.kw}</div>
      ${c.plus ? `<div style="font-weight:900; font-size:50px; color:${INK}; margin-top:14px">${c.plus}</div>` : ''}</div>`, L);
    pop(box, a + 0.3); window.SFX.push([a + 0.3, 'boom']);
    anim.push(t => { box.style.rotate = t > a + 0.6 ? `${Math.sin((t - a) * 5) * 1.2}deg` : '0deg'; });
    const g = el(`<div class="abs" style="left:60px; width:960px; top:${c.plus ? 1020 : 960}px; text-align:center; font-weight:900; font-size:58px; line-height:1.15; color:${BONE}">${c.gift} 📩</div>`, L);
    pop(g, T2(api, c.giftAt, a + 0.9));
    nego(L, 'senala', 640, 1200, 420, a + 0.4);
    const cap = document.getElementById('cap'); anim.push(t => { cap.style.visibility = t >= a ? 'hidden' : 'visible'; });
  }
  const T2 = (api, i, def) => (i == null ? def : api.w(i));

  // --- ESCALERA: "¿en qué escalón está tu…?" pirámide de 5 escalones que se van prendiendo ---
  function escalera(api, s) {
    const { w, el, pop, layer, anim, eo, nego, head, captions, G, BONE } = api;
    const T = i => at(api, i);
    window.DURATION = w(s.last) + 1.6;
    antonCss();
    document.getElementById('bg').style.background = '#07100C';
    ['blobs'].forEach(id => { const e = document.getElementById(id); if (e) e.style.display = 'none'; });
    const cap = document.getElementById('cap'); cap.style.top = '1500px'; cap.style.fontSize = '68px';
    const S = document.getElementById('stage');
    const tS = s.steps.map(x => T(x.at)), tEnd = T(s.cta.at) - 0.05;
    const P = layer(0, tEnd);
    // pirámide: escalón 1 abajo (el más ancho), 5 arriba
    const tiers = s.steps.map((st, k) => {
      const wd = 980 - k * 120, top = 1290 - k * 156, left = (1080 - wd) / 2;
      const e = el(`<div class="abs" style="left:${left}px; top:${top}px; width:${wd}px; height:136px; border-radius:22px; background:#13241C; border:4px solid #24392f; display:flex; align-items:center; gap:22px; padding:0 26px; overflow:hidden">
        <div class="ant n" style="flex:none; font-size:84px; color:#3a5a4a; width:56px; text-align:center">${k + 1}</div>
        <div class="lb" style="font-weight:900; font-size:${st.label.length > 18 ? 40 : 46}px; line-height:1.05; color:${BONE}; opacity:0">${st.label}</div></div>`, P);
      const a = tS[k];
      anim.push(t => {
        const on = t >= a, cur = on && (k + 1 >= s.steps.length || t < tS[k + 1]);
        e.style.background = cur ? '#1E7B55' : on ? '#16352A' : '#13241C';
        e.style.borderColor = cur ? G : on ? '#2c5a46' : '#24392f';
        e.style.boxShadow = cur ? `0 0 40px rgba(61,220,132,.55)` : 'none';
        e.querySelector('.n').style.color = cur ? '#07100C' : on ? G : '#3a5a4a';
        e.querySelector('.lb').style.opacity = eo(t, a, 0.3);
        e.style.scale = cur ? 1 + 0.04 * Math.exp(-(t - a) * 6) : 1;
      });
      window.SFX.push([a + 0.02, k === s.steps.length - 1 ? 'cash' : 'tick']); window.POPS.push(a);
      return e;
    });
    // título de arriba: primero el gancho, después la frase de cada escalón
    const H0 = layer(0, tS[0] - 0.05);
    head(H0, s.hook, 190, -1, s.hookSize || 92);
    el(`<div class="abs" style="left:60px; width:960px; top:${s.hookTop2 || 560}px; text-align:center; font-family:JetBrains Mono,monospace; font-weight:700; font-size:36px; letter-spacing:3px; color:${G}">${s.sub || '5 ESCALONES · ¿CUÁL ES EL TUYO?'}</div>`, H0);
    s.steps.forEach((st, k) => {
      const L = layer(tS[k] - 0.05, k + 1 < s.steps.length ? tS[k + 1] - 0.05 : tEnd);
      el(`<div class="abs" style="left:60px; width:960px; top:170px; text-align:center"><span style="display:inline-block; background:rgba(61,220,132,.15); color:${G}; font-family:JetBrains Mono,monospace; font-weight:700; font-size:34px; letter-spacing:2px; padding:8px 20px; border-radius:10px">ESCALÓN ${k + 1} DE ${s.steps.length}</span></div>`, L);
      head(L, st.line, 250, tS[k] + 0.15, st.line.replace(/<[^>]+>/g, '').length > 26 ? 76 : 88);
      if (st.stamp) { const sx = el(`<div class="abs ant" style="left:60px; width:960px; top:${st.stampTop || 520}px; text-align:center; font-size:70px; color:${st.stampColor || '#FFB13D'}">${st.stamp}</div>`, L); pop(sx, T(st.stampAt ?? st.at) + 0.2); }
    });
    nego(P, 'pulgar-abierta', 40, 600, 250, -1);
    kwCta(api, layer(tEnd, 999), T(s.cta.at), s.cta);
    captions(s.keys);
  }

  // --- CARRERA: el mismo mensaje a 3 negocios; cada uno corre en su carril según cómo responde ---
  function carrera(api, s) {
    const { w, el, pop, layer, anim, eo, nego, head, stamp, captions, G, BONE, CORAL } = api;
    const T = i => at(api, i);
    window.DURATION = w(s.last) + 1.6;
    antonCss();
    document.getElementById('bg').style.background = '#07100C';
    ['blobs'].forEach(id => { const e = document.getElementById(id); if (e) e.style.display = 'none'; });
    const cap = document.getElementById('cap'); cap.style.top = '1480px'; cap.style.fontSize = '66px';
    const tEnd = T(s.cta.at) - 0.05, tR = T(s.reveal.at);
    const P = layer(0, tEnd);
    // arriba: el mensaje del cliente y el reloj
    head(P, s.hook, 130, -1, s.hookSize || 76);
    const msg = el(`<div class="abs" style="left:60px; top:${s.msgTop || 300}px; max-width:700px; background:#202C33; color:#E9EDEF; padding:22px 30px; border-radius:6px 28px 28px 28px; font-size:46px; font-weight:600; line-height:1.2">💬 ${s.msg}</div>`, P);
    const clk = el(`<div class="abs" style="left:800px; top:${(s.msgTop || 300) + 6}px; width:220px; text-align:center; background:#13241C; border:3px solid ${G}; border-radius:20px; padding:12px 0"><div style="font-size:26px; color:#9FB5AA; font-family:JetBrains Mono,monospace; font-weight:700">🕘 HORA</div><div class="v ant" style="font-size:${s.clockSize || 60}px; color:${G}; margin-top:6px"></div></div>`, P);
    anim.push(t => { let v = s.clock[0][1]; for (const [i, tx] of s.clock) if (i === -1 || t >= T(i)) v = tx; clk.querySelector('.v').textContent = v; });
    // carriles
    const COL = [G, '#FFB13D', CORAL], X0 = 240, X1 = 880;
    s.lanes.forEach((ln, k) => {
      const y = 520 + k * 300, c = COL[k];
      el(`<div class="abs deco" style="left:40px; top:${y}px; width:1000px; height:270px; border-radius:28px; background:#0F1D17; border:3px solid #1d3329"></div>`, P);
      el(`<div class="abs deco" style="left:${X0}px; top:${y + 92}px; width:${X1 - X0 + 60}px; height:14px; border-radius:7px; background:repeating-linear-gradient(90deg,#24392f 0 30px,transparent 30px 50px)"></div>`, P);
      el(`<div class="abs deco" style="left:${X1 + 70}px; top:${y + 50}px; font-size:64px">🏁</div>`, P);
      el(`<div class="abs ant" style="left:70px; top:${y + 50}px; font-size:96px; color:${c}">${ln.k}</div>`, P);
      const fill = el(`<div class="abs deco" style="left:${X0}px; top:${y + 92}px; height:14px; width:0; border-radius:7px; background:${c}; box-shadow:0 0 16px ${c}"></div>`, P);
      const run = el(`<div class="abs" style="left:${X0}px; top:${y + 40}px; width:120px; height:120px; margin-left:-60px; border-radius:50%; background:${c}; display:flex; align-items:center; justify-content:center; font-size:64px; box-shadow:0 10px 24px rgba(0,0,0,.5)">${ln.icon || '🏪'}</div>`, P);
      const zz = el(`<div class="abs" style="left:${X0 + 75}px; top:${y + 30}px; font-size:52px; opacity:0">💤</div>`, P);
      const rep = el(`<div class="abs" style="left:${X0 - 20}px; top:${y + 172}px; width:${X1 - X0 + 100}px; font-weight:700; font-size:${ln.reply.length > 40 ? 34 : 38}px; line-height:1.15; color:#C9D6CF; opacity:0">${ln.reply}</div>`, P);
      const r = s.reveal.results[k];
      const st = el(`<div class="abs ant" style="left:${X0 - 20}px; top:${y + 168}px; width:${X1 - X0 + 100}px; text-align:left; font-size:64px; color:${k === 0 ? G : CORAL}; text-shadow:0 0 20px rgba(0,0,0,.8)">${r}</div>`, P);
      const ra = T(s.reveal.ats ? s.reveal.ats[k] : s.reveal.at) + 0.15;
      const a = T(ln.at) + 0.3, b = Math.max(a + 0.6, T(ln.done ?? ln.at) + (ln.done != null ? 0 : 1.6));
      anim.push(t => {
        const p = (ln.to ?? 1) * eo(t, a, b - a);
        run.style.left = (X0 + p * (X1 - X0)) + 'px'; fill.style.width = (p * (X1 - X0)) + 'px';
        run.style.translate = `0 ${t > a && t < b ? -Math.abs(Math.sin(t * 14)) * 14 : 0}px`;
        zz.style.opacity = t < a ? 0.6 + 0.4 * Math.sin(t * 4) : 0;
        rep.style.opacity = t >= ra ? 0 : eo(t, T(ln.at), 0.3);
      });
      window.POPS.push(T(ln.at));
      pop(st, ra); if (k === 0) window.SFX.push([ra, 'cash']);
      if (k === 0) anim.push(t => { run.style.boxShadow = t >= ra ? `0 0 0 10px rgba(61,220,132,.35), 0 0 50px ${G}` : '0 10px 24px rgba(0,0,0,.5)'; });
    });
    nego(P, 'senala', 40, 1560, 260, -1);
    kwCta(api, layer(tEnd, 999), T(s.cta.at), s.cta);
    captions(s.keys);
  }

  // --- DATOS: carrera de barras con datos reales (estilo "pusimos a correr…"); las barras se reordenan en vivo ---
  function datos(api, s) {
    const { w, el, pop, layer, anim, eo, clamp, nego, head, row, captions, G, BONE, CORAL } = api;
    const T = i => at(api, i);
    window.DURATION = w(s.last) + 1.6;
    antonCss();
    document.getElementById('bg').style.background = '#07100C';
    ['blobs'].forEach(id => { const e = document.getElementById(id); if (e) e.style.display = 'none'; });
    const cap = document.getElementById('cap'); cap.style.top = '1440px'; cap.style.fontSize = '66px';
    const tEnd = s.lesson ? T(s.lesson.at) - 0.05 : T(s.cta.at) - 0.05, t0 = T(s.start), tR = T(s.reveal.at);
    const P = layer(0, tEnd);
    head(P, s.hook, 150, -1, s.hookSize || 78);
    el(`<div class="abs" style="left:60px; width:960px; top:${s.subTop || 345}px; text-align:center"><span style="display:inline-block; background:rgba(61,220,132,.15); color:${G}; font-family:JetBrains Mono,monospace; font-weight:700; font-size:32px; letter-spacing:2px; padding:8px 20px; border-radius:10px">${s.unit}</span></div>`, P);
    const n = s.bars.length, TOP = 440, RH = Math.min(120, Math.floor(820 / n)), X = 380, MW = 430;
    const vmax = Math.max(...s.bars.map(b => b.v)) * 1.02, D = s.dec ?? 2;
    const fmt = v => (s.pre || '') + v.toLocaleString('es-AR', { minimumFractionDigits: D, maximumFractionDigits: D }) + (s.post || '');
    const val = (b, k, t) => { const tb = T(b.at); const p = clamp((t - t0) / Math.max(0.5, tb - t0));
      return t < t0 ? 0 : b.v * (1 - Math.pow(1 - p, 1.6)); };
    // posición continua: cuántas barras van por delante (suave, para que se crucen sin amontonarse)
    // orden real en cada instante; la posición promedia los últimos 0,3 s para que los cruces sean rápidos y limpios
    const rank = t => { if (t < t0 + 0.05) return s.bars.map((b, k) => k);
      const vs = s.bars.map((b, k) => [val(b, k, t), k]); vs.sort((x, y) => y[0] - x[0] || x[1] - y[1]); const r = []; vs.forEach(([, k], i) => r[k] = i); return r; };
    const pos = t => { const N = 8, acc = s.bars.map(() => 0);
      for (let j = 0; j < N; j++) { const r = rank(Math.max(0, t - j * 0.04)); r.forEach((v, k) => acc[k] += v / N); } return acc; };
    const rows = s.bars.map((b, k) => {
      const e = el(`<div class="abs" style="left:70px; width:940px; height:${RH - 14}px; top:${TOP}px; display:flex; align-items:center">
        <div style="flex:none; width:${X - 70}px; display:flex; align-items:center; gap:14px; padding-left:10px"><span style="font-size:${Math.min(64, RH - 40)}px; line-height:1">${b.f}</span><span class="nm" style="font-weight:900; font-size:${b.n.length > 8 ? 36 : 40}px; color:${BONE}; white-space:nowrap">${b.n}</span></div>
        <div class="bar" style="flex:none; height:${RH - 40}px; width:0; border-radius:14px; background:#2c5a46"></div>
        <div class="vl ant" style="margin-left:16px; font-size:${Math.min(54, RH - 50)}px; color:${BONE}; white-space:nowrap"></div></div>`, P);
      window.POPS.push(T(b.at)); window.SFX.push([T(b.at) + 0.02, 'tick']);
      return e;
    });
    anim.push(t => {
      const R = pos(t);
      rows.forEach((e, k) => {
        const b = s.bars[k], v = val(b, k, t), done = t >= T(b.at), win = t >= tR && k === s.win;
        const y = TOP + RH * R[k];
        e.style.top = y + 'px';
        const bar = e.querySelector('.bar'); bar.style.width = (MW * Math.max(0, v) / vmax) + 'px';
        bar.style.background = win ? G : done ? (s.hot === k ? '#FFB13D' : '#3d7a5f') : '#2c5a46';
        bar.style.boxShadow = win ? `0 0 40px ${G}` : 'none';
        e.querySelector('.vl').textContent = t < t0 ? '' : fmt(Math.max(0, v));
        e.querySelector('.vl').style.color = win ? G : BONE;
        e.style.opacity = t >= tR && !win ? 0.45 : 1;
        bar.style.scale = done && t < T(b.at) + 0.25 ? '1 1.15' : '1';
      });
    });
    const st = el(`<div class="abs ant" style="left:60px; width:960px; top:${TOP + RH * n + 10}px; text-align:center; font-size:84px; color:${G}; text-shadow:0 0 30px rgba(61,220,132,.6)">${s.reveal.stamp}</div>`, P);
    pop(st, tR + 0.1); window.SFX.push([tR + 0.1, 'cash']);
    if (s.src) el(`<div class="abs" style="left:60px; width:960px; top:${TOP + RH * n + 120}px; text-align:center; font-size:26px; color:#7f978b; font-weight:600">${s.src}</div>`, P);
    if (s.lesson) {
      const C = layer(tEnd, T(s.cta.at) - 0.05);
      head(C, s.lesson.head, 200, T(s.lesson.at), 80);
      s.lesson.rows.forEach(([ic, tx, i], k) => row(C, ic, tx, 520 + k * 200, T(i), BONE, '#16271F'));
      nego(C, 'pulgar', 330, 1150, 260, T(s.lesson.at) + 0.3);
    }
    kwCta(api, layer(T(s.cta.at) - 0.05, 999), T(s.cta.at), s.cta);
    captions(s.keys);
  }

  return { run: api => ({ chat, reto, lista, historia, tier, abriera, escalera, carrera, datos })[window.SPEC.fmt](api, window.SPEC) };
})();
