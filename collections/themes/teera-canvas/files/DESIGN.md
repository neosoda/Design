# Teera Canvas : charte UX/UI et mouvement

Espace de travail IA collaboratif en mode sombre : une question, des réponses rangées en blocs (tableau, graphique, synthèse) que l'équipe raffine ensemble en direct, puis une page publiée en lecture seule.

## Intention

- **Un seul sujet par écran.** La colonne centrale (720 px) porte la conversation ; tout le reste s'efface en gris.
- **La couleur dit qui.** L'orange braise désigne « nous » (la ligne Teera, la barre Teera, le logo). Le bleu glacier est Lina, la menthe est Noah. Aucune autre couleur vive.
- **Les réponses sont des objets.** Chaque bloc a un titre, une source chiffrée (« 4 sources · 3 credits ») et trois gestes : Refine, copier, épingler.

## Matière

| Rôle | Token | Valeur |
|---|---|---|
| Fond de scène | `--stage` | `#0b0b0b` |
| Application | `--app` | `#141414` |
| Bloc | dégradé blanc 1,8 % → 0,8 % + filet `--line` | `rgb(255 255 255 / .065)` |
| Texte | `--text` / `--text-2` / `--text-3` / `--text-4` | `#ededeb` / `#a3a3a0` / `#9b9b97` / `#858580` |
| Décor seulement | `--text-5` | `#5c5c5a` (séparateurs, raccourcis) |
| Nous | `--ember` | `#ff6a1f` |
| Lina / Noah | `--lina` / `--noah` | `#84cdf2` / `#52e0a6` |
| Bouton principal | `--bone` | `#e9e6df`, texte `#121212` |

Contraste : `--text-4` atteint 5,0:1 sur `--app` et 4,7:1 sur la modale. Les légendes très sombres de la vidéo ont été éclaircies pour rester lisibles.

### Thème clair

`<html data-theme="light">`. Même structure, papier chaud ; toutes les couleurs passent par des tokens (`--fg` est le canal RVB des filets et voiles, `--surface*`, `--primary*`, `--bar-fill`, `--sh-*`).

| Rôle | Sombre | Clair |
|---|---|---|
| Application | `#141414` | `#fafaf8` |
| Surfaces (compositeur, modale, menus) | `#1a1a1a` à `#232323` | `#ffffff` + ombre chaude |
| Texte 1 / 2 / 3 / 4 | `#ededeb` / `#a3a3a0` / `#9b9b97` / `#858580` | `#181816` / `#4a4a46` / `#575752` / `#6b6b66` |
| Bouton principal, interrupteur actif | os `#e9e6df` | encre `#1b1b1a` |
| Barres concurrentes / piste | os / `#2a2a2a` | `#3b3b38` / `#e3e2dc` |
| Nous | `#ff6a1f` | `#e8590c` (3,4:1, graphique) |
| Liseré « is editing », focus | `rgb(132 205 242)` | `rgb(40 146 204)` |

Contraste clair : texte 4 à 5,1:1 sur `#fafaf8`, 4,7:1 sur `#f1f0ec`. Choix : bouton soleil/lune (barre haute), menu « … » → Appearance, Settings → Appearance (Dark, Light, System). Mémorisé dans `localStorage` (`teera-theme`), appliqué avant le premier rendu pour éviter le flash ; « System » suit `prefers-color-scheme` en direct. Le changement fait un fondu de 220 ms limité aux couleurs (fond, texte, bordures, ombres).

## Typographie

- **Geist** (variable 100-900) pour tout le texte. Corps 13 px, message 15 px, titre de canvas 18 px, chiffres clés 32 px / 600 / -0,03 em.
- **JetBrains Mono** 11 px, capitales espacées de 0,08 em, uniquement pour les étiquettes de section (SPACES, TOOL, SEAT / MO). Les nombres restent en Geist tabulaire.

## Composition

