// Renderiza los fondos del video largo a PNG. Uso: node paneles.js <carpeta_salida>
const {chromium}=require('playwright');const out=process.argv[2];
(async()=>{const b=await chromium.launch();
const shot=async(h,f,w=1920,ht=1080)=>{const p=await b.newPage({viewport:{width:w,height:ht}});await p.goto('file://'+__dirname+'/panel.html#'+h);await p.waitForTimeout(900);await p.screenshot({path:out+'/'+f});await p.close();};
for(let n=1;n<=13;n++)await shot('m=panel&n='+n,`panel${n}.png`);
await shot('m=intro','intro.png');await shot('m=sub','sub.png');await shot('m=outro','outro.png');await shot('m=thumb','miniatura.png',1280,720);
await b.close();})();
