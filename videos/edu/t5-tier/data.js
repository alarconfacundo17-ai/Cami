// Tier list: qué ofrecer con el aguinaldo.
window.SPEC = { fmt:'tier', last:72, title:'TIER LIST · <span style="color:#3DDC84">aguinaldo</span> 💸<br><span style="font-size:52px; color:#9DB3A8">qué ofrecer para vender más</span>',
  items:[ ['C','🏷️','Un descuento cualquiera',12], ['B','📅','Fecha límite clara',25], ['A','💳','Pago en partes',37], ['S','🎁','Pack listo para regalar, precio cerrado',50] ],
  ask:{ at:66, q:'¿Cuál pondrías en la S?', opts:['A · El pack 🎁','B · Otra (comentá)'] },
  keys:['aguinaldo','descuento','fecha','partes','pack','regalar','resolver'] };
window.SCENE = FMT.run;
