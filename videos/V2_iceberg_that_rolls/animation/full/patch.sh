#!/bin/bash
# usage: patch.sh B F0 F1 "a-b c-d ..."  : decode seg_B, re-render frame ranges, re-encode, clean
B=$1;F0=$2;F1=$3;D=fr_$B;rm -rf $D;mkdir -p $D
ffmpeg -y -loglevel error -i seg_$B.mp4 -start_number $F0 $D/%05d.png
for r in $4; do a=${r%-*}; b=${r#*-}; N=$(( (b-a+3)/4 ))
 for k in 0 1 2 3; do s=$((a+k*N)); e=$((s+N)); [ $e -gt $b ] && e=$b; [ $s -ge $e ] && continue
  NODE_PATH=/opt/node22/lib/node_modules node cap.js $PWD/page_$B.html $PWD/$D $s $e > plog_${B}_$k.txt 2>&1 & done; wait; done
ffmpeg -y -loglevel error -framerate 30 -start_number $F0 -i $D/%05d.png -frames:v $((F1-F0)) -c:v libx264 -crf 18 -pix_fmt yuv420p seg_$B.new.mp4 && mv seg_$B.new.mp4 seg_$B.mp4 && echo "$B patched $(ls $D|wc -l)" && rm -rf $D
