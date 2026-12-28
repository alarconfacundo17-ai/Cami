// Renderiza un video educativo con template.html.
// Uso: node render.js <carpeta>   (la carpeta tiene voz.mp3, words.json y data.js)
// Arma words.js a partir de words.json, copia la plantilla, captura cuadro por cuadro y mezcla la voz con sonidos de "pop".
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');

(async () => {
  const dir = path.resolve(process.argv[2]);
  const SPEED = parseFloat(process.env.SPEED || '1');
  const words = JSON.parse(fs.readFileSync(path.join(dir, 'words.json'), 'utf8')).map(([w, t, ...r]) => [w, t / SPEED, ...r]);
  { const { spawnSync } = require('child_process'); const r = spawnSync('ffmpeg', ['-v','error','-i', path.join(dir,'voz.mp3'), '-ac','1','-ar','12000','-f','s16le','-'], { maxBuffer: 1<<28 });
    const b = r.stdout, n = b.length/2, per = 400, amp = []; let mx = 1e-9;
    for (let f=0; f*per<n; f++){ let s2=0, c=0; for (let k=f*per; k<Math.min(n,(f+1)*per); k++){ const v=b.readInt16LE(k*2)/32768; s2+=v*v; c++; } const v=Math.sqrt(s2/Math.max(1,c)); amp.push(v); if(v>mx) mx=v; }
    fs.writeFileSync(path.join(dir,'amp.js'), 'window.AMP=' + JSON.stringify(amp.map(v=>+(v/mx).toFixed(3))) + ';'); }
  fs.writeFileSync(path.join(dir, 'words.js'), 'window.WORDS=' + JSON.stringify(words) + ';');
  fs.copyFileSync(path.join(__dirname, process.env.TEMPLATE || 'template.html'), path.join(dir, 'index.html'));

  const FPS = 30;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: +(process.env.W || 1080), height: +(process.env.H || 1920) } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('file://' + path.join(dir, 'index.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.READY);
  await page.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; }))));
  if (errors.length) { console.error('Error en la página:', errors); process.exit(1); }
  const dur = await page.evaluate(() => window.DURATION);
  const pops = await page.evaluate(() => window.POPS);
  const whoosh = await page.evaluate(() => window.WHOOSH || []);
  const sfx = await page.evaluate(() => window.SFX || []);
  const N = Math.round(dur * FPS);

  const tmp = path.join(dir, '_frames.mp4');
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < N; i++) {
    await page.evaluate(t => window.render(t), i / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close();

  const uniq = [...new Set(pops.map(p => +p.toFixed(2)))];
  const popExpr = uniq.map(p => `0.3*sin(2*PI*(900-500*(t-${p}))*(t-${p}))*exp(-max(0,t-${p})*30)*gt(t,${p})`).join('+') || '0';
  const whExpr = whoosh.map(w => `0.22*(random(3)*2-1)*exp(-pow((t-${w}+0.05)/0.09,2))`).join('+');
  const K = { cash: p => `(0.22*(sin(2*PI*2093*(t-${p}))+sin(2*PI*2637*(t-${p})))*exp(-max(0,t-${p})*8)+0.12*(random(5)*2-1)*exp(-max(0,t-${p})*40))*gt(t,${p})`,
    boom: p => `0.55*sin(2*PI*(55*(t-${p})+4*(1-exp(-max(0,t-${p})*20))))*exp(-max(0,t-${p})*4)*gt(t,${p})`,
    riser: p => `(0.10*(random(6)*2-1)*pow(t-${p}+1,2)+0.08*sin(2*PI*(200*(t-${p}+1)+400*pow(t-${p}+1,2)))*(t-${p}+1))*between(t,${p}-1,${p})`,
    tick: p => `0.3*sin(2*PI*1200*(t-${p}))*exp(-max(0,t-${p})*60)*gt(t,${p})` };
  const sfxExpr = sfx.map(([p, k]) => K[k](p.toFixed(2))).join('+');
  let fullExpr = whExpr ? popExpr + '+' + whExpr : popExpr;
  if (sfxExpr) fullExpr += '+' + sfxExpr;
  const out = path.join(dir, path.basename(dir) + '.mp4');
  // Música de fondo opcional (MUSIC=ruta.wav): baja sola cuando habla la voz.
  const music = process.env.MUSIC ? path.resolve(process.env.MUSIC) : null;
  const musicIn = music ? ['-stream_loop', '-1', '-i', music] : [];
  const fc = music
    ? `[1:a]atempo=${SPEED},aresample=44100,apad=whole_dur=${dur},asplit=2[v][vk];[2:a]highpass=f=300,volume=0.6[p];[3:a]atrim=0:${dur},afade=t=in:d=0.4,afade=t=out:st=${Math.max(0, dur - 1.2)}:d=1.2,volume=${process.env.MUSIC_VOL || '0.32'}[m0];[m0][vk]sidechaincompress=threshold=0.02:ratio=5:attack=15:release=350[m];[v][p][m]amix=inputs=3:normalize=0,alimiter=limit=0.95[a]`
    : `[1:a]atempo=${SPEED},aresample=44100,apad=whole_dur=${dur}[v];[2:a]highpass=f=300,volume=0.6[p];[v][p]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]`;
  const mix = spawn('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-i', path.join(dir, 'voz.mp3'),
    '-f', 'lavfi', '-i', `aevalsrc='${fullExpr}':s=44100:d=${dur}`, ...musicIn,
    '-filter_complex', fc,
    '-map', '0:v', '-map', '[a]', '-t', String(dur), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], { stdio: 'inherit' });
  await new Promise(r => mix.on('close', r));
  fs.unlinkSync(tmp);
  console.log('listo', out, dur.toFixed(1) + 's');
})();
