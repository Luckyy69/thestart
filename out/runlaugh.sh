#!/bin/bash
# "Laugh" (LaughShort) final 2K render: chunks (explicit STARTS), concat, mux the mix.
# --concurrency=3 (4 crashed the GPU process before: keep 3).
# Cold-tab fix (see out/fixasleep.sh): the first ~4 frames a fresh Remotion tab renders come out with the wrong lighting,
# so every chunk with a > 0 renders (a-4)..b and the first P=4 frames are dropped when re-encoding (yuvj420p, full range,
# 90k timescale, to match the Remotion-encoded chunk 0 for a stream-copy concat). Chunk 0 renders normally. Re-encodes use -g 600.
# LAUGH: THE PARK at golden hour (0-299: hook text 0-75 over BEAN alone on the bench with his phone + the friends laughing behind him,
# the x30 stamp 69 + the HA pile, THE CLOUD over the sun on "Now" 191 (golden -> shade 178-196), "JOKES?" 266) is chunk 0-299; THE SPIES
# behind the bush + THE JOKE COUNTER (1 IN 5 at 422) is 300-501; THE MEME "the nothing joke" (SEE YOU LATER! 550, the burst 566, NOT FUNNY
# 576, BEAN late 580) + "I like you" 672 (the cloud slides off, shade -> golden 664-682, the hearts) is 502-707; FOLLOW 717, the poof
# 773-783, THE LOOP 778-805 (BEAN back to the phone deadpan) is 708-804.
# Seams on the hard cuts 300, 502, 708.
cd /home/user/remotion-demo
export REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# CHUNKS: seams on the hard cuts 300, 502, 708
dir=out/chunks_laugh; total=805; P=4; mkdir -p $dir; : > $dir/list.txt
STARTS=(0 300 502 708 $total)
for ((i=0; i<${#STARTS[@]}-1; i++)); do
  a=${STARTS[$i]}; b=$((${STARTS[$((i+1))]}-1))
  c=$dir/c_$(printf %05d $a).mp4; echo "file '$(basename $c)'" >> $dir/list.txt
  [ -f $c.ok ] && continue
  if [ $a -eq 0 ]; then
    nice -n 10 npx remotion render src/index.ts LaughShort $c --frames=$a-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
  else
    t=$dir/pre_$a.mp4
    nice -n 10 npx remotion render src/index.ts LaughShort $t --frames=$((a-P))-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
    nice -n 10 ffmpeg -loglevel error -y -i $t -vf "select='gte(n,$P)',setpts=N/FRAME_RATE/TB" -c:v libx264 -crf 14 -preset slow -g 600 -pix_fmt yuvj420p -color_range pc -video_track_timescale 90000 $c || { echo FAIL > $dir/status; exit 1; }
    rm -f $t
  fi
  touch $c.ok
done
# the mix must be exactly 1288000 samples (TOTAL 805 / 30 * 48000)
MIX=/home/user/laugh-short/audio/mix.wav
[ "$(ffprobe -v error -select_streams a:0 -count_packets -show_entries stream=duration_ts -of csv=p=0 $MIX)" = "1288000" ] || echo "WARN: mix.wav is not 1288000 samples" >&2
ffmpeg -loglevel error -y -f concat -safe 0 -i $dir/list.txt -c copy $dir/video.mp4 \
 && ffmpeg -loglevel error -y -i $dir/video.mp4 -i $MIX -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart /home/user/laugh-short/laugh_alone_2k.mp4 \
 && echo DONE > $dir/status || echo FAIL > $dir/status
