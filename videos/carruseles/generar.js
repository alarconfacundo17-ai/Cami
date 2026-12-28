// Genera carruseles de imágenes (1080x1350) para Instagram y TikTok (modo foto).
// Uso: node generar.js   -> crea k1-respuestas/ y k2-frases/ con slide-1.png, slide-2.png, ...
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const M = 'file://' + path.resolve(__dirname, '../../marca/mascota') + '/';
const CSS = `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;700;800;900&family=JetBrains+Mono:wght@700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0;padding:0} body{width:1080px;height:1350px;overflow:hidden;font-family:Inter,sans-serif;position:relative}
.dark{background:#0E1A15;color:#F2F0E9} .light{background:#F2F0E9;color:#0E1A15} .red{background:#1A0E0E;color:#F2F0E9}
.wm{position:absolute;left:60px;bottom:50px;font-family:'JetBrains Mono',monospace;font-weight:700;font-size:30px;letter-spacing:2px;opacity:.75}
.pg{position:absolute;right:60px;top:60px;font-family:'JetBrains Mono',monospace;font-weight:700;font-size:30px;background:#3DDC84;color:#0E1A15;padding:8px 18px;border-radius:10px}
.h{font-weight:900;letter-spacing:-3px;line-height:1.02} .g{color:#3DDC84} .r{color:#FF5A3C}
.bub{font-size:58px;line-height:1.3;padding:26px 32px;border-radius:30px;max-width:900px;box-shadow:0 10px 26px rgba(0,0,0,.18)}
.in{background:#fff;color:#111;border-top-left-radius:8px} .out{background:#D9FDD3;color:#111;border-top-right-radius:8px;margin-left:auto}
.lab{font-family:'JetBrains Mono',monospace;font-weight:700;font-size:36px;letter-spacing:3px;margin:56px 0 18px}
.swipe{position:absolute;right:60px;bottom:46px;font-weight:800;font-size:38px}</style>`;
const page = (cls, inner, n, tot) => `<!doctype html><html><head><meta charset="utf-8">${CSS}</head><body class="${cls}">${inner}${n ? `<div class="pg">${n}/${tot}</div>` : ''}<div class="wm">@negociosmasia</div>${n && n < tot ? '<div class="swipe">desliza 👉</div>' : ''}</body></html>`;
const nego = (pose, x, y, h) => `<img src="${M}${pose}.png" style="position:absolute;left:${x}px;top:${y}px;height:${h}px">`;

// K1: respuestas que venden (la mejor temática de YouTube, en formato para guardar)
const R = [
  ['¿Precio?', 'Son 45.', 'Corte 30, corte y barba 45 💈 Incluye lavado. ¿Te reservo jueves o viernes?'],
  ['Lo pienso 🤔', 'Dale, avisame.', '¡Claro! ¿Qué te hace dudar: el precio o el horario?'],
  ['¿Hacen envíos?', 'Sí.', '¡Sí! 🚚 Te llega mañana. ¿A qué zona te lo envío?'],
  ['¿Me mandas foto?', '(solo la foto)', '📸 + precio + cuándo llega + "¿la quieres en negro o marrón?"'],
  ['¿Más barato si llevo 2?', 'Bueno, te hago 10%.', 'El precio es el mismo, pero llevando 2 el envío es gratis 🚚'],
  ['En otro lado está más barato', 'Bueno, te lo bajo.', 'Puede ser 🙂 El nuestro tiene garantía y llega en 1 día. ¿Qué te importa más?'],
];
const K1 = (final) => [
  page('dark', `<div style="position:absolute;left:70px;top:170px;width:940px"><div class="lab g">GUÁRDALO 📌</div><div class="h" style="font-size:118px">6 respuestas de WhatsApp que <span class="g">venden</span></div><div style="font-size:46px;font-weight:700;margin-top:34px;opacity:.85">(y lo que casi todos responden mal)</div></div>${nego('senala', 600, 760, 560)}`, 1, 8),
  ...R.map(([q, bad, good], i) => page('light', `<div style="position:absolute;left:70px;top:150px;width:940px">
    <div class="lab" style="color:#1E7B55">EL CLIENTE ESCRIBE</div><div class="bub in" style="display:inline-block">${q}</div>
    <div class="lab r">❌ LO QUE TODOS RESPONDEN</div><div class="bub out" style="display:block;background:#FFE2DC;margin-left:0;text-decoration:line-through;text-decoration-color:#FF5A3C;text-decoration-thickness:5px">${bad}</div>
    <div class="lab" style="color:#1E7B55">✅ LO QUE VENDE</div><div class="bub out" style="display:block;margin-left:0;font-weight:700">${good}</div></div>`, i + 2, 8)),
  page('dark', final, 8, 8),
];
const FIN_IG = `<div style="position:absolute;left:70px;top:210px;width:940px;text-align:center"><div class="h" style="font-size:104px">¿Quieres las <span class="g">20</span>?</div><div style="font-size:54px;font-weight:800;margin-top:40px;line-height:1.3">Comenta <span style="background:#3DDC84;color:#0E1A15;padding:4px 18px;border-radius:12px">RESPUESTAS</span><br>y te las mando por privado 📩</div></div>${nego('pulgar-abierta', 330, 800, 520)}`;
const FIN_TT = `<div style="position:absolute;left:70px;top:210px;width:940px;text-align:center"><div class="h" style="font-size:104px">Las <span class="g">20</span> respuestas</div><div style="font-size:54px;font-weight:800;margin-top:40px;line-height:1.3">🎁 Gratis, link en mi perfil<br>➕ Sígueme: 1 nueva por día</div></div>${nego('pulgar-abierta', 330, 800, 520)}`;

// K2: frases que espantan clientes (red flags)
const F = [['"Precio por privado"', 'Para el cliente significa: es caro.'], ['"¿Qué necesitas?" (sin saludar)', 'Suena a que molesta.'], ['"Fíjate en el Instagram"', 'Lo mandas a buscar… y no vuelve.'], ['Un audio de 3 minutos', 'Nadie lo escucha entero.'], ['No responder en todo el día', 'Ya le compró a otro.']];
const K2 = (final) => [
  page('red', `<div style="position:absolute;left:70px;top:190px;width:940px"><div class="lab r">🚩 RED FLAGS</div><div class="h" style="font-size:120px">5 frases que <span class="r">espantan</span> clientes por WhatsApp</div></div>${nego('sorpresa', 560, 780, 540)}`, 1, 7),
  ...F.map(([f, why], i) => page('red', `<div style="position:absolute;left:70px;top:240px;width:940px"><div class="h r" style="font-size:200px">${i + 1}</div><div class="h" style="font-size:96px;margin-top:20px">🚩 ${f}</div><div style="font-size:60px;font-weight:700;margin-top:50px;opacity:.85">${why}</div></div>`, i + 2, 7)),
  page('dark', final, 7, 7),
];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const sets = { 'k1-respuestas-ig': K1(FIN_IG), 'k1-respuestas-tt': K1(FIN_TT), 'k2-frases-ig': K2(FIN_IG), 'k2-frases-tt': K2(FIN_TT) };
  for (const [name, pages] of Object.entries(sets)) {
    const dir = path.join(__dirname, name); fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < pages.length; i++) { const f = path.join(dir, `slide-${i + 1}.html`); fs.writeFileSync(f, pages[i]);
      await p.goto('file://' + f, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: path.join(dir, `slide-${i + 1}.png`) }); fs.unlinkSync(f); }
    console.log('listo', name, pages.length);
  }
  await b.close();
})();
