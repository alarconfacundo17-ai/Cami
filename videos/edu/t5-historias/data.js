// Tanda 5 · A · Lista · Historias sin precio
const TG=s=>`<span style="background:#1E7B55;color:#fff;padding:0 .18em;border-radius:.12em">${s}</span>`;
window.SPEC = { fmt:'lista', last:48, hook:'Este error te hace perder<br>ventas en <span style="color:#3DDC84">diciembre</span> 🎄', hookSize:96, title:'Historias que venden', items:[['😶','Sin precio: la gente pasa de largo',12],['💲','Poné el precio',27],['🚚','Cuándo lo entregás',30],['📲','Cómo pedirlo',33]], ask:{at:42, q:'¿Tus historias tienen precio?', opts:['A · Sí','B · No']}, keys:['diciembre','error','precio','historia','entregas','decididos'] };
window.SCENE = FMT.run;
