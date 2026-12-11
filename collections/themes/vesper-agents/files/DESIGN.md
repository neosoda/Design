# Vesper Agents — design & motion

## Composition
Rail indigo 222 px ; zone principale en grille 2:1, agenda et portefeuille à droite. Fond lavande, surfaces blanches, coins 18 px. Le briefing concentre la couleur et le contenu prioritaire. Sous 900 px le rail se réduit et la grille s'empile ; sous 600 px le rail devient un panneau mobile.

## Tokens
- Ink #25213a · muted #77748a · surface #ffffff · paper #f6f5fa
- Accent #7050da · rail #30227c · success #14734e · warning #865b13
- Typographie système sans serif ; 10–27 px ; poids 500–750.
- Échelle de mouvement : 180–250 ms pour les contrôles, 500–700 ms pour les entrées, 1,1 s pour le tracé. Courbe cubic-bezier(.2,.8,.2,1).
- Respect de prefers-reduced-motion ; focus visible ; dialogues natifs ; états lisibles sans couleur seule.

## Patterns
Les décisions dans la politique ont un CTA direct, les décisions sensibles ouvrent une revue. Une confirmation reste annulable 6,5 s. La palette de commandes combine recherche locale, réponse explicitement simulée et raccourcis. Les notifications ont un état lu/non lu. Les chiffres réagissent aux décisions, sans promesse de données en direct.

## Intégration
Porter les tokens en CSS variables ; extraire Sidebar, Briefing, DecisionQueue, AgentMetrics, PortfolioPulse, CommandPalette, Notifications. Remplacer les données fictives par une API et vérifier les permissions côté serveur avant toute action réelle. Ne pas traiter les règles de politique du prototype comme un contrôle d'autorisation.
