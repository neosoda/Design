# Recette navigateur et contrôle qualité — Vector UI

## 1. Méthodologie et skills exploités

- **Skills Agent Commons chargés et appliqués** : `universal-product-engineering`, `diagram-design` (règles §6 de routage orthogonal et contrat SVG accessible), `impeccable` (`craft-floor`, `operate`), `hallmark`, `ux-psychology`, `design-is` (Dieter Rams), `design-system`, `frontend-a11y`, `browser-qa`, `verification-loop`, `100x-judge`.
- **Environnement d'exécution réel** : Playwright Python + Google Chrome headless sous Ubuntu 24.04 (`1440×900`, `768×1024`, `375×812`, zoom `200 %`, `prefers-reduced-motion: reduce`, modes `dark` Salle de veille et `light` Jour NOC).

---

## 2. Résultats des tests automatisés et navigateur

- **Synchronisation des sources et hygiène** (`python3 files/tests/smoke.py`) :
  - Correspondance stricte entre `tokens.css` + `components.css` + `motion.css` et `prototype.html`.
  - `0` attribut `style="..."` en ligne, `0` chaîne méta à point médian (`·`), `0` *eyebrow* en capitales espacées.
  - Contrat SVG accessible vérifié : `<svg role="img" aria-labelledby="vec-topo-title vec-topo-desc">` avec `<title>` premier enfant, connecteurs orthogonaux `r=8` tracés avant les 7 nœuds, masques opaques sur étiquettes d'arêtes et légende horizontale intégrée.
- **Parcours E2E vérifiés** :
  - Sélection interactive de nœud sur la carte topologique et par puces clavier accessibles (`waf-edge-01`, `db-ledger-02`) avec mise à jour immédiate de l'inspecteur.
  - Action réversible **`Isoler le nœud en quarantaine mTLS`** → mise à jour de la posture globale et de la carte → bouton **`Annuler l'action`** restaurant l'état initial.
  - Navigation clavier WAI-ARIA `tablist` (`ArrowRight`, `ArrowLeft`, `Home`, `End`) dans `<nav>`.
  - Filtrage VQL temps réel (`T1078` → `1 alerte affichée`), état vide avec réinitialisation directe, panne de collecteur simulée (`role="alert"`) → reconnexion, exécution d'un playbook en modale `<dialog>` avec validation de motif d'audit (`aria-invalid`) et restitution du focus.
  - Cascade de trace distribuée (`7f9a-44c1`) et bascule directe dans la matrice d'autorisation mTLS avec écriture au journal d'audit.
- **Audit WCAG AA et responsive sur rendu réel Chromium** :
  - `0` erreur console, `0` `pageerror`, `0` contrôle anonyme.
  - Mode Salle de veille (`dark`) : **0 échec de contraste**, ratio minimal mesuré **5,93:1** sur les 3 surfaces (`Topologie`, `SOC`, `Traces`).
  - Mode Jour NOC (`light`) : **0 échec de contraste** (HTML et `<text>` SVG inclus), ratio minimal mesuré **5,27:1** (seuil WCAG AA `4,5:1`).
  - Mobile (`375×812`), tablette (`768×1024`) et zoom `200 %` : **100 % des contrôles ≥ 44 px**, `0 px` de débordement droit des panneaux et `0` collision interne des cellules de posture.

---

## 3. Critique graphique indépendante (`art-critic-judge`)

- **Cycle 1 (audit initial aveugle)** : `75 / 100` (Rams `22 / 30`) — 3 bloquants et 5 majeurs identifiés (jauges SVG rognées par `display: inline`, débordement droit des panneaux sous `1080 px` / zoom `200 %`, contrastes SVG `< 4,5:1` en mode jour NOC, couloirs de corrélation non proportionnels, croisement d'arête topologique, sélection SVG statique, libellés dupliqués).
- **Cycle 2 (contre-expertise)** : `89 / 100` (Rams `28 / 30`) — 1 bloquant résiduel sur mobile `375 px` (débordement du badge long `SEV-1 Dégradation enclave` dans `.vec-posture-cell`) et 2 mineurs (`aria-label` post-clic WCAG 2.5.3, synchronisation `PROMPT.md`/`QA.md`).
- **Cycle 3 (validation finale)** : **Verdict `SHIP` — Score Design Studio `96 / 100` (Dieter Rams `29 / 30`), `0` bloquant, `0` majeur, `0` mineur** (Originalité `19/20`, Qualité graphique `19/20`, Ergonomie `14/15`, Composants `14/15`, Accessibilité `10/10`, Responsive `10/10`, Documentation `10/10`).
