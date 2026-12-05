#!/bin/bash
cd "$(dirname "$0")"
while [ ! -f seg_B11.mp4 ]; do sleep 15; done
printf "file '%s'\n" seg_A.mp4 seg_B02b.mp4 seg_B03.mp4 seg_B04.mp4 seg_B05.mp4 seg_B06.mp4 seg_B07.mp4 seg_B08.mp4 seg_B09.mp4 seg_B10.mp4 seg_B11.mp4 > segs.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i segs.txt -c copy video_only.mp4
ffmpeg -y -loglevel error -i video_only.mp4 -i audio/master2.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart V2_iceberg_that_rolls_full_v01.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 V2_iceberg_that_rolls_full_v01.mp4; ls -la V2_iceberg_that_rolls_full_v01.mp4
