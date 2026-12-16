#!/bin/bash
# "Brainwash" (BrainwashShort) final 2K render: chunks (explicit STARTS), concat, mux the mix.
# --concurrency=3 (4 crashed the GPU process before: keep 3).
# Cold-tab fix (see out/fixasleep.sh): the first ~4 frames a fresh Remotion tab renders come out with the wrong lighting,
# so every chunk with a > 0 renders (a-4)..b and the first P=4 frames are dropped when re-encoding (yuvj420p, full range,
# 90k timescale, to match the Remotion-encoded chunk 0 for a stream-copy concat). Chunk 0 renders normally. Re-encodes use -g 600.
# BRAINWASH: THE BEDROOM at dusk (0-114: hook text 0-75, the head door + Brainy at frame 0, the splash 39, "Seriously" 68, the push into
# the door under THE BUBBLE WIPE 100-121 with the cut 115 under full cover) + THE BATH (115-290: the wash, the junk, THE LAMP BUTTON 244 with
# its look ramp 240-252 inside the chunk) are chunk 0-290 (115 is under the wipe's full cover: no seam there); THE CELLS (the mouse card,
# the gaps +60 %, the duck-float ride) is 291-514; THE BEDROOM at night (the jolt, the trash bags, "PILES UP", THE FOG WIPE 590-606 with the
# cut 598 under full cover) + THE NEXT MORNING (THE MEME "the foggy stare" 598-690, the rinse 685, FOLLOW 714, the poof 760-768, THE LOOP
# 770-800 morning -> dusk) is 515-806. Seams on the hard cuts 291, 515. (If a chunk misbehaves, 115 / 598 can be added: both sit under a
# wipe's full cover.)
cd /home/user/remotion-demo
export REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# CHUNKS: seams on the hard cuts 291, 515
dir=out/chunks_brainwash; total=807; P=4; mkdir -p $dir; : > $dir/list.txt
STARTS=(0 291 515 $total)
for ((i=0; i<${#STARTS[@]}-1; i++)); do
  a=${STARTS[$i]}; b=$((${STARTS[$((i+1))]}-1))
  c=$dir/c_$(printf %05d $a).mp4; echo "file '$(basename $c)'" >> $dir/list.txt
  [ -f $c.ok ] && continue
  if [ $a -eq 0 ]; then
    nice -n 10 npx remotion render src/index.ts BrainwashShort $c --frames=$a-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
  else
    t=$dir/pre_$a.mp4
    nice -n 10 npx remotion render src/index.ts BrainwashShort $t --frames=$((a-P))-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
    nice -n 10 ffmpeg -loglevel error -y -i $t -vf "select='gte(n,$P)',setpts=N/FRAME_RATE/TB" -c:v libx264 -crf 14 -preset slow -g 600 -pix_fmt yuvj420p -color_range pc -video_track_timescale 90000 $c || { echo FAIL > $dir/status; exit 1; }
    rm -f $t
  fi
  touch $c.ok
done
# the mix must be exactly 1291200 samples (TOTAL 807 / 30 * 48000)
MIX=/home/user/brainwash-short/audio/mix.wav
[ "$(ffprobe -v error -select_streams a:0 -count_packets -show_entries stream=duration_ts -of csv=p=0 $MIX)" = "1291200" ] || echo "WARN: mix.wav is not 1291200 samples" >&2
ffmpeg -loglevel error -y -f concat -safe 0 -i $dir/list.txt -c copy $dir/video.mp4 \
 && ffmpeg -loglevel error -y -i $dir/video.mp4 -i $MIX -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart /home/user/brainwash-short/brain_wash_2k.mp4 \
 && echo DONE > $dir/status || echo FAIL > $dir/status
