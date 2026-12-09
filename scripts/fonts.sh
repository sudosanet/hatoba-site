#!/bin/sh
# Subsets DotGothic16 to the characters the site uses (content + ASCII) and writes public/fonts/dot.woff2.
# Needs fonttools in .venv (python3 -m venv .venv && .venv/bin/pip install fonttools brotli). Rerun after changing text.
set -eu
cd "$(dirname "$0")/.."
# DotGothic16 (OFL): https://fonts.google.com/specimen/DotGothic16
src="${FONT_DIR:?set FONT_DIR to the folder with DotGothic16-Regular.ttf}"
mkdir -p public/fonts
chars=$(mktemp)
cat src/content/*.ts src/components/*.astro src/pages/*.astro src/pages/*/*.astro > "$chars"
printf ' !"#$%%&()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwxyz{|}~…—–·•●▶©’“”「」（）、。！？' >> "$chars"
.venv/bin/pyftsubset "$src/DotGothic16-Regular.ttf" --text-file="$chars" --flavor=woff2 --layout-features='*' --output-file=public/fonts/dot.woff2
cp "$src/OFL.txt" public/fonts/OFL.txt
rm "$chars"
ls -l public/fonts
