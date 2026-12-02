export default {
  meta: {
    home: "Raoul Iftode — Software Engineer",
    parcours: "Raoul Iftode — Background & tech watch",
  },
  nav: {
    home: "~/home",
    projects: "~/projects",
    about: "~/about",
    background: "~/background",
    watch: "~/tech-watch",
    skills: "~/skills",
    contact: "~/contact",
    menu: "menu",
    close: "close",
    language: "language",
  },
  home: {
    headline: [
      "From sensors",
      "to native apps,",
      "I'm learning",
      "how",
      "everything works.",
    ],
    sub: "BTS SIO SLAM student at IPSSI Paris, a two-year degree in software development, training to become a software engineer — currently focused on IoT and native, system-level applications.",
    ctaProjects: "[ view projects → ]",
    ctaContact: "[ get in touch ]",
    keys: { p: "projects", a: "about", c: "contact" },
    projects: {
      cmd: "ls projects/",
      badge: "selected work",
      entries: "5 entries",
      open: "[ open ]",
      unavailable: "[ unavailable ]",
      status: { live: "live", wip: "wip", archived: "archived" },
      items: {
        site: "This site. A terminal-souled portfolio built on variable-font motion and a CLI grammar.",
        vpf: "A digital photo frame on a Raspberry Pi. It pulls photos from Immich and is controlled from Home Assistant.",
        gatekeeper:
          "A zero-trust vault built for a company during my internship. It keeps every root account locked away, and a member only gets access to one after a team vote.",
        quark:
          "A small Go API template, with Swagger docs generated automatically.",
        kitchy: "A storefront for kitchen appliances, in English and French. It has a featured product on the home page, an about page and a contact form.",
      },
    },
    about: {
      cmd: "cat about.md",
      download: "[ Download my resume ↓ ]",
      facts: {
        exp: "experience",
        expValue: "3 years",
        loc: "location",
        locValue: "Paris",
        focus: "focus",
        focusValue: "IoT & native apps",
      },
      lede: "I like problems where the interface and the system have to agree — where a clean screen is only possible because the layer underneath is honest.",
      p1: "I'm moving closer to the machine: native desktop apps in C++ with SDL3, connected devices driven through Home Assistant, and the services in Go and Node that tie them together. I care about latency, memory and interfaces that don't need explaining. Most of what I build starts as a small tool for myself and gets sharper from there.",
      p2: "Currently open to interesting work and collaborations.",
    },
    background: {
      cmd: "cd ~/background",
      more: "[ full page → ]",
      read: "[ read ]",
      eduLabel: "education/",
      eduText:
        "Two-year national diploma in software development, at IPSSI Paris.",
      watchLabel: "tech-watch/",
      watchTitle: "What I follow",
      topics: ["Unity", "CoreCLR", "DOTS"],
    },
    skills: {
      cmd: "cat skills.json",
      data: "data & tools/",
      ci: "CI pipelines",
      offers: {
        native: {
          title: "Native & heavy clients",
          text: "Desktop apps that start fast and stay light on memory.",
        },
        iot: {
          title: "IoT & devices",
          text: "Connecting sensors and devices to software people actually use.",
        },
        apis: {
          title: "APIs & services",
          text: "The typed services that tie devices and clients together.",
        },
      },
    },
    contact: {
      label: "say hello ✦ reply within a day",
      big: "Let's build something exact.",
      available: "available for work",
    },
  },
  parcours: {
    prompt: "cd ~/background",
    headline: ["Where I learned,", "and what", "I keep", "learning."],
    sub: "My studies, and my tech watch on how Unity works.",
    ctaEdu: "[ education ↓ ]",
    ctaWatch: "[ tech watch ↓ ]",
    edu: {
      cmd: "cat education.md",
      meta: "bac+2 · higher national diploma",
      status: "diploma",
      toFill: "· to fill",
      desc: "A two-year national diploma in IT services for organisations. The SLAM track — software solutions and business applications — is the development side: designing, building and maintaining applications and the data behind them.",
      facts: {
        full: "full name",
        fullValue: "Services informatiques aux organisations",
        track: "track",
        trackValue: "Software solutions & business apps",
        school: "school",
      },
      curriculum: "curriculum/",
      blocks: {
        b1: {
          title: "Support & provision of IT services",
          text: "Managing IT assets, handling incidents and requests, running a service for real users.",
        },
        b2: {
          title: "Application design & development",
          text: "The heart of SLAM: modelling, databases and SQL, object-oriented code, web and mobile apps, testing and deployment.",
        },
        b3: {
          title: "Cybersecurity of IT services",
          text: "Securing data and applications: access control, secure coding, and data protection rules such as GDPR.",
        },
      },
      add: {
        title: "+ projects & internships",
        text: "Space for your BTS projects and internships — name, company, what you built.",
      },
    },
    watch: {
      cmd: "ls tech-watch/",
      meta: "Unity · weekly",
      intro:
        "My tech watch covers one subject I genuinely care about: how Unity works internally. I don't just read the news: I try to understand how things work, then try them myself.",
      sources: "sources/",
      srcUnity: "Announcements and technical articles from the Unity blog: new releases, the move to CoreCLR / modern .NET, DOTS, URP and HDRP rendering.",
      srcFireship: "Few-minute videos that sum up the latest coding news: new releases, tools and trends.",
      srcCnx: "Daily embedded news: new boards (Raspberry Pi, ESP32), modules and connected devices.",
      loop: "main loop (simplified)",
      follow: "what I follow",
      take: "what I take from it",
      topics: {
        unity: {
          file: "unity.md",
          diagram: `Awake → OnEnable → Start        (once)
          │
          ▼
  ┌──▶ FixedUpdate  ×0..n         physics, fixed 0.02 s step
  │       │
  │       ▼
  │    Update                     input + game logic
  │       │
  │       ▼
  │    coroutines · animations
  │       │
  │       ▼
  │    LateUpdate                 camera, follow
  │       │
  │       ▼
  │    render the frame           URP / HDRP
  │       │
  └───────┘   one frame ≈ 16 ms (60 fps)`,
          title: "Unity under the hood",
          summary:
            "What happens inside Unity: the game loop and script execution order, how C# code is compiled and run (Mono, IL2CPP, and soon CoreCLR), memory management, multithreading with DOTS, and the render pipelines.",
          follow: [
            "game loop & lifecycle (Awake, Start, Update, FixedUpdate, LateUpdate)",
            "running C#: Mono, IL2CPP and the move to CoreCLR (modern .NET)",
            "memory & the garbage collector: avoiding per-frame allocations",
            "DOTS: ECS, the Job System and the Burst compiler",
            "rendering: Scriptable Render Pipeline, URP and HDRP",
            "profiling: Profiler, Frame Debugger and the ~16 ms frame budget",
            "what's new in Unity 6 and the engine roadmap",
          ],
          take: "Understanding execution order, memory and the ~16 ms frame budget is what separates a smooth game from a stuttering one. The move to CoreCLR will change how C# runs in Unity, and I'm following it closely.",
        },
      },
    },
    footer: {
      big: "Want to see what I build with it?",
      projects: "[ ← see projects ]",
    },
  },
};
