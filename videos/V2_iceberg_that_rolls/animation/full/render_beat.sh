#!/bin/bash
# usage: render_beat.sh B03 f0 f1  -> frames in fr_B03/, segment seg_B03.mp4 (video only)
B=$1;F0=$2;F1=$3;D=fr_$B;mkdir -p $D;N=$(( (F1-F0+3)/4 ))
for k in 0 1 2 3; do s=$((F0+k*N)); e=$((s+N)); [ $e -gt $F1 ] && e=$F1; NODE_PATH=/opt/node22/lib/node_modules node cap.js $PWD/page_$B.html $PWD/$D $s $e > log_${B}_$k.txt 2>&1 & done; wait
ffmpeg -y -loglevel error -framerate 30 -start_number $F0 -i $D/%05d.png -frames:v $((F1-F0)) -c:v libx264 -crf 18 -pix_fmt yuv420p seg_$B.mp4 && echo "$B done $(ls $D | wc -l) frames" && cat log_${B}_*.txt
