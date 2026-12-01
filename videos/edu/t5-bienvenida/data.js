// Tanda 5 · B · Chat · Bienvenida (lead)
const TG=s=>`<span style="background:#1E7B55;color:#fff;padding:0 .18em;border-radius:.12em">${s}</span>`;
window.SPEC = { fmt:'chat', last:52, hook:'Este mensaje vende<br>mientras dormís 😴', pre:[['in','Hola, ¿info? 👋']], good:{at:7, head:'Copialo 👇', pre:[['in','Hola, ¿info? 👋']], msgs:[['out','¡Hola! Gracias por escribir 🙌',8],['out','Te dejo precios y turnos acá 👉 tunegocio.com/turnos',12],['out','¿Para qué día lo querés? 📅',18]]}, tip:{at:23, rows:[['💲','Precio',23],['🔗','Link',24],['❓','Una pregunta',26]]}, cta:{type:'lead', at:35}, ask:{at:48, q:'¿Ya tenés mensaje de bienvenida?', opts:['A · Sí','B · Todavía no']}, keys:['bienvenida','vende','precios','turnos','pregunta','gratis','perfil'] };
window.SCENE = FMT.run;
