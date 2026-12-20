#!/bin/bash
# "Callname" (CallnameShort) final 2K render: chunks (explicit STARTS), concat, mux the mix.
# --concurrency=3 (4 crashed the GPU process before: keep 3).
# Cold-tab fix (see out/fixasleep.sh): the first ~4 frames a fresh Remotion tab renders come out with the wrong lighting,
# so every chunk with a > 0 renders (a-4)..b and the first P=4 frames are dropped when re-encoding (yuvj420p, full range,
# 90k timescale, to match the Remotion-encoded chunk 0 for a stream-copy concat). Chunk 0 renders normally. Re-encodes use -g 600.
# CALLNAME: THE SEASIDE BOARDWALK at golden hour -> dusk. THE HOOK (hook text 0-75 "YOU HEARD / YOUR / NAME" over BEAN's wide-eyed face as
# the gold crowned puff pops into his ear, the reveal of the roaring boardwalk) is chunk 0-89; THE ROARING CROWD (ROARING 107, 100 VOICES 134,
# NOT LISTENING 184: the stroll + the shield) is 90-224; THE CALL (PAL's wave + BEAN! 250, the gold puff weaving over the crowd, THE SNAP 331,
# THE LIGHT TURN 394: the sun touches the sea + the lanterns switch on) is 225-434; THE MEME "THE SORTER" (STILL LISTENING 453, BORING 583,
# the gold puff through the sieve + VIP 657) is 435-690; HAPPENED TO YOU? 701, TELL ME 740, THE LOOP (dusk -> golden 768-790) is 691-796.
# Seams on the hard cuts 90, 225, 435, 691.
cd /home/user/remotion-demo
export REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# CHUNKS: seams on the hard cuts 90, 225, 435, 691
dir=out/chunks_callname; total=797; P=4; mkdir -p $dir; : > $dir/list.txt
STARTS=(0 90 225 435 691 $total)
for ((i=0; i<${#STARTS[@]}-1; i++)); do
  a=${STARTS[$i]}; b=$((${STARTS[$((i+1))]}-1))
  c=$dir/c_$(printf %05d $a).mp4; echo "file '$(basename $c)'" >> $dir/list.txt
  [ -f $c.ok ] && continue
  if [ $a -eq 0 ]; then
    nice -n 10 npx remotion render src/index.ts CallnameShort $c --frames=$a-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
  else
    t=$dir/pre_$a.mp4
    nice -n 10 npx remotion render src/index.ts CallnameShort $t --frames=$((a-P))-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
    nice -n 10 ffmpeg -loglevel error -y -i $t -vf "select='gte(n,$P)',setpts=N/FRAME_RATE/TB" -c:v libx264 -crf 14 -preset slow -g 600 -pix_fmt yuvj420p -color_range pc -video_track_timescale 90000 $c || { echo FAIL > $dir/status; exit 1; }
    rm -f $t
  fi
  touch $c.ok
done
# the mix must be exactly 1275200 samples (TOTAL 797 / 30 * 48000)
MIX=/home/user/callname-short/audio/mix.wav
[ "$(ffprobe -v error -select_streams a:0 -count_packets -show_entries stream=duration_ts -of csv=p=0 $MIX)" = "1275200" ] || echo "WARN: mix.wav is not 1275200 samples" >&2
ffmpeg -loglevel error -y -f concat -safe 0 -i $dir/list.txt -c copy $dir/video.mp4 \
 && ffmpeg -loglevel error -y -i $dir/video.mp4 -i $MIX -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart /home/user/callname-short/your_name_2k.mp4 \
 && echo DONE > $dir/status || echo FAIL > $dir/status
