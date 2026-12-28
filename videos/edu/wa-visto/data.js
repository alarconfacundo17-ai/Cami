// Serie "Precio por WhatsApp" #3: "Te dejaron en visto". Con Nego.
window.SCENE = ({ w, el, big, layer, bgAt, phone, bubble, stamp, captions, anim, eo, nego, head, tag, ask, row, G, GD, BONE, INK, CORAL }) => {
  window.DURATION = w(59) + 1.6;
  bgAt([[0, INK], [w(14) - 0.05, BONE], [w(35) - 0.05, INK], [w(49) - 0.05, INK]]);

  // A: el visto (cuadro 0) y el mensaje que no hay que mandar
  const A = layer(0, w(14) - 0.05);
  head(A, 'Te dejaron en <span style="color:#3DDC84">visto</span> 👀', 150, -1, 90);
  const p = phone(A, 'Cliente'); p.root.style.left = '80px'; p.root.style.top = '290px';
  bubble(p, 'in', '¿Precio del turno?', -1, false).style.opacity = 1;
  bubble(p, 'out', 'Son $18.000 <span class="tick">✓✓ Visto</span>', -1, false).style.opacity = 1;
  const bad = bubble(p, 'out', '¿Hola? ¿Sigues ahí? 😢', w(9));
  stamp(A, 'No', CORAL, 260, 1120, -8, 110, w(10) + 0.2);
  nego(A, 'sorpresa', 690, 820, 520, -1);

  // B: el mensaje que reactiva
  const B = layer(w(14) - 0.05, w(35) - 0.05);
  head(B, `Al día siguiente, ${tag('esto', GD, '#fff')}`, 150, w(14), 84, INK);
  const q = phone(B, 'Cliente'); q.root.style.left = '80px'; q.root.style.top = '290px';
  bubble(q, 'out', 'Son $18.000 <span class="tick">✓✓ Visto</span>', w(14) - 0.05, false).style.opacity = 1;
  bubble(q, 'out', 'Te guardo el turno del viernes hasta las 18 h 🗓️', w(20));
  bubble(q, 'out', '¿Te lo dejo a tu nombre?', w(29));
  bubble(q, 'in', '¡Sí! Dejámelo 🙌', w(34) - 0.3);
  nego(B, 'senala', 690, 820, 520, w(16));

  // C: por qué funciona
  const C = layer(w(35) - 0.05, w(49) - 0.05);
  row(C, '⏰', 'Un motivo para contestar <b>ahora</b>', 420, w(35), BONE, '#16271F');
  row(C, '✅', 'Una pregunta fácil: <b>sí o no</b>', 620, w(42), BONE, '#16271F');
  nego(C, 'pulgar', 320, 860, 520, w(44));

  const D = layer(w(49) - 0.05, 999);
  ask(D, '¿Cuántos te dejaron en visto?', ['A · 1 a 5', 'B · Más de 5'], w(49));

  captions(['visto', 'precio', 'espera', 'guardo', 'viernes', 'nombre', 'motivo', 'ahora', 'fácil']);
};
