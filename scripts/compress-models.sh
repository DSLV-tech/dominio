#!/usr/bin/env bash
# Comprime i GLB di public/models (o quelli passati come argomenti):
# prune + dedup + weld (unisce i vertici identici) e Draco alla massima
# compressione. Quantizzazione uguale all'export di Blender (posizioni 14 bit,
# normali 10, colori 10): nessuna perdita visibile rispetto a prima.
# Si può rilanciare sullo stesso file. Uso:  ./scripts/compress-models.sh [file.glb ...]
set -euo pipefail
cd "$(dirname "$0")/.."

GT=(npx --yes @gltf-transform/cli@4)
files=("$@")
[ ${#files[@]} -eq 0 ] && files=(public/models/*.glb)

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

for f in "${files[@]}"; do
  before=$(wc -c <"$f")
  "${GT[@]}" prune "$f" "$tmp/a.glb" >/dev/null
  "${GT[@]}" dedup "$tmp/a.glb" "$tmp/b.glb" >/dev/null
  "${GT[@]}" weld  "$tmp/b.glb" "$tmp/c.glb" >/dev/null
  "${GT[@]}" draco "$tmp/c.glb" "$tmp/d.glb" --encode-speed 0 --decode-speed 5 \
    --quantize-position 14 --quantize-normal 10 --quantize-color 10 >/dev/null
  after=$(wc -c <"$tmp/d.glb")
  if [ "$after" -lt "$before" ]; then
    cp "$tmp/d.glb" "$f.tmp" && mv -f "$f.tmp" "$f"
    printf '  %-12s %8d → %8d byte\n' "$(basename "$f")" "$before" "$after"
  else
    printf '  %-12s %8d (già compresso)\n' "$(basename "$f")" "$before"
  fi
done
