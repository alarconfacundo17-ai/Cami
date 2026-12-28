// Serie "La respuesta del día" #2: "¿Me mandas una foto?"
window.SPEC = { fmt:'historia', series:2, last:73, name:'Clienta', hookUntil:11, subAt:20,
  hook:'Te piden foto… <span style="color:#3DDC84">manda esto</span> 📸',
  msgs:[ ['in','Hola 👋 ¿Me mandas una foto de la mochila?',0],
    ['out','<div style="width:440px; height:300px; border-radius:18px; background:linear-gradient(135deg,#2A3942,#3B4A54); display:flex; align-items:center; justify-content:center; font-size:170px">🎒</div>',28],
    ['out','🏷️ Precio: 89<br>🚚 Te llega en 24 h<br>¿La quieres en <b>negro</b> o en <b>marrón</b>?',40],
    ['in','¡En negro! 😍 ¿Cómo la pido?',50] ],
  stamps:[ ['FOTO SOLA = VISTO ❌', '#FF5A3C', 15, 150, 560], ['ELIGIÓ COMPRAR ✅', '#3DDC84', 59, 260, 520] ],
  cta:{ type:'next', at:62, text:'Mañana 👉<br><span style="color:#3DDC84">Respuesta #3:<br>"¿Aceptan QR?"</span>' },
  keys:['foto','visto','suscríbete','precio','entregas','pregunta','elegir','comprar'] };
window.SCENE = FMT.run;