- Coque : barre latérale 248 px (repliable en rail de 64 px), barre haute 56 px, colonne 720 px centrée, compositeur flottant en bas avec fondu.
- Présentation : toujours en plein écran, sans cadre ni fond décoratif.
- Échelle : l'interface est composée sur un plan de 1680 × 1000 px puis réduite (CSS `zoom`, entre 0,66 et 1) pour tenir dans la fenêtre, dense comme dans la vidéo. Sous 860 px de large, échelle 1 pour garder des cibles tactiles confortables.
- Blocs : rayon 16 px, en-tête (icône, titre, auteur IA, menu), corps, note d'une phrase, pied (source, actions).
- Dispositions : **Stream** (fil), **Board** (grille de deux colonnes, sans la conversation), **Doc** (lecture : sans cadres, sans compositeur, question en grand titre).

## Composants signature

- **Barre segmentée** : graduations de 3 px tous les 7 px. Une piste sombre jusqu'au maximum de l'échelle, le remplissage révélé par `clip-path: inset()`. Repère vertical à la médiane. Survol : les autres lignes passent à 40 % et une bulle donne l'écart à la médiane.
- **Présence** : pastille « Lina Wong is editing » accrochée au bord du bloc, liseré bleu glacier avec halo, curseurs nommés qui se déplacent dans les blocs, « Noah Lee is writing a follow-up » au-dessus du compositeur, bouton « Follow Lina ».
- **Modale de partage** : invitation avec rôle, liste des accès avec rôle modifiable, accès général, deux interrupteurs, pied « Copy link · Publish as page · Done ».
- **Page publiée** : en-tête de marque, étiquettes « View only » et espace, synthèse en trois chiffres, mêmes blocs sans actions d'édition, mention de provenance et « Report ».

## Mouvement

| Geste | Durée | Courbe | Pourquoi |
|---|---|---|---|
| Arrivée de l'application | 600 ms | `cubic-bezier(.23,1,.32,1)` + flou 6 → 0 px | Installe la scène, une fois |
| Entrées décalées (sidebar, fil) | 520 ms, pas de 18 à 90 ms | même courbe, flou 4 px | Ordre de lecture |
| Remplissage des barres | 1100 ms, 90 ms par ligne | ease-out fort, `clip-path` | Montre le classement |
| Curseurs live | 1700 ms | `cubic-bezier(.77,0,.175,1)` | Mouvement d'une main réelle |
| Modale | 260-300 ms entrée, 160 ms sortie | ease-out, échelle 0,94, flou 6 px | Sortie plus rapide que l'entrée |
| Menus | 150-180 ms, origine au déclencheur | ease-out, échelle 0,96 | Popovers ancrés |
| Changement de disposition | fondu flou 170 ms | ease | Masque la recomposition |
| Pression | 140 ms, échelle 0,97 | ease-out | Retour immédiat |
| Toasts | 400 ms, pile façon Sonner | ease | Interruptibles (transitions, pas de keyframes) |

Aucune animation sur les raccourcis clavier. `prefers-reduced-motion` (ou Settings → Reduce motion) garde les fondus et supprime déplacements, flou, et curseurs animés.

## États

- Chargement : bloc « Thinking… » à texte miroitant, puis le nouveau bloc apparaît et défile en vue.
- Vide : canvas sans bloc, espace sans canvas (avec action « New canvas »).
- Erreur : e-mail d'invitation invalide (liseré corail, secousse de 3 px, `aria-invalid`, message).
- Annulation : suppression de bloc et retrait d'accès proposent « Undo ».

## Accessibilité

Boutons et menus natifs, `aria-pressed`, `aria-checked`, `role="switch"`, `aria-sort` sur le tableau, focus visible bleu glacier, piège de focus dans la modale, Échap ferme menu, modale, page publiée, tiroir puis sélection. Menus navigables aux flèches. Raccourcis : ⌘/Ctrl N nouveau canvas, ⌘/Ctrl K compositeur.
