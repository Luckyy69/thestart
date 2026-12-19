#!/bin/bash
# "Fearsmell" (FearsmellShort) final 2K render: chunks (explicit STARTS), concat, mux the mix.
# --concurrency=3 (4 crashed the GPU process before: keep 3).
# Cold-tab fix (see out/fixasleep.sh): the first ~4 frames a fresh Remotion tab renders come out with the wrong lighting,
# so every chunk with a > 0 renders (a-4)..b and the first P=4 frames are dropped when re-encoding (yuvj420p, full range,
# 90k timescale, to match the Remotion-encoded chunk 0 for a stream-copy concat). Chunk 0 renders normally. Re-encodes use -g 600.
# FEARSMELL: THE LAB. Hook (0-82: "YOU CAN SMELL FEAR" over BEAN's scared sniff at the FEAR jar, LITERALLY 46) is chunk 0-82; THE MINI
# CINEMA (pads hop to the tray 114-128, the ghost's BOO 157) + THE STRANGERS' SNIFF (212-244) + THE BIG RED BUTTON on "Now" 283 (golden ->
# SPOOKY MODE 285-301, the blinds halfway down) is 83-331; THE SCARED FACE (398) + the twin card (407) + THE EYE POP "wide" 469 + the
# shrug "no idea why" 510 is 332-551; THE NOSE DOMINO (558 / 566 / 576, the collar 600-612) is 552-631; FOLLOW 644, the poof 703-713,
# THE LOOP (spooky -> golden 704-724, BEAN back to the frame-0 sniff) is 632-735.
# Seams on the hard cuts 83, 332, 552, 632.
cd /home/user/remotion-demo
export REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# CHUNKS: seams on the hard cuts 83, 332, 552, 632
dir=out/chunks_fearsmell; total=736; P=4; mkdir -p $dir; : > $dir/list.txt
STARTS=(0 83 332 552 632 $total)
for ((i=0; i<${#STARTS[@]}-1; i++)); do
  a=${STARTS[$i]}; b=$((${STARTS[$((i+1))]}-1))
  c=$dir/c_$(printf %05d $a).mp4; echo "file '$(basename $c)'" >> $dir/list.txt
  [ -f $c.ok ] && continue
  if [ $a -eq 0 ]; then
    nice -n 10 npx remotion render src/index.ts FearsmellShort $c --frames=$a-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
  else
    t=$dir/pre_$a.mp4
    nice -n 10 npx remotion render src/index.ts FearsmellShort $t --frames=$((a-P))-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
    nice -n 10 ffmpeg -loglevel error -y -i $t -vf "select='gte(n,$P)',setpts=N/FRAME_RATE/TB" -c:v libx264 -crf 14 -preset slow -g 600 -pix_fmt yuvj420p -color_range pc -video_track_timescale 90000 $c || { echo FAIL > $dir/status; exit 1; }
    rm -f $t
  fi
  touch $c.ok
done
# the mix must be exactly 1177600 samples (TOTAL 736 / 30 * 48000)
MIX=/home/user/fearsmell-short/audio/mix.wav
[ "$(ffprobe -v error -select_streams a:0 -count_packets -show_entries stream=duration_ts -of csv=p=0 $MIX)" = "1177600" ] || echo "WARN: mix.wav is not 1177600 samples" >&2
ffmpeg -loglevel error -y -f concat -safe 0 -i $dir/list.txt -c copy $dir/video.mp4 \
 && ffmpeg -loglevel error -y -i $dir/video.mp4 -i $MIX -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart /home/user/fearsmell-short/fear_smell_2k.mp4 \
 && echo DONE > $dir/status || echo FAIL > $dir/status
