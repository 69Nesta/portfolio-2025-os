export interface ProjectSection {
    title?: string;
    paragraphs?: string[];
    items?: string[];
}

export interface ProjectText {
    subtitle: string;
    period: string;
    summary: string;
    sections: ProjectSection[];
}

const projects: Record<string, ProjectText> = {
    cuterstik: {
        subtitle: 'FPS multijoueur cartoon',
        period: '2026',
        summary: 'Un FPS multijoueur dans le navigateur, avec un serveur Rust et une logique partagée en WebAssembly.',
        sections: [
            {
                title: 'Le projet',
                paragraphs: [
                    'CuterStik est un FPS multijoueur au style cartoon qui tourne directement dans le navigateur. Il propose trois modes : Élimination (attaquants contre défenseurs, objectif bombe et économie de manches), Team Deathmatch et Deathmatch en chacun pour soi.',
                ],
            },
            {
                title: 'Gameplay',
                items: [
                    'Cinq armes avec leurs propres patterns de recul.',
                    'Accroupi, sprint et glissade.',
                    'Hitscan avec compensation de latence.',
                    'Sons entièrement synthétisés.',
                ],
            },
            {
                title: 'Architecture',
                paragraphs: [
                    'Le code est découpé en trois parties. Un crate Rust « shared » contient la carte, les déplacements, le hitscan et le protocole : il est compilé en natif pour le serveur et en WebAssembly pour le client, ce qui garantit que les deux simulent exactement la même chose.',
                ],
                items: [
                    'Serveur : Rust + Axum, WebSocket, salles à 64 ticks et règles de manche.',
                    'Client : Vite + React + React Three Fiber, qui importe la logique partagée en WASM.',
                ],
            },
        ],
    },
    pakman: {
        subtitle: 'Jeu vidéo · Projet 42',
        period: 'Nov. – Déc. 2026',
        summary: 'Une reprise moderne de Pac-Man en Python, rendue sur GPU et publiée sur itch.io.',
        sections: [
            {
                title: 'Le projet',
                paragraphs: [
                    'Pak-Man est un Pac-Man complet et jouable, écrit en Python en programmation orientée objet, réalisé en binôme à 42. Les niveaux sont générés par le package A-Maze-ing d’un autre groupe, et le jeu est publié sur itch.io.',
                ],
            },
            {
                title: 'Fonctionnalités',
                items: [
                    '10 niveaux par défaut, entièrement configurables via un fichier JSON robuste aux valeurs invalides.',
                    '4 fantômes avec chacun leur personnalité et un pathfinding A* (poursuite, embuscade, symétrie, errance).',
                    'Super-pacgums, mode « effrayé » et système d’améliorations.',
                    'Highscores persistants (top 10), menu, HUD, pause, écrans de victoire et de défaite.',
                    'Mode triche pour faciliter la correction par les pairs.',
                ],
            },
        ],
    },
    inception: {
        subtitle: 'Infrastructure Docker · Projet 42',
        period: 'Nov. – Déc. 2026',
        summary: 'Une infrastructure web auto-hébergée avec Docker Compose, chaque service dans son propre conteneur.',
        sections: [
            {
                title: 'L’objectif',
                paragraphs: [
                    'Monter une petite infrastructure web dans une machine virtuelle avec Docker Compose. Chaque service tourne dans son propre conteneur, construit à partir d’un Dockerfile écrit à la main : aucune image toute faite, seulement la base Alpine.',
                ],
            },
            {
                title: 'Les services',
                items: [
                    'NGINX en TLS 1.2 / 1.3, seul point d’entrée sur le port 443.',
                    'WordPress avec php-fpm, relié à MariaDB.',
                    'Bonus : Redis (cache), ProFTPD, Adminer, Netdata et un site statique.',
                    'Réseaux séparés frontend / backend / monitoring et volumes persistants.',
                ],
            },
        ],
    },
    har: {
        subtitle: 'Outil en ligne de commande',
        period: 'Nov. 2026',
        summary: 'Parcourir un fichier .har dans une interface terminal, filtrer les réponses et les enregistrer.',
        sections: [
            {
                title: 'Le besoin',
                paragraphs: [
                    'Récupérer toutes les images, polices ou bundles JS chargés par une page, sans cliquer requête par requête dans les DevTools.',
                ],
            },
            {
                title: 'Fonctionnalités',
                items: [
                    'Interface TUI avec un tableau défilant (clavier ou molette).',
                    'Filtres combinables et mis à jour en direct : type, domaine, URL (regex), code HTTP, taille.',
                    'Trois organisations de sortie : miroir host/chemin, dossier plat ou groupé par type.',
                    'Scriptable : les mêmes filtres existent en options CLI.',
                ],
            },
        ],
    },
    telekino: {
        subtitle: 'Télécommande pour Mac',
        period: 'Sept. – Nov. 2026',
        summary: 'Transformer son téléphone en télécommande pour Mac : trackpad, clavier, médias, volume et lancement de sites en un geste, depuis un navigateur. Aucune application à installer.',
        sections: [
            {
                title: 'Le projet',
                paragraphs: [
                    'Telekino appaire le navigateur d’un téléphone ou d’une tablette avec un Mac sur le réseau local. Réalisé en binôme, il fonctionne en PWA : ajouté à l’écran d’accueil, il se comporte comme une vraie télécommande.',
                ],
            },
            {
                title: 'Fonctionnalités',
                items: [
                    'Trackpad : glisser pour déplacer le curseur, toucher pour cliquer, appui long pour le clic droit, deux doigts pour défiler.',
                    'Clavier : saisie en direct sur le Mac, plus les touches Échap, Tab, flèches, Retour arrière et Entrée.',
                    'Médias et volume : lecture/pause, piste précédente/suivante, avance/retour, volume +/- et sourdine.',
                    'Lancement rapide : ouvrir YouTube, Netflix, Spotify, Twitch, Disney+ ou n’importe quelle URL dans le navigateur du Mac, avec des favoris personnalisés.',
                    'Plusieurs Mac enregistrés et interchangeables, et un QR code affiché dans le terminal pour ouvrir la télécommande directement.',
                ],
            },
            {
                title: 'Technique',
                items: [
                    'Backend Rust (Axum, Tokio) qui sert le frontend et un protocole WebSocket en JSON ; souris et clavier pilotés avec enigo.',
                    'Frontend React + TypeScript + Tailwind, avec manifest et service worker pour la PWA.',
                    'Appairage : chaque nouvel appareil doit être approuvé depuis le terminal de l’hôte, puis un jeton le mémorise.',
                ],
            },
        ],
    },
    naim: {
        subtitle: 'Rétro-ingénierie · Contrôle d’ampli hi-fi',
        period: 'Sept. 2026',
        summary: 'L’application officielle de mon ampli Naim n’est plus maintenue : j’ai rétro-conçu son protocole pour pouvoir le piloter à nouveau.',
        sections: [
            {
                title: 'Le problème',
                paragraphs: [
                    'Mon ampli Naim Qute-01CC se contrôlait avec une application mobile que Naim ne maintient plus. Sans elle, impossible de régler le volume ou de changer d’entrée depuis un téléphone.',
                ],
            },
            {
                title: 'La rétro-ingénierie',
                paragraphs: [
                    'Aucune documentation publique : j’ai analysé les échanges réseau entre l’ancienne application et l’ampli pour comprendre le protocole NVM qu’il utilise en TCP (handshake, format des commandes et des réponses, heartbeat).',
                ],
            },
            {
                title: 'Ce que j’ai construit',
                items: [
                    'naim-client : un client d’API en Rust qui implémente le protocole (connexion, reconnexion automatique, heartbeat, envoi des commandes).',
                    'naim-control : une interface web responsive et installable (PWA) pour téléphone, iPad et ordinateur, reliée en WebSocket à un backend Rust qui garde la connexion à l’ampli.',
                    'naim-app : une version application de bureau avec Tauri.',
                ],
            },
        ],
    },
    rag: {
        subtitle: 'IA · Projet 42',
        period: 'Avr. – Juin 2026',
        summary: 'Un pipeline RAG complet : ingestion, découpage, indexation, recherche hybride et génération de réponses sourcées.',
        sections: [
            {
                title: 'Le projet',
                paragraphs: [
                    'Un pipeline de Retrieval-Augmented Generation modulaire qui ingère des documents, les découpe, les indexe avec plusieurs moteurs de recherche et génère des réponses courtes en citant ses sources.',
                ],
            },
            {
                title: 'Ce que j’ai mis en place',
                items: [
                    'Découpage adapté au type de fichier (Markdown, code Python…) avec les splitters LangChain.',
                    'Recherche lexicale BM25S, combinée à la recherche vectorielle ChromaDB par Reciprocal Rank Fusion.',
                    'Techniques d’amélioration des requêtes : HyDE et query expansion.',
                ],
            },
        ],
    },
    flyin: {
        subtitle: 'Routage de drones · Projet 42',
        period: 'Avr. – Mai 2026',
        summary: 'Faire voler plusieurs drones à travers un réseau contraint en un minimum de tours, avec un rendu 3D et un éditeur de cartes.',
        sections: [
            {
                title: 'Le projet',
                paragraphs: [
                    'Fly-in déplace plusieurs drones d’un hub de départ à un hub d’arrivée à travers un réseau de zones, en minimisant le nombre de tours tout en respectant les capacités des zones et des connexions.',
                ],
                items: [
                    'Routage par flot maximal (algorithme de Dinic) sur un graphe étendu dans le temps.',
                    'Zones normales, restreintes, prioritaires et bloquées.',
                    'Visualisation 3D en temps réel des déplacements.',
                ],
            },
            {
                title: 'Map Editor',
                paragraphs: [
                    'En bonus, j’ai développé un éditeur visuel en TypeScript pour créer les cartes : canvas interactif, gestion des nœuds et des liens, panneau de propriétés, import/export et raccourcis clavier.',
                ],
            },
        ],
    },
    callmemaybe: {
        subtitle: 'IA · Projet 42',
        period: 'Fév. – Mars 2026',
        summary: 'Transformer une phrase en appel de fonction typé grâce au décodage contraint d’un petit modèle de langage.',
        sections: [
            {
                title: 'Le projet',
                paragraphs: [
                    'Call Me Maybe associe une demande en langage naturel à une fonction prédéfinie. Le programme lit directement les logits d’un petit LLM local et décode le nom de la fonction puis ses paramètres (nombres ou chaînes) token par token, en ne laissant au modèle que les choix valides.',
                ],
                items: [
                    'Validation des définitions de fonctions avec Pydantic.',
                    'Mode interactif et mode tests en lot à partir de fichiers JSON.',
                ],
            },
        ],
    },
    school42: {
        subtitle: 'Cursus à l’école 42',
        period: 'Depuis nov. 2025',
        summary: 'Le tronc commun de 42 : du C bas niveau jusqu’à l’IA et l’infrastructure.',
        sections: [
            {
                title: 'Le cursus',
                paragraphs: [
                    'Depuis novembre 2025, je suis le tronc commun de l’école 42 : une pédagogie par projets, sans cours, avec correction par les pairs.',
                ],
            },
            {
                title: 'Projets réalisés',
                items: [
                    'C : Libft, ft_printf, get_next_line, push_swap, Codexion.',
                    'Système et réseau : Born2beRoot, NetPractice, Inception.',
                    'Python : modules 00 à 10, A-Maze-ing, Fly-in, Pak-Man.',
                    'IA : Call Me Maybe, RAG Against the Machine.',
                    'Rush : ft_shmup (C++).',
                ],
            },
        ],
    },
    dynflare: {
        subtitle: 'DNS dynamique pour Cloudflare',
        period: '2022 – 2026',
        summary: 'Un petit binaire Rust qui garde les enregistrements DNS Cloudflare synchronisés avec mon IP publique.',
        sections: [
            {
                title: 'L’origine',
                paragraphs: [
                    'Mon serveur maison n’avait pas d’IP fixe : il fallait mettre à jour le DNS à chaque changement d’adresse. Le script d’origine est devenu dynflare, réécrit en Rust.',
                ],
            },
            {
                title: 'Fonctionnalités',
                items: [
                    'Mise à jour des enregistrements A (et AAAA avec --ipv6), de toute la zone ou d’une liste précise.',
                    'Ne touche qu’à l’adresse : TTL, proxy, commentaires et tags sont conservés.',
                    'Un seul appel à l’API batch de Cloudflare, uniquement quand l’IP change.',
                    'Mode démon ou exécution unique (--once), et mode --dry-run.',
                ],
            },
        ],
    },
    seedplanter: {
        subtitle: 'Plugin Minecraft',
        period: '2023',
        summary: 'Un plugin Spigot / Paper qui plante une zone de 3×3 cultures en un seul clic.',
        sections: [
            {
                title: 'Le projet',
                paragraphs: [
                    'SeedPlanter transforme n’importe quelle houe en « SeedPlanter » : un clic droit sur de la terre labourée sème une zone de 3×3 (ou plus) avec les graines de l’inventaire.',
                ],
                items: [
                    'Toutes les cultures, y compris les verrues du Nether.',
                    'Compatible avec les plugins de protection (WorldGuard, GriefPrevention…).',
                    'Entièrement configurable et rechargeable à chaud.',
                    'Minecraft 1.20 → 1.21+.',
                ],
            },
        ],
    },
    oknestor: {
        subtitle: 'Assistant vocal IA',
        period: 'Été 2023',
        summary: 'Un assistant vocal qui répond avec ChatGPT et une voix naturelle, bien avant les API vocales temps réel.',
        sections: [
            {
                title: 'L’origine du projet',
                paragraphs: [
                    'L’été 2023 a marqué un tournant dans l’adoption massive de l’intelligence artificielle. Pourtant, aucun des outils populaires comme Siri, Alexa ou OK Google ne proposait encore de tirer parti des IA avancées pour une interaction naturelle par la voix.',
                    'C’est face à ce constat que nous avons eu l’idée de développer OkNestor, un assistant vocal capable d’exploiter la puissance de ChatGPT.',
                ],
            },
            {
                title: 'Solution mise en place',
                items: [
                    'Détection du mot-clé « Ok Nestor » hors ligne avec Vosk.',
                    'Réponses de ChatGPT reçues en streaming.',
                    'Voix réaliste d’ElevenLabs, lue phrase par phrase pour réduire l’attente.',
                ],
            },
            {
                title: 'Le vrai défi : la latence',
                paragraphs: [
                    'À l’époque, attendre la réponse complète puis la synthèse vocale prenait plus de 10 secondes. L’essentiel du travail a consisté à masquer cette latence pour que l’assistant paraisse réactif.',
                ],
            },
        ],
    },
    rootme: {
        subtitle: 'Cybersécurité',
        period: 'Fin 2022',
        summary: 'Apprendre à attaquer pour mieux protéger mes serveurs et mes applications.',
        sections: [
            {
                title: 'L’objectif',
                paragraphs: [
                    'Apprendre à se protéger des cyberattaques et intégrer une approche « sécurité » dans mes projets de développement.',
                    'À la rentrée 2022, je me suis inscrit sur RootMe pour améliorer mes compétences en cybersécurité : protéger mon serveur, mes applications et mes données.',
                ],
            },
            {
                title: 'Pourquoi RootMe ?',
                paragraphs: [
                    'RootMe est une plateforme d’entraînement à la cybersécurité qui permet de s’exercer principalement en tant qu’attaquant. Cette approche m’a appris à anticiper les vulnérabilités.',
                ],
            },
            {
                title: 'Les résultats',
                items: [
                    '565 points, soit le top 9 % mondial (24 756e sur 265 522 inscrits).',
                    'De nombreux challenges en Web client, Web serveur, Réseau et Réaliste.',
                ],
            },
            {
                title: 'Ce que j’ai appris',
                items: [
                    'Anticiper et corriger les failles courantes dans mes projets.',
                    'Comprendre et sécuriser les communications réseau.',
                    'Adopter une méthodologie orientée vers la prévention des attaques.',
                ],
            },
        ],
    },
    whatsweb: {
        subtitle: 'Application de messagerie',
        period: '2021 – 2023',
        summary: 'Une messagerie web temps réel, pensée pour mieux protéger les données de ses utilisateurs.',
        sections: [
            {
                title: 'Proposition de valeur',
                paragraphs: [
                    'En 2021, Meta a modifié les conditions d’utilisation de WhatsApp, réduisant la confidentialité des données des utilisateurs. Avec un ami, nous avons décidé de recréer une messagerie web axée sur une meilleure protection des données.',
                ],
            },
            {
                title: 'Le défi',
                paragraphs: [
                    'Pour ce premier projet web, nous avons commencé en PHP, avant de réaliser que ce langage était peu adapté au temps réel. Nous avons alors repensé tout le back-end avec Node.js.',
                ],
            },
            {
                title: 'Solution mise en place',
                items: [
                    'Sessions actives : plusieurs connexions sur un même compte.',
                    'Système de contacts : ajout, gestion et organisation des utilisateurs.',
                    'Groupes et permissions : gestion collaborative et hiérarchique.',
                ],
            },
            {
                title: 'Mes apprentissages',
                items: [
                    'Travail en équipe et communication.',
                    'Autonomie d’apprentissage sur de nouvelles technologies.',
                    'WebSocket pour la messagerie en temps réel et notifications dynamiques.',
                    'Gestion et optimisation de bases de données SQL.',
                ],
            },
        ],
    },
    server: {
        subtitle: 'Auto-hébergement',
        period: 'Mi-2021',
        summary: 'Mon premier serveur, sur un Raspberry Pi, devenu mon terrain d’apprentissage du réseau et de Linux.',
        sections: [
            {
                title: 'La genèse du projet',
                paragraphs: [
                    'En 2020, alors collégien, je n’avais pas les moyens de payer un hébergeur. Pour mon anniversaire, j’ai demandé un Raspberry Pi 4 avec un objectif clair : en faire un serveur personnel.',
                    'L’installation était plutôt « artisanale » : refroidissement fait maison et serveur posé sur le compteur électrique. Avec le recul, c’était risqué, mais très formateur !',
                ],
            },
            {
                title: 'Mes premières réalisations',
                items: [
                    'Un script de mise à jour automatique de l’IP de mon nom de domaine (devenu dynflare).',
                    'Un dashboard pour surveiller les ressources du serveur (CPU, mémoire…).',
                    'L’installation de NGINX et d’outils de partage de fichiers.',
                ],
            },
            {
                title: 'L’évolution',
                paragraphs: [
                    'Les besoins ont grandi et j’ai migré vers une machine plus puissante, avec Pterodactyl pour gérer des serveurs de jeux et des bots.',
                ],
                items: [
                    'Configuration et sécurisation d’un serveur (SSH…).',
                    'Bases du réseau : IP publique / locale, redirection de ports, DNS.',
                    'Installation et administration d’applications serveur.',
                ],
            },
        ],
    },
};

