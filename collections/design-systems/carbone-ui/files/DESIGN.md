# Carbone UI : direction et décisions

## Intention

Une coque d'application SaaS générique, réutilisable d'un produit à l'autre, qui ne ressemble ni à un tableau de bord par défaut ni à un produit connu. Le parti pris vient de l'imprimerie de bureau : **le papier, l'encre et le duplicata carbone**. Une interface de gestion manipule des fiches, des registres, des factures : on lui donne la matière et les gestes de ces objets plutôt qu'un décor technologique.

> Lecture : coque d'application SaaS (tableau de bord, liste, fiche, journal, réglages) pour des équipes qui gèrent des comptes et de la facturation, dans un langage « papier carbone » (imprimerie, registre, épreuve), réglages **ENERGY 3 / RHYTHM 2 / MOTION 3**.

- **ENERGY 3** : un chiffre focal énorme, une ombre hachurée, un tampon, l'intercalaire qui déborde de la tranche. L'écran dit bonjour franchement, puis s'efface devant les données.
- **RHYTHM 2** : une grille d'application régulière, avec des ruptures choisies : fiche focale surélevée, registre et répartition posés « à même le papier » (filet d'encre, sans fiche), tâches et mouvements sur fiches.
- **MOTION 3** : chorégraphie à l'ouverture et à chaque changement de rubrique (mise en registre), changement de face en glissement de feuille, biffure des tâches. Le reste ne bouge pas.

## Les deux faces

| Face | Idée | Fond | Encre | Pigment par défaut | Signal |
|---|---|---|---|---|---|
| **Copie** (claire) | la feuille imprimée | papier vergé `#F2EFE7` | `#15171F` | bleu carbone `oklch(.47 .19 268)` | vermillon `#B2311A` |
| **Carbone** (sombre) | la feuille carbone qui l'a produite | bleu-noir `#0E1020` | papier `#EDE9DE` | même teinte, `L .78` | `#FF8A66` |

La face suit `prefers-color-scheme` tant que la personne n'a pas choisi. Les deux sont complètes (mêmes composants, contrastes vérifiés).

## Motif d'identité

1. **L'intercalaire d'encre** : l'onglet actif de la tranche est un aplat d'encre qui dépasse de 14 px dans la page, biseauté comme l'onglet d'un classeur. Il glisse d'une rubrique à l'autre. En mobile, la tranche devient une barre d'onglets et l'intercalaire dépasse vers le haut.
2. **Le hors-registre** : ce qui compte le plus est imprimé deux fois. Bouton principal : encre pleine et contre-épreuve en pigment décalée de 3 px ; à l'appui, il rejoint son ombre. Élément focal : ombre hachurée au pigment décalée de 10 px. Grands titres : à l'arrivée, deux passages de couleur (pigment et vermillon) décalés qui se rejoignent dans l'encre.
3. **La typographie de registre** : folios (`Fo. 01`), points de conduite entre libellé et valeur, heures et montants en chasse fixe, filets d'encre de 2 px sous les en-têtes.

## Décisions (une ligne chacune)

