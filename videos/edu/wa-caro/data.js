// Serie "Precio por WhatsApp" #2: "Te dicen 'está caro'". Con Nego.
window.SCENE = ({ w, el, big, layer, bgAt, phone, bubble, stamp, captions, anim, eo, nego, head, tag, ask, row, G, GD, BONE, INK, CORAL }) => {
  window.DURATION = w(67) + 1.6;
  bgAt([[0, INK], [w(21) - 0.05, BONE], [w(48) - 0.05, INK], [w(59) - 0.05, INK]]);

  // A: el cliente dice "está caro" (cuadro 0) y la respuesta que pierde
  const A = layer(0, w(21) - 0.05);
  head(A, '¿Qué respondes?', 150, -1, 96);
  const p = phone(A, 'Cliente'); p.root.style.left = '80px'; p.root.style.top = '290px';
  const b1 = bubble(p, 'in', '¿Cuánto sale el corte?', -1, false); b1.style.opacity = 1;
  bubble(p, 'out', 'Son $18.000', -1, false).style.opacity = 1;
  bubble(p, 'in', 'Uh, está caro 😕', -1, false).style.opacity = 1;
  bubble(p, 'out', 'Te hago un descuento 😅', w(9));
  stamp(A, 'Perdiste', CORAL, 170, 1120, -8, 80, w(13));
  nego(A, 'sorpresa', 690, 820, 520, -1);

  // B: la respuesta que vende
  const B = layer(w(21) - 0.05, w(48) - 0.05);
  head(B, `Prueba ${tag('esto', GD, '#fff')}`, 150, w(21), 96, INK);
  const q = phone(B, 'Cliente'); q.root.style.left = '80px'; q.root.style.top = '290px';
  const c1 = bubble(q, 'in', 'Uh, está caro 😕', w(21) - 0.05, false); c1.style.opacity = 1;
  bubble(q, 'out', '¿Caro comparado con qué? 🙂', w(23));
  bubble(q, 'out', 'Es corte, lavado y barba, y te vas listo para el finde ✂️', w(33));
  bubble(q, 'out', '¿Te lo reservo? 📅', w(45));
  stamp(B, 'Vende', GD, 200, 1150, -6, 80, w(46) + 0.2);
  nego(B, 'senala', 690, 820, 520, w(22));

  // C: qué significa "está caro"
  const C = layer(w(48) - 0.05, w(59) - 0.05);
  head(C, `"Está caro"`, 330, w(48), 130);
  head(C, `= <span style="color:${G}">"no entiendo por qué vale eso"</span>`, 560, w(52), 84);
  nego(C, 'pulgar', 320, 860, 520, w(50));

  const D = layer(w(59) - 0.05, 999);
  ask(D, '¿Te lo dijeron esta semana?', ['A · Sí 😩', 'B · No'], w(59));

  captions(['caro', 'descuento', 'perdiste', 'comparado', 'incluye', 'reservo', 'entiendo', 'vale']);
};
