#!/bin/bash
# Arma shorts verticales a partir del video largo: marco.html (título arriba, CTA abajo) + recorte del largo.
set -e
cd "$(dirname "$0")"
corto(){ # nombre inicio fin json
  node -e "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+process.cwd()+'/marco.html#'+encodeURIComponent(process.argv[1]));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await p.screenshot({path:'marco-'+process.argv[2]+'.png',omitBackground:true});await b.close();})()" "$4" "$1"
  ffmpeg -nostdin -v error -y -ss "$2" -to "$3" -i ../largo-meli.mp4 -i marco-$1.png -filter_complex "color=c=0x0F1236:s=1080x1920:r=30[bg];[0:v]crop=1600:1080:0:0,scale=1080:729[v];[bg][v]overlay=0:560:shortest=1[a];[a][1:v]overlay=0:0" -af "afade=t=in:d=0.15,afade=t=out:st=$(python3 -c "print(round($3-$2-0.4,2))"):d=0.4" -c:v libx264 -crf 21 -preset medium -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart short-$1.mp4
  echo "short-$1.mp4"
}
CTA='Las 7 trampas, en el video completo 👇<br><span>▶ Negocios + IA en YouTube</span>'
corto gancho 0 32.7 "{\"tag\":\"🛒 MERCADO LIBRE\",\"t\":\"Te hace gastar <span class='r'>el doble</span> 😳\",\"b\":\"$CTA\"}"
corto trampa1 288.7 330.9 "{\"tag\":\"TRAMPA #1 🔒\",\"t\":\"La que <span class='y'>casi nadie ve</span> 👀\",\"b\":\"$CTA\"}"
corto trampa2 248.3 288.0 "{\"tag\":\"TRAMPA #2 💳\",\"t\":\"Por qué las cuotas <span class='y'>te engañan</span>\",\"b\":\"$CTA\"}"
corto trampa5 110.8 152.6 "{\"tag\":\"TRAMPA #5 ⏰\",\"t\":\"<span class='r'>¡Último disponible!</span> 😱\",\"b\":\"$CTA\"}"
