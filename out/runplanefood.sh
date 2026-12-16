#!/bin/bash
# "Planefood" (PlanefoodShort) final 2K render: chunks (explicit STARTS), concat, mux the mix.
# --concurrency=3 (4 crashed the GPU process before: keep 3).
# Cold-tab fix (see out/fixasleep.sh): the first ~4 frames a fresh Remotion tab renders come out with the wrong lighting,
# so every chunk with a > 0 renders (a-4)..b and the first P=4 frames are dropped when re-encoding (yuvj420p, full range,
# 90k timescale, to match the Remotion-encoded chunk 0 for a stream-copy concat). Chunk 0 renders normally. Re-encodes use -g 600.
# PLANEFOOD: THE CABIN at golden hour (0-102: hook text 0-75, the meh bite at frame 0, "YOU" 52, the push into the meal under THE CLOUD
# WIPE 92-112 with the cut 102 under full cover) + THE FLAVOUR CLUB (102-232: SALTY + SWEET, the meter, "-30%") are chunk 0-231 (102 is under
# the wipe's full cover: no seam there); THE CABIN again (DRY AIR / LOW PRESSURE, numb, THE TURN 376: the shade + the bank, the look ramp
# 370-384, the engine glow + the rings) is 232-445; THE FLAVOUR CLUB under the noise (sweet weaker, SAVORY STRONGER) is 446-583; THE CABIN at
# sunset (THE MEME "the tomato juice toast" 584-672, EARS -> FOOD, FOLLOW 731, the poofs 786-796, THE LOOP 792-824 shade -> golden) is
# 584-823. Seams on the hard cuts 232, 446, 584. (If a chunk misbehaves, 102 can be added: it sits under the wipe's full cover.)
cd /home/user/remotion-demo
export REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# CHUNKS: seams on the hard cuts 232, 446, 584
dir=out/chunks_planefood; total=824; P=4; mkdir -p $dir; : > $dir/list.txt
STARTS=(0 232 446 584 $total)
for ((i=0; i<${#STARTS[@]}-1; i++)); do
  a=${STARTS[$i]}; b=$((${STARTS[$((i+1))]}-1))
  c=$dir/c_$(printf %05d $a).mp4; echo "file '$(basename $c)'" >> $dir/list.txt
  [ -f $c.ok ] && continue
  if [ $a -eq 0 ]; then
    nice -n 10 npx remotion render src/index.ts PlanefoodShort $c --frames=$a-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
  else
    t=$dir/pre_$a.mp4
    nice -n 10 npx remotion render src/index.ts PlanefoodShort $t --frames=$((a-P))-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
    nice -n 10 ffmpeg -loglevel error -y -i $t -vf "select='gte(n,$P)',setpts=N/FRAME_RATE/TB" -c:v libx264 -crf 14 -preset slow -g 600 -pix_fmt yuvj420p -color_range pc -video_track_timescale 90000 $c || { echo FAIL > $dir/status; exit 1; }
    rm -f $t
  fi
  touch $c.ok
done
# the mix must be exactly 1318400 samples (TOTAL 824 / 30 * 48000)
MIX=/home/user/planefood-short/audio/mix.wav
[ "$(ffprobe -v error -select_streams a:0 -count_packets -show_entries stream=duration_ts -of csv=p=0 $MIX)" = "1318400" ] || echo "WARN: mix.wav is not 1318400 samples" >&2
ffmpeg -loglevel error -y -f concat -safe 0 -i $dir/list.txt -c copy $dir/video.mp4 \
 && ffmpeg -loglevel error -y -i $dir/video.mp4 -i $MIX -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart /home/user/planefood-short/plane_food_2k.mp4 \
 && echo DONE > $dir/status || echo FAIL > $dir/status
