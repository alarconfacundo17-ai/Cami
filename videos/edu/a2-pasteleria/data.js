// Serie "Si abriera una…" #2: pastelería
const C = (inner, bg='#F2F0E9') => `<div style="background:${bg}; border-radius:34px; padding:40px 44px; box-shadow:0 30px 70px rgba(0,0,0,.55); color:#0E1A15; font-family:Inter,sans-serif">${inner}</div>`;
const prod = (ic, n, p) => `<div style="flex:1; background:#fff; border-radius:22px; padding:18px; text-align:center"><div style="font-size:90px">${ic}</div><div style="font-weight:800; font-size:32px">${n}</div><div style="font-weight:900; font-size:36px; color:#1E7B55">${p}</div></div>`;
window.SPEC = { fmt:'abriera', last:78, niche:'PASTELERÍA', ghost:'TORTAS', nicheSize:190,
  tagL:['VENDES', 'EL DOBLE'], tagR:['HORNEAS', 'IGUAL'],
  items:[
    { at:16, title:'Catálogo en WhatsApp', size:112, html:C(`<div style="font-weight:800; font-size:40px; margin-bottom:18px">🛍️ Catálogo</div><div style="display:flex; gap:16px">${prod('🎂','Torta 1 kg','45')}${prod('🧁','6 cupcakes','18')}${prod('🍪','Cookies x12','12')}</div>`), stamp:'ELIGEN Y PIDEN', stampAt:28 },
    { at:31, title:'Pedidos por formulario', size:108, html:C(`<div style="font-weight:900; font-size:46px">🧾 Pedido #128</div><div style="font-size:40px; margin-top:12px">🎂 Torta de chocolate 1 kg</div><div style="font-size:40px; margin-top:6px">📅 Sábado 15 · 17:00</div><div style="font-size:40px; font-weight:800; color:#1E7B55; margin-top:10px">✅ Pedido confirmado</div>`), stamp:'CERO ENCARGOS PERDIDOS', stampAt:42 },
    { at:51, title:'Agenda de cumpleaños', size:112, html:C(`<div style="font-weight:800; font-size:40px">🎈 Cumple de Ana · 12 de marzo</div><div style="font-size:32px; color:#56685F; margin:8px 0 16px">Recordatorio: 12 de febrero</div><div style="background:#D9FDD3; border-radius:24px 6px 24px 24px; padding:22px 26px; font-size:40px; font-weight:600; margin-left:auto; width:92%">¡Hola Ana! 🎂 Se viene tu cumple. ¿Te reservo la torta?</div>`), stamp:'VENTA ANTES DE QUE LA PIDA', stampAt:66 } ],
  cta:{ type:'sub', at:71, text:'Mañana 👉 <span style="color:#3DDC84">si abriera un lavadero de autos 🚗</span>' },
  keys:['pastelería','doble','catálogo','precios','formulario','encargo','cumpleaños','torta','sígueme'] };
window.SCENE = FMT.run;
