# Portfolio 2025 — macOS dans le navigateur

Mon portfolio, pensé comme un bureau **macOS** qui tourne dans le navigateur : barre de menus, Dock, fenêtres déplaçables et redimensionnables, terminal interactif… Chaque projet s'ouvre comme une application.

🔗 **Démo : [portfolio.cheznestor.fr](https://portfolio.cheznestor.fr)**

![Bureau du portfolio](docs/screenshots/desktop.png)

## Aperçu

| Fenêtre projet | Terminal interactif |
| --- | --- |
| ![Fenêtre projet](docs/screenshots/project-window.png) | ![Terminal](docs/screenshots/terminal.png) |

## Fonctionnalités

- **Bureau façon macOS** : barre de menus avec l'app active et l'horloge, fond d'écran, curseurs personnalisés
- **Dock** avec infobulles et indicateur des applications ouvertes
- **Gestionnaire de fenêtres** : déplacement, redimensionnement, mise au premier plan, boutons fermer / réduire / plein écran
- **Applications projets** : WhatsWeb, Home Server, RootMe, OkNestor — chacune avec sa fiche (contexte, défi, solution, apprentissages)
- **Terminal** : `help`, `ls`, `cd`, `cat`, `clear`, historique avec ↑ / ↓ et autocomplétion avec Tab
- **Contact** inspiré de l'app Contacts de macOS, et accès direct au CV
- **Design system** documenté dans Storybook (atomes / molécules)

## Stack

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev)
- [SCSS](https://sass-lang.com)
- [GSAP](https://gsap.com) pour les animations
- [interact.js](https://interactjs.io) pour le drag & resize des fenêtres
- [Storybook](https://storybook.js.org) pour le design system

## Lancer le projet

```bash
pnpm install
pnpm dev              # serveur de dev
pnpm build            # build de production
pnpm storybook        # Storybook sur http://localhost:6006
```

## Structure

```
src/
├── design-system/
│   ├── atoms/        # icônes d'app, contrôles de fenêtre, items de menu…
│   ├── molecules/    # app (fenêtre), dock, terminal, contact, window_server
│   └── projects/     # contenu de chaque projet présenté
├── assets/           # fond d'écran, polices SF, curseurs
├── css/              # styles globaux
└── default_apps.tsx  # applications affichées dans le Dock
```

## Note

Projet réalisé fin 2024 / début 2025. Sur mobile, une page « site en construction » s'affiche à la place du bureau.
