# Portfolio — macOS dans le navigateur

Mon portfolio, pensé comme un bureau **macOS** qui tourne dans le navigateur : barre de menus fonctionnelle, Dock, fenêtres déplaçables, Spotlight, terminal interactif… Chaque projet s'ouvre comme une application. Disponible en **français** et en **anglais**.

🔗 **Démo : [portfolio.cheznestor.fr](https://portfolio.cheznestor.fr)**

![Bureau du portfolio](docs/screenshots/desktop.png)

## Aperçu

| Fenêtre projet | Terminal |
| --- | --- |
| ![Fenêtre projet](docs/screenshots/project-window.png) | ![Terminal](docs/screenshots/terminal.png) |

| Spotlight (`⌘K` / `Ctrl+K`) |
| --- |
| ![Spotlight](docs/screenshots/spotlight.png) |

## Fonctionnalités

- **Projets** : une app façon Finder qui liste tous mes projets (perso, école 42, archives), avec recherche. Chaque projet s'ouvre dans sa propre fenêtre : résumé, stack, captures et liens.
- **Gestion des fenêtres** : déplacement, premier plan, fermer / réduire / plein écran ; les apps ouvertes apparaissent dans le Dock.
- **Barre de menus** : menus Apple, Fichier, Édition, Présentation, Aller, Fenêtre et Aide fonctionnels ; menu de saisie (langue), Wi-Fi, profil, centre de contrôle et date.
- **Spotlight** : recherche de projets, apps, liens et actions au clavier.
- **Terminal** : système de fichiers virtuel (`ls`, `cd`, `cat`, `tree`, `pwd`, `open`, `whoami`, `lang`, `history`…), historique avec ↑ / ↓ et complétion avec Tab.
- **Multilingue** : FR / EN avec [i18next](https://www.i18next.com). La langue se change comme une source de saisie macOS, via le badge `FR` / `EN` de la barre de menus. Détection automatique, choix mémorisé, `?lang=en` dans l'URL.
- **Écran verrouillé** et **extinction** depuis le menu Apple.
- **Version mobile** dédiée.
- **Design system** documenté dans Storybook.

## Stack

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org) + [Vite](https://vitejs.dev)
- [SCSS](https://sass-lang.com)
- [GSAP](https://gsap.com) (Draggable) pour les fenêtres
- [i18next](https://www.i18next.com) / react-i18next pour les traductions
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
├── data/projects.ts      # liste des projets : liens, stack, images, icônes
├── i18n/                 # config i18next + traductions (fr.ts, en.ts)
├── desktop/              # gestionnaire de fenêtres (contexte), registre des apps
├── design-system/
│   ├── atoms/            # icônes, contrôles de fenêtre, items de menu…
│   └── molecules/        # fenêtre, dock, barre de menus, finder, terminal,
│                         # spotlight, vue projet, contact…
├── assets/               # fond d'écran, polices, captures des projets
├── App.tsx               # le bureau
└── mobile.tsx            # version mobile
```

## Ajouter un projet

1. Ajouter ses métadonnées dans `src/data/projects.ts` (nom, année, icône, stack, liens, images).
2. Ajouter ses textes dans `src/i18n/locales/fr.ts` et `en.ts`, sous `projects.<slug>`.
3. Pour l'épingler dans le Dock, ajouter son slug à `dockProjects`.

Il apparaît automatiquement dans l'app Projets, Spotlight, le menu Aller et le terminal (`~/projects/<slug>`).
