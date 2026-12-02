// Serie "La respuesta del día" #1: "¿Hacen envíos?"
window.SPEC = { fmt:'historia', series:1, last:59, name:'Cliente', hookUntil:9, subAt:18,
  hook:'La respuesta que <span style="color:#3DDC84">cierra la venta</span> 📦',
  msgs:[ ['in','¡Hola! ¿Hacen envíos? 📦',0], ['out','¡Sí! 🚚 Te llega mañana. ¿A qué zona te lo envío?',28], ['in','Al centro 🙌 ¿Cómo te pago?',41], ['out','Te paso el QR ahora mismo 📲',46] ],
  stamps:[ ['"Sí." y nada más = ❌', '#FF5A3C', 12, 150, 560], ['VENDIDO ✅', '#3DDC84', 46, 330, 520] ],
  cta:{ type:'next', at:49, text:'Mañana 👉<br><span style="color:#3DDC84">Respuesta #2:<br>"¿Me mandas foto?"</span>' },
  keys:['envíos','muere','suscríbete','zona','comprando','mañana'] };
window.SCENE = FMT.run;
