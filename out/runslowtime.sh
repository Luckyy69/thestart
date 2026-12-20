#!/bin/bash
# "Slowtime" (SlowtimeShort) final 2K render: chunks (explicit STARTS), concat, mux the mix.
# --concurrency=3 (4 crashed the GPU process before: keep 3).
# Cold-tab fix (see out/fixasleep.sh): the first ~4 frames a fresh Remotion tab renders come out with the wrong lighting,
# so every chunk with a > 0 renders (a-4)..b and the first P=4 frames are dropped when re-encoding (yuvj420p, full range,
# 90k timescale, to match the Remotion-encoded chunk 0 for a stream-copy concat). Chunk 0 renders normally. Re-encodes use -g 600.
# SLOWTIME: THE SUNNY CITY PARK, golden -> cool shade (the cloud) -> golden. THE HOOK (hook text 0-75 "TIME DIDN'T / REALLY / *SLOW*" over
# BEAN's slow-mo stare as the ball crawls past his cheek, THE SNAP back to speed 44, the reveal + SCARY! 69) is chunk 0-101; THE TOSS (INCOMING!
# 116, SLOW MO 195, THE DUCK 229, THE BONK 241) is 102-258; NOW THE WEIRD PART (the cloud covers the sun 259-274), THE MEME "THE DROP TEST"
# (100 FT 340, 7? 3? 9? 392, NOBODY! 508, the brain + camera + photo stack, EXTRA MEMORIES 592, FEELS LONGER 639 + MIND BLOWN) is 259-667;
# HAPPENED TO YOU? 678, TELL ME 701, THE LOOP (the cloud drifts off, shade -> golden 728-750, glide back to the hook framing) is 668-761.
# Seams on the hard cuts 102, 259, 668.
cd /home/user/remotion-demo
export REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# CHUNKS: seams on the hard cuts 102, 259, 668
dir=out/chunks_slowtime; total=762; P=4; mkdir -p $dir; : > $dir/list.txt
STARTS=(0 102 259 668 $total)
for ((i=0; i<${#STARTS[@]}-1; i++)); do
  a=${STARTS[$i]}; b=$((${STARTS[$((i+1))]}-1))
  c=$dir/c_$(printf %05d $a).mp4; echo "file '$(basename $c)'" >> $dir/list.txt
  [ -f $c.ok ] && continue
  if [ $a -eq 0 ]; then
    nice -n 10 npx remotion render src/index.ts SlowtimeShort $c --frames=$a-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
  else
    t=$dir/pre_$a.mp4
    nice -n 10 npx remotion render src/index.ts SlowtimeShort $t --frames=$((a-P))-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
    nice -n 10 ffmpeg -loglevel error -y -i $t -vf "select='gte(n,$P)',setpts=N/FRAME_RATE/TB" -c:v libx264 -crf 14 -preset slow -g 600 -pix_fmt yuvj420p -color_range pc -video_track_timescale 90000 $c || { echo FAIL > $dir/status; exit 1; }
    rm -f $t
  fi
  touch $c.ok
done
# the mix must be exactly 1219200 samples (TOTAL 762 / 30 * 48000)
MIX=/home/user/slowtime-short/audio/mix.wav
[ "$(ffprobe -v error -select_streams a:0 -count_packets -show_entries stream=duration_ts -of csv=p=0 $MIX)" = "1219200" ] || echo "WARN: mix.wav is not 1219200 samples" >&2
ffmpeg -loglevel error -y -f concat -safe 0 -i $dir/list.txt -c copy $dir/video.mp4 \
 && ffmpeg -loglevel error -y -i $dir/video.mp4 -i $MIX -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart /home/user/slowtime-short/slow_time_2k.mp4 \
 && echo DONE > $dir/status || echo FAIL > $dir/status
