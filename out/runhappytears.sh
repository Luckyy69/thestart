#!/bin/bash
# "Happytears" (HappytearsShort) final 2K render: chunks (explicit STARTS), concat, mux the mix.
# --concurrency=3 (4 crashed the GPU process before: keep 3).
# Cold-tab fix (see out/fixasleep.sh): the first ~4 frames a fresh Remotion tab renders come out with the wrong lighting,
# so every chunk with a > 0 renders (a-4)..b and the first P=4 frames are dropped when re-encoding (yuvj420p, full range,
# 90k timescale, to match the Remotion-encoded chunk 0 for a stream-copy concat). Chunk 0 renders normally. Re-encodes use -g 600.
# HAPPYTEARS: THE ANIMAL-SHELTER YARD at golden hour -> dusk. THE HOOK (hook text 0-75 "WHY AM I / CRYING? I'M / HAPPY" over BEAN's beaming
# teary face + the puppy on his shoulder, the reveal pull-back) is chunk 0-90; THE RUN (the puppy zooms at him, ZOOM! 103, THE CATCH 124) is
# 91-148; THE TEARS (WELL UP 163, HAPPY?! 175, WOBBLE 210, PAL's CLAP-ON + the bulbs + THE SUN DIP 266-292) is 149-319; THE MEME "THE
# FEELINGS BRAKE" (BALANCE 345, TOO BIG! 400, + A LITTLE SAD 442, BRAKES! 580, THE PLIP 592) is 320-600; HAPPENED TO YOU? 611, TELL ME 650,
# THE LOOP (dusk -> golden 680-700) is 601-707. Seams on the hard cuts 91, 149, 320, 601.
cd /home/user/remotion-demo
export REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# CHUNKS: seams on the hard cuts 91, 149, 320, 601
dir=out/chunks_happytears; total=708; P=4; mkdir -p $dir; : > $dir/list.txt
STARTS=(0 91 149 320 601 $total)
for ((i=0; i<${#STARTS[@]}-1; i++)); do
  a=${STARTS[$i]}; b=$((${STARTS[$((i+1))]}-1))
  c=$dir/c_$(printf %05d $a).mp4; echo "file '$(basename $c)'" >> $dir/list.txt
  [ -f $c.ok ] && continue
  if [ $a -eq 0 ]; then
    nice -n 10 npx remotion render src/index.ts HappytearsShort $c --frames=$a-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
  else
    t=$dir/pre_$a.mp4
    nice -n 10 npx remotion render src/index.ts HappytearsShort $t --frames=$((a-P))-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
    nice -n 10 ffmpeg -loglevel error -y -i $t -vf "select='gte(n,$P)',setpts=N/FRAME_RATE/TB" -c:v libx264 -crf 14 -preset slow -g 600 -pix_fmt yuvj420p -color_range pc -video_track_timescale 90000 $c || { echo FAIL > $dir/status; exit 1; }
    rm -f $t
  fi
  touch $c.ok
done
# the mix must be exactly 1132800 samples (TOTAL 708 / 30 * 48000)
MIX=/home/user/happytears-short/audio/mix.wav
[ "$(ffprobe -v error -select_streams a:0 -count_packets -show_entries stream=duration_ts -of csv=p=0 $MIX)" = "1132800" ] || echo "WARN: mix.wav is not 1132800 samples" >&2
ffmpeg -loglevel error -y -f concat -safe 0 -i $dir/list.txt -c copy $dir/video.mp4 \
 && ffmpeg -loglevel error -y -i $dir/video.mp4 -i $MIX -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart /home/user/happytears-short/happy_tears_2k.mp4 \
 && echo DONE > $dir/status || echo FAIL > $dir/status
