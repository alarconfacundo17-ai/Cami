// Video largo "Los 7 trucos de Mercado Libre" (muestra v2, más dinámica). at:[sección, palabra, ocurrencia].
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
  // HISTORIA
  { at:[2,'pero'], type:'big', tag:'DATO QUE CASI NADIE SABE', html:'¿Cómo empezó<br>todo esto? 🤫', size:150, top:280, nego:'senala' },
  { at:[2,'todo'], type:'place', icon:'🏠', title:'En un garaje', nego:'sorpresa', glow:'y' },
  { at:[2,'mil'], type:'year', year:'1999', label:'📍 Saavedra, Buenos Aires', labelAt:[2,'saavedra'], nego:null, glow:'y' },
  { at:[2,'marcos'], type:'person', icon:'🎓', name:'Marcos Galperin', lines:[['Volvía de Stanford 🇺🇸',[2,'stanford']],['Idea: copiar eBay 🔨',[2,'ebay']]], nego:'senala' },
  { at:[2,'subastas'], type:'big', html:'Subastas<br>por internet 🔨', size:150, top:270, flash:true, nego:'senala' },
  { at:[2,'ocho'], type:'words', items:[['8 años después…',[2,'ocho']],['<span class="y">NASDAQ</span> 📈',[2,'bolsa']],['Wall Street 🇺🇸',[2,'estados'],'g']], size:140, nego:'sorpresa', glow:'g' },
  { at:[2,'cómo'], type:'big', html:'¿Cómo convenció a<br>todo un continente?', size:115, top:250, more:[['Con estos <span class="y">7 trucos</span> 👇',[2,'estos'],560,100]], nego:'senala' },
  // #7
  { at:[3,'truco'], type:'num', n:7, title:'Las estrellas ⭐', nego:'senala', glow:'y' },
  { at:[3,'rápido'], type:'quiz', q:'¿Cuál compras?', opts:[['A','⭐ 4,8 · +1.000 vendidos','$5.500',[3,'a']],['B','Sin opiniones','$4.900 · más barato',[3,'b']]], reveal:[3,'mayoría'], win:0, nego:null, glow:'b' },
  { at:[3,'aunque'], type:'big', html:'…aunque sea<br><span class="r">MÁS CARA</span> 🤯', size:160, top:250, slam:true, shake:true, nego:'sorpresa', glow:'r' },
  { at:[3,'se'], type:'big', html:'<span class="ant y" style="font-size:200px; letter-spacing:2px">PRUEBA SOCIAL</span>', size:200, top:220, more:[['“Si tantos lo compraron… no me equivoco” 🧠',[3,'si'],520,66]], nego:'senala' },
  { at:[3,'en'], type:'chat', head:'En tu negocio', lines:[['out','¡Gracias por venir! 🙌',[3,'pídele']],['out','¿Nos dejás una reseña en Google? ⭐',[3,'reseña']],['in','¡Obvio! ⭐⭐⭐⭐⭐',[3,'día']]], nego:'pulgar', glow:'g' },
  { at:[3,'con'], type:'counter', from:0, to:5, fmt:v=>Math.round(v)+' reseñas', dur:1, label:'por semana = en un mes te ven distinto', nego:'plata', glow:'g' },
  { at:[3,'y',2], type:'big', tag:'PRÓXIMO: TRUCO #6', html:'Una etiqueta<br>de <span class="y">2 palabras</span>…', size:140, top:250, flash:true, more:[['…que decide por ti 👀',[3,'decide'],590,96]], nego:'senala' },
];
