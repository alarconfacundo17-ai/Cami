const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const k of ['gratis','precios','ejemplos','como','pedidos']){const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/h.html?k='+k);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);
await p.screenshot({path:__dirname+'/historia-'+k+'.jpg',type:'jpeg',quality:92});await p.close();}await b.close();})();
