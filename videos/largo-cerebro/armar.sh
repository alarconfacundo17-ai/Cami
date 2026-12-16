#!/bin/bash
# Arma el video largo horizontal "12 pruebas de precio" con las partes 1 a 9 de la serie.
# Uso: bash armar.sh <carpeta con p1.mp4..p9.mp4 y png/>
set -e
D=$(dirname "$(readlink -f "$0")"); M=$D/../musica/pop.wav; cd "$1"
ENC="-c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 44100 -ac 2"
seg(){ # panel, video, inicio, fin(vacío=hasta el final), salida
  local T=""; [ -n "$4" ] && T="-to $4"
  ffmpeg -loglevel error -y -loop 1 -i png/$1 -ss $3 $T -i $2 -filter_complex "[1:v]scale=608:1080,setsar=1[v];[0:v][v]overlay=656:0:shortest=1,format=yuv420p[o]" -map "[o]" -map 1:a $ENC -shortest $5
}
card(){ # png, voz, duración, salida
  ffmpeg -loglevel error -y -loop 1 -i png/$1 -i $2 -stream_loop -1 -i $M -filter_complex "[1:a]adelay=500|500,apad[v];[2:a]volume=0.18[m];[v][m]amix=inputs=2:duration=first:normalize=0,atrim=0:$3[a]" -map 0:v -map "[a]" -t $3 $ENC $4
}
card intro.png $D/intro/voz.mp3 16 s00.mp4
seg panel1.png p1.mp4 0 40.56 s01.mp4
seg panel2.png p1.mp4 40.56 70.2 s02.mp4
seg panel3.png p1.mp4 70.2 92.53 s03.mp4
seg panel4.png p1.mp4 92.53 "" s04.mp4
for i in 2 3 4 5 6 7 8 9; do seg panel$((i+3)).png p$i.mp4 0 "" s$(printf %02d $((i+3))).mp4; done
card outro.png $D/outro/voz.mp3 20 s13.mp4
ls s??.mp4 | sed "s/.*/file '&'/" > lista.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i lista.txt -c copy largo-cerebro.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 largo-cerebro.mp4