| Sujet | Décision | Raison |
|---|---|---|
| Couleur | Papier + encre + un pigment + un signal | Deux couleurs de base et un accent : le pigment porte la marque, le vermillon est réservé à ce qui demande une action (retard, erreur, destruction, tampon). |
| Pigment interchangeable | Teinte, chroma et luminance OKLCH en variables | Une seule valeur change la marque sans casser les contrastes, parce que la luminance est fixée par face. |
| Typo texte | Schibsted Grotesk (OFL) | Grotesque dessinée pour un groupe de presse : héritage de l'imprimé, robuste en petite taille, graisse 800 assez dense pour le chiffre focal. |
| Typo données | IBM Plex Mono (OFL) | Filiation directe avec les machines à écrire de bureau, donc avec le duplicata ; chiffres tabulaires pour les colonnes et les heures. Jamais en titre. |
| Capitales espacées | Uniquement dans le tampon « Spécimen » | C'est la gravure d'un tampon encreur ; partout ailleurs, bas de casse. |
| Tampon « Spécimen » | Visible sur la vue d'ensemble | Dit honnêtement que chiffres, noms et adresses sont fictifs, dans le vocabulaire de l'épreuve. |
| Ombres | Décalage franc sans flou, deux éléments seulement | Une ombre d'impression marque la hiérarchie (focal, action principale). Les calques flottants (tiroir, palette, dialogues) ont une ombre douce d'élévation, rien d'autre. |
| Hachures et trames | Aire du graphique, répartition par offre | Distinguent les séries sans dépendre de la couleur (plein, hachuré, pointillé) et rappellent les trames d'imprimerie. |
| Grain | Une couche de bruit fixe sous le contenu | Donne la matière du papier ; ne passe jamais sous le texte d'une fiche. |
| Flou | Barre supérieure uniquement | Garde la barre lisible quand le contenu défile dessous. |
| Rayons | 3 px contrôles, 4 px fiches, 8 px calques ; pilule réservée aux pastilles et avatars | La hiérarchie passe aussi par la forme. Trois variantes livrées : Net, Doux, Franc. |
| Pastilles d'état | Forme + couleur | Actif = point plein, Essai = contour pointillé (provisoire, comme une perforation), Retard = losange vermillon. Lisible sans couleur. |
| Cartes | Pas de grille de cartes identiques | Chaque bloc a la forme de son contenu : fiche focale, registre, pile de tâches, barre de répartition, journal. |
| Icônes | Jeu dessiné pour Carbone, traits carrés | Géométrie de filets et de casses, cohérente avec la typo ; pas de bibliothèque arrondie générique. |
| Logo | `AD` dans un cartouche, mention « Démonstration » | Aucun logo inventé : le cartouche est un emplacement, à remplacer par la marque du produit. |

## Mouvement

| Moment | Geste | Pourquoi |
|---|---|---|
| Ouverture, changement de rubrique | **Mise en registre** : chaque bloc passe sous la presse (découpe de haut en bas, 760 ms puis 520 ms, décalage 90 puis 45 ms), titres et chiffre focal arrivent hors registre puis se calent | Donne l'ordre de lecture (titre, chiffre focal, registre, tâches) et signe l'identité. Rien n'est bloqué pendant ce temps. |
| Courbe | Tracé de la ligne (1,1 s), puis hachure | Le regard suit l'évolution avant de lire la valeur. |
| Onglet | L'intercalaire glisse (520 ms, `cubic-bezier(.7,0,.15,1)`) | Montre d'où l'on vient et où l'on va. |
| Changement de face | La nouvelle feuille glisse par-dessus l'ancienne (View Transitions), bord d'attaque marqué au pigment | Le changement de face est un changement de feuille. Repli sans animation si l'API manque. |
| Tâche traitée | Biffure d'encre, puis retrait | Confirme l'action avant que la ligne disparaisse ; annulation possible. |
| Tiroir, toasts | Glissement de feuille, découpe | Même famille de gestes que l'ouverture. |
| Mouvement réduit | Tout est posé immédiatement | `prefers-reduced-motion` coupe la mise en registre, le tracé et les transitions. |

## Contrastes mesurés

Audit axe-core 4.14 (règles WCAG 2 A/AA) : **0 violation** sur les 4 vues dans les 2 faces, et sur 3 vues × 2 faces pour chacun des pigments Sapin, Prune, Ocre et Graphite. Paires principales (calcul WCAG) :

| Paire | Ratio |
|---|---|
| Encre sur papier | 15,6:1 |
| Texte secondaire `#474A57` sur papier | 7,7:1 |
| Légende `#5E6170` sur papier / sur creux `#E7E2D6` | 5,3:1 / 4,8:1 |
| Vermillon `#B2311A` sur papier / sur aplat `#F9E4DC` | 5,5:1 / 5,1:1 |
| Légende sombre `#9C9EB3` sur `#0E1020` / sur fiche `#151A2E` | 7,1:1 / 6,5:1 |
| Signal sombre `#FF8A66` sur fiche / sur aplat | 7,5:1 / 6,7:1 |

Calcul sur les tokens et audit automatique : ce n'est pas une déclaration de conformité WCAG.

## Réutiliser

Voir [SKILL.md](SKILL.md) pour appliquer Carbone UI à un nouveau produit, et [starter.html](starter.html) pour partir d'une coque vide.
