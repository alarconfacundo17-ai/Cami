// Serie "La respuesta del día" #3: "¿Aceptan QR?"
window.SPEC = { fmt:'historia', series:3, last:77, name:'Cliente', hookUntil:9, subAt:21,
  hook:'Te preguntan por el QR… <span style="color:#3DDC84">no digas solo "sí"</span>',
  msgs:[ ['in','Hola 👋 ¿Aceptan QR?',0], ['out','¡Sí! 📲 QR, transferencia o efectivo.<br>Te paso el QR y te lo reservo ahora. ¿Lo retiras o te lo envío?',29], ['in','Envíamelo 🙌 Ya te pagué ✅',52] ],
  stamps:[ ['"Sí." = SE ENFRÍA 🥶', '#FF5A3C', 12, 150, 560], ['PAGÓ ✅', '#3DDC84', 56, 360, 520] ],
  cta:{ type:'next', at:64, text:'Mañana 👉<br><span style="color:#3DDC84">Respuesta #4:<br>"Lo consulto con mi pareja"</span>' },
  keys:['qr','sí','enfría','suscríbete','reservo','envío','paso'] };
window.SCENE = FMT.run;
