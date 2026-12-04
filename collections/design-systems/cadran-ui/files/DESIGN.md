# Cadran UI : direction et décisions

## Intention

Une coque d'application SaaS générique, réutilisable d'un produit à l'autre, qui ne ressemble ni à un tableau de bord par défaut ni à un produit connu. Le parti pris vient de **l'horlogerie mécanique** : un logiciel de gestion mesure des délais, des charges, du temps passé. On lui donne les instruments qui servent à lire le temps (cadran, aiguilles, guichets, compteurs, poussoirs) plutôt qu'un décor technologique.

> Lecture : coque d'application SaaS (vue d'ensemble, liste, fiche, saisie de temps, réglages) pour des équipes qui pilotent des missions à échéance, dans un langage d'horlogerie (cadran, guichet, chronographe), réglages **ENERGY 3 / RHYTHM 2 / MOTION 3**.

- **ENERGY 3** : un échéancier gravé de guilloché, des guichets à disques, un chronographe plein cadran avec ses poussoirs. L'écran dit bonjour franchement, puis s'efface devant les données.
- **RHYTHM 2** : une grille d'application régulière avec des ruptures choisies : un focal gravé par écran, un compteur rond, des index appliqués pour le graphique, des blocs de lecture annoncés par un chemin de fer.
- **MOTION 3** : les contenants restent sobres, ce sont les **instruments** qui bougent (aiguilles, disques, index), à l'ouverture et à chaque changement de rubrique, plus un balayage d'aiguille au changement de face.

Différence avec les autres systèmes du dépôt : Carbone UI parle papier et encre, Lumera UI verre et lumière, Velora UI éditorial pastel. Cadran UI parle métal, gravure et mécanique.

## Les deux faces

| Face | Idée | Fond | Impression | Métal par défaut | Signal |
|---|---|---|---|---|---|
| **Opaline** (claire) | cadran argenté opaline | `#E6E9E6`, platine `#F7F8F6` | `#101614` | bronze `oklch(.47 .105 62)` | rouge de cadran `#B0222C` |
| **Nuit** (sombre) | cadran noir et index luminescents | `#0C1210`, platine `#131B18` | `#E6ECE8` | même teinte, `L .80` | `#FF7D74` |

La face suit `prefers-color-scheme` tant que la personne n'a pas choisi. En face Nuit, seuls l'aiguille « maintenant » et le compte à rebours focal sont luminescents (`#BDF2CF`, halo léger) : c'est le rôle du Super-LumiNova sur une montre, rendre lisible ce qu'il faut lire dans le noir.

## Motif d'identité

1. **Les quarts du cadran** : quatre rubriques au plus, posées à 12, 3, 6 et 9. Une aiguille de métal désigne la rubrique active et s'y arrête d'un battement (léger dépassement, puis arrêt). En mobile, elle descend sur l'onglet actif.
2. **Les guichets** : tout chiffre qui compte (compte à rebours, chronographe, jour-date) est un disque derrière une fenêtre. Quand la valeur change, le disque tourne jusqu'au bon chiffre.
3. **Le chemin de fer** : la graduation de minutes sert de ligne de lecture : piste de l'échéancier, barres d'avancement et de charge, filet qui annonce chaque bloc de lecture.

## Décisions (une ligne chacune)

