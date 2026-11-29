# Vector UI — Charte graphique et instrumentation synoptique

## 1. Philosophie et signature visuelle

**Vector UI** est une direction artistique d'**instrumentation synoptique et de télémétrie opérationnelle**, conçue pour les centres d'opérations de sécurité (SOC), salles de supervision réseau (NOC), plateformes d'observabilité distribuée et consoles d'infrastructures critiques.

Elle puise ses références dans l'avionique civile (EUROCONTROL), les oscilloscopes d'ingénierie (Rohde & Schwarz, Tektronix) et les tableaux de contrôle ferroviaire :
- **Zéro folklore cyberpunk** : aucun halo néon (`box-shadow` coloré), aucun dégradé bleu-violet, aucune grille laser décorative en arrière-plan. La lisibilité soutenue pendant un quart de veille de huit heures prime sur l'effet dramatique.
- **Causalité spatiale plutôt que cartes KPI** : les métriques ne flottent pas dans quatre boîtes arrondies ; elles résident dans un **bandeau de posture horizontal continu** (`.vec-posture-strip`), une **carte topologique orthogonale zonée** (`.vec-topo-svg`) et un **inspecteur synoptique couplé**.
- **Reconnaissance sans couleur ni logo** : même en niveaux de gris et sans marque, Vector UI se distingue immédiatement de Nexora UI (ITSM tabulaire), Axiom UI (analytique) et Forma UI (éditorial suisse) par son **cadre d'instrument supérieur avec horloge UTC**, son **bandeau de posture cloisonné**, ses **schémas réseau orthogonaux à coudes `r=8`** avec légende horizontale intégrée, ses **couloirs de corrélation temporelle (swimlanes)** et ses **glyphes géométriques de sévérité (`◆ SEV-1`, `▲ SEV-2`, `■ SEV-3`, `● Nominal`)**.

### Pistes créatives explorées et arbitrages

1. *Esthétique « Matrix / Cyber-Glow » (noir pur `#000000`, lueurs cyan/magenta, police 100 % monospace)* — **Écartée** : cliché génératif fatigant pour la rétine (halation sur écran OLED) et illisible sur les intitulés humains.
2. *Dashboard SaaS en tuiles métriques arrondies* — **Écartée** : masque la propagation d'un incident entre zones réseau et se confond avec un outil BI classique.
3. **Synoptique basalte et vélin technique à routage orthogonal (retenue)** — Hiérarchie calme en basalte mat (`#0B0F14` / `#111720`), signaux chromatiques réservés aux écarts réels (`1–2` foyers d'alerte maximum sur un schéma), mode jour NOC haute clarté (`#EEF2F6` / `#F8FAFC`).

---

## 2. Cas d'utilisation

| Recommandé | Déconseillé |
|---|---|
| Supervision d'infrastructures cloud, Kubernetes, BGP, DNS, pare-feu | Sites éditoriaux, presse ou documentation publique (préférer Gazette UI ou Forma UI) |
| Cybersécurité : SIEM, SOAR, EDR, triage d'incidents SOC, matrices Zero-Trust | CRM commercial ou gestion de portefeuille client (préférer Velora UI) |
| Observabilité : traces distribuées (APM), corrélation de logs, SLO/SLI | Boutiques e-commerce et catalogues visuels (préférer Opaline UI) |
| Systèmes industriels, énergie, télécoms et salles de commandement | Applications mobiles grand public de bien-être ou d'apprentissage |

---

## 3. Identité graphique, logotype et iconographie

- **Logotype** ([`vector-mark.svg`](assets/vector-mark.svg)) : réticule carré à coins techniques `4 px` traversé par une trace vectorielle brisée reliant trois nœuds d'état (entrée, foyer d'alerte, sortie nominale).
- **Glyphes géométriques d'état** (indépendants de la couleur, conformes WCAG 1.4.1) :
  - `◆` Losange plein : critique (`SEV-1`) ou violation de politique.
  - `▲` Triangle : dégradation majeure (`SEV-2`) ou dépassement de seuil de latence.
  - `■` Carré : alerte mineure (`SEV-3`) ou nœud confiné en quarantaine.
  - `●` Disque : liaison mTLS ou service nominal.
- **Règles de tracé topologique** (issues du référentiel `diagram-design`) :
  1. Connecteurs **exclusivement orthogonaux** (droites ou coudes arrondis `r=8`, zéro diagonale).
  2. Flèches tracées **avant** les boîtes de nœuds.
  3. Étiquettes d'arêtes posées sur un **masque opaque** (`--vec-surface`) espacé d'au moins `6 px` du trait.
  4. Points d'attache distincts espacés d'au moins `16 px` sur un même bord.
  5. Budget maximal de **9 nœuds** par vue synoptique et **légende horizontale dédiée** en pied de `viewBox`.

---

## 4. Colorimétrie (Primitives et Sémantique)

Source unique : [`tokens.json`](tokens.json) et [`tokens.css`](tokens.css).

