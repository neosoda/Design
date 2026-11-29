# Révision transversale du catalogue — 2026-11-29

## Périmètre et décisions

Les 15 design systems, le thème Axiom et le composant Glassy OTP sont concernés. Les versions historiques de Velora ne sont pas modifiées : la V4 modulaire est la version de référence. Aucun changement de licence, aucune dépendance nouvelle et aucune modification des données métier des démonstrations. Les identités et les interactions existantes sont conservées.

| Ressource | Intervention |
|---|---|
| Atlas | Priorité spatiale à la carte, fiche terrain, sélection et listes |
| Bloom | Lecture, progression, contenu de cours, focus des exercices |
| Canvas | Distinction de la planche et de l'établi, inspecteur et calques |
| Forma | Composition suisse, mesure de lecture et index |
| Gazette | Hiérarchie de la Une, lecture longue et citations |
| Habitat | Cibles tactiles, température, états des commandes |
| Meridian | Alignement des valeurs, lignes comptables et simulation |
| Monolith | Lisibilité du diff, navigation de fichiers et console |
| Nexora | File de tickets, navigation, focus et chiffres |
| Opaline | Composition de galerie, matières, configuration et panier |
| Orbit | Graphe, budget, inspecteur et traces |
| Tempo | Sélection des tâches, Gantt et document de travail |
| Vector | Télémétrie, chronologie et détail d'incident |
| Lumera | Priorité éditoriale, hiérarchie Bento et CSS réutilisable |
| Velora | V4 : rail, tableaux, graphiques et typographie |
| Axiom | Lisibilité analytique, états sombres et petits écrans |
| Glassy OTP | Lisibilité, focus, cibles tactiles et contraste renforcé |
| Studio | 17 ressources, accès Velora V4, plein écran, réglages d'aperçu explicites et réinitialisation |

## Vérifications réellement effectuées

- Inventaire de l'arbre Git et vérification des 17 chemins de démonstration et des aperçus déclarés dans Studio.
- Vérification de la présence des nouvelles règles CSS dans les fichiers et leurs démos autonomes.
- Analyse syntaxique des scripts intégrés des 14 prototypes principaux et du Studio.
- Vérification de la correspondance du gabarit HTML générateur avec le Studio publié (hors bloc de données).
- La recette navigateur **n'a pas été exécutée** pour cette révision. Les rapports QA et miniatures déjà présents décrivent l'état antérieur, pas une validation des nouveaux changements. Aucun nouveau score de conformité ou d'accessibilité n'est revendiqué.

## Suite de qualification

Depuis la racine du dépôt :

```sh
python scripts/catalog.py --check
python scripts/build_studio.py
python -m pip install playwright
python -m playwright install chromium
python studio/tests/collection_smoke.py --output /tmp/design-review
```

Le nouveau script produit 51 captures (17 ressources × 3 largeurs), un rapport JSON des erreurs et des débordements horizontaux, et vérifie la navigation du Studio. Le test doit encore être exécuté et les captures relues humainement. Les parcours propres à chaque thème, les contrastes réels clair/sombre et la navigation clavier doivent également être rejoués avec les suites existantes. Recréer les miniatures après validation. Les captures ne doivent pas être considérées comme une preuve de conformité WCAG.

La personnalisation du Studio nécessite un contexte iframe de même origine (par exemple `python -m http.server 8000`). Le réglage d'accent est désactivé pour les systèmes dont les tokens n'ont pas d'adaptateur ; leurs réglages natifs restent disponibles. Les surcharges expérimentales ne constituent pas une palette validée.

Critère d'arrêt : aucun échec de smoke test, aucune régression de parcours, contraste mesuré sur les paires réelles et relecture des captures sur les trois largeurs. Les améliorations plus profondes de composition et les variantes supplémentaires doivent être travaillées thème par thème, après validation de cette base.
