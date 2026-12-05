#!/bin/bash
cd "$(dirname "$0")"
while [ ! -f seg_B04.mp4 ]; do sleep 10; done
for spec in "$@"; do set -- $spec; ./render_beat.sh $1 $2 $3; done
