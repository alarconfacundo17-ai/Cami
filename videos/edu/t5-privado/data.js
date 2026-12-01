// Tanda 5 · A · Chat · Precio por privado
const TG=s=>`<span style="background:#1E7B55;color:#fff;padding:0 .18em;border-radius:.12em">${s}</span>`;
window.SPEC = { fmt:'chat', last:50, hook:'Dejá de responder<br>"precio por privado" 🛑', hookSize:80, pre:[['in','¿Precio? 👀']], bad:['Precio por privado 😉',2,'Nunca escribió',19], good:{at:24, head:'Mejor '+TG('así'), pre:[['in','¿Precio? 👀']], msgs:[['out','Corte $12.000 · Corte + barba $18.000 ✂️',24],['out','¿Te reservo para esta semana? 📅',30],['in','¡Sí! El jueves 🙌',33]]}, tip:{at:36, rows:[['💲','Ya sabe cuánto sale',36],['🎯','Viene decidido',40]]}, ask:{at:43, q:'¿Respondés "precio por privado"?', opts:['A · Sí','B · Nunca']}, keys:['privado','caro','convencer','precio','desde','decidido'] };
window.SCENE = FMT.run;
