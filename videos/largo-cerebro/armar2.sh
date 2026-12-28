#!/bin/bash
# Arma el video largo horizontal "13 trucos de precio" (voz de David) con las partes 1 a 10 de la serie.
# Inicio con montaje de las 13 pruebas, pedido de suscripción después de la prueba 1 y cierre.
# Uso: bash armar2.sh <carpeta de trabajo con png/ (de paneles.js)>
set -e
D=$(dirname "$(readlink -f "$0")"); V=$D/..; E=$V/edu; M=$V/musica/pop.wav; cd "$1"
ENC="-c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 44100 -ac 2"
P1=$V/cerebro/cerebro.mp4
PARTS=($P1 $E/t5-cerebro2/t5-cerebro2.mp4 $E/t5-cerebro3/t5-cerebro3.mp4 $E/t6-cerebro4/t6-cerebro4.mp4 $E/t6-cerebro5/t6-cerebro5.mp4 \
       $E/t6-cerebro6/t6-cerebro6.mp4 $E/t7-cerebro7/t7-cerebro7.mp4 $E/t7-cerebro8/t7-cerebro8.mp4 $E/t7-cerebro9/t7-cerebro9.mp4 $E/t8-cerebro10/t8-cerebro10.mp4)
S=($(node -e "global.window={};require('$V/cerebro/secs.js');console.log(window.SECS.join(' '))"))
dur(){ ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
seg(){ # panel, video, inicio, fin(vacío=hasta el final), salida
  local T=""; [ -n "$4" ] && T="-to $4"
  local L=$(echo "${4:-$(dur $2)} - $3" | bc)
  ffmpeg -loglevel error -y -loop 1 -i png/$1 -ss $3 $T -i $2 -filter_complex "[1:v]scale=608:1080,setsar=1[v];[0:v][v]overlay=656:0:shortest=1,format=yuv420p[o];[1:a]afade=t=in:d=0.06,afade=t=out:st=$(echo "$L - 0.12" | bc):d=0.12[a]" -map "[o]" -map "[a]" $ENC -shortest $5
}
card(){ # png, voz, duración, salida
  ffmpeg -loglevel error -y -loop 1 -i png/$1 -i $2 -stream_loop -1 -i $M -filter_complex "[1:a]adelay=400|400,apad[v];[2:a]volume=0.18[m];[v][m]amix=inputs=2:duration=first:normalize=0,atrim=0:$3[a]" -map 0:v -map "[a]" -t $3 $ENC $4
}
# --- inicio: montaje de las 13 pruebas en el centro, mientras David presenta el reto ---
mkdir -p fr; k=0
shotf(){ ffmpeg -loglevel error -y -ss $2 -i $1 -frames:v 1 -vf scale=608:1080 fr/$(printf %02d $k).png; k=$((k+1)); }
shotf ${PARTS[3]} 2.0                                  # empieza por ¿100 o 99?
for i in 1 3 5 7; do shotf $P1 $(echo "${S[$i]} + 3.2" | bc); done
for i in 1 2 4 5 6 7 8 9; do shotf ${PARTS[$i]} 2.0; done
DI=$(echo "$(dur $D/intro/voz.mp3) + 0.9" | bc); FD=$(echo "scale=3; $DI / 13" | bc)
ffmpeg -loglevel error -y -framerate 1/$FD -i fr/%02d.png -vf "fps=30,scale=608:1080,format=yuv420p" -t $DI -an mont.mp4
ffmpeg -loglevel error -y -loop 1 -i png/intro.png -i mont.mp4 -i $D/intro/voz.mp3 -stream_loop -1 -i $M -filter_complex \
  "[0:v][1:v]overlay=656:0:shortest=1,format=yuv420p[o];[2:a]adelay=300|300,apad[v];[3:a]volume=0.18[m];[v][m]amix=inputs=2:duration=first:normalize=0,atrim=0:$DI[a]" \
  -map "[o]" -map "[a]" -t $DI $ENC s00.mp4
# --- parte 1 (sin su presentación ni su cierre), cortada en sus 4 pruebas ---
# cada prueba arranca justo después de "Número X" (la cuenta regresiva de la parte 1 no cuadra con "Prueba N de 13")
desde(){ python3 -c "
import json,sys;w=json.load(open('$V/cerebro/words.json'));s=float(sys.argv[1])
print(next(x[1] for x in w if x[1]>s+0.05 and x[0] in ('Elige','Mira','Rápido:'))-0.03)" $1; }
seg panel1.png $P1 $(desde ${S[1]}) ${S[3]} s01.mp4
card sub.png $D/sub/voz.mp3 $(echo "$(dur $D/sub/voz.mp3) + 1.0" | bc) s02.mp4
seg panel2.png $P1 $(desde ${S[3]}) ${S[5]} s03.mp4
seg panel3.png $P1 $(desde ${S[5]}) ${S[7]} s04.mp4
seg panel4.png $P1 $(desde ${S[7]}) $(echo "${S[9]} - 0.45" | bc) s05.mp4
# --- partes 2 a 10, sin su presentación ("Parte N: ...") ni su cierre ("Suscríbete: se viene la parte...") ---
corte(){ python3 -c "
import json,sys;w=json.load(open(sys.argv[1]));t=[(x[0],x[1]) for x in w]
a=next(b for x,b in t if x.startswith('¿') or x=='Buscas');e=next(b for x,b in t if x.startswith('Suscríbete'))
print(max(0,a-0.03),e-0.25)" $(dirname $1)/words.json; }
for i in 1 2 3 4 5 6 7 8 9; do read A B <<<"$(corte ${PARTS[$i]})"; seg panel$((i+4)).png ${PARTS[$i]} $A $B s$(printf %02d $((i+5))).mp4; done
card outro.png $D/outro/voz.mp3 $(echo "$(dur $D/outro/voz.mp3) + 6" | bc) s15.mp4
ls s??.mp4 | sed "s/.*/file '&'/" > lista.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i lista.txt -c copy largo-cerebro.mp4
# capítulos para la descripción
t=0; n=0; for f in s??.mp4; do printf "%s %s\n" "$f" "$t"; t=$(echo "$t + $(dur $f)" | bc); done > capitulos.txt
dur largo-cerebro.mp4
