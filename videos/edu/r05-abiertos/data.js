// Serie "La respuesta del día" #5: "¿Están abiertos?" (5 minutos antes de cerrar)
window.SPEC = { fmt:'historia', series:5, last:74, name:'Cliente', hookUntil:13, subAt:24,
  hook:'Faltan 5 minutos para cerrar… <span style="color:#3DDC84">y te escriben</span> 😩',
  msgs:[ ['in','Hola, ¿están abiertos? 🏃',0], ['out','Hoy ya cerramos 🌙 pero te lo guardo para mañana a primera hora. ¿A qué hora pasas?',32], ['in','A las 10 estoy ahí 👍',51] ],
  stamps:[ ['"Ya cerramos." = ❌', '#FF5A3C', 17, 150, 560], ['VENTA GUARDADA ✅', '#3DDC84', 56, 250, 520] ],
  cta:{ type:'next', at:63, text:'Mañana 👉<br><span style="color:#3DDC84">Respuesta #6:<br>"Es para regalo" 🎁</span>' },
  keys:['cerrar','abiertos','negocio','suscríbete','guardo','mañana','venta'] };
window.SCENE = FMT.run;
