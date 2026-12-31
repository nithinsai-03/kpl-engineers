#!/bin/sh
set -eu
# Pass the living room, wardrobe and entrance in that order. Keep the source files untouched.
mkdir -p site/film
for shot in living bedroom entrance; do
  ffmpeg -loglevel error -y -i "$1" -map 0:v:0 -an -pix_fmt yuv420p -c:v libx264 -preset fast -crf 18 -g 6 -keyint_min 6 -bf 0 -movflags +faststart site/film/$shot.mp4
  ffmpeg -loglevel error -y -i "$1" -vf "select='eq(n,0)+eq(n,24)+eq(n,60)+eq(n,96)+eq(n,120)',scale=1440:810" -fps_mode vfr -q:v 2 site/film/$shot-%d.jpg
  ffmpeg -loglevel error -y -i "$1" -vf scale=1280:720 -an -c:v libvpx-vp9 -deadline good -row-mt 1 -cpu-used 4 -g 6 -crf 26 -b:v 0 site/film/$shot.webm
  shift
done
du -h site/film/*
