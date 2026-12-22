# Small copies for the README. Needs ImageMagick and ffmpeg.
mkdir -p src/thumbs
for f in images/*/*.png explorations/*.png; do
  n=$(echo "$f" | sed 's|^images/||; s|/|-|g; s|\.png$||')
  convert "$f" -resize 820x820 -quality 84 "src/thumbs/$n.jpg"
done
for f in clips/*.mp4; do ffmpeg -y -loglevel error -i "$f" -frames:v 1 -vf scale=820:-1 -q:v 3 "src/thumbs/clip-$(basename "$f" .mp4).jpg"; done
