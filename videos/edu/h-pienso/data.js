// Historia de chat (formato viral): "Te dicen 'lo pienso'".
window.SPEC = { fmt:'historia', last:71, name:'Clienta', hookUntil:4,
  hook:'Te dijo <span style="color:#3DDC84">"lo pienso"</span>…<br>mirá cómo la hacés reservar 👀',
  msgs:[ ['in','¿Precio del corte? ✂️',4], ['out','Son $18.000 🙂',9], ['in','Mmm… lo pienso 🤔',14], ['out','¡Claro! ¿Qué te hace dudar: el precio o el horario?',30], ['in','El horario, salgo a las 19 😕',42], ['out','Tengo el jueves 19:30 🗓️ ¿Te lo guardo?',49], ['in','¡Sí! Reservame 🙌',58] ],
  stamps:[ ['"Dale, avisame" = ❌', '#FF5A3C', 21, 150, 560], ['RESERVÓ ✅', '#3DDC84', 58, 330, 520] ],
  cta:{ type:'sub', at:62, text:'Mañana 👉 <span style="color:#3DDC84">qué responder al que pide descuento</span>' },
  keys:['pienso','avisame','dudar','precio','horario','reserva','suscríbete'] };
window.SCENE = FMT.run;
