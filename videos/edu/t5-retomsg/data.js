// Tanda 5 · A · Reto · Qué mensaje vende más
const TG=s=>`<span style="background:#1E7B55;color:#fff;padding:0 .18em;border-radius:.12em">${s}</span>`;
window.SPEC = { fmt:'reto', last:44, q:'¿Qué mensaje vende más? 🤔', A:{k:'A', html:'"Son $15.000."', at:-1, size:60}, B:{k:'B', html:'"Son $15.000. Incluye corte y barba. ¿Te reservo el sábado?"', at:-1, size:46}, timer:21, win:'B', reveal:['GANA',23,'#1E7B55'], explain:{at:24, rows:[['📦','Dice qué incluye',24],['❓','Termina con una pregunta',28],['💀','La A deja la charla muerta',32]]}, ask:{at:38, q:'¿Cuál mandás vos?', opts:['A · La A','B · La B']}, keys:['vende','incluye','pregunta','muerta'] };
window.SCENE = FMT.run;
