# Recette Orbe CRM (4 décembre 2026)

Tests réellement exécutés sur `prototype.html`, avec Chromium (Google Chrome headless) piloté par Playwright.

## Parcours automatisés : [`tests/flows.py`](tests/flows.py)

Résultat : **PASS, 72 / 72 vérifications, 0 erreur JavaScript ou console** (deux exécutions consécutives).

Couverture : fin de l'intro, compteur de la jauge ; tuiles de mesure et bascule Forecast ; lecteur de deal (suivant, précédent, appel avec chrono, blocage du changement pendant l'appel, fin d'appel, réattribution, probabilité au clavier) ; bascules partagées entre Overview et Automations, journal d'exécution ; navigation (`aria-current`, `#hash`) ; Invoices (KPI, badge, filtre, aperçu, Mark paid et recalcul, téléchargement, navigation au clavier dans le tableau) ; Messages (envoi, réponse simulée, non-lus, recherche vide) ; Team (anneaux, classement, validation de l'invitation, Message vers la bonne conversation) ; Pipeline (glisser-déposer, avancer au clavier) ; Contacts (recherche, détail, ajout de tâche) ; Tasks (refus d'une tâche vide, ajout, cocher) ; Calendar (jour, semaine suivante) ; Notifications (tout lire, badge masqué) ; Analytics (plage 12M, info-bulle) ; Ask Orbe (`Ctrl K`, réponse calculée, commande) ; menu de création et formulaire validé ; Settings (environnement, transparence, prénom) et persistance après rechargement ; bouton retour du navigateur ; rail au clavier et info-bulle au focus ; contrôles visibles sans nom accessible : 0.

## Mises en page

| Contrôle | Résultat |
|---|---|
| 1440×900, 1280×720, 1024×768, 768×1024, 390×844 sur les 12 pages | 0 débordement horizontal du document |
| Barre d'onglets visible sans défilement de la page, toutes tailles ≥ 721 px | oui (12 pages) |
| `prefers-reduced-motion: reduce` | contenu lisible immédiatement, compteurs à la valeur finale |

Défauts corrigés pendant la recette :

- le kanban élargissait toute la fenêtre sur mobile (piste de grille implicite) : `grid-template-columns: minmax(0,1fr)` sur la fenêtre ;
- à 1280×720, la barre d'onglets sortait de l'écran : la rangée centrale de la fenêtre et la scène reçoivent des pistes `minmax(0,1fr)` ;
- l'icône de la pastille Forecast s'étirait (sélecteur `.gauge svg` trop large) ;
- la mention « Demo data » chevauchait la carte LIVE à 1280 px : déplacée en haut à gauche.

## Contrastes

Mesure sur le rendu : pour chaque nœud de texte visible des 12 pages, dans les 3 environnements et à 1440×900 et 1280×720, le texte est masqué (transitions coupées), l'arrière-plan réel est échantillonné sous sa boîte (verre, flou et pièce compris), puis le ratio WCAG est calculé avec la couleur et l'opacité calculées. Les textes posés sur des aplats dont le contraste est connu (feuille de facture, boutons pleins, carte verte, tuile bleue, bulle de l'utilisateur, événements) sont mesurés à part.

| Mesure | Résultat |
|---|---|
| Nœuds mesurés | 3 093 |
| Ratio ≥ 4,5:1 | **99,8 %** |
| Minimum | 4,39:1 (légende `--ink-3` sur la ligne sélectionnée de Contacts, environnement Living room) |
| Blanc sur bleu `#3d5afe` | 5,13:1 |
| Encre `#1d1712` sur feuille `#fbf9f6` ; légendes `#6f655d` | 16,9:1 ; 5,4:1 |

Pour y arriver, la fenêtre a été assombrie (opacité 0,58 → 0,76), la lumière de la pièce adoucie, `--ink-2` et `--ink-3` relevés à 88 et 80 %, la carte verte foncée et les textes des pastilles éclaircis. Six nœuds restent entre 4,39 et 4,5:1. Ce calcul ne vaut pas déclaration de conformité WCAG.

## Fidélité à la vidéo

Comparaison visuelle avec les images extraites à 4 i/s : intro (mise au point de la pièce, fenêtre floue qui se précise, compteurs), Overview, survol du rail, transition vers Team, Invoices et Messages. Calendar n'apparaît qu'en cours de chargement : la page est extrapolée, comme Analytics, Notifications, Automations, Settings, Pipeline, Contacts et Tasks.

## Non fait

- Pas de revue par un second agent indépendant.
- Pas de test sur Safari ni Firefox : le prototype utilise `backdrop-filter`, `color-mix()`, `<dialog>`, les propriétés `translate`/`scale` et `writing-mode` sur un `input range` vertical.
- Pas de test avec lecteur d'écran réel.
