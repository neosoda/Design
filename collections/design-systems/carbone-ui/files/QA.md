# Recette Carbone UI (4 décembre 2026)

Tests réellement exécutés sur `prototype.html`, avec Chromium piloté par Playwright (Node).

## Parcours automatisés : [`tests/flows.mjs`](tests/flows.mjs)

Résultat : **PASS, 99 / 99 vérifications (dont 8 audits axe), 0 erreur JavaScript ou console.**

```sh
python collections/design-systems/carbone-ui/files/build.py
NODE_PATH=$(npm root -g) node collections/design-systems/carbone-ui/files/tests/flows.mjs
# AXE=/chemin/axe.min.js pour l'audit axe-core ; SHOTS=/tmp/carbone/ pour les captures ; CHROMIUM_PATH=... si besoin
```

Couverture : mise en registre (pendant puis terminée), polices embarquées, face suivant le système, revenu mensuel calculé à partir des fiches (8 270 €), registre, pastille de menu ; graphique au clavier (focus, flèches, Début, annonce `aria-live`), au survol, période 6 / 12 mois ; tâches (biffure, retrait, annulation, pile vide, rétablissement) ; lien « Voir les retards » vers la liste filtrée avec focus sur le titre ; recherche sans accents, aucun résultat, effacement ; tri et `aria-sort` ; états simulés chargement (retour automatique), erreur (Réessayer), base vide ; sélection multiple, état intermédiaire, « Marquer à jour », tout sélectionner, désélectionner ; export CSV (14 lignes + en-tête) ; tiroir ouvert au clavier, onglets ARIA aux flèches, note vide refusée puis ajoutée, règlement depuis la fiche, Échap et retour du focus, ouverture par clic de ligne ; nouvelle fiche (validation, focus sur la première erreur, création, revenu + 1 450 €, journal alimenté, annulation) ; journal (filtre, chargement occupé, pages, fin) ; palette `Ctrl K` et `/` (recherche sans accents, Entrée, aucun résultat, Échap, ouverture d'une fiche client) ; marque (pigment, forme, densité, tokens générés et copiés) ; profil (validation, enregistrement, tranche à jour) ; face Carbone ; réglages mémorisés après rechargement ; réinitialisation ; noms accessibles ; audit axe des 4 vues dans les 2 faces ; débordement à 1280, 1024 et 390 px ; cibles mobiles ; mouvement réduit.

## Mises en page

| Contrôle | Résultat |
|---|---|
| 1280×800, 1024×768, 390×844, 4 vues chacune | 0 débordement horizontal |
| Mobile | tranche transformée en barre d'onglets, cibles ≥ 40 px, bascule de face dans la barre |
| `prefers-reduced-motion: reduce` | aucune mise en registre, courbe tracée d'emblée |
| Pigments Sapin, Prune, Ocre, Graphite × 2 faces × 3 vues | axe `color-contrast` : 0 violation |

Défauts corrigés pendant la recette :

1. Folios de la tranche à 75 % d'opacité : contraste insuffisant (axe). Couleur `--ink-3` pleine.
2. Pastille « En retard » à 4,15:1 : vermillon assombri `#B2311A`, aplat éclairci (5,1:1).
3. Tampon « Spécimen » à 90 % d'opacité : opacité retirée.
4. Bloc de tokens défilant inaccessible au clavier : `tabindex="0"`.
5. Après un règlement depuis la fiche, la liste se redessine et le bouton d'origine disparaît : le focus revient sur le bouton recréé de la même fiche.
6. Ombre hachurée du focal qui recouvrait la fiche pendant l'animation (contexte d'empilement créé par `clip-path`) : ombre portée par un conteneur isolé.
7. Libellés de la tranche sur deux lignes à 1024 px : corps réduit, troncature, raccourci clavier masqué.
8. Mois du graphique qui se chevauchaient à 390 px : espacement des étiquettes calculé selon la largeur.
9. Barre d'outils des clients sur deux lignes à 1280 px : champ de recherche flexible.

## Filtre antislop (mode « pendant », demande explicite de Neo)

### Bloc 1 : barrière dure

| Règle | Résultat | Preuve |
|---|---|---|
| R-02 tiret cadratin | PASS | `grep -c "—" prototype.html` : 0 |
| R-03 mobile | PASS | 0 débordement sur 4 vues à 390 px, cibles ≥ 40 px |
| R-17 / R-36 / R-38 chiffres et affirmations | PASS | Chiffres du jour calculés depuis les fiches fictives, historique du graphique synthétique ; tampon « Spécimen » visible ; aucune certification, aucune performance annoncée |
| R-18 témoignages | PASS | Aucun |
| R-23 éléments visuels | PASS | Logo remplacé par un cartouche d'initiales, avatar à initiales, espace nommé « Démonstration » |
| R-24 / R-26 navigation et contrôles | PASS | 4 rubriques existantes ; chaque bouton testé ci-dessous |
| R-25 contraste | PASS | axe 0 violation, tableau dans DESIGN.md |
| R-27 états | PASS | chargement, vide, aucun résultat, erreur dans Clients ; pile vide ; journal vide par filtre |
| R-28 FAQ | PASS | Aucune |
| R-32 clavier | PASS | Tab, Entrée, Échap, flèches (graphique, onglets, palette) testés |
| R-33 patch par script | PASS | `build.py` assemble des sources, il ne réécrit aucun style |
| R-34 deux faces | PASS | 4 vues auditées dans chaque face |
| R-35 exécution et clic | PASS | parcours ci-dessous |
| R-37 direction | PASS | Direction écrite par Claude à partir du brief de Neo (moderne, unique, travaillée), consignée dans DESIGN.md |

Parcours cliqué (extrait des 99 vérifications) : Nouvelle fiche → dialogue, erreurs, création, toast Annuler ; Voir les retards → Clients filtrés ; Exporter CSV → fichier téléchargé ; Simuler → 4 états ; Réessayer → chargement puis données ; ligne → tiroir ; Marquer comme réglé → compteurs à jour ; Copier l'e-mail → presse-papiers ; Archiver → toast Annuler ; onglets de fiche → panneaux ; Ajouter la note → liste ; Charger les jours précédents → 2 pages puis fin ; palette → navigation et fiche ; Copie / Carbone → face ; pigments, forme, densité → tokens ; Copier les tokens → presse-papiers ; Enregistrer le profil → tranche ; Réinitialiser → dialogue puis état d'origine.

### Bloc 2 : technique avec raison écrite

Hachures et trames (séries sans couleur), ombres franches (deux éléments), flou (barre seule), grain (une couche), capitales (tampon seul), icônes dessinées : raisons dans [DESIGN.md](DESIGN.md#décisions-une-ligne-chacune). Pas de dégradé de fond, pas de halo, pas de badge décoratif. **PASS**

### Bloc 3 : vie

Réglages déclarés (ENERGY 3 / RHYTHM 2 / MOTION 3) ; un focal par écran (chiffre, liste, journal, épreuve) ; un accent (pigment) et un signal réservé ; motif d'identité (intercalaire d'encre, hors-registre, folios). **PASS**

### Bloc 4 : métier et cohérence

Pas de mise en page de modèle (ni bento, ni rangée de cartes identiques, ni « trusted by ») ; boutons précis (« Créer la fiche », « Marquer comme réglé », « Exporter CSV ») ; aucun mot creux ; deux couleurs de base et un accent ; ne copie pas un produit connu. **PASS**
