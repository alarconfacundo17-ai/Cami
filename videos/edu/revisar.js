// Control de calidad: recorre un video cada 0,2 s y avisa si hay textos que se pisan,
// cosas que se salen de la pantalla o subtítulos encima de otros elementos.
// Uso: node revisar.js <carpeta> [<carpeta> ...]   (usa template-marca.html)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { spawnSync } = require('child_process');

function prep(dir) {
  const words = JSON.parse(fs.readFileSync(path.join(dir, 'words.json'), 'utf8'));
  fs.writeFileSync(path.join(dir, 'words.js'), 'window.WORDS=' + JSON.stringify(words) + ';');
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', path.join(dir, 'voz.mp3'), '-ac', '1', '-ar', '12000', '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
  const b = r.stdout || Buffer.alloc(0), n = b.length / 2, per = 400, amp = []; let mx = 1e-9;
  for (let f = 0; f * per < n; f++) { let s2 = 0, c = 0; for (let k = f * per; k < Math.min(n, (f + 1) * per); k++) { const v = b.readInt16LE(k * 2) / 32768; s2 += v * v; c++; } const v = Math.sqrt(s2 / Math.max(1, c)); amp.push(v); if (v > mx) mx = v; }
  fs.writeFileSync(path.join(dir, 'amp.js'), 'window.AMP=' + JSON.stringify(amp.map(v => +(v / mx).toFixed(3))) + ';');
  fs.copyFileSync(path.join(__dirname, 'template-marca.html'), path.join(dir, 'index.html'));
}

(async () => {
  const b = await chromium.launch();
  let total = 0;
  for (const d of process.argv.slice(2)) {
    const dir = path.resolve(d); prep(dir);
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file://' + path.join(dir, 'index.html'));
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; }))));
    if (errs.length) { console.log(`✗ ${path.basename(dir)}: error de página: ${errs[0]}`); total++; continue; }
    const dur = await p.evaluate(() => window.DURATION);
    const issues = new Map(), seen = new Map();
    for (let t = 0.05; t < dur; t += 0.2) {
      const found = await p.evaluate(t => {
        window.render(t);
        const out = [];
        const vis = e => { let x = e; while (x && x !== document.body) { const s = getComputedStyle(x); if (+s.opacity < 0.95 || s.display === 'none') return false; x = x.parentElement; } return true; };
        const items = [];
        // elementos de cada escena + los que van sueltos en el escenario (temporizador, barra de ventas, marca de agua)
        const groups = [];
        document.querySelectorAll('.layer').forEach(L => { if (getComputedStyle(L).opacity >= 0.95) groups.push([...L.children]); });
        groups.push([...document.querySelectorAll('#stage > :not(.layer), #sales, #wm')].filter(e => e.getBoundingClientRect().height <= 200));  // solo piezas chicas: las mitades de pantalla del formato historia no cuentan
        groups.forEach(G => {
          G.forEach(e => { if (!vis(e)) return; const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return;
            if (e.classList.contains('deco')) return;
            const isNego = !!e.querySelector('img[src*="mascota"]') || (e.tagName === 'IMG' && e.src.includes('mascota'));
            const label = (e.id === 'wm' ? 'marca @negociosmasia' : e.querySelector('i') && !e.innerText.trim() && r.height < 40 ? 'barra del tiempo' : e.innerText || (isNego ? 'Nego' : e.className || e.tagName)).replace(/\s+/g, ' ').trim().slice(0, 28) || (isNego ? 'Nego' : '(gráfico)');
            items.push({ r, isNego, label, isStamp: e.classList.contains('stamp') }); }); });
        const cap = [...document.querySelectorAll('#cap .w')].filter(s => +s.style.opacity > 0.5).map(s => s.getBoundingClientRect());
        for (const it of items) { const { r } = it; if (r.left < 30 || r.right > 1050 || r.top < 20 || r.bottom > 1900) out.push(`se sale de la pantalla: "${it.label}" (${Math.round(r.left)},${Math.round(r.top)} → ${Math.round(r.right)},${Math.round(r.bottom)})`); }
        const inter = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
        for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
          const A = items[i], B = items[j]; if (A.isNego && B.isNego) continue; if (A.isStamp || B.isStamp) continue;
          const ar = a => a.r.width * a.r.height, ov = inter(A.r, B.r);
          if (!ov) continue;
          if (A.isNego || B.isNego) { const T = A.isNego ? B : A; if (ov / ar(T) > 0.12) out.push(`Nego tapa "${T.label}"`); }
          else if (ov / Math.min(ar(A), ar(B)) > 0.04) out.push(`se pisan: "${A.label}" y "${B.label}"`);
        }
        for (const c of cap) for (const it of items) { if (it.isNego) continue; if (inter(c, it.r) > c.width * c.height * 0.15) { out.push(`subtítulo encima de "${it.label}"`); break; } }
        return out;
      }, t);
      found.forEach(f => { const c = seen.get(f) || 0; seen.set(f, c + 1); if (c + 1 === 2) issues.set(f, t.toFixed(1)); });
    }
    await p.close();
    const name = path.basename(dir);
    if (!issues.size) console.log(`✓ ${name}: sin problemas (${dur.toFixed(1)} s)`);
    else { console.log(`✗ ${name}: ${issues.size} problema(s)`); for (const [k, v] of issues) console.log(`    ${v} s · ${k}`); total += issues.size; }
  }
  await b.close();
  process.exit(total ? 1 : 0);
})();
