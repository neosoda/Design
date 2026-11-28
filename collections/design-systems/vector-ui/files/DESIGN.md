# Vector UI — Vague 1 · Document de design

Identité de supervision et de cybersécurité. Le référentiel spatial (carte topologique) est le centre de gravité ; les panneaux de télémétrie s'y ancrent ; la chronologie vit en rail temporel.

## 1. Cas cadrés (rappel)

| Cas | Tâche prioritaire | Mode |
|---|---|---|
| NOC — mur de supervision réseau | Détecter une dégradation en < 30 s, trouver le nœud | Opération |
| SOC — investigation d'incident | Reconstruire la chronologie, corréler alertes/logs | Opération |
| Cartographie d'impact | Voir d'un coup d'œil ce qui tombe si un nœud tombe | Lecture / expérience |

## 2. Structure retenue

**Carte topologique comme toile centrale** (structure C de l'étude), complétée d'une **vue « mur de télémétrie »** pour le NOC 24/7. Trois structures étudiées (console dense type Grafana, split liste/détail type Linear, carte-centrale) : la carte-centrale est la seule à servir les trois cas avec un seul référentiel — le « où » précède le « quoi ».

Sans couleur ni logo, Vector se distingue par :
- un canevas central cartographique avec grille fine ;
- des nœuds positionnés, chacun porteur d'un indicateur d'état **codé par la forme** (pas seulement la couleur) ;
- un panneau latéral droit ancré au nœud sélectionné (télémétrie) ;
- un **rail temporel en bas** de la carte, commun à toutes les vues.

## 3. Matière

- Fond **ardoise profonde** (`#0C0F16`) en thème sombre (défaut pour le NOC, 24/7) ; thème clair secondaire (`#F4F5F2`) pour les revues de jour.
- Surfaces de panneaux en **verre dépoli très sobre** : élévation faible, bordure hairline, pas de flou excessif ni de reflet décoratif.
- Lignes de la carte et grilles en **hairline** (`1px`, opacité ~12 %) — la structure se lit dans le trait, pas dans le remplissage.
- Données chiffrées et horodatages en **encre lumineuse sobre** (pas de néon) : blanc cassé sur sombre, ardoise sur clair.
- Accent signal **ambre** (`#E8A33D`) réservé aux alertes ; **sauge** (`#7FB08A`) pour OK ; **brique terne** (`#D06A5A`) pour critique. Jamais de dégradé décoratif.

## 4. Composition

- Canevas carte : pleine largeur sous un header minimal (64 px) avec recherche globale.
- Panneau latéral droit : 360 px, ancré au nœud sélectionné, scrollable indépendamment.
- Rail temporel : 96 px en bas du canevas, toujours visible, échelle glissante (dernières 6 h par défaut, zoomable).
- Vue mur de télémétrie : grille de tuiles 12 colonnes, tuiles de hauteur fixe, triées par sévérité puis par latence d'alerte.
- Points de rupture : desktop ≥ 1200 px (carte + latéral + rail), tablette 768–1199 px (latéral en overlay), mobile < 768 px (carte plein écran, rail en bas, panneau en feuille modale).

## 5. Typographie

- UI (libellés, boutons, titres) : **Inter**, graisse 400/500/600. Titres de panneau en 13 px/600, capitales espacées pour les étiquettes de section.
- Données (chiffres, horodatages, IOC, IP) : **IBM Plex Mono** 400/500, toujours `font-variant-numeric: tabular-nums` pour l'alignement des colonnes de chiffres.
- Échelle : 12 / 13 / 14 / 16 / 20 / 28 px. Interlignage 1.45 pour l'UI, 1.35 pour les données denses.

## 6. Règles de marque (sans logo)

- Pas de mascotte ni de logo ; l'identité tient à la **grille + la forme des nœuds + le rail temporel**.
- Les états ne sont **jamais codés par la seule couleur** : chaque état a une forme de nœud distincte (voir §8).
- Aucun bouton factice dans le prototype ; chaque contrôle affiché fonctionne.
- Données fictives explicitement signalées « données fictives » en pied de prototype.

## 7. Tokens

Voir `tokens.css` (déclaration) et `tokens.json` (source). Trois couches :
- **Primitives** : ardoise, blanc cassé, ambre, sauge, brique, hairline.
- **Sémantiques** : `--bg`, `--surface`, `--surface-2`, `--text`, `--text-dim`, `--line`, `--ok`, `--warn`, `--crit`, `--unknown`, `--accent`, `--focus`.
- **Composants** : `--node-ok`, `--node-warn`, `--node-crit`, `--node-unknown`, `--rail-h`, `--panel-w`, `--header-h`, rayons, ombres, durées de motion.

## 8. États (codés couleur + forme)

| État | Couleur | Forme du nœud | Signification |
|---|---|---|---|
| OK | sauge | disque plein | nominal |
| Dégradé | ambre | disque + anneau intérieur | performance réduite |
| Critique | brique | triangle plein | incident actif |
| Inconnu | gris | contour pointillé | télémétrie perdue |

En liste/texte, l'état est précédé d'un **mot** (« OK », « dégradé », « critique », « inconnu»), jamais d'une pastille seule.

## 9. Motion

- Durées courtes : 120–200 ms, easing `cubic-bezier(0.2, 0, 0, 1)`.
- Changement d'état d'un nœud : pulse bref (1 itération, 300 ms max).
- Mise à jour du rail temporel : glissement horizontal doux, **interruptible** (nouvelle donnée = reprise immédiate).
- `prefers-reduced-motion: reduce` : aucune animation, transitions remplacées par des changements d'état instantanés.
- Aucune animation décorative ; toute motion répond à une information (un état change, une donnée arrive).

## 10. Accessibilité

- Contraste texte/fond ≥ 4.5:1 (vérifié par `tests/contrast.mjs` avant livraison).
- Focus clavier visible (anneau `--focus` 2 px) sur tous les éléments interactifs ; ordre de tabulation logique (header → carte → rail → panneau).
- Carte navigable au clavier : flèches pour déplacer la sélection de nœud, `Entrée` pour ancrer le panneau, `Échap` pour fermer.
- Zoom 200 % supporté sans perte de fonctionnalité.
- Alertes critiques annoncées via `aria-live="polite"` sur la file d'alertes, pas de changement de couleur seul.
