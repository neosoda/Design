# Recette navigateur

Date : 14 décembre 2026 · Chromium (Google Chrome) via Playwright · `files/tests/flows.py`

## Parcours automatisés : 28/28 PASS

Chargement (2 blocs, curseurs live, barre Teera remplie), Refine d'un bloc, nouvelle question (bloc « Team plan at a glance »), tri du tableau, dispositions Stream / Board / Doc, suppression puis Undo, modale de partage (focus initial, e-mail invalide, invitation, interrupteur), publication puis retour par Échap, ouverture des onze rubriques, menu au clavier, thème sombre par défaut, bascule vers le clair, fond clair appliqué, thème mémorisé après rechargement, option Système, mobile 390 px sans défilement horizontal, tiroir mobile, mouvement réduit, aucune erreur console.

## Contrôles manuels

- Comparaison côte à côte avec la vidéo de référence (vue canvas finale et modale de partage, mêmes cadrages) : structure, libellés, données, couleurs et proportions alignés.
- Captures 1600 × 900, 1280 × 720, 820 × 1180 et 390 × 844.
- Thème clair : captures canvas, Refine, menu, partage, page publiée, Home, Usage, Settings, mobile et tiroir ; `prefers-color-scheme: light` avec l'option Système.
- Contraste mesuré : `--text-4` 5,0:1 sur `#141414` (4,7:1 sur la modale), `--text-3` 6,6:1, `--text-2` 7,3:1.
- Routes par ancre : `#home`, `#usage`, `#canvas/funnel`, `#published`.

## Écarts connus

- Avatars en initiales : la vidéo montre des photos, non reproduites.
- Les rubriques Home, Compare, Library, Boards, Models & keys, Usage, Integrations, Team et Settings ne figurent pas dans la vidéo : elles sont extrapolées et volontairement sobres.
- Les réponses de l'IA sont simulées localement (texte calculé à partir des données du tableau). Aucun appel réseau.
- Le cadre de tablette, le fond de pixels animé et les zooms de caméra de la vidéo ne sont pas reproduits : l'interface est toujours en plein écran.