| Sujet | Décision | Raison |
|---|---|---|
| Couleur | Cadran + impression + un métal + un signal | Deux bases et un accent : le métal porte la marque et l'action, le rouge de cadran est réservé au retard, à l'erreur et à la destruction. |
| Métal interchangeable | Teinte, chroma et luminance OKLCH en variables | Une valeur change la marque sans casser les contrastes, parce que la luminance est fixée par face. Cinq métaux livrés. |
| Typo texte | Archivo (OFL), axe de chasse 62 à 125 % | Grotesque d'origine typographique de presse, robuste en petite taille ; l'axe de chasse donne les index étroits et la gravure large des cadrans avec une seule famille. |
| Typo cadran | Bodoni Moda (OFL), uniquement à partir de 24 px | Les chiffres didones sont ceux des cadrans classiques ; contraste fort réservé aux titres de page, au focal et aux guichets. |
| Capitales espacées | Aucune | La gravure de fond de boîte utilise la chasse large, pas les capitales. |
| Mention « Données fictives » | Gravure de fond de boîte sur la vue d'ensemble | Dit honnêtement que missions, personnes et heures sont inventées. |
| Guilloché | Un seul bloc par écran (échéancier, chronographe) | La gravure signale le focal, comme le centre d'un cadran ; jamais derrière une liste. |
| Ombres | Fiches posées (filet), seuls les calques flottent | Hiérarchie par la matière : platine posée, tiroir et dialogues en élévation douce. |
| Biseau et épaisseur | Bouton principal et poussoirs seulement | Ils s'enfoncent à l'appui : c'est un geste mécanique, pas un effet. |
| Flou | Barre supérieure uniquement | Garde la barre lisible quand le contenu défile dessous. |
| Rayons | Coussin : 6 px contrôles, 10 px fiches, 14 px calques ; pilule pour avatars | Trois boîtes livrées : Arête, Coussin, Galet. |
| Formes d'état | Rond plein, rond creux, losange, coche | En cours, en pause, en retard, livrée : lisibles sans la couleur. Les jalons suivent la même règle (flèche, rond, losange). |
| Cartes | Pas de grille de fiches identiques | Échéancier, compteur rond, index appliqués, liste de surveillance, réserve de marche : chaque bloc a la forme de son contenu. |
| Icônes | Jeu dessiné pour Cadran, traits fins à bouts carrés | Cohérent avec la gravure ; navigation par index horaires, donc peu d'icônes. |
| Logo | Horloge locale et « Votre marque » | Aucun logo inventé : l'emplacement est nommé comme tel. |
| Graphique | Index appliqués, valeurs écrites au-dessus | Lecture directe, sans infobulle obligatoire ; parcours au clavier. |

## Mouvement

| Moment | Geste | Pourquoi |
|---|---|---|
| Ouverture, changement de rubrique | **Mise à l'heure** : les blocs apparaissent dans l'ordre de lecture (360 ms, décalage 70 ms) ; la piste se grave de gauche à droite (900 ms) pendant que l'aiguille « maintenant » balaie jusqu'à l'heure (1,3 s, battement), les disques des guichets tournent, l'aiguille de charge se lève, les index montent l'un après l'autre | Le regard suit les instruments dans l'ordre utile : prochain jalon, semaine, charge. Rien n'est bloqué. |
| Aiguille de navigation | Glissement de 560 ms, `cubic-bezier(.34, 1.56, .5, 1)` | Montre d'où l'on vient ; le dépassement imite l'arrêt d'une trotteuse. |
| Valeur qui change | Le disque du guichet tourne (760 ms) | La donnée change de place sans clignoter. |
| Chronographe | Trotteuse à 4 alternances par seconde (pas de 1,5°), compteur 30 minutes | Lecture précise de l'écoulement, comme un mouvement à 28 800 alternances par heure. |
| Changement de face | Une aiguille balaie l'écran d'un tour complet (View Transitions, masque conique) | Le jour passe à la nuit comme le tour d'un cadran. Repli sans animation si l'API manque. |
| Bascule de face | Le disque de phase de lune fait un demi-tour | L'état se lit dans le bouton lui-même. |
| Mouvement réduit | Tout est posé immédiatement | `prefers-reduced-motion` coupe mise à l'heure, balayages et rotations ; la trotteuse avance alors d'un pas par seconde. |

## Contrastes mesurés

Audit axe-core 4.14 (règles WCAG 2 A/AA) : **0 violation** sur les 4 vues dans les 2 faces, sur la coque de départ, et `color-contrast` sur 3 vues × 2 faces pour chacun des métaux Acier bleui, Or rose, Rhodium et Émail vert. Paires principales (calcul WCAG) :

| Paire | Ratio |
|---|---|
| Impression `#101614` sur cadran `#E6E9E6` | 15,0:1 |
| Texte secondaire `#3B4441` sur cadran | 8,2:1 |
| Légende `#535C58` sur cadran / sur creux `#D9DEDA` | 5,6:1 / 5,1:1 |
| Rouge de cadran `#B0222C` sur platine | 6,3:1 |
| Texte bronze `oklch(.42 .105 62)` sur platine | 8,2:1 |
| Blanc sur bouton bronze | 7,0:1 |
| Impression Nuit `#E6ECE8` sur `#0C1210` | 15,8:1 |
| Légende Nuit `#929C97` sur cadran / platine | 6,7:1 / 6,2:1 |
| Luminescence `#BDF2CF` sur platine Nuit | 14,0:1 |
| Rouge Nuit `#FF7D74` sur platine Nuit | 7,0:1 |

Calcul sur les tokens et audit automatique : ce n'est pas une déclaration de conformité WCAG.

## Réutiliser

Voir [SKILL.md](SKILL.md) pour appliquer Cadran UI à un nouveau produit, et [starter.html](starter.html) pour partir d'une coque vide.
