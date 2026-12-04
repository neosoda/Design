# Recette Cadran UI (4 décembre 2026)

Tests réellement exécutés sur `prototype.html` et `starter.html`, avec Chromium piloté par Playwright (Node).

## Parcours automatisés : [`tests/flows.mjs`](tests/flows.mjs)

Résultat : **PASS, 161 / 161 vérifications (dont 34 audits axe), 0 erreur JavaScript ou console.**

```sh
python collections/design-systems/cadran-ui/files/build.py
NODE_PATH=$(npm root -g) node collections/design-systems/cadran-ui/files/tests/flows.mjs
# AXE=/chemin/axe.min.js pour l'audit axe-core ; SHOTS=/tmp/cadran/ pour les captures ; CHROMIUM_PATH=... si besoin
```

Couverture : mise à l'heure (pendant puis terminée), polices embarquées, face suivant le système, pastille de retards, prochain jalon et compte à rebours dans les guichets (avec texte équivalent), charge et réserve de marche calculées depuis les relevés ; échéancier (jalons posés, losanges de retard, aiguille « maintenant », infobulle au focus, ouverture de fiche à l'Entrée, retour du focus) ; graphique au clavier (flèches, Début, annonce `aria-live`) ; « Voir les retards » vers la liste filtrée avec focus sur le titre ; recherche sans accents, aucun résultat, effacement ; tri et `aria-sort` ; menu « Simuler » (focus, Échap) et états chargement (retour automatique), erreur (Réessayer), base vide ; sélection multiple, état intermédiaire, « Décaler d'une semaine » et « Marquer livrées » avec annulation, tout sélectionner, désélectionner ; export CSV (12 lignes + en-tête) ; tiroir au clavier, onglets ARIA aux flèches, note vide refusée puis ajoutée, jalon validé (mouvement enregistré), archivage et annulation, ouverture par clic de ligne ; nouvelle mission (validation, focus sur la première erreur, création, retour du focus, annulation) ; chronographe (refus sans mission puis à zéro, marche, témoin dans le menu, trotteuse, arrêt, remise à zéro, ajout manuel, enregistrement) ; état partagé (charge, réserve de marche et mouvements mis à jour après un relevé) ; relevés (suppression et rétablissement, pages occupées puis fin, toute l'équipe) ; palette `Ctrl K` et `/` (recherche sans accents, Entrée, aucun résultat, flèches, Échap, navigation) ; marque (métal, boîte, densité, tokens générés et copiés) ; profil (validation, enregistrement, rail à jour) ; face Nuit ; réglages mémorisés après rechargement ; réinitialisation (Échap garde les données, confirmation restaure tout) ; noms accessibles ; absence de tiret cadratin ; audit axe des 4 vues dans les 2 faces ; contraste des 4 métaux × 2 faces × 3 vues ; débordement à 1280, 1024 et 390 px ; poussoirs hors du formulaire à 1024 px ; cibles mobiles ≥ 44 px ; tiroir plein écran en mobile ; mouvement réduit ; coque de départ (2 tailles, navigation, bascule de face, axe).

## Mises en page

| Contrôle | Résultat |
|---|---|
| 1280×800, 1024×768, 390×844, 4 vues chacune | 0 débordement horizontal |
| Mobile | rail transformé en barre d'onglets (aiguille vers l'onglet actif), cibles ≥ 44 px, recherche, face et création en icônes nommées, tableau en lignes empilées |
| `prefers-reduced-motion: reduce` | aucune mise à l'heure, aiguilles posées d'emblée, trotteuse d'un pas par seconde |
| Métaux Acier bleui, Or rose, Rhodium, Émail vert × 2 faces × 3 vues | axe `color-contrast` : 0 violation |

Défauts corrigés pendant la recette :

1. Bouton de profil et bascule de face : nom accessible différent du texte visible (axe `label-content-name-mismatch`). Texte visible conservé, complété par un texte masqué.
2. Après validation d'un jalon, le tableau se redessine et le bouton d'origine disparaît : le focus revient sur le bouton recréé de la même mission, dans la vue courante.
3. Toasts masqués par le tiroir ouvert : la zone de toasts passe en couche supérieure (`popover`).
4. Témoin du chronographe qui débordait du rail : la durée est lue par les lecteurs d'écran, seul le point battant reste visible.
5. Poussoirs du chronographe posés sur le formulaire à 1280 px : colonne de l'instrument dimensionnée avec la place des poussoirs.
6. Icône de recherche par-dessus le texte du champ : marge intérieure appliquée au bon sélecteur.
7. Relevés de toute l'équipe trop longs (60 lignes par page) : « Mes relevés » par défaut, toute l'équipe sur demande.
8. Missions en dépassement de budget dès l'ouverture : budgets de démonstration recalés sur le temps déjà saisi.
9. axe-core qui tentait de relire les feuilles de style en `file://` sur la coque de départ : audit lancé sans préchargement.

