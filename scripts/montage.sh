#!/usr/bin/env bash
set -euo pipefail
clips="${1:?Indica el directorio con los clips originales}"
temp_dir=$(mktemp -d)
trap 'rm -rf "$temp_dir"' EXIT
for profile in desktop mobile; do
  width=1280
  height=720
  coast=33078031
  output=media/hero.mp4
  if [[ "$profile" == mobile ]]; then
    width=540
    height=960
    coast=29002776
    output=media/hero-mobile.mp4
  fi
  : > "$temp_dir/list.txt"
  index=0
  for clip in "$coast" 29743154 33092998 5821363 35751886 "$coast"; do
    duration=4
    ffmpeg -y -loglevel error -threads 2 -filter_threads 2 \
      -i "$clips/$clip.mp4" -t "$duration" -an \
      -vf "fps=24,scale=$width:$height:force_original_aspect_ratio=increase,crop=$width:$height,setsar=1,eq=saturation=0.91:contrast=1.03" \
      -c:v libx264 -threads 2 -preset fast -crf 26 -pix_fmt yuv420p "$temp_dir/scene-$index.mp4"
    printf "file 'scene-%s.mp4'\n" "$index" >> "$temp_dir/list.txt"
    index=$((index+1))
  done
  ffmpeg -y -loglevel error -f concat -safe 0 -i "$temp_dir/list.txt" -c copy -movflags +faststart "$output"
done