export const fr = {
    lang: {
        fr: 'Français',
        en: 'English',
        label: 'Langue',
    },
    apps: {
        projects: 'Projets',
        terminal: 'Terminal',
        contact: 'Contact',
        cv: 'CV.pdf',
        about: 'À propos',
        desktop: 'Portfolio',
    },
    menu: {
        file: 'Fichier',
        edit: 'Édition',
        view: 'Présentation',
        go: 'Aller',
        window: 'Fenêtre',
        help: 'Aide',
        aboutPortfolio: 'À propos de ce portfolio',
        sourceCode: 'Code source sur GitHub',
        lock: 'Verrouiller l’écran',
        restart: 'Redémarrer…',
        shutdown: 'Éteindre…',
        aboutApp: 'À propos de {{app}}',
        hideApp: 'Masquer {{app}}',
        hideOthers: 'Masquer les autres',
        quitApp: 'Quitter {{app}}',
        newTerminal: 'Nouvelle fenêtre Terminal',
        openProject: 'Ouvrir un projet…',
        closeWindow: 'Fermer la fenêtre',
        downloadCv: 'Ouvrir le CV',
        copyEmail: 'Copier l’adresse email',
        copyLink: 'Copier le lien du portfolio',
        copied: 'Copié dans le presse-papiers',
        enterFullscreen: 'Entrer en plein écran',
        exitFullscreen: 'Quitter le plein écran',
        minimize: 'Réduire',
        minimizeAll: 'Tout réduire',
        closeAll: 'Tout fermer',
        bringAllToFront: 'Tout ramener au premier plan',
        noWindow: 'Aucune fenêtre ouverte',
        terminalHelp: 'Aide du terminal',
        contactMe: 'Me contacter',
        github: 'GitHub',
        linkedin: 'LinkedIn',
        allProjects: 'Tous les projets',
    },
    status: {
        wifi: 'Wi-Fi',
        wifiOn: 'Activé',
        network: 'cheznestor',
        spotlight: 'Recherche Spotlight',
        user: 'Romeo Petit',
        role: 'Développeur · Étudiant à 42',
        controlCenter: 'Centre de contrôle',
        fullscreen: 'Plein écran',
        on: 'Activé',
        off: 'Désactivé',
        transparency: 'Transparence',
        liquidUnavailable: 'Liquid Glass nécessite un navigateur basé sur Chromium',
        glass: { liquid: 'Liquid Glass', blur: 'Flou dépoli', solid: 'Transparence réduite' },
        glassOption: { auto: 'Auto', liquid: 'Liquid', blur: 'Flou', solid: 'Non' },
    },
    spotlight: {
        placeholder: 'Recherche Spotlight',
        projects: 'Projets',
        apps: 'Applications',
        actions: 'Actions',
        links: 'Liens',
        noResult: 'Aucun résultat',
        switchLang: 'Passer en anglais',
    },
    finder: {
        favorites: 'Favoris',
        all: 'Tous les projets',
        perso: 'Projets perso',
        school: 'École 42',
        archives: 'Archives (≤ 2023)',
        search: 'Rechercher',
        items_one: '{{count}} élément',
        items_other: '{{count}} éléments',
        empty: 'Aucun projet trouvé',
    },
    project: {
        links: 'Liens',
        tags: 'Stack',
        demo: 'Démo',
        demoAccount: 'Compte de démo',
        password: 'Mot de passe',
        copy: 'Cliquer pour copier',
        link: {
            repo: 'Voir le code',
            site: 'Voir le site',
            video: 'Regarder la vidéo',
            play: 'Jouer',
            profile: 'Voir le profil',
        },
    },
    cv: {
        badge: 'Bientôt',
        title: 'Mon CV arrive bientôt',
        text: 'Je prépare une nouvelle version de mon CV. En attendant, mes projets et mes coordonnées sont juste ici.',
        projects: 'Voir mes projets',
        contact: 'Me contacter',
        terminal: 'cv.pdf : bientôt disponible. Tape `open cv` pour en savoir plus.',
    },
    contact: {
        search: 'Rechercher',
        myContact: 'Mon <b>Contact</b>',
        myGithub: 'Mon <b>GitHub</b>',
        myLinkedin: 'Mon <b>LinkedIn</b>',
        mail: 'mail',
        email: 'Email',
        address: 'Adresse',
        addressValue: 'France, Haute-Savoie, Annecy - 74000',
    },
    about: {
        title: 'Portfolio OS',
        version: 'Version 2026',
        name: 'Romeo Petit',
        role: 'Développeur · Étudiant à 42',
        location: 'Annecy, France',
        builtWith: 'Construit avec',
        more: 'Code source…',
    },
    lock: {
        unlock: 'Cliquez pour déverrouiller',
        shutdown: 'Cliquez pour redémarrer',
    },
    dock: {
        open: 'Ouvert',
    },
    mobile: {
        hello: 'Salut, moi c’est Romeo 👋',
        intro: 'Développeur passionné, étudiant à 42. Ce portfolio est un bureau macOS : ouvrez-le sur un ordinateur pour l’expérience complète.',
        projects: 'Mes projets',
        contact: 'Me contacter',
    },
    terminal: {
        welcome: 'Hey, tu as trouvé le terminal ! Tape `help` pour commencer.',
        notFound: 'zsh: commande introuvable : {{cmd}}',
        noSuchFile: '{{cmd}}: {{path}} : aucun fichier ou dossier de ce type',
        notADir: 'cd: {{path}} : ce n’est pas un dossier',
        isADir: 'cat: {{path}} : c’est un dossier',
        missingOperand: '{{cmd}}: argument manquant',
        opening: 'Ouverture de {{name}}…',
        unknownTarget: 'open: impossible de trouver « {{target}} ». Essaie `ls ~/projects`.',
        langChanged: 'Langue changée : {{lang}}',
        langUsage: 'Utilisation : lang <fr|en>',
        sudo: 'Bien essayé. Cet incident sera signalé. 😉',
        tip: 'Astuce : `open <projet>` ouvre la fenêtre du projet.',
        help: {
            title: 'Commandes disponibles :',
            ls: 'Lister le contenu du dossier',
            cd: 'Se déplacer dans <dossier> (`cd ..` pour remonter, `cd` pour revenir à ~)',
            cat: 'Afficher le contenu de <fichier>',
            pwd: 'Afficher le dossier courant',
            tree: 'Afficher l’arborescence',
            open: 'Ouvrir un projet, une app ou un lien',
            whoami: 'Qui suis-je ?',
            lang: 'Changer la langue (fr / en)',
            history: 'Historique des commandes',
            echo: 'Afficher un texte',
            date: 'Afficher la date',
            clear: 'Effacer l’écran',
            exit: 'Fermer le terminal',
            help: 'Afficher cette aide',
            keys: 'Raccourcis',
            arrows: '↑ / ↓ : naviguer dans l’historique',
            tab: 'Tab : compléter commandes et chemins',
            ctrlL: 'Ctrl + L : effacer l’écran',
            ctrlC: 'Ctrl + C : annuler la ligne',
        },
        files: {
            about: [
                'Romeo Petit — développeur, étudiant à 42.',
                '',
                'J’ai commencé à coder au collège en montant mon propre serveur sur un Raspberry Pi.',
                'Depuis : une messagerie temps réel, un assistant vocal IA, des outils en Rust,',
                'un FPS multijoueur dans le navigateur… et le cursus de l’école 42.',
                '',
                'J’aime comprendre comment les choses marchent, du réseau jusqu’à l’interface.',
            ],
            contact: [
                'Email    : romeo@cheznestor.fr',
                'GitHub   : github.com/69Nesta',
                'LinkedIn : linkedin.com/in/romeo-petit',
                'Lieu     : Annecy, France',
            ],
            skills: [
                'Langages  : TypeScript, JavaScript, Rust, Python, C, Java',
                'Front     : React, Vite, SCSS, Tailwind, Three.js / R3F, Tauri',
                'Back      : Node.js, Axum, WebSocket, SQL, Redis',
                'Infra     : Linux, Docker, NGINX, Cloudflare, réseau',
                'IA        : RAG, LLM, décodage contraint',
            ],
            readme: {
                period: 'Période',
                stack: 'Stack',
                links: 'Liens',
            },
        },
    },
    projects,
};

export type Messages = typeof fr;
