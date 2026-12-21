#!/bin/bash
# "Rainsmell" (RainsmellShort) final 2K render: chunks (explicit STARTS), concat, mux the mix.
# --concurrency=3 (4 crashed the GPU process before: keep 3).
# Cold-tab fix (see out/fixasleep.sh): the first ~4 frames a fresh Remotion tab renders come out with the wrong lighting,
# so every chunk with a > 0 renders (a-4)..b and the first P=4 frames are dropped when re-encoding (yuvj420p, full range,
# 90k timescale, to match the Remotion-encoded chunk 0 for a stream-copy concat). Chunk 0 renders normally. Re-encodes use -g 600.
# RAINSMELL: THE HILLSIDE VEGETABLE GARDEN at golden hour, a storm bank rolling in -> it swallows the sun + rain (270-292) -> it parts
# (golden again 768-792). THE HOOK (hook text 0-75 "YOU CAN / SMELL / *RAIN*" over BEAN's blissful sniff, PAL pops in 61-67) is chunk 0-99;
# THE STORM (STORM! 111, THE BIG SNIFF + SNIFF 168, I KNOW! 205, PAL's deadpan sniff) is 100-269; THE TURN (the clouds swallow the sun, the
# first drops, NOT THE RAIN 346), THE MEME "DOWN IN THE DIRT" (BACTERIA! 408, THE GIANT DROP SPLASH! 473, BUBBLES! 554, the nose vs shark
# dials, BETTER THAN A SHARK 634) is 270-694; HAPPENED TO YOU? 706, TELL ME 737, THE LOOP (the rain eases, the clouds part, glide back to
# the hook framing 768-792) is 695-803. Seams on the hard cuts 100, 270, 695.
cd /home/user/remotion-demo
export REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# CHUNKS: seams on the hard cuts 100, 270, 695
dir=out/chunks_rainsmell; total=804; P=4; mkdir -p $dir; : > $dir/list.txt
STARTS=(0 100 270 695 $total)
for ((i=0; i<${#STARTS[@]}-1; i++)); do
  a=${STARTS[$i]}; b=$((${STARTS[$((i+1))]}-1))
  c=$dir/c_$(printf %05d $a).mp4; echo "file '$(basename $c)'" >> $dir/list.txt
  [ -f $c.ok ] && continue
  if [ $a -eq 0 ]; then
    nice -n 10 npx remotion render src/index.ts RainsmellShort $c --frames=$a-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
  else
    t=$dir/pre_$a.mp4
    nice -n 10 npx remotion render src/index.ts RainsmellShort $t --frames=$((a-P))-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
    nice -n 10 ffmpeg -loglevel error -y -i $t -vf "select='gte(n,$P)',setpts=N/FRAME_RATE/TB" -c:v libx264 -crf 14 -preset slow -g 600 -pix_fmt yuvj420p -color_range pc -video_track_timescale 90000 $c || { echo FAIL > $dir/status; exit 1; }
    rm -f $t
  fi
  touch $c.ok
done
# the mix must be exactly 1286400 samples (TOTAL 804 / 30 * 48000)
MIX=/home/user/rainsmell-short/audio/mix.wav
[ "$(ffprobe -v error -select_streams a:0 -count_packets -show_entries stream=duration_ts -of csv=p=0 $MIX)" = "1286400" ] || echo "WARN: mix.wav is not 1286400 samples" >&2
ffmpeg -loglevel error -y -f concat -safe 0 -i $dir/list.txt -c copy $dir/video.mp4 \
 && ffmpeg -loglevel error -y -i $dir/video.mp4 -i $MIX -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart /home/user/rainsmell-short/rain_smell_2k.mp4 \
 && echo DONE > $dir/status || echo FAIL > $dir/status
