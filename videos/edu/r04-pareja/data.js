// Serie "La respuesta del día" #4: "Lo consulto con mi pareja"
window.SPEC = { fmt:'historia', series:4, last:74, name:'Clienta', hookUntil:15, subAt:23,
  hook:'"Lo consulto con mi pareja"… <span style="color:#3DDC84">no lo dejes ir</span> 🙄',
  msgs:[ ['in','Me encanta 😍 Lo consulto con mi pareja y te aviso',0], ['out','¡Claro! 📸 ¿Te mando fotos y el precio para que se lo muestres? Te lo guardo hasta mañana 🙌',31], ['in','¡Le encantó! Lo quiero 🛍️',51] ],
  stamps:[ ['"Dale, avisame" = ❌', '#FF5A3C', 17, 150, 560], ['VENDIDO ✅', '#3DDC84', 55, 330, 520] ],
  cta:{ type:'lead', at:62 },
  keys:['pareja','avisame','nunca','suscríbete','fotos','precio','guardo','vendiste','gratis'] };
window.SCENE = FMT.run;
