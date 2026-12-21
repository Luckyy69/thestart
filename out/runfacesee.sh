#!/bin/bash
# "Facesee" (FaceseeShort) final 2K render: chunks (explicit STARTS), concat, mux the mix.
# --concurrency=3 (4 crashed the GPU process before: keep 3).
# Cold-tab fix (see out/fixasleep.sh): the first ~4 frames a fresh Remotion tab renders come out with the wrong lighting,
# so every chunk with a > 0 renders (a-4)..b and the first P=4 frames are dropped when re-encoding (yuvj420p, full range,
# 90k timescale, to match the Remotion-encoded chunk 0 for a stream-copy concat). Chunk 0 renders normally. Re-encodes use -g 600.
# FACESEE: THE HOME KITCHEN at sunrise -> the sun slips behind the house + PAL clicks the lamp on (lamp light 208-226) -> sunrise again for
# THE LOOP (640-662). THE HOOK (hook text 0-75 "YOUR BRAIN / SEES / *FACES*" over the outlet face + its ring, the whip-pan to BEAN's double
# take, OUTLET? 52) is chunk 0-72; THE CAR (SMILING! 90) + THE TOAST (pops 126, lands 137, SHOCKED! 142, the slow look) is 73-203; THE TURN
# (the lamp click 210), THE MEME "FACE DETECTOR" (FACE! 283, 0.17 SEC 326, MOOD: SHOCKED 357, the mustache stamps, GUYS! 544) is 204-568;
# HAPPENED TO YOU? 579, TELL ME 607, THE LOOP (the lamp fades, the sun back, glide back to the outlet close-up 644-662) is 569-668. Seams on
# the hard cuts 73, 204, 569.
cd /home/user/remotion-demo
export REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# CHUNKS: seams on the hard cuts 73, 204, 569
dir=out/chunks_facesee; total=669; P=4; mkdir -p $dir; : > $dir/list.txt
STARTS=(0 73 204 569 $total)
for ((i=0; i<${#STARTS[@]}-1; i++)); do
  a=${STARTS[$i]}; b=$((${STARTS[$((i+1))]}-1))
  c=$dir/c_$(printf %05d $a).mp4; echo "file '$(basename $c)'" >> $dir/list.txt
  [ -f $c.ok ] && continue
  if [ $a -eq 0 ]; then
    nice -n 10 npx remotion render src/index.ts FaceseeShort $c --frames=$a-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
  else
    t=$dir/pre_$a.mp4
    nice -n 10 npx remotion render src/index.ts FaceseeShort $t --frames=$((a-P))-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
    nice -n 10 ffmpeg -loglevel error -y -i $t -vf "select='gte(n,$P)',setpts=N/FRAME_RATE/TB" -c:v libx264 -crf 14 -preset slow -g 600 -pix_fmt yuvj420p -color_range pc -video_track_timescale 90000 $c || { echo FAIL > $dir/status; exit 1; }
    rm -f $t
  fi
  touch $c.ok
done
# the mix must be exactly 1070400 samples (TOTAL 669 / 30 * 48000)
MIX=/home/user/facesee-short/audio/mix.wav
[ "$(ffprobe -v error -select_streams a:0 -count_packets -show_entries stream=duration_ts -of csv=p=0 $MIX)" = "1070400" ] || echo "WARN: mix.wav is not 1070400 samples" >&2
ffmpeg -loglevel error -y -f concat -safe 0 -i $dir/list.txt -c copy $dir/video.mp4 \
 && ffmpeg -loglevel error -y -i $dir/video.mp4 -i $MIX -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart /home/user/facesee-short/faces_2k.mp4 \
 && echo DONE > $dir/status || echo FAIL > $dir/status
