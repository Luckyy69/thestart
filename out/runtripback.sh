#!/bin/bash
# "Tripback" (TripbackShort) final 2K render: chunks (explicit STARTS), concat, mux the mix.
# --concurrency=3 (4 crashed the GPU process before: keep 3).
# Cold-tab fix (see out/fixasleep.sh): the first ~4 frames a fresh Remotion tab renders come out with the wrong lighting,
# so every chunk with a > 0 renders (a-4)..b and the first P=4 frames are dropped when re-encoding (yuvj420p, full range,
# 90k timescale, to match the Remotion-encoded chunk 0 for a stream-copy concat). Chunk 0 renders normally. Re-encodes use -g 600.
# TRIPBACK: THE COUNTRY ROAD at golden hour (THE CLOUD over the sun 236-252 -> back off 492-510). THE HOOK (hook text 0-75 over the car
# WHOOSHING past the lens ON 7, riding with BEAN + PAL) is chunk 0-62; THE BEND (same road out + back round THE ARROW ROCK, SAME ROAD 71,
# SAME SPEED 130) is 63-154; THE RIDE HOME (it flies by 169, WHOOSH!, the cloud covers the sun + headlights ON 235-252) is 155-283; THE
# GUESS-O-METER (the brain in a driving cap: QUICK? 316, NOPE 364, the crank + LONG DRIVE 437-463, the brace, THE ZIP HOME + HOME! 508,
# the clock 552, YOUR GUESS 593) is 284-614; NOTICED THIS? 640, TELL ME 680, THE LOOP (the car pulls out -> frame 0) is 615-738.
# Seams on the hard cuts 63, 155, 284, 615.
cd /home/user/remotion-demo
export REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# CHUNKS: seams on the hard cuts 63, 155, 284, 615
dir=out/chunks_tripback; total=739; P=4; mkdir -p $dir; : > $dir/list.txt
STARTS=(0 63 155 284 615 $total)
for ((i=0; i<${#STARTS[@]}-1; i++)); do
  a=${STARTS[$i]}; b=$((${STARTS[$((i+1))]}-1))
  c=$dir/c_$(printf %05d $a).mp4; echo "file '$(basename $c)'" >> $dir/list.txt
  [ -f $c.ok ] && continue
  if [ $a -eq 0 ]; then
    nice -n 10 npx remotion render src/index.ts TripbackShort $c --frames=$a-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
  else
    t=$dir/pre_$a.mp4
    nice -n 10 npx remotion render src/index.ts TripbackShort $t --frames=$((a-P))-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
    nice -n 10 ffmpeg -loglevel error -y -i $t -vf "select='gte(n,$P)',setpts=N/FRAME_RATE/TB" -c:v libx264 -crf 14 -preset slow -g 600 -pix_fmt yuvj420p -color_range pc -video_track_timescale 90000 $c || { echo FAIL > $dir/status; exit 1; }
    rm -f $t
  fi
  touch $c.ok
done
# the mix must be exactly 1182400 samples (TOTAL 739 / 30 * 48000)
MIX=/home/user/tripback-short/audio/mix.wav
[ "$(ffprobe -v error -select_streams a:0 -count_packets -show_entries stream=duration_ts -of csv=p=0 $MIX)" = "1182400" ] || echo "WARN: mix.wav is not 1182400 samples" >&2
ffmpeg -loglevel error -y -f concat -safe 0 -i $dir/list.txt -c copy $dir/video.mp4 \
 && ffmpeg -loglevel error -y -i $dir/video.mp4 -i $MIX -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart /home/user/tripback-short/trip_home_2k.mp4 \
 && echo DONE > $dir/status || echo FAIL > $dir/status
