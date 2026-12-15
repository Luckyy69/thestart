#!/bin/bash
# "Ears" (EarsShort) final 2K render: chunks (explicit STARTS), concat, mux the mix.
# --concurrency=3 (4 crashed the GPU process before: keep 3).
# Cold-tab fix (see out/fixasleep.sh): the first ~4 frames a fresh Remotion tab renders come out with the wrong lighting,
# so every chunk with a > 0 renders (a-4)..b and the first P=4 frames are dropped when re-encoding (yuvj420p, full range,
# 90k timescale, to match the Remotion-encoded chunk 0 for a stream-copy concat). Chunk 0 renders normally. Re-encodes use -g 600.
# EARS: THE BATHROOM at golden hour (0-215: hook text 0-75, the mirror startle at frame 0, THE LONGER TAPE, the photo row, "Seriously.", the
# birthday cake + candles, the push toward his ear under THE TICK WIPE 206-225 with the hard cut 216 under full cover) is chunk 0-215; THE
# CLINIC (THE LAMP CLICKS ON 226 inside the chunk: one encode, no seam in the light change; the queue + tally 312; the loupe "0.2 mm") is
# 216-387; THE PORCH (THE YEARS FLY BY 398-424, "+1 cm", THE MEME "the grandpa ear flap" 505-570, GRAVITY + the apple, FOLLOW, the poof,
# THE TICK WIPE 694-713 with the cut 704 under full cover) is 388-703; THE BATHROOM tail (= THE LOOP) is 704-728. Seams on the cuts 216,
# 388, 704 (216 + 704 are under THE TICK WIPE's full cover: if a chunk misbehaves there, drop that start from STARTS).
cd /home/user/remotion-demo
export REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# CHUNKS: seams on the cuts 216, 388, 704
dir=out/chunks_ears; total=729; P=4; mkdir -p $dir; : > $dir/list.txt
STARTS=(0 216 388 704 $total)
for ((i=0; i<${#STARTS[@]}-1; i++)); do
  a=${STARTS[$i]}; b=$((${STARTS[$((i+1))]}-1))
  c=$dir/c_$(printf %05d $a).mp4; echo "file '$(basename $c)'" >> $dir/list.txt
  [ -f $c.ok ] && continue
  if [ $a -eq 0 ]; then
    nice -n 10 npx remotion render src/index.ts EarsShort $c --frames=$a-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
  else
    t=$dir/pre_$a.mp4
    nice -n 10 npx remotion render src/index.ts EarsShort $t --frames=$((a-P))-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
    nice -n 10 ffmpeg -loglevel error -y -i $t -vf "select='gte(n,$P)',setpts=N/FRAME_RATE/TB" -c:v libx264 -crf 14 -preset slow -g 600 -pix_fmt yuvj420p -color_range pc -video_track_timescale 90000 $c || { echo FAIL > $dir/status; exit 1; }
    rm -f $t
  fi
  touch $c.ok
done
# the mix must be exactly 1166400 samples (TOTAL 729 / 30 * 48000)
MIX=/home/user/ears-short/audio/mix.wav
[ "$(ffprobe -v error -select_streams a:0 -count_packets -show_entries stream=duration_ts -of csv=p=0 $MIX)" = "1166400" ] || echo "WARN: mix.wav is not 1166400 samples" >&2
ffmpeg -loglevel error -y -f concat -safe 0 -i $dir/list.txt -c copy $dir/video.mp4 \
 && ffmpeg -loglevel error -y -i $dir/video.mp4 -i $MIX -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart /home/user/ears-short/ears_growing_2k.mp4 \
 && echo DONE > $dir/status || echo FAIL > $dir/status
