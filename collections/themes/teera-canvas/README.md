[← Collection](../README.md) · [Toutes les ressources](../../../README.md)

# Teera Canvas

Recréation animée d'un espace de travail IA collaboratif en plein écran : blocs tableau et barres segmentées, curseurs live, compositeur, modale de partage, page publiée.

![Aperçu de Teera Canvas](preview.webp)

![Mouvement : intro, partage, publication](previews/motion.webp)

![Thème clair](previews/light.webp)

## Ce qui mérite d'être retenu

- **Une question, des blocs.** La réponse de l'IA n'est pas un pavé de texte mais une pile d'objets (tableau, graphique, synthèse) avec titre, source chiffrée et trois gestes : Refine, copier, épingler. Le compositeur peut viser un bloc précis.
- **L'orange veut dire « nous ».** Sur un graphite presque noir, la seule couleur vive est la ligne de notre produit : barre orange au milieu de barres os. Le classement se lit sans légende.
- **La présence a des couleurs, pas des fenêtres.** Lina est bleu glacier (liseré du bloc qu'elle édite, pastille « is editing », curseur nommé), Noah est menthe (curseur, « is writing a follow-up »). « Follow Lina » suit sa main.
- **Barres segmentées.** Des graduations de 3 px révélées par `clip-path`, une piste sombre jusqu'au maximum, un repère de médiane. Plus lisible qu'une barre pleine pour comparer cinq prix proches.
- **Du canvas à la page.** « Publish as page » transforme le même contenu en page en lecture seule, avec synthèse en trois chiffres et mention de provenance.
- **Deux thèmes.** Sombre par défaut comme la vidéo, clair en papier chaud : l'encre remplace l'os pour l'action principale et les barres concurrentes, l'orange reste « nous ». Bouton soleil/lune, menu « … » ou Settings → Appearance (Dark, Light, System), choix mémorisé, fondu de 220 ms sur les couleurs seulement.
- **Dense et plein écran.** L'application occupe toute la fenêtre et se réduit à l'échelle (0,66 à 1) pour garder la densité de la vidéo.

## Ressources

- [Démo HTML autonome](files/prototype.html) : télécharger le fichier Raw puis l'ouvrir dans un navigateur. Aucune dépendance, polices et icônes embarquées.
- [Charte UX/UI et mouvement](files/DESIGN.md)
- [Tokens CSS](files/tokens.css)
- [Recette navigateur](files/QA.md) · [Parcours Playwright](files/tests/flows.py) (28/28 PASS)
- Polices : Geist et JetBrains Mono, [SIL OFL 1.1](files/fonts/OFL-geist.txt) ([JetBrains Mono](files/fonts/OFL-jetbrainsmono.txt)) · Icônes : Lucide, [ISC](files/LUCIDE-LICENSE.txt)

| Partage | Page publiée | Board |
|---|---|---|
| ![Partage](previews/share.webp) | ![Page publiée](previews/published.webp) | ![Board](previews/board.webp) |
| **Nouvelle réponse** | **Home** | **Usage** |
| ![Nouvelle réponse](previews/answer.webp) | ![Home](previews/home.webp) | ![Usage](previews/usage.webp) |
| **Tablette** | **Mobile** | **Mobile clair** |
| ![Tablette](previews/tablet.webp) | ![Mobile](previews/mobile.webp) | ![Mobile clair](previews/light-mobile.webp) |
| **Clair : partage** | **Clair : page publiée** | **Clair : Home** |
| ![Partage en clair](previews/light-share.webp) | ![Page publiée en clair](previews/light-published.webp) | ![Home en clair](previews/light-home.webp) |

## Interactions

Thèmes sombre, clair et système ; Stream, Board et Doc ; tri du tableau ; Refine ciblé ; nouvelles questions (réponses simulées à partir des données) ; dictée simulée ; mentions ; menu de bloc (dupliquer, lien, supprimer avec Undo) ; renommage du canvas ; historique ; choix du modèle ; modale de partage complète (invitation validée, rôles, accès général, expiration, mot de passe, copie du lien) ; publication ; barre latérale repliable et tiroir mobile ; onze rubriques ; raccourcis ⌘N, ⌘K, Échap.

Il s'agit d'une recréation libre, pas du code source original de la vidéo de référence. Code, logo, données et textes ont été écrits pour ce dépôt ; les noms (Teera, BayFi Studio, Northwind, Quilla…) reprennent ceux de la vidéo et sont fictifs. Home, Compare, Library, Boards, Models & keys, Usage, Integrations, Team et Settings ne sont pas montrés dans la vidéo : ils sont extrapolés. Miniatures : captures Chromium du prototype, aucune image de la vidéo n'est reproduite.

## Provenance et droits

- Source : vidéo courte de démonstration « BayFi Studio / Teera » (auteur non crédité dans l'extrait), collection personnelle
- Licence : Inconnue (direction visuelle de la référence). Polices sous OFL 1.1, icônes sous ISC.
- Statut : Référence ; vérifier les droits avant toute réutilisation de la direction visuelle.
