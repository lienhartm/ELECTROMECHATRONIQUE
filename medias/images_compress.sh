#!/bin/bash

# --- 1. Convertir les JPG/JPEG en PNG (en gardant les mêmes dimensions) ---
for img in *.jpg *.jpeg *.JPG *.JPEG; do
  [ -f "$img" ] || continue
  
  # Récupérer le nom sans l'extension (ex: photo.jpg -> photo)
  nom_base="${img%.*}"
  
  # Convertir en PNG et supprimer le fichier JPG d'origine si la conversion réussit
  if convert "$img" "${nom_base}.png"; then
    rm "$img"
    echo "🔄 Converti : $img -> ${nom_base}.png"
  else
    echo "❌ Erreur lors de la conversion de : $img"
  fi
done

# --- 2. Compresser tous les PNG du dossier sans perte avec optipng ---
optipng -o2 *.png

echo "✅ Conversion et compression terminées !"
