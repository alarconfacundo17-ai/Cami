// "Tu cerebro de cliente va a caer en 4 trucos" — parte 1. at:[parte, palabra, ocurrencia].
window.BEATS=[
  { at:0, type:'big', html:'Tu cerebro va a caer en <span class="g">4 trucos</span> de venta', size:118, top:300, more:[['Y en uno ni te vas a dar cuenta 👀',[1,'y'],720,64]], nego:'sorpresa' },
  { at:[1,'te'], type:'big', html:'TE RETO 😏', size:200, top:330, slam:true, more:[['a que no caigas en ninguno',[1,'caigas'],600,70]], nego:'senala' },
  // #4 señuelo
  { at:[2,'número'], type:'num', n:4, nego:'senala' },
  { at:[2,'elige'], type:'pick', img:'img/pochoclos.jpg', y:360, q:'Elige un pochoclo 🍿', opts:[['Chico<br>$5',55,975,300,[2,'chico']],['Mediano<br>$9',390,975,300,[2,'mediano']],['Grande<br>$10',715,975,300,[2,'grande']]], timer:[[2,'elegiste'],2.6], os:46, nego:'senala' },
  { at:[3,'si'], type:'pick', img:'img/pochoclos.jpg', y:360, opts:[['Chico<br>$5',55,975,300,[3,'si']],['Mediano<br>$9',390,975,300,[3,'si']],['Grande<br>$10',715,975,300,[3,'si'],[3,'grande']]], os:46, stamps:[['CAÍSTE','#FF5A3C',300,250,-6,90,[3,'caíste']],['SEÑUELO','#FFB13D',330,700,5,64,[3,'señuelo']]], nego:'festeja' },
  { at:[3,'en'], type:'tip', html:'Arma 3 opciones y pon una <span style="color:#1E7B55">en el medio</span> que haga brillar a la que quieres vender.', nego:'pulgar' },
  // #3 escasez
  { at:[4,'número'], type:'num', n:3, nego:'senala' },
  { at:[4,'mira'], type:'pick', img:'img/frascos.jpg', y:360, q:'¿Cuál te parece más rica? 🍪', qa:[4,'cuál'], opts:[['A',112,975,380,[4,'mira']],['B',587,975,380,[4,'mira']]], timer:[[4,'rica'],2.6], os:70, nego:'senala' },
  { at:[5,'la'], type:'pick', img:'img/frascos.jpg', y:360, opts:[['A',112,975,380,[5,'la']],['B',587,975,380,[5,'la'],[5,'frasco']]], os:70, stamps:[['LA MAYORÍA','#FF5A3C',520,250,-5,64,[5,'mayoría']]], nego:'sorpresa' },
  { at:[5,'en'], type:'big', html:'Experimento de <span class="g">1975</span>', size:120, top:330, more:[['Lo que escasea… <span class="g">parece mejor</span>',[5,'escasea'],560,80]], nego:'senala' },
  { at:[5,'en',2], type:'tip', html:'"Quedan 3" vende más que "tenemos un montón".', size:72, nego:'pulgar' },
  // #2 precio terminado en 9
  { at:[6,'número'], type:'num', n:2, nego:'senala' },
  { at:[6,'rápido'], type:'prices', timer:[[6,'barato'],2.4], nego:'senala' },
  { at:[7,'los'], type:'prices', hl:[7,'nueve'], nego:'sorpresa' },
  { at:[7,'por'], type:'big', html:'Tu cerebro se queda<br>con el <span class="c">9</span>', size:130, top:330, nego:'senala' },
  { at:[7,'en'], type:'tip', html:'Prueba <span style="color:#1E7B55">$9.990</span> en lugar de $10.000.', size:76, nego:'pulgar' },
  // #1 ceguera al cambio
  { at:[8,'y'], type:'num', n:1, nego:'sorpresa' },
  { at:[8,'mira'], type:'window', img:'img/vidriera.jpg', tx:441, ty:757, tw:198, th:75, p0:10000, p1:13500, from:[[8,'ojo'],6.6], nego:null },
  { at:[9,'viste'], type:'window', img:'img/vidriera.jpg', tx:441, ty:757, tw:198, th:75, p0:13500, p1:13500, r0:10000, from:[[9,'viste'],0.01], reveal:[9,'precio'], nego:'sorpresa', negoPos:'left' },
  { at:[9,'tu'], type:'big', html:'Tu cerebro ve los cambios <span class="c">de golpe</span>…<br>no los <span class="g">lentos</span>', size:100, top:330, nego:'senala' },
  { at:[9,'en'], type:'tip', html:'Si tienes que subir un precio: <span style="color:#1E7B55">de a poco</span>, no todo junto.', size:70, nego:'pulgar' },
  // cierre
  { at:[10,'en'], type:'big', html:'¿En cuántas caíste? 👇', size:120, top:330, more:[['Comenta tu número: 0, 1, 2, 3 o 4',[10,'escribe'],580,64]], nego:'pulgar' },
  { at:[10,'y'], type:'big', html:'Sígueme:<br>esta es la <span class="g">PARTE 1</span>', size:130, top:330, nego:'festeja' },
];
