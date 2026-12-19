// Video largo "Los 7 trucos de Mercado Libre" (muestra v2, más dinámica). at:[sección, palabra, ocurrencia].
window.TRAP_SECS=[2,3,4,5,6,7,8];
window.BEATS = [
  // GANCHO
  { at:0, type:'page', hide:true, counter:[1,'trampas'], rows:[
      ['rt','<span style="font-size:72px; font-weight:900">$5.000</span>',0],
      ['rt','<span style="color:#F5A623">★★★★★</span> 4,8 <span style="color:#888; font-size:30px">(1.243)</span>',4.55,7],
      ['img','<span style="background:#FF7733; color:#fff; font-size:26px; font-weight:900; padding:6px 14px; border-radius:8px">MÁS VENDIDO</span>',4.72,6],
      ['rt','<s style="color:#999">$8.000</s> <span style="color:#00A650; font-weight:900">37% OFF</span>',4.89,4],
      ['rt','<span style="color:#E02020; font-weight:900">¡Último disponible!</span>',5.06,5],
      ['bt','💳 <b>6 cuotas sin interés</b> de $833',5.23,2],
      ['bt','🚚 <span style="color:#00A650; font-weight:900">Llega gratis mañana</span>',5.4,3],
      ['bt','📦 Envío gratis <b>sumando $15.000</b> 🔥',5.57,1]],
    hints:[[7,'Una te hace<br><span class="y">confiar</span> 😌',[1,'una']],[5,'Otra te<br><span class="r">apura</span> ⏰',[1,'otra']],[4,'Otra: crees<br>que <span class="g">ahorras</span> 💸',[1,'otra',2]],[1,'La <span class="y">#1</span>…<br>casi nadie la ve 🔒',[1,'y']]], nego:'senala', glow:'r' },
  { at:[1,'resultado'], type:'cart', items:[['🔌','Cargador rápido',5000,[1,'resultado']],['📱','Funda de regalo',3500,[1,'por']],['🎧','Auriculares',6000,[1,'saliste']],['🔗','Cable x2',5500,[1,'veinte']]], warn:5000, sides:[['Entraste por<br><span class="y">$5.000</span>…',[1,'entraste'],[1,'veinte']],['Saliste con<br><span class="r">$20.000</span> 😳',[1,'veinte']]], nego:'sorpresa', glow:'r' },
  { at:[1,'no'], type:'words', items:[['NO FUE',[1,'no']],['MALA SUERTE',[1,'mala']],['FUE <span class="y">DISEÑO</span>',[1,'fue',2]]], size:150, shake:true, nego:'senala', glow:'y' },
  { at:[1,'hoy'], type:'board', head:'De la más chica a la más poderosa', nego:'senala' },
  { at:[1,'cómo'], type:'big', html:'+ cómo usarlas<br>en <span class="g">tu negocio</span> 🏪', size:130, top:260, flash:true, nego:'pulgar', glow:'g' },
  // #7
  { at:[2,'trampa'], type:'page', hide:true, reveal:[7,[2,'las']], flash:true, rows:[
      ['rt','<span style="font-size:72px; font-weight:900">$5.000</span>',0],
      ['rt','<span style="color:#F5A623">★★★★★</span> 4,8 <span style="color:#888; font-size:30px">(1.243)</span>',[2,'trampa'],7],
      ['img','<span style="background:#FF7733; color:#fff; font-size:26px; font-weight:900; padding:6px 14px; border-radius:8px">MÁS VENDIDO</span>',[2,'trampa'],6],
      ['rt','<s style="color:#999">$8.000</s> <span style="color:#00A650; font-weight:900">37% OFF</span>',[2,'trampa'],4],
      ['rt','<span style="color:#E02020; font-weight:900">¡Último disponible!</span>',[2,'trampa'],5],
      ['bt','💳 <b>6 cuotas sin interés</b> de $833',[2,'trampa'],2],
      ['bt','🚚 <span style="color:#00A650; font-weight:900">Llega gratis mañana</span>',[2,'trampa'],3],
      ['bt','📦 Envío gratis <b>sumando $15.000</b> 🔥',[2,'trampa'],1]],
    hints:[[7,'Trampa <span class="y">#7</span>',[2,'trampa']],[7,'<span class="y">Las estrellas</span> ⭐',[2,'las']]], hintsEnd:[2,'rápido'], nego:'sorpresa', glow:'y' },
  { at:[2,'rápido'], type:'quiz', q:'¿Cuál compras?', opts:[['A','⭐ 4,8 · +1.000 vendidos','$5.500',[2,'a']],['B','Sin opiniones','$4.900 · más barato',[2,'b']]], reveal:[2,'mayoría'], win:0, nego:null, glow:'b' },
  { at:[2,'aunque'], type:'big', html:'…aunque sea<br><span class="r">MÁS CARA</span> 🤯', size:160, top:250, slam:true, shake:true, nego:'sorpresa', glow:'r' },
  { at:[2,'se'], type:'big', html:'<span class="ant y" style="font-size:200px; letter-spacing:2px">PRUEBA SOCIAL</span>', size:200, top:220, more:[['“Si tantos lo compraron… no me equivoco” 🧠',[2,'si'],520,66]], nego:'senala' },
  { at:[2,'en',2], type:'chat', head:'En tu negocio', lines:[['out','¡Gracias por venir! 🙌',[2,'pídele']],['out','¿Nos dejás una reseña en Google? ⭐',[2,'reseña']],['in','¡Obvio! ⭐⭐⭐⭐⭐',[2,'día']]], nego:'pulgar', glow:'g' },
  { at:[2,'con'], type:'counter', from:0, to:5, fmt:v=>Math.round(v)+' reseñas', dur:1, label:'por semana = en un mes te ven distinto', nego:'plata', glow:'g' },
  { at:[2,'y',2], type:'big', tag:'PRÓXIMA: TRAMPA #6', html:'Una etiqueta<br>de <span class="y">2 palabras</span>…', size:140, top:250, flash:true, more:[['…que decide por ti 👀',[2,'decide'],590,96]], nego:'senala' },
];
