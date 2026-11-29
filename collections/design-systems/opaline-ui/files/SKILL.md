---
name: opaline-ui
description: Appliquer la direction artistique Opaline UI (commerce premium, catalogues d'objets et lookbooks éditoriaux).
---

# Opaline UI — Guide d'application agent

## Quand utiliser ce thème
Utilise **Opaline UI** pour les boutiques de maisons de design, catalogues éditoriaux, configurateurs de matières et parcours d'achat épurés.

## Invariants structurels
1. **Grille lookbook asymétrique (`5fr / 7fr`)** : ne jamais aligner des cartes identiques en grille uniforme 3×N.
2. **Matière & silence visuel** : fond calcaire `#F7F5F0` (ou `#121210` en sombre), bordures `1px`, rayon `2px`, aucune ombre portée.
3. **Prix tabulaires (`tabular-nums`)** et configurateur de finition explicite (`aria-pressed`).
4. **Accessibilité** : `<h1>` unique, gestion du focus sur changement de vue, cibles `>= 44px` sous `960px`, validation `aria-invalid`.
