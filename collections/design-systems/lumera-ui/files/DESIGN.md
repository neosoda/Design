# Lumera UI V2 · direction, mouvement et décisions

Lumera V2 pousse jusqu'au bout la charte [CHARTE.md](CHARTE.md) que la V1 n'exploitait qu'en partie (le prototype V1 avait un hero sapin, cinq cartes et aucune visualisation). La V2 l'applique à un vrai cas d'usage : le **synoptique réseau d'un lycée** (établissement fictif), terrain d'un technicien de maintenance informatique.

> Lecture : console d'exploitation pour un technicien réseau, verre chaud éditorial, dials **ENERGY 2 / RHYTHM 3 / MOTION 3**.

MOTION passe de 2 à 3 par rapport à la charte, à la demande d'un rendu plus spectaculaire. Le mouvement reste contraint : il ne retarde aucune tâche, l'interface est utilisable pendant l'ouverture, tout est coupé sous `prefers-reduced-motion` et les flux continus se figent avec un réglage mémorisé.

## Signature

1. **Le lever de lumière.** À l'ouverture, le monogramme trace son rayon et son soleil, un halo pêche traverse la toile depuis le haut gauche, puis chaque plaque de verre se *condense* (flou 10 px vers net, 14 px de montée) dans l'ordre de sa distance à la source de lumière. La lumière vient du coin où se trouve le logo : la chorégraphie raconte le nom.
2. **Le verre qui accroche la lumière.** Au survol, l'arête spéculaire de la carte s'allume là où se trouve le pointeur (dégradé radial masqué sur 1 px de bordure). Pointeur fin uniquement, aucun effet au toucher.
3. **Le faisceau d'audit.** « Lancer un audit » fait passer un faisceau de lumière sur le synoptique ; chaque équipement s'allume quand il est balayé. L'animation montre ce que fait l'action.
4. **Les flux vivants.** Liaisons en pointillés animés (charte) et points lumineux qui suivent le sens du trafic, leur vitesse suit la charge. La liaison en erreur reste en pointillé serré rouge, sans point.
5. **Un seul état partagé.** Marquer un constat traité met à jour le titre du hero, l'indice de santé et son anneau, les compteurs, le badge du menu, la carte alerte, le filtre « En alerte », la fiche ouverte et répare la liaison du synoptique. Annulable depuis le toast.

## Décisions (une ligne chacune)

| Décision | Raison |
|---|---|
| Synoptique réseau comme écran de démonstration | La charte vient d'un synoptique d'infrastructure ; c'est le contenu qui justifie la grille Bento, les catégories colorées et les flux. |
| Hero terracotta plus profond que la charte (`#c44a30 → #8f3322`) | Le dégradé d'origine (`#f08a63`) tombe à 2,6:1 sous le texte blanc ; le nouveau garde 4,81:1 au pôle le plus clair. |
| Halo du hero placé dans le coin haut droit | Placé derrière l'anneau, il faisait tomber le libellé blanc de l'indice sous 4,5:1. |
| Mot serif corail `#b4472b` au lieu de `#e8664a` | 4,54:1 sur le sable au lieu de 3,0:1 ; `#e8664a` reste un accent graphique (traits, points, focus). |
| Instrument Serif uniquement sur un mot des `h2` | Motif identitaire de la charte : rare donc reconnaissable. |
| JetBrains Mono réservé aux adresses, horaires et valeurs | La donnée technique se distingue du texte sans couleur supplémentaire. |
| Indice de santé calculé (100 − 6 par critique, 2 par vigilance, 1 par info) | Chiffre déductible des constats affichés, pas un KPI décoratif. |
| Rail latéral à pastille sur ressort | La pastille suit la section lue (scroll-spy) : le menu sert de repère de lecture. |
| Palette de commandes (Ctrl K, /) | Un technicien cherche un équipement par nom ou adresse plus vite qu'il ne fait défiler. |
| Verre sur toutes les cartes | Matière d'identité imposée par la charte. Écart assumé à la règle antislop R-10 (dose de verre) : compensé par le réglage « Surfaces opaques » mémorisé, le repli sans `backdrop-filter` et `prefers-contrast: more`. |
| Pas de thème sombre | La charte fixe un mode lumineux bi-température ; un mode sombre serait une autre identité. |

## Mouvement

