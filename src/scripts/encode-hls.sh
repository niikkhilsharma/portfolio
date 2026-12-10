#!/usr/bin/env bash
# Encode a single 360p HLS VOD pack (3 s segments) into public/hls/<pack-name>/.
#
# Usage:
#   ./src/scripts/encode-hls.sh <source-video> <pack-name>
#
# Examples (from repo root):
#   ./src/scripts/encode-hls.sh "public/assets/videos/assets-website.mov" metagame-video
#   ./src/scripts/encode-hls.sh "public/assets/videos/Video Project.mp4" chat-docs-library-video
#
# Requires: ffmpeg, ffprobe

set -euo pipefail

if [[ $# -ne 2 ]]; then
  echo "Usage: $0 <source-video> <pack-name>" >&2
  exit 1
fi

SOURCE=$1
PACK=$2

if [[ ! -f "$SOURCE" ]]; then
  echo "Source not found: $SOURCE" >&2
  exit 1
fi

if [[ ! "$PACK" =~ ^[a-z0-9][a-z0-9-]*$ ]]; then
  echo "Invalid pack name: $PACK" >&2
  exit 1
fi

SCRIPT_DIR=$(cd "$(dirname "$0")" && pwd)
ROOT=$(cd "$SCRIPT_DIR/../.." && pwd)
OUT_DIR="$ROOT/public/hls/$PACK"
VARIANT_DIR="$OUT_DIR/360p"

mkdir -p "$VARIANT_DIR"
rm -f "$VARIANT_DIR"/segment_*.ts

FPS=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$SOURCE")
# r_frame_rate is num/den
FPS_NUM=${FPS%/*}
FPS_DEN=${FPS#*/}
if [[ -z "$FPS_DEN" || "$FPS_DEN" == "$FPS" ]]; then
  FPS_DEN=1
fi
FPS_INT=$(python3 - <<PY
num, den = int("$FPS_NUM"), int("$FPS_DEN")
print(max(1, round(num / den)))
PY
)

# Match prior 360p encodes: metagame @ 250k/64k @ 60 fps; chat-docs @ 400k/64k @ source fps.
if [[ "$PACK" == "metagame-video" ]]; then
  VIDEO_BITRATE=250k
  AUDIO_BITRATE=64k
  FPS_INT=60
else
  VIDEO_BITRATE=400k
  AUDIO_BITRATE=64k
fi

GOP=$((FPS_INT * 3))

echo "Encoding $PACK (360p, ${VIDEO_BITRATE} video, ${AUDIO_BITRATE} audio, ${FPS_INT} fps, 3 s segments)"

ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" \
  -vf "scale=-2:360" -r "$FPS_INT" \
  -force_key_frames "expr:gte(t,n_forced*3)" \
  -c:v libx264 -profile:v main -pix_fmt yuv420p \
  -b:v "$VIDEO_BITRATE" -c:a aac -b:a "$AUDIO_BITRATE" -ar 48000 \
  -g "$GOP" -keyint_min "$GOP" -sc_threshold 0 \
  -hls_time 3 -hls_playlist_type vod \
  -hls_segment_filename "$VARIANT_DIR/segment_%03d.ts" \
  "$VARIANT_DIR/playlist.m3u8"

FIRST_SEG=$(ls "$VARIANT_DIR"/segment_*.ts | head -1)
read -r WIDTH HEIGHT < <(
  ffprobe -v error -select_streams v:0 \
    -show_entries stream=width,height -of csv=p=0:s=x "$FIRST_SEG"
)

TOTAL_BYTES=0
TOTAL_DURATION=0
while IFS= read -r line; do
  if [[ "$line" =~ ^#EXTINF:([0-9.]+), ]]; then
    TOTAL_DURATION=$(python3 - <<PY
print(float("$TOTAL_DURATION") + float("${BASH_REMATCH[1]}"))
PY
)
  elif [[ "$line" != \#* && -n "${line// }" ]]; then
    SEG_PATH="$VARIANT_DIR/$line"
    TOTAL_BYTES=$((TOTAL_BYTES + $(stat -f%z "$SEG_PATH" 2>/dev/null || stat -c%s "$SEG_PATH")))
  fi
done < "$VARIANT_DIR/playlist.m3u8"

BANDWIDTH=$(python3 - <<PY
bytes, dur = $TOTAL_BYTES, float("$TOTAL_DURATION")
print(int(bytes * 8 / dur) if dur else 0)
PY
)

cat > "$OUT_DIR/master.m3u8" <<EOF
#EXTM3U
#EXT-X-VERSION:3

#EXT-X-STREAM-INF:BANDWIDTH=${BANDWIDTH},AVERAGE-BANDWIDTH=${BANDWIDTH},RESOLUTION=${WIDTH}x${HEIGHT},CODECS="avc1.64001f,mp4a.40.2"
360p/playlist.m3u8
EOF

echo "Wrote $OUT_DIR/master.m3u8 and $VARIANT_DIR/playlist.m3u8 (${BANDWIDTH} bps, ${WIDTH}x${HEIGHT})"