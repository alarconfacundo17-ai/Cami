# Sitios de demostración

Sitios de ejemplo para mostrarle a negocios locales antes de venderles uno.

## Barbería (`barberia/index.html`)

Versión publicada (sin mapa incrustado, link de WhatsApp en botón): `barberia/publicada.html` → https://claude.ai/artifact/Cp8huG887zKUWcbmS3VvbP

Una sola página con servicios y precios, galería, pedido de turnos por WhatsApp, horarios y mapa.

### Cómo adaptarlo a un cliente
1. **WhatsApp:** cambiá `WHATSAPP` en el `<script>` del final (ej: `5491112345678`).
2. **Textos y precios:** buscá y reemplazá nombre, dirección, horarios y precios.
3. **Colores:** cambiá `--accent` arriba de todo en el `<style>`.
4. **Fotos:** reemplazá los cuadros de la galería por `<img src="...">` con fotos del local.
5. **Mapa:** cambiá `q=Obelisco,Buenos+Aires` por la dirección real.

### Cómo publicarlo gratis
- **Netlify Drop:** entrá a app.netlify.com/drop y arrastrá la carpeta `barberia`. Listo en 1 minuto.
- **GitHub Pages:** Settings → Pages → elegir la rama y la carpeta.

### Qué cobrar (referencia)
- Sitio armado y publicado: pago único.
- Dominio propio (.com.ar) + cambios de precios/fotos: abono mensual chico.

## Uñas (`unas/index.html`)

Publicada: https://claude.ai/artifact/DkbRCjo1movKpCpgn9UEHx

Estudio de uñas: precios, elegir color de esmalte (la mano cambia de color), galería de diseños y turno que arma el mensaje de WhatsApp con servicio, color, día y hora.

## Hamburguesería (`burger/index.html`)

Publicada: https://claude.ai/artifact/9JDuR9bbcTdAXtq8WzQZPu

Carta con botones +/−, barra fija con el total, envío o retiro, forma de pago y pedido completo por WhatsApp.

En las dos, cambiá `WHATSAPP` en el `<script>` y los textos/precios.