| Moment | Durée, courbe | But |
|---|---|---|
| Condensation des cartes | 1 400 ms, `cubic-bezier(.2,.8,.2,1)`, décalage 70 ms (max 12) | Ordre de lecture depuis la source de lumière. Interface cliquable pendant l'animation. |
| Rayon et soleil du logo | 900 ms puis 1 000 ms à ressort | Présenter la marque une fois, sans écran d'attente. |
| Compteurs et anneau | 1 100 à 1 400 ms, ease-out cubique | Montrer que les chiffres sont calculés. |
| Jauges linéaires | 1 100 ms, `transform: scaleX` | GPU uniquement, aucune mise en page recalculée. |
| Pastille du menu | 520 ms, `cubic-bezier(.34,1.4,.5,1)` | Suivre la section active. |
| Faisceau d'audit | 1 800 ms | Rendre visible une action asynchrone. |
| Flux et points lumineux | 1,6 s en boucle, SMIL `animateMotion` | État du trafic. Figeables (`pauseAnimations()`), figés d'office en mouvement réduit. |
| Fiche, palette, toast | 240 à 520 ms | Entrées courtes, sorties immédiates. |

La séquence d'ouverture se rejoue depuis la palette de commandes (« Rejouer l'ouverture »).

## Contrastes mesurés

Calcul WCAG sur les paires de tokens réellement utilisées (verre = blanc 62 % composé sur le sable). Minimum : **4,54:1**. Ce n'est pas un audit nœud par nœud du DOM.

| Paire | Texte | Fond | Ratio |
|---|---|---|---|
| Encre sur sable | `#1d2b29` | `#f4e9e1` | 12.30:1 |
| Texte secondaire sur sable | `#576662` | `#f4e9e1` | 5.05:1 |
| Texte secondaire sur sauge | `#576662` | `#e6efe9` | 5.14:1 |
| Texte secondaire sur verre | `#576662` | `#fbf7f4` | 5.66:1 |
| Texte secondaire sur verre dense | `#576662` | `#fdfcfb` | 5.89:1 |
| Mot serif corail sur sable (≥24 px) | `#b4472b` | `#f4e9e1` | 4.54:1 |
| Mot serif corail sur verre | `#b4472b` | `#fbf7f4` | 5.08:1 |
| Quantième corail sur verre | `#b4472b` | `#fbf7f4` | 5.08:1 |
| Blanc sur hero, pôle clair | `#ffffff` | `#c44a30` | 4.81:1 |
| Blanc sur hero, pôle sombre | `#ffffff` | `#8f3322` | 7.88:1 |
| Blanc sur pastille du hero | `#ffffff` | `#ae4029` | 5.89:1 |
| Blanc sur sapin (bouton, filtre) | `#ffffff` | `#1f4d44` | 9.53:1 |
| Sauge claire sur sapin (jour actif) | `#e6efe9` | `#1f4d44` | 8.12:1 |
| Badge succès | `#23795a` | `#e1f3e9` | 4.60:1 |
| Badge vigilance | `#8a5a0f` | `#fdf0d9` | 5.25:1 |
| Compteur critique | `#b23a2f` | `#fde4e2` | 4.91:1 |
| Info | `#2b54a8` | `#e5edff` | 6.09:1 |
| Étiquette Accès | `#a83d28` | `#fff4ef` | 5.78:1 |
| Étiquette Commutation | `#2b54a8` | `#eef3ff` | 6.44:1 |
| Étiquette Sans fil | `#5b3ba8` | `#f4f0ff` | 7.12:1 |
| Étiquette Annuaire | `#946610` | `#fdf6e6` | 4.68:1 |
| Étiquette Sauvegarde | `#23795a` | `#eaf6ef` | 4.79:1 |
| Étiquette Supervision | `#116b66` | `#e8f5f4` | 5.66:1 |
| Erreur (onglet) | `#b23a2f` | `#fde4e2` | 4.91:1 |
| Toast | `#ffffff` | `#1d2b29` | 14.69:1 |
| Ligne en erreur | `#b23a2f` | `#fdfcfb` | 5.79:1 |

## Architecture des fichiers

- `tokens.css` : source de vérité des variables. `components.css` : composants, à charger après.
- `lumera.js` : comportement du prototype, sans dépendance. Données fictives en tête de fichier.
- `prototype.src.html` : structure. `build.py` assemble `prototype.html` autonome (CSS, JS et polices en base64).
- `fonts/` : Manrope, Instrument Serif Italic, JetBrains Mono (sous-ensembles latins, SIL OFL 1.1, textes de licence joints).

Modifier une source puis lancer `python collections/design-systems/lumera-ui/files/build.py`.
