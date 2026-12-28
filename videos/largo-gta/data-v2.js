// Video largo v2: cuenta regresiva de 7 trucos, estética Vice City. at:[sección, palabra, ocurrencia] (palabra exacta).
const usd = v => 'US$ ' + Math.round(v).toLocaleString('es-AR');
window.BEATS = [
  // GANCHO
  { at:0, type:'teaser', step:0.72, flashes:[['clip:lluvia','US$ 3.790 MILLONES'],['clip:fila','LA FILA MÁS LARGA'],['img/cajas.jpg','9 DE CADA 10'],['img/ciudad.jpg','TRUCO #1 🔒']], nego:null },
  { at:[1,'¿pagarías'], type:'big', bg:'img/cajas.jpg', html:'¿Pagarías <span style="color:#FFE14D">US$20 más</span><br>solo por unos extras?', size:110, top:200, nego:'sorpresa', negoPos:'big', slam:true },
  { at:[1,'nueve'], type:'counter', bg:'clip:cajas', from:0, to:9, fmt:v=>Math.round(v)+' de cada 10', dur:1.2, size:190, label:'lo hicieron con GTA VI', nego:'sorpresa', shake:true, cash:true },
  { at:[1,'trucos'], type:'counter', bg:'clip:lluvia', from:0, to:3790000000, fmt:usd, dur:2.6, size:150, top:250, label:'en un solo día', src:'FUENTE: ROCKSTAR / TAKE-TWO', nego:'plata', cash:true },
  { at:[1,'según'], type:'big', bg:'clip:ciudad', html:'El lanzamiento<br>más grande<br>de la historia', size:120, top:170, more:[['del entretenimiento · según Rockstar',[1,'entretenimiento'],620,58]], nego:'sorpresa' },
  { at:[1,'hoy'], type:'board', bg:'img/ciudad.jpg', head:'7 trucos de venta', nego:'senala' },
  // #7
  { at:[2,'truco'], type:'num', n:7, title:'Mejor tarde<br>que mal', bg:'img/antesdespues.jpg', nego:'joystick' },
  { at:[2,'gta'], type:'timeline', bg:'img/calendario.jpg', dim:1, items:[['2025','1ª fecha',[2,'gta'],true],['Mayo 2026','2ª fecha',[2,'retrasó'],true],['19 nov','Salió bien',[2,'salió',2]]], nego:'senala' },
  { at:[2,'en'], type:'vs', bg:'img/antesdespues.jpg', left:{label:'APURADO', icon:'😬', text:'Mala primera impresión'}, right:{label:'1 SEMANA DESPUÉS', icon:'🤩', text:'Bien hecho', a:[2,'elige']}, nego:null },
  { at:[2,'antes'], type:'check', bg:'img/antesdespues.jpg', items:[['Pruébalo con 3 clientes de confianza',[2,'pruébalo']],['Pregúntales qué mejorarían',[2,'pregúntales']],['Recién ahí, lánzalo a todos',[2,'es']]], nego:'pulgar' },
  { at:[2,'pero',2], type:'big', bg:'clip:fila', html:'El #6 hizo que<br><span style="color:#FFE14D">millones</span> se organizaran<br>para el mismo día', size:96, top:220, nego:'senala' },
  // #6
  { at:[3,'truco'], type:'num', n:6, title:'Una fecha<br>marcada', bg:'img/calendario.jpg', nego:'senala' },
  { at:[3,'si'], type:'vs', bg:'img/calendario.jpg', left:{label:'SIN FECHA', icon:'😴', text:'"Después"… y se olvida'}, right:{label:'CON FECHA', icon:'⏰', text:'"Solo hasta el domingo"', a:[3,'ponle']}, nego:null },
  { at:[3,'prueba'], type:'chat', bg:'img/calendario.jpg', name:'Tu negocio', lines:[['out','🔥 2º producto a MITAD de precio',[3,'segundo']],['out','⏰ Solo hasta el domingo 20 h',[3,'hasta',2]],['in','¡Voy el sábado! 🙌',[3,'la',3]]], nego:'pulgar' },
  { at:[3,'y',3], type:'big', bg:'img/trailers.jpg', html:'El #5 va <span style="color:#FFE14D">contra</span><br>lo que todos<br>te dicen en redes', size:100, top:200, nego:'senala' },
  // #5
  { at:[4,'truco'], type:'num', n:5, title:'Pocos adelantos,<br>pero muy buenos', bg:'img/trailers.jpg', nego:'joystick' },
  { at:[4,'en'], type:'counter', bg:'img/trailers.jpg', from:0, to:90, fmt:v=>Math.round(v)+' millones', dur:1.6, size:170, label:'de vistas en 24 h · récord Guinness', nego:'sorpresa', cash:true },
  { at:[4,'no'], type:'vs', bg:'img/trailers.jpg', left:{label:'TODOS LOS DÍAS', icon:'📷📷📷', text:'20 fotos apuradas'}, right:{label:'POCO Y BUENO', icon:'✨', text:'1 foto de tu producto estrella', a:[4,'una']}, nego:null },
  { at:[4,'hazla'], type:'check', bg:'img/trailers.jpg', items:[['Buena luz y fondo limpio',[4,'hazla']],['Fíjala arriba de todo en tu perfil',[4,'fíjala']],['Ese es tu tráiler 🎬',[4,'ese']]], nego:'pulgar' },
  { at:[4,'el',2], type:'big', bg:'img/resenas.jpg', html:'El #4 es <span style="color:#FFE14D">gratis</span>…<br>y casi nadie lo usa', size:110, top:250, nego:'senala' },
  // #4
  { at:[5,'truco'], type:'num', n:4, title:'Que tus clientes<br>hablen por ti', bg:'img/resenas.jpg', nego:'saluda' },
  { at:[5,'internet'], type:'big', bg:'clip:fila', html:'Casi nada lo hizo Rockstar:<br><span style="color:#FFE14D">lo hicieron los jugadores</span>', size:90, top:260, nego:'joystick' },
  { at:[5,'esta'], type:'chat', bg:'img/resenas.jpg', name:'Cliente contento', lines:[['out','¡Gracias por venir! 🙌',[5,'gracias']],['out','¿Nos dejarías una reseña? Te dejo el link ⭐',[5,'nos']],['in','¡Obvio! ⭐⭐⭐⭐⭐',[5,'link']]], nego:'pulgar' },
  { at:[5,'con'], type:'counter', bg:'img/resenas.jpg', from:0, to:5, fmt:v=>Math.round(v)+' reseñas', dur:1, size:190, label:'por semana = en 1 mes te ven distinto', nego:'plata' },
  { at:[5,'y',3], type:'big', bg:'clip:fila', html:'El #3 explica por qué<br>esperaron <span style="color:#FFE14D">13 años</span>', size:100, top:250, nego:'senala' },
  // #3
  { at:[6,'truco'], type:'num', n:3, title:'La espera<br>vende', bg:'img/panaderia.jpg', nego:'senala' },
  { at:[6,'entre'], type:'counter', bg:'clip:fila', from:0, to:13, fmt:v=>Math.round(v)+' años', dur:1.4, size:220, label:'esperando GTA VI', nego:'sorpresa', shake:true },
  { at:[6,'por'], type:'vs', bg:'img/panaderia.jpg', left:{label:'LA PONE SIN AVISAR', icon:'🥐', text:'Nadie se entera'}, right:{label:'AVISA ANTES', icon:'📣', text:'"El viernes sale la torta nueva"', a:[6,'vende',2]}, nego:null },
  { at:[6,'hoy'], type:'check', bg:'img/panaderia.jpg', items:[['Hoy: una pista',[6,'hoy']],['Mañana: otra pista',[6,'mañana']],['El día: lo muestras completo 🚀',[6,'lanzamiento']]], nego:'pulgar' },
  { at:[6,'los'], type:'big', bg:'clip:lluvia', html:'Quedan los 2 que<br><span style="color:#FFE14D">más plata</span> dejaron', size:120, top:250, nego:'plata', shake:true },
  // #2
  { at:[7,'truco'], type:'num', n:2, title:'Cobra antes<br>de lanzar', bg:'img/sena.jpg', nego:'plata' },
  { at:[7,'cinco'], type:'big', bg:'clip:persiana', html:'Preventa <span style="color:#FFE14D">5 meses</span> antes', size:120, top:230, more:[['Solo la portada y el precio',[7,'solo'],420,70]], nego:'sorpresa' },
  { at:[7,'cobrar'], type:'cards', bg:'img/sena.jpg', head:'Cobrar antes te da', items:[['💵','Plata para producir','',[7,'plata']],['✅','La prueba de que lo quieren','',[7,'prueba'],true]], w:560, top:290, nego:'senala' },
  { at:[7,'publica'], type:'chat', bg:'img/sena.jpg', name:'Tu negocio', lines:[['out','📅 Abrimos los turnos de diciembre',[7,'abrimos']],['out','🔒 Se reservan con seña',[7,'se']],['out','⏳ Hay lugar para 20',[7,'hay']],['in','¡Reservo! Te paso la seña 💸',[7,'si']]], nego:'pulgar' },
  { at:[7,'y',4], type:'quiz', bg:'img/ciudad.jpg', count:[['3',[7,'tres']],['2',[7,'dos',2]],['1',[7,'uno',2]]], nego:'senala' },
  // #1
  { at:[8,'truco'], type:'num', n:1, title:'Ofrece siempre una<br>opción más cara', bg:'clip:cajas', nego:'festeja', shake:true },
  { at:[8,'gta'], type:'cards', bg:'img/cajas.jpg', items:[['🎮','Normal','US$ 79,99'],['🎮','Ultimate','US$ 99,99',[8,'ultimate'],true]], w:560, nego:'senala' },
  { at:[8,'según'], type:'counter', bg:'clip:cajas', from:0, to:9, fmt:v=>Math.round(v)+' de cada 10', dur:1.2, size:190, label:'eligieron la cara', src:'ESTIMACIÓN DE SENSOR TOWER (NO OFICIAL)', nego:'sorpresa', shake:true, cash:true },
  { at:[8,'cuando'], type:'big', bg:'img/cajas.jpg', html:'Casi nadie quiere<br>la <span style="color:#FFE14D">básica</span>', size:130, top:260, nego:'senala' },
  { at:[8,'en'], type:'cards', bg:'img/cajas.jpg', head:'Tu barbería, 3 opciones', items:[['✂️','Básica','Corte',[8,'corte']],['✂️🧔','Completa','Corte + barba',[8,'corte',2],true],['👑','Premium','Experiencia completa',[8,'experiencia']]], nego:null },
  { at:[8,'vas'], type:'big', bg:'clip:lluvia', html:'Más opciones =<br><span style="color:#FFE14D">ticket más alto</span>', size:130, top:250, nego:'plata', shake:true },
  // CIERRE
  { at:[9,'repasemos'], type:'check', bg:'img/ciudad.jpg', head:'LOS 7 TRUCOS', step:82, size:38, items:[['#7 Mejor tarde que mal',[9,'mejor']],['#6 Una fecha marcada',[9,'una']],['#5 Pocos adelantos',[9,'pocos']],['#4 Que tus clientes hablen',[9,'que',2]],['#3 La espera vende',[9,'la']],['#2 Cobra antes',[9,'cobra']],['#1 Una opción más cara',[9,'y']]], nego:null },
  { at:[9,'no'], type:'big', bg:'clip:ciudad', html:'Con <span style="color:#FFE14D">1 solo</span> truco<br>ya vendes más', size:130, top:260, nego:'festeja' },
  { at:[9,'si'], type:'big', bg:'img/ciudad.jpg', html:'Comenta <span style="background:#FF2E88; padding:0 30px; border-radius:20px; text-shadow:none">LANZAR</span>', size:150, top:230, more:[['y te ayudo con tu negocio',[9,'lanzar'],440,64],['🔔 Suscríbete: una idea nueva cada semana',[9,'suscríbete'],560,58]], nego:'festeja' },
];
