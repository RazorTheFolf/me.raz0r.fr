import type en from "./en";

const fr: typeof en = {
  meta: {
    home: "Raoul Iftode — Ingénieur logiciel",
    parcours: "Raoul Iftode — Parcours et veille",
  },
  nav: {
    home: "~/accueil",
    projects: "~/projets",
    about: "~/à-propos",
    background: "~/parcours",
    watch: "~/veille",
    skills: "~/compétences",
    contact: "~/contact",
    menu: "menu",
    close: "fermer",
    language: "langue",
  },
  home: {
    headline: [
      "Des capteurs",
      "aux logiciels natifs,",
      "j'apprends",
      "comment",
      "tout fonctionne.",
    ],
    sub: "Étudiant en BTS SIO option SLAM à l'IPSSI Paris, je me forme pour devenir ingénieur logiciel — aujourd'hui tourné vers l'IoT et les applications natives et système.",
    ctaProjects: "[ voir les projets → ]",
    ctaContact: "[ me contacter ]",
    keys: { p: "projets", a: "à propos", c: "contact" },
    projects: {
      cmd: "ls projets/",
      badge: "sélection",
      entries: "5 projets",
      open: "[ ouvrir ]",
      unavailable: "[ indisponible ]",
      status: { live: "en ligne", wip: "en cours", archived: "archivé" },
      items: {
        site: "Ce site. Un portfolio à l'âme de terminal, construit sur des polices variables animées et une grammaire CLI.",
        vpf: "Un cadre photo numérique sur Raspberry Pi. Il récupère les photos depuis Immich et se pilote depuis Home Assistant.",
        gatekeeper:
          "Une solution zero trust conçue pour une entreprise pendant mon stage. Elle garde tous les comptes root sous clé, et un membre n'accède à l'un d'eux qu'après un vote de l'équipe.",
        quark:
          "Un petit template d'API en Go, avec une documentation Swagger générée automatiquement.",
        kitchy: "Une vitrine en ligne d'électroménager de cuisine, en anglais et en français. Elle présente un produit phare en page d'accueil, une page à propos et un formulaire de contact.",
      },
    },
    about: {
      cmd: "cat a-propos.md",
      download: "[ Télécharger mon cv ↓ ]",
      facts: {
        exp: "expérience",
        expValue: "3 ans",
        loc: "localisation",
        locValue: "Paris",
        focus: "domaine",
        focusValue: "IoT & applications natives",
      },
      lede: "J'aime les problèmes où l'interface et le système doivent s'accorder — où un écran propre n'est possible que parce que la couche en dessous est honnête.",
      p1: "Je me rapproche de la machine : applications de bureau natives en C++ avec SDL3, objets connectés pilotés via Home Assistant, et les services en Go et Node qui les relient. Je tiens à la latence, à la mémoire et aux interfaces qui se passent d'explications. La plupart de ce que je construis commence comme un petit outil pour moi-même, puis s'affûte.",
      p2: "Actuellement ouvert à des projets et collaborations intéressants.",
    },
    background: {
      cmd: "cd ~/parcours",
      more: "[ page complète → ]",
      read: "[ lire ]",
      eduLabel: "formation/",
      eduText:
        "Diplôme national bac+2 en développement logiciel, à l'IPSSI Paris.",
      watchLabel: "veille/",
      watchTitle: "Ce que je suis",
      topics: ["Unity", "CoreCLR", "DOTS"],
    },
    skills: {
      cmd: "cat competences.json",
      data: "données & outils/",
      ci: "pipelines CI",
      offers: {
        native: {
          title: "Clients lourds & natifs",
          text: "Des applications de bureau qui démarrent vite et restent légères en mémoire.",
        },
        iot: {
          title: "IoT & objets connectés",
          text: "Relier capteurs et appareils à des logiciels qu'on utilise vraiment.",
        },
        apis: {
          title: "APIs & services",
          text: "Les services typés qui relient appareils et clients.",
        },
      },
    },
    contact: {
      label: "dites bonjour ✦ réponse sous 24 h",
      big: "Construisons quelque chose d'exact.",
      available: "disponible pour des missions",
    },
  },
  parcours: {
    prompt: "cd ~/parcours",
    headline: ["Où j'ai appris,", "et ce que", "j'apprends", "encore."],
    sub: "Mes études, et ma veille technologique sur le fonctionnement de Unity.",
    ctaEdu: "[ formation ↓ ]",
    ctaWatch: "[ veille ↓ ]",
    edu: {
      cmd: "cat formation.md",
      meta: "bac+2 · diplôme national",
      status: "diplôme",
      toFill: "· à remplir",
      desc: "Un diplôme national en deux ans, en services informatiques aux organisations. L'option SLAM — solutions logicielles et applications métiers — est la filière développement : concevoir, réaliser et maintenir des applications et leurs données.",
      facts: {
        full: "intitulé",
        fullValue: "Services informatiques aux organisations",
        track: "option",
        trackValue: "Solutions logicielles et applications métiers",
        school: "école",
      },
      curriculum: "programme/",
      blocks: {
        b1: {
          title: "Support et mise à disposition de services informatiques",
          text: "Gérer un parc informatique, traiter incidents et demandes, faire tourner un service pour de vrais utilisateurs.",
        },
        b2: {
          title: "Conception et développement d'applications",
          text: "Le cœur du SLAM : modélisation, bases de données et SQL, programmation objet, applications web et mobiles, tests et déploiement.",
        },
        b3: {
          title: "Cybersécurité des services informatiques",
          text: "Sécuriser données et applications : contrôle d'accès, code sécurisé et règles de protection des données comme le RGPD.",
        },
      },
      add: {
        title: "+ projets et stages",
        text: "Emplacement pour vos projets et stages de BTS — nom, entreprise, ce que vous avez réalisé.",
      },
    },
    watch: {
      cmd: "ls veille/",
      meta: "Unity · chaque semaine",
      intro:
        "Ma veille porte sur un sujet qui m'intéresse vraiment : le fonctionnement interne de Unity. Je ne me contente pas de lire les nouveautés : je cherche à comprendre comment ça marche, puis je l'essaie moi-même.",
      sources: "sources/",
      srcUnity: "Les annonces et articles techniques du blog Unity : nouvelles versions, passage à CoreCLR / .NET moderne, DOTS, rendu URP et HDRP.",
      srcFireship: "Des vidéos de quelques minutes qui résument l'actualité du code : nouvelles versions, outils et tendances.",
      srcCnx: "L'actualité de l'embarqué au quotidien : nouvelles cartes (Raspberry Pi, ESP32), modules et objets connectés.",
      loop: "boucle principale (simplifiée)",
      follow: "ce que je suis",
      take: "ce que j'en retiens",
      topics: {
        unity: {
          file: "unity.md",
          diagram: `Awake → OnEnable → Start        (une seule fois)
          │
          ▼
  ┌──▶ FixedUpdate  ×0..n         physique, pas fixe de 0,02 s
  │       │
  │       ▼
  │    Update                     entrées + logique de jeu
  │       │
  │       ▼
  │    coroutines · animations
  │       │
  │       ▼
  │    LateUpdate                 caméra, suivi
  │       │
  │       ▼
  │    rendu de l'image           URP / HDRP
  │       │
  └───────┘   une image ≈ 16 ms (60 fps)`,
          title: "Unity et son fonctionnement",
          summary:
            "Ce qui se passe sous le capot d'Unity : la boucle de jeu et l'ordre d'exécution des scripts, la façon dont le code C# est compilé et exécuté (Mono, IL2CPP, et bientôt CoreCLR), la gestion de la mémoire, le multithreading avec DOTS, et les pipelines de rendu.",
          follow: [
            "boucle de jeu et cycle de vie (Awake, Start, Update, FixedUpdate, LateUpdate)",
            "exécution du C# : Mono, IL2CPP et le passage à CoreCLR (.NET moderne)",
            "mémoire et garbage collector : éviter les allocations par image",
            "DOTS : ECS, Job System et compilateur Burst",
            "rendu : Scriptable Render Pipeline, URP et HDRP",
            "profilage : Profiler, Frame Debugger et budget de ~16 ms par image",
            "nouveautés de Unity 6 et feuille de route du moteur",
          ],
          take: "Comprendre l'ordre d'exécution, la mémoire et le budget d'environ 16 ms par image, c'est ce qui sépare un jeu fluide d'un jeu qui saccade. Le passage à CoreCLR va changer la façon dont le C# tourne dans Unity : je le suis de près.",
        },
      },
    },
    footer: {
      big: "Envie de voir ce que j'en fais ?",
      projects: "[ ← voir les projets ]",
    },
  },
};

export default fr;
