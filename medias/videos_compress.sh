#!/bin/bash
for f in *.mp4; do
  [ -f "$f" ] || continue
  
  echo "⏳ Compression de : $f"
  temp="temp_$f"

  # Encodage H.264 (CRF 24) + Audio AAC (96k) + optimisation web (faststart)
  ffmpeg -y -v error -stats -i "$f" \
    -vf "scale=1280:720" \
    -c:v libx264 -crf 28 -preset slow \
    -c:a aac -b:a 64k \
    -movflags +faststart \
    "$temp"

  # Vérification de sécurité avant de remplacer l'original
  if [ $? -eq 0 ] && [ -s "$temp" ]; then
    taille_avant=$(stat -c%s "$f")
    taille_apres=$(stat -c%s "$temp")

    if [ "$taille_apres" -lt "$taille_avant" ]; then
      mv "$temp" "$f"
      echo "✅ Remplacé : $f ($((taille_avant / 1048576)) Mo -> $((taille_apres / 1048576)) Mo)"
    else
      rm "$temp"
      echo "⏭️ Ignoré (déjà optimisé, la compression n'a rien gagné) : $f"
    fi
  else
    rm -f "$temp"
    echo "❌ Erreur lors de la compression de : $f"
  fi
done
