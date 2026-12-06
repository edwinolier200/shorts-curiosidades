#!/usr/bin/env bash
# Instagram version of a finished episode: same video, the end card and watermark say the Instagram handle.
#   bash tools/instagram.sh episodes/<slug> [handle]   → episodes/<slug>/publicar/video_instagram.mp4
set -e
E=${1%/}; H=${2:-@saludcondontito}
node engine/render.mjs --film "$E" --format 9x16 --video-only --fps 30 --workers 3 --handle "$H"
node engine/sfx.mjs "$E"
node engine/mix.mjs "$E" --vo-db 4 --music-db -3
cp "out/$E/final.mp4" "$E/publicar/video_instagram.mp4"
echo "ok $E/publicar/video_instagram.mp4"
