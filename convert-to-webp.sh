#!/bin/bash
# ══════════════════════════════════════════════════════════════
# Convert all JPG/JPEG/PNG → WebP in /public
# Quality 85 = best balance between size & visual quality
# Then update all code references automatically
# ══════════════════════════════════════════════════════════════

PUBLIC_DIR="/var/www/vhosts/hausarztpraxis-winterthur.ch/hausarztpraxis-winterthur/public"
PROJECT_DIR="/var/www/vhosts/hausarztpraxis-winterthur.ch/hausarztpraxis-winterthur"
QUALITY=85

# Files to skip (favicons must stay PNG)
SKIP_FILES=("favicon.png")

echo "══════════════════════════════════════════════"
echo "  JPG/PNG → WebP Converter"
echo "  Quality: ${QUALITY} | Directory: public/"
echo "══════════════════════════════════════════════"
echo ""

converted=0
skipped=0
total_saved=0

# ── Step 1: Convert images ──
while IFS= read -r -d '' file; do
  filename=$(basename "$file")
  
  # Skip excluded files
  skip=false
  for s in "${SKIP_FILES[@]}"; do
    if [[ "$filename" == "$s" ]]; then
      skip=true
      break
    fi
  done
  
  if $skip; then
    echo "⏭  SKIP: $filename (excluded)"
    skipped=$((skipped + 1))
    continue
  fi

  # Build output path
  webp_file="${file%.*}.webp"

  # Skip if webp already exists
  if [[ -f "$webp_file" ]]; then
    echo "⏭  EXISTS: $(basename "$webp_file")"
    skipped=$((skipped + 1))
    continue
  fi

  # Get original size
  orig_size=$(stat -c%s "$file")

  # Convert
  if cwebp -q "$QUALITY" -m 6 "$file" -o "$webp_file" -quiet 2>/dev/null; then
    new_size=$(stat -c%s "$webp_file")
    saved=$((orig_size - new_size))
    pct=0
    if [[ $orig_size -gt 0 ]]; then
      pct=$((saved * 100 / orig_size))
    fi
    
    echo "✅  $(basename "$file") → $(basename "$webp_file")  |  $(numfmt --to=iec $orig_size) → $(numfmt --to=iec $new_size)  (-${pct}%)"
    converted=$((converted + 1))
    total_saved=$((total_saved + saved))
  else
    echo "❌  FAILED: $file"
  fi

done < <(find "$PUBLIC_DIR" -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" \) -print0)

echo ""
echo "── Conversion complete ──"
echo "   Converted: $converted files"
echo "   Skipped:   $skipped files"
echo "   Saved:     $(numfmt --to=iec $total_saved)"
echo ""

# ── Step 2: Update all code references ──
echo "── Updating code references ──"

ref_count=0
while IFS= read -r -d '' jsfile; do
  changed=false
  # Replace .jpg → .webp
  if grep -q '\.jpg' "$jsfile" 2>/dev/null; then
    sed -i 's/\.jpg/.webp/g' "$jsfile"
    changed=true
  fi
  # Replace .jpeg → .webp
  if grep -q '\.jpeg' "$jsfile" 2>/dev/null; then
    sed -i 's/\.jpeg/.webp/g' "$jsfile"
    changed=true
  fi
  # Replace .png → .webp (but NOT favicon.png)
  if grep -q '\.png' "$jsfile" 2>/dev/null; then
    sed -i '/favicon\.png/!s/\.png/.webp/g' "$jsfile"
    changed=true
  fi
  if $changed; then
    echo "   📝 Updated: $(basename "$jsfile")"
    ref_count=$((ref_count + 1))
  fi
done < <(find "$PROJECT_DIR/app" "$PROJECT_DIR/components" "$PROJECT_DIR/data" "$PROJECT_DIR" -maxdepth 1 -type f -name "*.js" -print0 2>/dev/null)

echo ""
echo "── References updated: $ref_count files ──"
echo ""

# ── Step 3: Delete originals ──
echo "── Removing originals (keeping favicon.png) ──"
del_count=0
while IFS= read -r -d '' file; do
  filename=$(basename "$file")
  
  if [[ "$filename" == "favicon.png" ]]; then
    continue
  fi

  webp_file="${file%.*}.webp"
  if [[ -f "$webp_file" ]]; then
    rm "$file"
    echo "   🗑  Deleted: $filename"
    del_count=$((del_count + 1))
  fi
done < <(find "$PUBLIC_DIR" -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" \) -print0)

echo ""
echo "══════════════════════════════════════════════"
echo "  ✅ DONE!"
echo "  Converted: $converted | Deleted: $del_count originals"
echo "  Total saved: $(numfmt --to=iec $total_saved)"
echo "══════════════════════════════════════════════"
