// Serie "La respuesta del día" #6: "Es para regalo"
window.SPEC = { fmt:'historia', series:6, last:71, name:'Clienta', hookUntil:10, subAt:21,
  hook:'"Es para regalo" 🎁 <span style="color:#3DDC84">= vende el doble</span>',
  msgs:[ ['in','Quiero ese perfume. Es para regalo 🎁',0], ['out','¡Qué lindo! 🎀 Te lo envuelvo sin cargo y le pongo una tarjeta con tu mensaje. ¿Qué le escribo?',29], ['in','¡Genial! "Feliz Navidad, papá" 🎄 Y agrégame otro para mi mamá 🙌',50] ],
  stamps:[ ['"Ok." = ❌', '#FF5A3C', 13, 260, 560], ['VENDISTE 2 ✅', '#3DDC84', 57, 300, 520] ],
  cta:{ type:'next', at:59, text:'Mañana 👉<br><span style="color:#3DDC84">Respuesta #7:<br>"¿Más barato si llevo 2?"</span>' },
  keys:['regalo','ok','año','suscríbete','envuelvo','tarjeta','dos'] };
window.SCENE = FMT.run;
