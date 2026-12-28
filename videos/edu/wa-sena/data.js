// Serie "Precio por WhatsApp" #4: "Pedir seña sin vergüenza". Con Nego.
window.SCENE = ({ w, el, big, layer, bgAt, phone, bubble, stamp, captions, anim, eo, nego, head, tag, ask, row, G, GD, BONE, INK, CORAL }) => {
  window.DURATION = w(54) + 1.6;
  bgAt([[0, INK], [w(5) - 0.05, BONE], [w(24) - 0.05, INK], [w(48) - 0.05, INK]]);

  // A: la vergüenza (cuadro 0)
  const A = layer(0, w(5) - 0.05);
  head(A, '¿Te da vergüenza<br>pedir <span style="color:#3DDC84">seña</span>?', 300, -1, 120);
  nego(A, 'sorpresa', 290, 800, 560, -1);

  // B: el mensaje natural
  const B = layer(w(5) - 0.05, w(24) - 0.05);
  head(B, `Así suena ${tag('natural', GD, '#fff')}`, 150, w(5), 90, INK);
  const q = phone(B, 'Cliente'); q.root.style.left = '80px'; q.root.style.top = '290px';
  bubble(q, 'in', '¡Quiero el turno del sábado!', w(5) - 0.05, false).style.opacity = 1;
  bubble(q, 'out', 'Para reservarte el lugar, se confirma con una seña de $2.000 🔒', w(8));
  bubble(q, 'out', 'Te paso el alias: negocio.mp 💳', w(20));
  bubble(q, 'in', '¡Listo, te mandé! ✅', w(23) - 0.2);
  nego(B, 'senala', 690, 820, 520, w(6));

  // C: no pedís permiso, explicás
  const C = layer(w(24) - 0.05, w(48) - 0.05);
  row(C, '❌', '"¿Te molesta si te pido seña?"', 380, w(24), BONE, '#16271F');
  row(C, '✅', '"Se confirma con una seña"', 580, w(27), BONE, '#16271F');
  head(C, `La seña = <span style="color:${G}">menos gente que falta</span>`, 820, w(35), 72);
  nego(C, 'pulgar', 640, 1000, 400, w(42));

  const D = layer(w(48) - 0.05, 999);
  ask(D, '¿Tú pides seña?', ['A · Sí, siempre', 'B · Todavía no'], w(48));

  captions(['seña', 'vergüenza', 'natural', 'reservarte', 'alias', 'permiso', 'funciona', 'desconfianza', 'menos']);
};
