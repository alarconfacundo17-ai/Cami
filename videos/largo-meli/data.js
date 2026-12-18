// Video largo "Los 7 trucos de Mercado Libre" (muestra: gancho, historia y truco #7). at:[sección, palabra, ocurrencia].
window.BEATS = [
  // GANCHO
  { at:0, type:'cart', items:[['🔌','Cargador rápido',5000,0],['📱','Funda de regalo',3500,[1,'terminas']],['🎧','Auriculares',6000,[1,'pagando']],['🔗','Cable x2',5500,[1,'veinte']]], warn:5000, sides:[['Venías por<br><span class="y">$5.000</span>…',0,[1,'veinte']],['Pagaste<br><span class="r">$20.000</span> 😳',[1,'veinte']]], nego:'sorpresa', glow:'r' },
  { at:[1,'no'], type:'big', html:'No fue mala suerte.<br>Fue <span class="y">diseño</span>.', size:140, top:250, slam:true, shake:true, nego:'senala', glow:'y' },
  { at:[1,'ochenta'], type:'counter', from:0, to:80, fmt:v=>Math.round(v)+' millones', dur:1.6, label:'de personas compraron en solo 3 meses', src:'FUENTE: MERCADO LIBRE · RESULTADOS 4.º TRIMESTRE 2025', nego:'sorpresa', cash:true },
  { at:[1,'casi'], type:'big', html:'Y casi todos cayeron<br>en los mismos <span class="y">7 trucos</span>', size:120, top:270, nego:'senala' },
  { at:[1,'hoy'], type:'board', head:'Del más chico al más poderoso', nego:'senala' },
  { at:[1,'cómo'], type:'big', html:'Y cómo copiarlos<br>en <span class="g">tu negocio</span> 🏪', size:130, top:260, nego:'pulgar', glow:'g' },
  { at:[1,'número'], type:'big', html:'El <span class="y">#1</span> seguro<br>lo usaste este mes 🔒', size:140, top:240, nego:'sorpresa', glow:'y', shake:true },
  // HISTORIA
  { at:[2,'pero'], type:'big', html:'¿Cómo empezó todo?', size:150, top:330, nego:'senala' },
  { at:[2,'mil'], type:'year', year:'1999', nego:null, glow:'y' },
  { at:[2,'marcos'], type:'person', icon:'🎓', name:'Marcos Galperin', lines:[['Estudiaba en Stanford',[2,'stanford']],['Estados Unidos 🇺🇸',[2,'estados']]], nego:'senala' },
  { at:[2,'veía'], type:'big', html:'eBay: subastas<br>por internet 🔨', size:140, top:260, more:[['Crecía rapidísimo en EE. UU.',[2,'subastas'],600,64]], nego:'senala' },
  { at:[2,'pensó'], type:'quote', html:'Esto en Latinoamérica<br><span class="r">no existe</span>.', nego:'sorpresa' },
  { at:[2,'volvió'], type:'place', icon:'🏠', title:'Todo arrancó en un garaje', pin:'Saavedra, Buenos Aires', pinAt:[2,'saavedra'], nego:'senala', glow:'y' },
  { at:[2,'primero'], type:'timeline', items:[['1999','Subastas',[2,'primero']],['Después','Tienda gigante',[2,'después']],['2007','Nasdaq 📈',[2,'dos']],['Hoy','Casi toda Latinoamérica',[2,'hoy']]], nego:null },
  { at:[2,'cómo',2], type:'big', html:'¿Cómo convenció a tanta gente<br>de comprar por internet?', size:100, top:250, more:[['Con estos <span class="y">7 trucos</span> 👇',[2,'estos'],560,90]], nego:'senala' },
  // #7
  { at:[3,'truco'], type:'num', n:7, title:'Las estrellas ⭐', nego:'senala', glow:'y' },
  { at:[3,'antes'], type:'product', rows:[['stars',[3,'cuatro']],['sold',[3,'más']]], hl:'stars', side:'“Más de mil<br><span class="y">vendidos</span>”', sideAt:[3,'más'], nego:null },
  { at:[3,'tu'], type:'big', html:'“Si tantos lo compraron…<br><span class="y">no me equivoco</span>” 🧠', size:110, top:280, nego:'sorpresa' },
  { at:[3,'se'], type:'big', html:'<span class="ant y" style="font-size:200px; letter-spacing:2px">PRUEBA SOCIAL</span>', size:200, top:220, more:[['Copiamos lo que hacen los demás',[3,'copiamos'],520,72]], nego:'senala' },
  { at:[3,'en'], type:'chat', head:'En tu negocio', lines:[['out','¡Gracias por venir! 🙌',[3,'pídele']],['out','¿Nos dejás una reseña en Google? ⭐',[3,'reseña']],['in','¡Obvio! ⭐⭐⭐⭐⭐',[3,'día']]], nego:'pulgar', glow:'g' },
  { at:[3,'con'], type:'counter', from:0, to:5, fmt:v=>Math.round(v)+' reseñas', dur:1, label:'por semana = en un mes te ven distinto', nego:'plata', glow:'g' },
  { at:[3,'y',2], type:'big', html:'El <span class="y">#6</span>: una etiqueta<br>de 2 palabras…', size:130, top:250, more:[['…que decide por ti 👀',[3,'decide'],580,90]], nego:'senala' },
];
