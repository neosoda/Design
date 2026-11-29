---
name: vector-ui
description: Appliquer le système de design Vector UI aux interfaces de supervision (NOC), cybersécurité (SOC/SIEM), observabilité distribuée, infrastructures cloud et topologies réseau.
---

# Skill — Vector UI (Supervision synoptique, cybersécurité et observabilité)

## Quand activer ce skill

Activer **Vector UI** pour tout outil opérationnel à haute densité technique : consoles SOC/SIEM, cartes de maillage de services, observabilité (APM, logs, métriques), pare-feu, orchestrateurs d'infrastructure ou supervision industrielle (mode *Operate*).

## Fichiers de référence à lire

1. [`DESIGN.md`](DESIGN.md) — philosophie synoptique, règles de schémas orthogonaux, hiérarchie chromatique et anti-slop.
2. [`tokens.css`](tokens.css) et [`tokens.json`](tokens.json) — mode sombre par défaut (*Salle de veille*) et mode clair (*Jour NOC*).
3. [`components.css`](components.css) et [`motion.css`](motion.css) — bandeaux de posture, panneaux, tables d'alertes, cascades de spans et matrices mTLS.
4. [`examples/shadcn-tailwind.css`](examples/shadcn-tailwind.css) — adaptateur React / Next.js / Tailwind v4 / shadcn/ui.

## Règles d'ingénierie graphique impératives

1. **Bannir le néon décoratif** : aucune lueur `box-shadow` cyan ou violette, aucun dégradé de fond, aucun rayon mou (`2 px` et `4 px` uniquement).
2. **Séparer prose et télémétrie** : utiliser `--vec-font-sans` pour les intitulés humains et réserver `--vec-font-mono` (`tabular-nums`) aux IP, ports, identifiants, horodatages UTC, latences et requêtes de filtrage.
3. **Sévérité multi-modale** : toujours associer forme géométrique et libellé explicite (`◆ SEV-1`, `▲ SEV-2`, `■ SEV-3`, `● Nominal`) — ne jamais coder une alerte par la couleur seule.
4. **Topologies orthogonales accessibles** : tracer les connecteurs à angles droits (`r=8`) avant les nœuds, masquer les étiquettes d'arêtes, limiter chaque schéma à `≤ 9` nœuds, inclure `<title>` + `<desc>` + `role="img"` et doubler la sélection graphique par des contrôles clavier accessibles.
5. **Ergonomie de crise** : privilégier l'action immédiate réversible avec annulation (`Annuler l'action`) ou la modale `<dialog>` à motif d'audit tracé ; garantir `≥ 44 px` de zone tactile sur mobile et `0 px` de débordement de page.
