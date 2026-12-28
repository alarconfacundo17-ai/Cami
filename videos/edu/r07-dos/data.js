// Serie "La respuesta del día" #7: "¿Más barato si llevo dos?"
window.SPEC = { fmt:'historia', series:7, last:73, name:'Cliente', hookUntil:15, subAt:27,
  hook:'Te piden descuento por llevar 2… <span style="color:#3DDC84">no bajes el precio</span>',
  msgs:[ ['in','¿Me lo dejas más barato si llevo dos? 🤔',0], ['out','El precio es el mismo 🙂 pero si llevas dos, <b>el envío es gratis</b> 🚚',35], ['in','¡Dale, llevo dos! 🙌',51] ],
  stamps:[ ['BAJAR EL PRECIO = ❌', '#FF5A3C', 16, 150, 560], ['VENDISTE EL DOBLE ✅', '#3DDC84', 54, 230, 520] ],
  cta:{ type:'next', at:61, text:'Mañana 👉<br><span style="color:#3DDC84">Respuesta #8:<br>el cliente que desapareció</span>' },
  keys:['barato','dos','precio','reales','suscríbete','envío','gratis','doble'] };
window.SCENE = FMT.run;
