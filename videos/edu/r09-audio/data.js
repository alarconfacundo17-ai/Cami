// Serie "La respuesta del día" #9: el audio de 3 minutos
window.SPEC = { fmt:'historia', series:9, last:78, name:'Cliente', hookUntil:14, subAt:28,
  hook:'Te mandan un audio de 3 minutos… <span style="color:#3DDC84">no respondas con otro</span>',
  msgs:[ ['in','🎤 ▶︎ ▬▬▬▬▬▬▬▬▬▬ 3:12',0], ['out','Necesitas corte y barba ✂️<br>Sale 25 🏷️<br>¿Te lo reservo para el sábado?',38], ['in','¡Sí! Perfecto 👌',57] ],
  stamps:[ ['OTRO AUDIO = ETERNO ❌', '#FF5A3C', 19, 150, 560], ['VENTA CERRADA ✅', '#3DDC84', 62, 260, 520] ],
  cta:{ type:'next', at:64, text:'Mañana 👉<br><span style="color:#3DDC84">Respuesta #10:<br>"En otro lado está más barato"</span>' },
  keys:['audio','minutos','eterna','suscríbete','texto','líneas','precio','pregunta','cerrada'] };
window.SCENE = FMT.run;