| Rôle sémantique | Salle de veille (`dark`, défaut) | Mode jour NOC (`light`) | Contraste mesuré sur surface |
|---|---|---|---|
| `--vec-bg` | `#0B0F14` (Basalte 950) | `#EEF2F6` (Vélin technique) | — |
| `--vec-surface` | `#111720` (Basalte 900) | `#F8FAFC` | — |
| `--vec-fg` (texte primaire) | `#E8EEF5` | `#0F172A` | **14,9:1** (sombre) / **16,1:1** (clair) |
| `--vec-fg-secondary` | `#B6C5D6` | `#1E293B` | **9,6:1** (sombre) / **12,8:1** (clair) |
| `--vec-fg-muted` | `#93A6BC` | `#334155` | **6,5:1** (sombre) / **9,4:1** (clair) |
| `--vec-accent` (sélection / action) | `#38BDF8` (texte `#0B0F14`) | `#0369A1` (texte `#FFFFFF`) | **9,2:1** / **5,9:1** |
| `--vec-critical` (`SEV-1`) | `#F87171` sur `#381417` | `#B91C1C` sur `#FEE2E2` | **5,8:1** / **5,7:1** |
| `--vec-warning` (`SEV-2`) | `#FBBF24` sur `#332407` | `#92400E` sur `#FEF3C7` | **8,9:1** / **6,6:1** (`6,4:1` sur vélin) |
| `--vec-nominal` (sain) | `#34D399` sur `#0D2E22` | `#065F46` sur `#D1FAE5` | **7,9:1** / **6,8:1** (`6,7:1` sur surface) |

---

## 5. Typographie (Échelle fixe « Operate »)

Conformément aux principes des interfaces d'exploitation (`impeccable-operate`), Vector UI utilise une **échelle fixe en `rem`** (sans titres fluides `clamp()` géants) pour garantir une densité stable sur moniteurs multi-écrans :
- **Sans-serif technique (`--vec-font-sans`)** : tous les noms humains de services, titres de panneaux, libellés de formulaires et descriptions d'alertes.
- **Chasse fixe tabulaire (`--vec-font-mono`, `tabular-nums`)** : réservée strictement aux adresses IP/CIDR, identifiants de nœuds (`db-ledger-02`), identités SPIFFE, horodatages UTC, durées (`184,0 ms`), tactiques MITRE (`T1078`) et expressions VQL.
- **Échelle** : `12 px` (`xs`), `13 px` (`sm`), `14 px` (`base`), `16 px` (`md`), `19 px` (`lg`), `23 px` (`xl`). Casse phrase obligatoire hors acronymes protocolaires (`UTC`, `TLS`, `OIDC`, `SIEM`, `SEV-1`).

---

## 6. Architecture, grilles et rayons

- **Conteneur maximal** : `1480 px` centré, gouttières compactes `clamp(14px, 2.4vw, 32px)`.
- **Rayons techniques serrés** : `--vec-radius-xs: 2px` sur les contrôles, badges et cellules ; `--vec-radius-sm: 4px` sur les panneaux synoptiques et dialogues.
- **Trois surfaces métier complémentaires** :
  1. *Topologie et flux (`8.2fr / 3.8fr`)* : synoptique réseau interactif + inspecteur de nœud avec confinement mTLS réversible.
  2. *Corrélation cyber (`1fr` empilé)* : chronologie multi-couches (swimlanes) + barre de requête VQL + file de triage SOC et modale d'exécution de playbook.
  3. *Traces et matrice mTLS (`7fr / 5fr`)* : cascade temporelle de spans distribués + matrice interactive d'autorisation SPIFFE avec journal d'audit en direct.

---

## 7. Composants, états et ergonomie d'intervention

1. **Action réversible plutôt que confirmation bloquante** : l'isolement d'un nœud (`Isoler le nœud en quarantaine mTLS`) s'applique immédiatement, met à jour la posture globale et affiche un bandeau d'état avec bouton **`Annuler l'action`**.
2. **Modale protégée pour l'audit réglementaire** : l'exécution d'un playbook SOC exige un motif d'opérateur tracé (`<dialog>` natif, validation `aria-invalid`, restitution du focus à la fermeture).
3. **États complets** : flux nominal, squelettes de chargement sans scintillement agressif, panne de collecteur (`role="alert"` + `Reconnecter le collecteur`), recherche VQL sans résultat, état `:disabled` explicite (`Redémarrage matériel IPMI`) et états `[aria-pressed="true"]` contrastés.

---

## 8. Accessibilité, responsive et anti-slop

- **Accessibilité** : contrat SVG accessible (`role="img"`, `<title>` premier enfant + `<desc>`), barre de puces clavier dédiée sous le synoptique pour sélectionner chaque nœud sans souris, `tablist` WAI-ARIA complet (`ArrowLeft`/`ArrowRight`/`Home`/`End`), contrastes WCAG AA `≥ 5,1:1` dans les deux thèmes, `prefers-reduced-motion: reduce`.
- **Responsive** : conteneur `.vec-diagram-scroll` (`overflow-x: auto` local au schéma pour préserver la géométrie topologique sans jamais faire déborder la page sur `375 px`), cibles tactiles portées à `≥ 44 px` sous `960 px` ou pointeur tactile.

| Conforme Vector UI | Contre-exemple interdit |
|---|---|
| Fond basalte mat `#0B0F14`, bordures franches `1 px`, zéro ombre | Cartes noires flottantes avec `box-shadow: 0 0 24px #00ffff` |
| Monospace sur `10.24.9.12:5432`, sans-serif sur `Cluster PostgreSQL` | Composer toute l'interface en police terminal verte ou JetBrains Mono |
| Connecteurs orthogonaux coudés `r=8` et légende en bande basse | Flèches diagonales croisées traversant les boîtes de nœuds |
