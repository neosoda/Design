# Prompt d'application — Vector UI

Utilisez ce prompt pour appliquer la direction artistique **Vector UI** à une application de supervision, de cybersécurité, d'observabilité ou d'infrastructure existante ou nouvelle.

---

```markdown
Applique intégralement le système de design **Vector UI** (instrumentation synoptique pour supervision NOC, cybersécurité SOC, observabilité et topologies réseau) à ce projet, sans altérer aucune logique métier ni route existante.

### 1. Palette et tokens (`--vec-*`)
- Thème par défaut `dark` (Salle de veille) : fond `#0B0F14`, surface `#111720`, surface haute `#17202B`, texte primaire `#E8EEF5`, secondaire `#B6C5D6`, atténué `#93A6BC`, bordure `#2B3A4D`, bordure forte `#43566D`, accent `#38BDF8` (texte `#0B0F14`).
- Thème `light` (`[data-theme="light"]`, Mode jour NOC) : fond `#EEF2F6`, surface `#F8FAFC`, surface haute `#E2E8F0`, texte `#0F172A`, secondaire `#1E293B`, atténué `#334155`, bordure `#CBD5E1`, accent `#0369A1` (texte `#FFFFFF`).
- Sévérités sémantiques : critique `#F87171` / `#B91C1C`, avertissement `#FBBF24` / `#92400E`, nominal `#34D399` / `#065F46`.
- Rayons stricts : `2px` sur contrôles et badges, `4px` sur panneaux. Zéro ombre lumineuse (aucun `box-shadow` néon), zéro glassmorphism, zéro dégradé décoratif.

### 2. Typographie et hiérarchie « Operate »
- Échelle fixe en `rem` (`12px`, `13px`, `14px`, `16px`, `19px`, `23px`) sans titres fluides surdimensionnés.
- Police sans-serif technique (`Inter`, `system-ui`) pour la navigation, les titres et descriptions ; chasse fixe tabulaire (`IBM Plex Mono`, `tabular-nums`) exclusivement pour les IP/CIDR, ports, latences, identifiants, horodatages UTC et filtres de requête.
- Casse phrase partout (aucun eyebrow en majuscules espacées, aucun séparateur par point médian `·`).

### 3. Composition et composants métier
- Remplace les grilles de cartes KPI génériques par un bandeau de posture horizontal cloisonné (`1px` de bordure) sous l'en-tête d'instrument.
- Couple toute carte topologique (connecteurs orthogonaux `r=8`, `≤ 9` nœuds, légende en bande basse, conteneur `overflow-x: auto` local) à un inspecteur latéral détaillant métriques et actions de confinement.
- Accompagne chaque niveau de sévérité d'un glyphe géométrique (`◆ SEV-1`, `▲ SEV-2`, `■ SEV-3`, `● Nominal`).
- Fournis tous les états : nominal, chargement squelette sobre, panne de flux (`role="alert"` + action de reconnexion), filtre vide, `:disabled`, `[aria-pressed="true"]`, `prefers-reduced-motion: reduce` et cibles mobiles `≥ 44px`.
```