## Filtre antislop (mode « pendant »)

### Bloc 1 : barrière dure

| Règle | Résultat | Preuve |
|---|---|---|
| R-02 tiret cadratin | PASS | vérification automatique sur la page rendue ; `grep -c "—"` sur les sources : 0 |
| R-03 mobile | PASS | 0 débordement sur 4 vues à 390 px, cibles ≥ 44 px |
| R-17 / R-36 / R-38 chiffres et affirmations | PASS | Charges, heures et retards calculés depuis des relevés fictifs générés ; gravure « Données fictives » visible ; aucune certification ni performance annoncée |
| R-18 témoignages | PASS | Aucun |
| R-23 éléments visuels | PASS | Emplacement « Votre marque » (pas de logo), avatars à initiales, personnes et clients fictifs |
| R-24 / R-26 navigation et contrôles | PASS | 4 rubriques existantes ; chaque bouton testé ci-dessous |
| R-25 contraste | PASS | axe 0 violation, tableau dans DESIGN.md |
| R-27 états | PASS | chargement, vide, aucun résultat, erreur dans Missions ; « rien à surveiller », relevés vides par filtre, fin des relevés |
| R-28 FAQ | PASS | Aucune |
| R-32 clavier | PASS | Tab, Entrée, Échap, flèches (graphique, onglets, palette, menu) testés |
| R-33 patch par script | PASS | `build.py` assemble des sources, il ne réécrit aucun style |
| R-34 deux faces | PASS | 4 vues auditées dans chaque face |
| R-35 exécution et clic | PASS | parcours ci-dessous |
| R-37 direction | PASS | Carte blanche de Neo ; direction écrite par Claude et consignée dans DESIGN.md |

Parcours cliqué (extrait des 161 vérifications) : Nouvelle mission → dialogue, erreurs, création, toast Annuler ; jalon de l'échéancier → fiche ; Voir les retards → Missions filtrées ; Exporter CSV → fichier téléchargé ; Simuler → 3 états ; Réessayer → remontage puis données ; ligne → tiroir ; Chronométrer → Chronographe sur la mission ; Marquer livrée → compteurs à jour ; Archiver → toast Annuler ; onglets de fiche → panneaux ; Ajouter la note → liste ; Démarrer / Arrêter / Remettre à zéro → instrument ; + 15 min, + 1 h → total ; Enregistrer → relevé, charge, réserve, mouvements ; corbeille → toast Annuler ; Charger les jours précédents → pages puis fin ; palette → fiche et rubriques ; phase de lune → face ; métaux, boîtes, densité → tokens ; Copier les tokens → presse-papiers ; Enregistrer le profil → rail ; Réinitialiser → dialogue puis état d'origine.

### Bloc 2 : technique avec raison écrite

Guilloché (focal seul), biseau (bouton principal et poussoirs), luminescence (deux éléments en face Nuit), flou (barre seule), chemin de fer (blocs de lecture), Bodoni Moda (24 px et plus), icônes dessinées : raisons dans [DESIGN.md](DESIGN.md#décisions-une-ligne-chacune). Pas de dégradé de fond de page, pas de badge décoratif, pas de capitales espacées. **PASS**

### Bloc 3 : vie

Réglages déclarés (ENERGY 3 / RHYTHM 2 / MOTION 3) ; un focal par écran (échéancier, tableau, chronographe, marque) ; un accent (métal) et un signal réservé ; motif d'identité (quarts du cadran et aiguille, guichets, chemin de fer). **PASS**

### Bloc 4 : métier et cohérence

Pas de mise en page de modèle (ni bento, ni rangée de fiches identiques) ; boutons précis (« Créer la mission », « Décaler d'une semaine », « Enregistrer 1 h 15 ») ; aucun mot creux ; deux bases et un accent ; ne copie ni une montre ni un produit connu. **PASS**
