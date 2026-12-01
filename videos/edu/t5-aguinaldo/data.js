// Tanda 5 · A · Lista · Aguinaldo
const TG=s=>`<span style="background:#1E7B55;color:#fff;padding:0 .18em;border-radius:.12em">${s}</span>`;
window.SPEC = { fmt:'lista', last:41, hook:'Llega el <span style="color:#3DDC84">aguinaldo</span> 💸', hookNego:'plata', title:'3 ideas para que te elijan', items:[['🎁','Un pack cerrado, listo para regalar',17],['💳','Pago en partes',24],['⏰','Una fecha límite clara',28]], ask:{at:33, q:'¿Cuál vas a usar?', opts:['1 · El pack','2 · En partes','3 · La fecha']}, keys:['aguinaldo','gastar','pack','partes','fecha'] };
window.SCENE = FMT.run;
