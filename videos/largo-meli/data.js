// Video largo "Los 7 trucos de Mercado Libre" (muestra v2, más dinámica). at:[sección, palabra, ocurrencia].
window.BEATS = [
  // GANCHO
  { at:0, type:'words', items:[['Mercado Libre sabe',0],['que vas a <span class="r">gastar más</span>',[1,'vas']],['antes que tú 👀',[1,'antes'],'y']], size:125, nego:'senala', glow:'r' },
  { at:[1,'entras'], type:'cart', items:[['🔌','Cargador rápido',5000,[1,'cargador']],['📱','Funda de regalo',3500,[1,'terminas']],['🎧','Auriculares',6000,[1,'pagando']],['🔗','Cable x2',5500,[1,'veinte']]], warn:5000, sides:[['Venías por<br><span class="y">$5.000</span>…',[1,'cinco'],[1,'veinte']],['Pagaste<br><span class="r">$20.000</span> 😳',[1,'veinte']]], nego:'sorpresa', glow:'r' },
  { at:[1,'no'], type:'words', items:[['NO FUE',[1,'no']],['MALA SUERTE',[1,'mala']],['FUE <span class="y">DISEÑO</span>',[1,'fue',2]]], size:150, shake:true, nego:'senala', glow:'y' },
  { at:[1,'ochenta'], type:'counter', from:0, to:80, fmt:v=>Math.round(v)+' millones', dur:1.6, label:'compraron en solo 3 meses', src:'FUENTE: MERCADO LIBRE · RESULTADOS 4.º TRIMESTRE 2025', nego:'sorpresa', cash:true },
  { at:[1,'casi'], type:'big', html:'Y casi todos cayeron<br>en los mismos <span class="y">7 trucos</span>', size:120, top:270, flash:true, nego:'senala' },
  { at:[1,'hoy'], type:'board', head:'Del más chico al más poderoso', nego:'senala' },
  { at:[1,'cómo'], type:'big', html:'+ cómo copiarlos<br>en <span class="g">tu negocio</span> 🏪', size:130, top:260, nego:'pulgar', glow:'g' },
  { at:[1,'quédate'], type:'big', tag:'QUÉDATE HASTA EL FINAL', html:'El <span class="y">#1</span> lo usaste<br>este mes…', size:140, top:250, more:[['…y te costó <span class="r">plata</span> 💸',[1,'costó'],600,90]], nego:'sorpresa', glow:'y', shake:true },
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
