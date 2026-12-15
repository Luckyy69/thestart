#!/bin/bash
# "Brainfuel" (BrainfuelShort) final 2K render: chunks (explicit STARTS), concat, mux the mix.
# --concurrency=3 (4 crashed the GPU process before: keep 3).
# Cold-tab fix (see out/fixasleep.sh): the first ~4 frames a fresh Remotion tab renders come out with the wrong lighting,
# so every chunk with a > 0 renders (a-4)..b and the first P=4 frames are dropped when re-encoding (yuvj420p, full range,
# 90k timescale, to match the Remotion-encoded chunk 0 for a stream-copy concat). Chunk 0 renders normally. Re-encodes use -g 600.
# BRAINFUEL: THE LIVING ROOM at golden hour (0-341: hook text 0-75, the bite at frame 0, the body gauge, THE ENERGY PIE + the slice grabs,
# the calendar flips, the price tag, THE TURN 304-320 (the sun sinks, the lamp clicks ON 314 inside the chunk: one encode, no seam in the
# light change), the push into his head under THE BRAINY WIPE 330-351 with the hard cut 342 under full cover) is chunk 0-341; THE CONTROL
# ROOM (the THINK dial to MAX 383, the meter 20 -> 21, the shrug, the yawn, the ON sign 494) is 342-543; THE LIVING ROOM in lamp light
# (the scroll, THE MEME "the scroll freeze" 597-692, FOLLOW 692, the poof 745-753, the next-morning time-lapse 752-772 = THE LOOP) is
# 544-786. Seams on the cuts 342, 544. (342 is under THE BRAINY WIPE's full cover: if chunk 0-341 misbehaves, drop 342 from STARTS.)
cd /home/user/remotion-demo
export REMOTION_TMP=/home/user/remotion-tmp TMPDIR=/home/user/remotion-tmp
B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
# CHUNKS: seams on the cuts 342, 544
dir=out/chunks_brainfuel; total=787; P=4; mkdir -p $dir; : > $dir/list.txt
STARTS=(0 342 544 $total)
for ((i=0; i<${#STARTS[@]}-1; i++)); do
  a=${STARTS[$i]}; b=$((${STARTS[$((i+1))]}-1))
  c=$dir/c_$(printf %05d $a).mp4; echo "file '$(basename $c)'" >> $dir/list.txt
  [ -f $c.ok ] && continue
  if [ $a -eq 0 ]; then
    nice -n 10 npx remotion render src/index.ts BrainfuelShort $c --frames=$a-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
  else
    t=$dir/pre_$a.mp4
    nice -n 10 npx remotion render src/index.ts BrainfuelShort $t --frames=$((a-P))-$b --scale=1.3333333333333333 --concurrency=3 --gl=swangle --browser-executable=$B --codec h264 --crf 16 --timeout=300000 --log=verbose > $dir/log_$a.txt 2>&1 || { echo FAIL > $dir/status; exit 1; }
    nice -n 10 ffmpeg -loglevel error -y -i $t -vf "select='gte(n,$P)',setpts=N/FRAME_RATE/TB" -c:v libx264 -crf 14 -preset slow -g 600 -pix_fmt yuvj420p -color_range pc -video_track_timescale 90000 $c || { echo FAIL > $dir/status; exit 1; }
    rm -f $t
  fi
  touch $c.ok
done
# the mix must be exactly 1259200 samples (TOTAL 787 / 30 * 48000)
MIX=/home/user/brainfuel-short/audio/mix.wav
[ "$(ffprobe -v error -select_streams a:0 -count_packets -show_entries stream=duration_ts -of csv=p=0 $MIX)" = "1259200" ] || echo "WARN: mix.wav is not 1259200 samples" >&2
ffmpeg -loglevel error -y -f concat -safe 0 -i $dir/list.txt -c copy $dir/video.mp4 \
 && ffmpeg -loglevel error -y -i $dir/video.mp4 -i $MIX -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart /home/user/brainfuel-short/brain_energy_2k.mp4 \
 && echo DONE > $dir/status || echo FAIL > $dir/status
