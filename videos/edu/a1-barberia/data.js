// Serie "Si abriera una…" #1: barbería (formato copiado de los virales del nicho: rubro gigante + 3 sistemas)
const C = (inner, bg='#F2F0E9') => `<div style="background:${bg}; border-radius:34px; padding:40px 44px; box-shadow:0 30px 70px rgba(0,0,0,.55); color:#0E1A15; font-family:Inter,sans-serif">${inner}</div>`;
const chip = (t, on) => `<span style="display:inline-block; margin:8px 8px 0 0; padding:14px 24px; border-radius:16px; font-weight:800; font-size:38px; background:${on ? '#1E7B55' : '#E2DED3'}; color:${on ? '#fff' : '#0E1A15'}">${t}</span>`;
window.SPEC = { fmt:'abriera', last:78, niche:'BARBERÍA', ghost:'BARBER', nicheSize:220,
  tagL:['TUS CLIENTES ESPERAN', 'MENOS'], tagR:['TÚ GANAS', 'MÁS ↑'],
  items:[
    { at:16, title:'Turnos por link', html:C(`<div style="font-weight:800; font-size:44px">📅 Reserva tu turno</div><div style="font-size:32px; color:#56685F; margin:6px 0 14px">barberia.link/turnos</div>${chip('16:00')}${chip('17:00', true)}${chip('18:30')}<div style="margin-top:24px; font-weight:800; font-size:38px; color:#1E7B55">✅ Turno confirmado</div>`), stamp:'CERO "¿TIENES LUGAR?"', stampAt:32 },
    { at:37, title:'Recordatorio', html:C(`<div style="background:#D9FDD3; border-radius:24px 6px 24px 24px; padding:24px 28px; font-size:42px; font-weight:600; margin-left:auto; width:88%">¡Hola Juan! 💈 Te espero mañana a las 17:00. ¿Confirmas?</div><div style="background:#fff; border-radius:6px 24px 24px 24px; padding:22px 28px; font-size:42px; font-weight:700; width:52%; margin-top:18px">✅ Confirmo</div>`), stamp:'LA SILLA NO QUEDA VACÍA', stampAt:46 },
    { at:51, title:'El club de la barba', size:120, html:C(`<div style="display:flex; justify-content:space-between; align-items:center"><div style="font-weight:900; font-size:52px">CLUB BARBA</div><div style="font-size:70px">💈</div></div><div style="font-size:38px; margin-top:10px">Corte + barba cada 15 días</div><div style="font-size:38px; font-weight:800; color:#1E7B55; margin-top:8px">Precio fijo por mes</div>`, '#F2F0E9'), stamp:'PLATA SEGURA 💸', stampAt:68 } ],
  cta:{ type:'sub', at:73, text:'Mañana 👉 <span style="color:#3DDC84">si abriera una pastelería 🎂</span>' },
  keys:['barbería','ganar','link','confirmación','recordatorio','vacía','club','fijo','segura','sígueme'] };
window.SCENE = FMT.run;
