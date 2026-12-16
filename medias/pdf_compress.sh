#!/bin/bash

# 1. Créer un dossier temporaire dans votre répertoire personnel et y copier les PDF
mkdir -p ~/pdf_work
cp /var/www/html/OSOYOO/medias/documents/OSOYOO/M1/*.pdf ~/pdf_work/

# 2. Compresser les fichiers dans ~/pdf_work
cd ~/pdf_work

for pdf in *.pdf *.PDF; do
  [ -f "$pdf" ] || continue
  echo "⏳ Compression de : $pdf"
  temp="temp_$pdf" # ✅ Dans ~/pdf_work (autorisé par Snap, contrairement à /tmp)

  gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 \
     -dPDFSETTINGS=/ebook \
     -dNOPAUSE -dQUIET -dBATCH \
     -sOutputFile="$temp" "$pdf"

  if [ $? -eq 0 ] && [ -s "$temp" ]; then
    taille_avant=$(stat -c%s "$pdf")
    taille_apres=$(stat -c%s "$temp")

    if [ "$taille_apres" -lt "$taille_avant" ]; then
      mv "$temp" "$pdf"
      echo "✅ Compressé : $pdf ($((taille_avant / 1024)) Ko -> $((taille_apres / 1024)) Ko)"
    else
      rm "$temp"
      echo "⏭️ Ignoré (déjà optimisé) : $pdf"
    fi
  else
    rm -f "$temp"
    echo "❌ Erreur sur : $pdf"
  fi
done

# 3. Replacer les PDF compressés dans /var/www/html et nettoyer
sudo cp ~/pdf_work/*.pdf /var/www/html/OSOYOO/medias/documents/OSOYOO/M1/
rm -rf ~/pdf_work

