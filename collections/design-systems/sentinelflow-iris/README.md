# SentinelFlow — Iris Edition

![Aperçu du prototype en mode clair](preview.webp)

Prototype ITSM autonome, créé pour SentinelFlow en décembre 2026.

## Démarrage

Télécharger [SentinelFlow-Iris.html](files/SentinelFlow-Iris.html) et l'ouvrir dans un navigateur moderne. Aucun serveur requis.

## Ressources

- [Prototype HTML interactif original](files/SentinelFlow-Iris.html)
- [Design tokens CSS originaux](files/design-system/SentinelFlow-Iris-tokens.css)
- [Aperçu du mode clair](preview.webp) — miniature WebP issue de la capture originale.

## Comparateur de palettes

[Ouvrir ou télécharger le comparateur HTML autonome](files/SentinelFlow-Comparateur-Themes.html). Sélectionner la palette dans la barre supérieure, puis basculer entre clair et sombre. Les préférences et données fictives du comparateur sont isolées du prototype original.

| Palette | Accent clair | Accent sombre |
|---|---|---|
| Iris (défaut) | `#5945C8` | `#B3A5FF` |
| Azur | `#2557A7` | `#91B9FF` |
| Pétrole | `#116875` | `#77D4D9` |
| Graphite | `#374D80` | `#A4B8F4` |
| Forêt | `#276348` | `#93D6AB` |
| Sable | `#86501D` | `#E4B77F` |
| Prune | `#824A82` | `#E0ACE5` |

Les [surcharges CSS des palettes](files/design-system/SentinelFlow-Variants.css) se chargent après les tokens de base ; définir `data-palette` (iris, azur, petrole, graphite, foret, sable, prune) et `data-theme` (light, dark) sur l'élément HTML. Iris conserve ses tokens natifs. Les 14 combinaisons sont des aperçus chromatiques, pas 7 identités indépendantes. Les pages Identité et Design System ainsi que l'export intégré restent la référence Iris originale.

**Qualification :** HTML importé à l'identique du comparateur fourni (empreinte Git vérifiée), 7 options et 12 surcharges alternatives contrôlées, syntaxe JavaScript vérifiée avec Node. Nouvelle recette Chromium bloquée par les restrictions de l'environnement ; accessibilité complète, rendu et intégration en production restent à vérifier.

## Navigation latérale — 3 modes

Les deux prototypes proposent un bouton de mode sous la marque. Chaque clic fait défiler **Compact → Dynamique → Épinglé → Compact** ; son infobulle indique le mode actuel et le suivant.

- Compact : rail de 66 px, pictogrammes et infobulles, libellés accessibles.
- Dynamique : rail de 66 px, déploiement à 248 px au survol ou à la navigation clavier ; superposition sans déplacement du contenu.
- Épinglé : menu de 248 px et contenu décalé, même à largeur intermédiaire.
- Jusqu'à 920 px : tiroir mobile existant, fermeture par Échap, clic extérieur ou navigation. La préférence desktop reste mémorisée.
- Préférences locales distinctes pour Iris et le comparateur ; sans préférence, épinglé à partir de 1241 px, compact en dessous. Respect de la réduction de mouvement.

**Recette du 12 décembre 2026 :** les deux scripts passent `node --check`. Chromium : transitions, trois modes, infobulles, navigation, focus clavier, largeur intermédiaire, tiroir mobile et écriture de préférence vérifiés sur les deux prototypes. Sur le comparateur : 14 combinaisons palette/thème × 3 modes vérifiées (42 combinaisons), avec réduction de mouvement. Captures réelles des trois modes en Iris clair. Aucun événement `pageerror` dans les scénarios réussis. Les URL locales étant bloquées dans l'environnement de test, le HTML a été injecté dans Chromium avec un stockage simulé : la persistance réelle après rechargement et la conformité WCAG complète restent à confirmer en navigation normale. Les fichiers publiés sont contrôlés par empreinte Git contre les fichiers testés.

## Direction artistique

Iris `#5945C8`, lavande `#B3A5FF`, graphite `#242334`, porcelaine `#F6F6F9`, obsidienne `#14131B`. Navigation contextuelle, densité maîtrisée, modes clair et sombre, animations courtes.

## Périmètre et limites

Données de démonstration fictives ; aucun backend ITSM connecté. La conformité WCAG complète et l'intégration en production restent à valider. Les PNG originaux et l'archive ZIP ne sont pas inclus dans cet import. Licence de redistribution non spécifiée : ressource de référence.
