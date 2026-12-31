const {chromium}=require('playwright');
const J=[['tapa-d10-envio.jpg','k=tapa&t=Con <b>1 palabra</b> perdí la venta&p=sorpresa&s=104'],['tapa-d11-cuotas.jpg','k=tapa&t=Casi pierdo <b>la venta del mes</b>&p=plata&g=1&s=112'],['tapa-d12-fotos.jpg','k=tapa&t=Por esto <b>nadie te compra</b>&p=sorpresa'],['tapa-d13-masfotos.jpg','k=tapa&t=Le mandé esto <b>y desapareció</b>&p=senala&g=1&s=112'],['tapa-d14-precios.jpg','k=tapa&t=Subí los precios <b>y pasó esto</b>&p=sorpresa'],['tapa-d15-ausencia.jpg','k=tapa&t=Perdí la venta <b>mientras dormía</b>&p=senala&g=1&s=112'],['tapa-v-estilos.jpg','k=tapa&t=Diseñador: <b>$80.000</b><br>IA: <b>1 minuto</b>&p=sorpresa&s=118'],['tapa-d7-mirando.jpg','k=tapa&t=Perdí una venta en <b>2 segundos</b>&p=sorpresa'],['tapa-d8-escribo.jpg','k=tapa&t=<b>2 palabras</b> que te hacen perder ventas&p=senala&g=1&s=112'],['tapa-d9-barato.jpg','k=tapa&t=El error que <b>espanta clientes</b>&p=plata'],['perfil.png','k=perfil&w=1080&h=1080'],['banner-youtube.png','k=banner&w=2560&h=1440'],
 ['dest-gratis.png','k=hl&i=🎁&t=Gratis&w=1080&h=1920'],['dest-precios.png','k=hl&i=💲&t=Precios&w=1080&h=1920'],['dest-ejemplos.png','k=hl&i=👀&t=Ejemplos&w=1080&h=1920'],
 ['dest-como-es.png','k=hl&i=❓&t=Cómo es&w=1080&h=1920'],['dest-pedidos.png','k=hl&i=📩&t=Pedidos&w=1080&h=1920'],
 ['tapa-d2-visto.jpg','k=tapa&t=Me clavó el <b>visto</b>&p=sorpresa&g=1'],['tapa-d3-caro.jpg','k=tapa&t=Me dijo <b>"está caro"</b>&p=plata'],
 ['tapa-d4-pienso.jpg','k=tapa&t=Me dijo <b>"lo pienso"</b>&p=sorpresa&g=1'],['tapa-d5-google.jpg','k=tapa&t=<b>120</b> reseñas contra <b>3</b>&p=festeja'],
 ['tapa-d6-vuelve.jpg','k=tapa&t=Clientes que <b>no vuelven</b>&p=pulgar&g=1']];
(async()=>{const b=await chromium.launch();
for(const [f,qs] of J){ const w=+(qs.match(/w=(\d+)/)||[0,1080])[1],h=+(qs.match(/h=(\d+)/)||[0,1920])[1];
 const p=await b.newPage({viewport:{width:w,height:h}}); await p.goto('file://'+__dirname+'/arte.html?'+encodeURI(qs)+(qs.includes('w=')?'':'&w=1080&h=1920'));
 await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(500);
 await p.screenshot({path:__dirname+'/'+f, type:f.endsWith('jpg')?'jpeg':'png', quality:f.endsWith('jpg')?92:undefined}); await p.close(); console.log(f);}
await b.close();})();
