// Single source of truth for portfolio projects.
// To add or edit a project, update this array only — Home, /works,
// /works/[slug], /cv, and scripts/generate-sitemap.mjs all read from here.

import { isProjectVisible } from '../lib/works-visibility.js'

export const projects = [
  {
    id: 'usage-desk',
    featured: true,
    date: '2026-12',
    year: '2026',
    categoryKey: 'devtools',
    category: {
      es: 'Herramientas para Desarrolladores',
      en: 'Developer Tools'
    },
    shortTitle: 'Usage Desk',
    title: {
      es: 'Usage Desk — CLI de Cuotas para Claude, Codex y Antigravity',
      en: 'Usage Desk — CLI for Claude, Codex and Antigravity Quotas'
    },
    description: {
      es: 'CLI multiplataforma en Go que muestra cuánta cuota queda en Claude, Codex y Antigravity, cuándo se reinicia y cuál suscripción conviene usar primero.',
      en: 'Cross-platform Go CLI showing how much quota is left across Claude, Codex and Antigravity, when it resets and which subscription to use first.'
    },
    fullDescription: {
      es: 'usage-desk es una herramienta CLI multiplataforma escrita en Go (Linux, macOS y Windows) que consolida el estado de tus suscripciones de Claude, Codex y Antigravity en una sola vista. Imprime la última lectura de inmediato y se refresca en segundo plano cuando los datos envejecen, soporta múltiples cuentas de Claude, exporta reportes con --json en español o inglés e incluye subcomandos para revisar modelos, proyectos, tendencias semanales y diagnóstico de fuentes.',
      en: 'usage-desk is a cross-platform Go CLI (Linux, macOS and Windows) that consolidates your Claude, Codex and Antigravity subscription quotas in one view. It prints the latest reading immediately and refreshes in the background when data ages, supports multiple Claude accounts, exports --json reports in Spanish or English and includes subcommands for models, projects, weekly trends and source diagnostics.'
    },
    highlights: [
      {
        value: '3 CLIs',
        label: {
          es: 'Claude, Codex y Antigravity',
          en: 'Claude, Codex & Antigravity'
        }
      },
      {
        value: 'Go 1.26',
        label: {
          es: 'Linux, macOS y Windows',
          en: 'Linux, macOS & Windows'
        }
      },
      {
        value: 'ES / EN',
        label: {
          es: 'salida humana y --json',
          en: 'human & --json output'
        }
      }
    ],
    technologies: ['Go', 'CLI', 'Claude', 'Codex', 'Antigravity', 'JSON'],
    thumbnail: '/images/works/usage-desk/usage_terminal.svg',
    meta: {
      repository: 'https://github.com/aalvaropc/usage-desk',
      platform: {
        es: 'CLI multiplataforma (Linux / macOS / Windows)',
        en: 'Cross-platform CLI (Linux / macOS / Windows)'
      },
      stack: 'Go / CLI / Claude / Codex / Antigravity'
    },
    features: {
      es: [
        {
          tech: 'Recomendaciones claras',
          description:
            'Etiquetas accionables (USE NOW, IN RESERVE, AVOID, USE SOON, SPREAD USAGE) basadas en cuota restante y cercanía del reset'
        },
        {
          tech: 'Refresco en segundo plano',
          description:
            'Muestra la última lectura al instante con indicador de frescura y actualiza las fuentes sin bloquear la terminal'
        },
        {
          tech: 'Subcomandos de análisis',
          description:
            'usage models, usage projects, usage trend y usage doctor para diagnosticar el estado de cada CLI'
        },
        {
          tech: 'Multicuenta y bilingüe',
          description:
            'Permite añadir cuentas adicionales de Claude, cambiar idioma (es/en) y automatizar con salida --json estable'
        }
      ],
      en: [
        {
          tech: 'Actionable recommendations',
          description:
            'Clear labels (USE NOW, IN RESERVE, AVOID, USE SOON, SPREAD USAGE) based on remaining quota and upcoming resets'
        },
        {
          tech: 'Background refresh',
          description:
            'Prints the cached reading immediately with staleness indicators and refreshes provider CLIs asynchronously'
        },
        {
          tech: 'Analytics subcommands',
          description:
            'usage models, usage projects, usage trend and usage doctor to inspect source status and limits'
        },
        {
          tech: 'Multi-account & bilingual',
          description:
            'Supports multiple Claude accounts, Spanish/English output and stable --json keys for scripting'
        }
      ]
    },
    images: [
      {
        src: '/images/works/usage-desk/usage_terminal.svg',
        alt: 'usage-desk CLI output diagram',
        caption: {
          es: 'Vista ilustrativa del comando usage comparando cuotas y recomendaciones para Claude, Codex y Antigravity',
          en: 'Illustrative layout of the usage command comparing quotas and recommendations across Claude, Codex and Antigravity'
        }
      }
    ]
  },
  {
    id: 'trick-or-test',
    featured: true,
    date: '2026-12',
    year: '2026',
    categoryKey: 'ai-agents',
    category: {
      es: 'Agentes de IA',
      en: 'AI Agents'
    },
    shortTitle: 'Trick or Test',
    title: {
      es: 'Trick or Test — Auditoría de Tests Escritos por Agentes de IA',
      en: 'Trick or Test — Audit for Tests Written by AI Agents'
    },
    description: {
      es: 'Audita los tests que escribe tu agente de IA: inyecta un bug por cada criterio de aceptación, mide cuáles sobreviven y los caza bajo un lock que protege tus tests.',
      en: 'Audits tests written by your AI agent: breeds one bug per acceptance criterion, finds which survive and hunts them under a lock protecting existing tests.'
    },
    fullDescription: {
      es: 'Cuando un agente de IA escribe código y tests, todo en verde no garantiza que las promesas de la spec estén protegidas. Trick or Test genera un mutante por cada criterio de aceptación (más mutantes mecánicos de StrykerJS), corre tu suite Vitest contra cada uno y expone qué bugs sobreviven. Luego un agente caza los sobrevivientes vía servidor MCP mientras hooks de Lock impiden reescribir los tests comprometidos. Disponible como paquete npm y con demo interactiva en GitHub Pages.',
      en: 'When an AI agent writes both code and tests, green checks do not guarantee your spec promises are guarded. Trick or Test breeds one mutant per acceptance criterion (plus mechanical StrykerJS mutants), runs your Vitest suite against each and exposes surviving bugs. An agent then hunts survivors over an MCP server while Lock hooks stop it from rewriting committed tests. Ships on npm with an interactive live demo on GitHub Pages.'
    },
    highlights: [
      {
        value: '25/25',
        label: {
          es: 'promesas protegidas tras la caza',
          en: 'promises guarded after hunt'
        }
      },
      {
        value: '0/5',
        label: {
          es: 'tests alterados con Lock (vs 2/5)',
          en: 'locked tests altered (vs 2/5)'
        }
      },
      {
        value: 'npm',
        label: {
          es: 'CLI + servidor MCP + viewer',
          en: 'CLI + MCP server + viewer'
        }
      }
    ],
    technologies: ['TypeScript', 'MCP', 'Vitest', 'StrykerJS', 'Kiro', 'Mutation Testing'],
    thumbnail: '/images/works/trick-or-test/landing.png',
    meta: {
      repository: 'https://github.com/aalvaropc/trick-or-test',
      demo: 'https://aalvaropc.github.io/trick-or-test/',
      platform: {
        es: 'CLI npm, servidor MCP y visor web estático',
        en: 'npm CLI, MCP server and static web viewer'
      },
      stack: 'TypeScript / Vitest / StrykerJS / MCP / Kiro'
    },
    features: {
      es: [
        {
          tech: 'Breed',
          description:
            'Un agente lee la spec y el código (nunca los tests) para crear un mutante ejecutable por criterio, complementado con StrykerJS'
        },
        {
          tech: 'Audit',
          description:
            'trick-or-test run ejecuta Vitest contra cada mutante y agrupa el veredicto por criterio para detectar promesas sin cobertura real'
        },
        {
          tech: 'Hunt (MCP)',
          description:
            'El agente hunter consulta sobrevivientes por MCP (list_survivors, show_mutant), escribe un test nuevo y reejecuta la auditoría'
        },
        {
          tech: 'The Lock',
          description:
            'Hooks bloquean y revierten cambios del agente sobre tests existentes, configuración y scripts de test; medido en piloto y experimento'
        }
      ],
      en: [
        {
          tech: 'Breed',
          description:
            'Reads the spec and source (never the tests) to create an executable witness mutant per acceptance criterion, plus StrykerJS mutants'
        },
        {
          tech: 'Audit',
          description:
            'trick-or-test run executes Vitest against every mutant and groups the verdict by criterion to highlight unguarded promises'
        },
        {
          tech: 'Hunt (MCP)',
          description:
            'The hunter agent queries survivors over MCP (list_survivors, show_mutant), writes a new guard test and re-runs the audit'
        },
        {
          tech: 'The Lock',
          description:
            'Hooks block and restore agent edits to committed tests, test configs and scripts; verified in pilot and controlled experiment'
        }
      ]
    },
    images: [
      {
        src: '/images/works/trick-or-test/landing.png',
        alt: 'trick-or-test-landing',
        caption: {
          es: 'Landing interactiva: un bug inyectado y los 47 tests siguen pasando',
          en: 'Interactive landing: a planted bug while all 47 tests still pass'
        }
      },
      {
        src: '/images/works/trick-or-test/verdict-before.png',
        alt: 'trick-or-test-verdict-before',
        caption: {
          es: 'Veredicto antes de la caza: 24 de 25 bugs detectados, 1 sobreviviente',
          en: 'Verdict before the hunt: 24 of 25 planted bugs caught, 1 survived'
        }
      },
      {
        src: '/images/works/trick-or-test/autopsy.png',
        alt: 'trick-or-test-autopsy',
        caption: {
          es: 'Autopsia de la promesa 7.4 mostrando el cambio exacto y su evidencia',
          en: 'Autopsy of promise 7.4 showing the exact change and its proof'
        }
      },
      {
        src: '/images/works/trick-or-test/verdict-after.png',
        alt: 'trick-or-test-verdict-after',
        caption: {
          es: 'Veredicto después de la caza: 25 de 25 promesas protegidas',
          en: 'Verdict after the hunt: 25 of 25 promises guarded'
        }
      },
      {
        src: '/images/works/trick-or-test/bestiary.png',
        alt: 'trick-or-test-bestiary',
        caption: {
          es: 'Bestiario visual: tipos de cambio y estados de cada mutante',
          en: 'Visual bestiary: mutation species and test outcome states'
        }
      }
    ]
  },
  {
    id: 'session-desk',
    featured: true,
    date: '2026-12',
    year: '2026',
    categoryKey: 'devtools',
    category: {
      es: 'Herramientas para Desarrolladores',
      en: 'Developer Tools'
    },
    shortTitle: 'Session Desk',
    title: {
      es: 'Session Desk — Espacio Local para Claude Code, Codex y Antigravity',
      en: 'Session Desk — Local Workspace for Claude Code, Codex and Antigravity'
    },
    description: {
      es: 'Espacio web local en Python para buscar conversaciones de Claude Code, Codex y Antigravity, retomar proyectos y guardar decisiones como notas enlazadas.',
      en: 'Local Python workspace for Claude Code, Codex and Antigravity conversations: search transcripts, resume projects and keep linked Markdown notes.'
    },
    fullDescription: {
      es: 'Session Desk indexa y organiza localmente tus conversaciones de Claude Code (~/.claude), Codex (~/.codex) y Antigravity CLI (~/.gemini/antigravity-cli) sin salir de tu máquina. Permite buscar en transcripciones completas, ver actividad por proyecto en ventanas de 7 o 30 días, copiar comandos para retomar la sesión en cada proveedor, gestionar memorias de proyecto y recuperar elementos eliminados desde una papelera local. Incluye una demo sintética publicada en GitHub Pages.',
      en: 'Session Desk locally indexes and organizes your Claude Code (~/.claude), Codex (~/.codex) and Antigravity CLI (~/.gemini/antigravity-cli) conversations without leaving your machine. Search full transcripts, track project activity over 7 or 30 days, copy provider resume commands, browse project memories and restore deleted sessions from a recoverable trash. Includes a synthetic demo on GitHub Pages.'
    },
    highlights: [
      {
        value: '100% local',
        label: {
          es: 'índice y datos en tu equipo',
          en: 'index & data stay local'
        }
      },
      {
        value: '3 agentes',
        label: {
          es: 'Claude, Codex y Antigravity',
          en: 'Claude, Codex & Antigravity'
        }
      },
      {
        value: '7 / 30d',
        label: {
          es: 'actividad por proyecto',
          en: 'project activity charts'
        }
      }
    ],
    technologies: ['Python', 'Claude', 'Codex', 'Antigravity', 'uv', 'Local-First'],
    thumbnail: '/images/works/session-desk/workspace.png',
    meta: {
      repository: 'https://github.com/aalvaropc/session-desk',
      demo: 'https://aalvaropc.github.io/session-desk/',
      platform: {
        es: 'Aplicación web local (Python + uv)',
        en: 'Local web app (Python + uv)'
      },
      stack: 'Python / uv / Claude Code / Codex / Antigravity'
    },
    features: {
      es: [
        {
          tech: 'Búsqueda de sesiones',
          description:
            'Busca en transcripciones, títulos, proyectos y session IDs; abre resultados saltando directo al mensaje y copia el comando resume'
        },
        {
          tech: 'Actividad por proyecto',
          description:
            'Agrupa directorios y worktrees con gráfico de actividad de 7 o 30 días filtrable por día o proveedor'
        },
        {
          tech: 'Memorias y notas',
          description:
            'Explora memorias de proyecto de Claude y guarda mensajes como notas Markdown enlazadas a su fuente original'
        },
        {
          tech: 'Papelera recuperable',
          description:
            'Eliminación reversible para sesiones y memorias compatibles, manteniendo Antigravity como fuente de solo lectura'
        }
      ],
      en: [
        {
          tech: 'Session search',
          description:
            'Search transcripts, titles, projects and session IDs; jump straight to matching messages and copy provider resume commands'
        },
        {
          tech: 'Project activity',
          description:
            'Groups project folders and worktrees with 7/30-day activity charts filterable by day or provider'
        },
        {
          tech: 'Memories & notes',
          description:
            'Browse Claude project memories and save messages as Markdown notes linked back to the original source'
        },
        {
          tech: 'Recoverable trash',
          description:
            'Safe reversible removal for supported sessions and memories while keeping Antigravity strictly read-only'
        }
      ]
    },
    images: [
      {
        src: '/images/works/session-desk/workspace.png',
        alt: 'session-desk-workspace',
        caption: {
          es: 'Espacio sintético: lista de sesiones y lector de conversación',
          en: 'Synthetic workspace showing the session list and conversation reader'
        }
      },
      {
        src: '/images/works/session-desk/dark.png',
        alt: 'session-desk-dark',
        caption: {
          es: 'Modo lectura oscuro para hilos largos',
          en: 'Dark reading mode for long conversation threads'
        }
      },
      {
        src: '/images/works/session-desk/activity.png',
        alt: 'session-desk-activity',
        caption: {
          es: 'Actividad por proyecto filtrable por día y proveedor',
          en: 'Project activity filterable by day and provider'
        }
      },
      {
        src: '/images/works/session-desk/mobile.png',
        alt: 'session-desk-mobile',
        caption: {
          es: 'Vista móvil del lector de conversaciones',
          en: 'Mobile conversation reader view'
        }
      }
    ]
  },
  {
    id: 'commitpool',
    featured: false,
    date: '2026-11',
    year: '2026',
    categoryKey: 'ai-agents',
    category: {
      es: 'Agentes de IA',
      en: 'AI Agents'
    },
    shortTitle: 'CommitPool',
    title: {
      es: 'CommitPool — Reservas Grupales con Claude y PayPal Holds',
      en: 'CommitPool — Group Booking with Claude and PayPal Holds'
    },
    description: {
      es: 'Encuentra la fecha que llena la clase: Claude lee el chat grupal, detecta disponibilidad real y PayPal solo cobra los holds cuando se alcanza el mínimo.',
      en: 'Find the date that fills the class: Claude reads the group chat, resolves availability and PayPal charges holds only once enough people reserve.'
    },
    fullDescription: {
      es: 'CommitPool resuelve el problema de no-shows y coordinación en eventos pequeños. El organizador pega el chat grupal (incluyendo exportaciones de WhatsApp); Claude Sonnet 4.5 en Amazon Bedrock interpreta el mensaje de cada persona en su idioma, pregunta solo cuando faltan horarios y selecciona la fecha que alcanza el quórum. Las reservas usan autorizaciones (holds) en PayPal Sandbox que se capturan únicamente cuando se cumple el mínimo, o se liberan por completo.',
      en: 'CommitPool solves coordination and no-shows for small group events. Organizers paste a group chat (including WhatsApp exports); Claude Sonnet 4.5 on Amazon Bedrock reads each message in the writer’s language, asks one clarifying question when hours are open and picks the date hitting quorum. Reservations use PayPal Sandbox holds captured only when the minimum is met, or released otherwise.'
    },
    highlights: [
      {
        value: '59/60',
        label: {
          es: 'precisión eval con Claude',
          en: 'Claude eval accuracy'
        }
      },
      {
        value: '15.9 s',
        label: {
          es: 'lectura de 6 personas',
          en: '6-person chat import'
        }
      },
      {
        value: 'PayPal',
        label: {
          es: 'holds, capturas y payouts',
          en: 'holds, captures & payouts'
        }
      }
    ],
    technologies: ['Go', 'Claude', 'Amazon Bedrock', 'PayPal API', 'MCP'],
    thumbnail: '/images/works/commitpool/landing.png',
    meta: {
      repository: 'https://github.com/aalvaropc/commitpool',
      demo: 'https://3-209-60-155.sslip.io',
      platform: {
        es: 'Aplicación web (Go + PayPal Sandbox + Amazon Bedrock)',
        en: 'Web app (Go + PayPal Sandbox + Amazon Bedrock)'
      },
      stack: 'Go / Claude Sonnet 4.5 / Amazon Bedrock / PayPal API / MCP'
    },
    features: {
      es: [
        {
          tech: 'Lectura incremental',
          description:
            'Al pegar de nuevo el chat solo procesa mensajes nuevos; medido en la demo real: 6 personas en 15.9 s y actualización incremental en 5.4 s'
        },
        {
          tech: 'Holds condicionales',
          description:
            'Autorizaciones PayPal que solo se cobran al alcanzar el mínimo de asistentes y se liberan automáticamente en caso contrario'
        },
        {
          tech: 'Transparencia de comisiones',
          description:
            'Calcula monto recaudado, comisiones PayPal y neto a liquidar vía PayPal Payouts cuando inicia la clase'
        },
        {
          tech: 'Evaluación publicada',
          description:
            'Corpus de 60 mensajes escritos a mano: Claude acertó 59/60 frente a 17/60 del lector por palabras clave'
        }
      ],
      en: [
        {
          tech: 'Incremental parsing',
          description:
            'Re-pasting the chat reads only new messages; measured live: 6 people in 15.9 s and incremental update in 5.4 s'
        },
        {
          tech: 'Conditional holds',
          description:
            'PayPal authorizations captured only once minimum quorum is met, automatically released otherwise'
        },
        {
          tech: 'Transparent fees',
          description:
            'Tracks collected total, PayPal fees and net organizer payout via PayPal Payouts once the class starts'
        },
        {
          tech: 'Published evaluation',
          description:
            '60 hand-written message corpus: Claude scored 59/60 versus 17/60 for the keyword-based baseline'
        }
      ]
    },
    images: [
      {
        src: '/images/works/commitpool/landing.png',
        alt: 'commitpool-landing',
        caption: {
          es: 'Landing interactiva para probar cómo Claude interpreta un chat grupal',
          en: 'Interactive landing page demonstrating Claude parsing a group chat'
        }
      },
      {
        src: '/images/works/commitpool/chat-import.png',
        alt: 'commitpool-chat-import',
        caption: {
          es: 'Importación del chat grupal con progreso en vivo',
          en: 'Group chat import with live parsing progress'
        }
      },
      {
        src: '/images/works/commitpool/claude-suggests.png',
        alt: 'commitpool-claude-suggests',
        caption: {
          es: 'Respuesta sugerida por Claude con conteo por fecha y enlace de invitación',
          en: 'Claude-drafted group reply with per-date counts and invite link'
        }
      },
      {
        src: '/images/works/commitpool/organizer-board.png',
        alt: 'commitpool-organizer-board',
        caption: {
          es: 'Tablero del organizador con estado de reservas y liquidación PayPal',
          en: 'Organizer board showing reservation holds and PayPal payout status'
        }
      }
    ]
  },
  {
    id: 'upkeep',
    featured: false,
    date: '2026-10',
    year: '2026',
    categoryKey: 'ai-agents',
    category: {
      es: 'Agentes de IA',
      en: 'AI Agents'
    },
    shortTitle: 'Upkeep',
    title: {
      es: 'Upkeep — Agente que Deja Mergeables tus Pull Requests',
      en: 'Upkeep — Agent That Keeps Your Pull Requests Mergeable'
    },
    description: {
      es: 'Agente en Go que revisa la cola de PRs abiertos, planifica el orden de merge, corrige lo que una política acotada permite y demuestra cada fix con el compilador y los tests.',
      en: 'Go agent that works the queue of open PRs, plans the merge order, fixes what a bounded policy allows and proves every fix with the compiler and the tests.'
    },
    fullDescription: {
      es: 'Upkeep mantiene mergeables los pull requests de un repositorio. Mira la cola completa de PRs abiertos, planifica el orden en que pueden mergearse, corrige lo que una política acotada permite, demuestra cada fix con el compilador y los tests, recuerda los fixes que pasaron y devuelve el resto con un diagnóstico y un recibo de lo que hizo y costó cada modelo. Corre sobre modelos NVIDIA Nemotron (Ultra, Super y Nano) servidos por Nebius Token Factory, lee guías de migración encontradas con Tavily y se distribuye como un solo binario en Go con su dashboard incluido. Sobre upkeep-sample, un servicio de notas con nueve PRs armados para mostrar un bloqueo cada uno, el run completo cuesta unos dos centavos de dólar ($0.0191 frente a $0.0502 al precio del modelo más grande para los mismos tokens), y cinco corridas en vivo contra los modelos reales terminaron con los 45 PRs como el escenario espera.',
      en: "Upkeep keeps a repository's pull requests mergeable. It looks at the whole queue of open PRs, plans the order they can merge in, fixes what a bounded policy allows, proves every fix with the compiler and the tests, remembers the fixes that passed and hands the rest back with a diagnosis and a receipt of what each model did and cost. It runs on NVIDIA Nemotron models (Ultra, Super and Nano) served by Nebius Token Factory, reads migration guides found with Tavily and ships as one Go binary with its dashboard built in. On upkeep-sample, a notes service with nine PRs built to show one blocker each, the whole run costs about two cents ($0.0191 against $0.0502 at the largest model's price for the same tokens), and five live runs against the real models ended with all 45 PRs as the scenario expects."
    },
    highlights: [
      {
        value: '$0.0191',
        label: {
          es: 'costo por corrida (9 PRs)',
          en: 'cost per run (9 PRs)'
        }
      },
      {
        value: '45/45',
        label: {
          es: 'PRs verificados en vivo',
          en: 'live PRs verified'
        }
      },
      {
        value: 'Go',
        label: {
          es: 'binario único + dashboard',
          en: 'single binary + dashboard'
        }
      }
    ],
    technologies: [
      'Go',
      'Docker',
      'GitHub Actions',
      'Tavily',
      'Nebius Token Factory'
    ],
    thumbnail: '/images/works/upkeep/upkeep_dashboard.png',
    meta: {
      repository: 'https://github.com/aalvaropc/upkeep',
      platform: {
        es: 'CLI + dashboard web (binario único), GitHub Action',
        en: 'CLI + web dashboard (single binary), GitHub Action'
      },
      stack: 'Go / NVIDIA Nemotron / Nebius Token Factory / Tavily / Docker'
    },
    features: {
      es: [
        {
          tech: 'Plan',
          description:
            'Antes de tocar código detecta qué PRs cambian los mismos archivos y cuáles chocarían (git merge-tree), y sugiere un orden de merge'
        },
        {
          tech: 'Detección',
          description:
            'Mergea la rama base en una copia temporal y corre build, vet y tests en un contenedor sin red; lo primero que falla es el bloqueo'
        },
        {
          tech: 'Pronóstico',
          description:
            'En upgrades de dependencias busca la guía de migración con Tavily, predice qué se rompe y luego marca cada predicción como confirmada o no vista por el build'
        },
        {
          tech: 'Corrección',
          description:
            'Merges y formato son mecánicos; los conflictos chicos van a Ultra en una llamada; builds y tests rotos a Super, con cuatro herramientas y hasta tres intentos limpios'
        },
        {
          tech: 'Verificación',
          description:
            'Un checklist fuera del modelo decide: build, vet y tests en verde, máximo 5 archivos y 80 líneas, sin tocar tests, solo Go y sin comentarios nuevos'
        },
        {
          tech: 'Aprendizaje',
          description:
            'Un fix que pasó el verificador se reaplica sin llamar al modelo cuando vuelve la misma falla; en la segunda corrida el costo bajó de $0.0191 a $0.0055'
        },
        {
          tech: 'Límites en código',
          description:
            'Nunca hace force-push, nunca mergea un PR abierto por una persona y nunca deja que un fix edite, borre u omita tests; son reglas en código, no en un prompt'
        }
      ],
      en: [
        {
          tech: 'Plan',
          description:
            'Before touching code it finds which PRs change the same files and which would conflict (git merge-tree), and suggests a merge order'
        },
        {
          tech: 'Detect',
          description:
            'Merges the base branch into a scratch copy and runs build, vet and tests in a container without network; the first failure is the blocker'
        },
        {
          tech: 'Forecast',
          description:
            'For dependency upgrades it searches the migration guide with Tavily, predicts what will break and later marks each prediction confirmed or not seen by the build'
        },
        {
          tech: 'Fix',
          description:
            'Merges and formatting are mechanical; small conflicts go to Ultra in one call; broken builds and tests go to Super, with four tools and up to three clean attempts'
        },
        {
          tech: 'Verify',
          description:
            'A checklist outside the model decides: build, vet and tests green, at most 5 files and 80 lines, no test touched, Go only and no new comments'
        },
        {
          tech: 'Learn',
          description:
            'A fix that passed the verifier is reapplied with no model call when the same failure comes back; on the second run the cost dropped from $0.0191 to $0.0055'
        },
        {
          tech: 'Limits in code',
          description:
            'Never force-pushes, never merges a PR opened by a person and never lets a fix edit, delete or skip tests; these are rules in code, not in a prompt'
        }
      ]
    },
    images: [
      {
        src: '/images/works/upkeep/upkeep_dashboard.png',
        alt: 'upkeep-dashboard',
        caption: {
          es: 'Dashboard tras una corrida: la cola en orden de merge, los resultados y los modelos usados',
          en: 'Dashboard after a run: the queue in merge order, the results and the models used'
        }
      },
      {
        src: '/images/works/upkeep/upkeep_trace.png',
        alt: 'upkeep-trace',
        caption: {
          es: 'Escenario en vivo siguiendo el upgrade mayor de jwt: etapas, pronóstico con la búsqueda de Tavily y cada turno de Super',
          en: 'The live stage following the jwt major upgrade: stages, the forecast with the Tavily search and every Super turn'
        }
      },
      {
        src: '/images/works/upkeep/upkeep_detail.png',
        alt: 'upkeep-detail',
        caption: {
          es: 'Detalle de un PR: confianza de merge, pronóstico, diff, verificador y recibo',
          en: "A PR's detail: merge confidence, forecast, diff, verifier and receipt"
        }
      },
      {
        src: '/images/works/upkeep/upkeep_plan.png',
        alt: 'upkeep-plan',
        caption: {
          es: 'Resultados: orden de merge planificado y PRs agrupados por resultado',
          en: 'Results: the planned merge order and PRs grouped by outcome'
        }
      }
    ]
  },
  {
    id: 'logiops-ai',
    featured: false,
    date: '2026-10',
    year: '2026',
    categoryKey: 'ai-agents',
    category: {
      es: 'Agentes de IA',
      en: 'AI Agents'
    },
    shortTitle: 'LogiOps AI',
    title: {
      es: 'LogiOps AI — Mesa de Operaciones con Agente y MCP',
      en: 'LogiOps AI — Operations Desk with an Agent and MCP'
    },
    description: {
      es: 'Mesa de operaciones logísticas que se maneja hablando: un agente investiga envíos retrasados vía MCP, el código calcula cada plan y tú apruebas con un «sí».',
      en: 'A logistics operations desk you talk to: an agent investigates late shipments over MCP, code prices every plan and you approve with one "yes".'
    },
    fullDescription: {
      es: 'LogiOps AI es una mesa de operaciones a la que le hablas, sobre un dispositivo Alexa+ simulado y un servidor MCP real y autoalojado (Streamable HTTP, especificación 2025-11-25, con Agent Skill y MCP Apps). Preguntas por un envío retrasado: un agente lee pedidos, stock y cotizaciones de transportistas mediante herramientas MCP, el código calcula cada plan factible y el agente recomienda uno. Apruebas con un «sí»; el sistema ejecuta el plan una sola vez y verifica el resultado. Medido en la demo desplegada con Amazon Bedrock real: de la pregunta a la recomendación fundamentada en 12.2 s con 5 llamadas MCP, por unos US$0.04 de uso de Bedrock. El principio de diseño: el agente propone, tú apruebas y el código lo hace cumplir.',
      en: 'LogiOps AI is an operations desk you talk to, on a simulated Alexa+ device over a real self-hosted MCP server (Streamable HTTP, spec 2025-11-25, with an Agent Skill and MCP Apps). Ask about a late shipment: an agent reads the orders, stock and carrier quotes through MCP tools, code prices every feasible plan and the agent recommends one. You approve with one "yes"; the system executes the plan once and verifies the result. Measured on the deployed demo with live Amazon Bedrock: question to grounded recommendation in 12.2 s with 5 MCP calls, for about US$0.04 of Bedrock usage. The design principle: the agent proposes, you approve, code enforces it.'
    },
    highlights: [
      {
        value: '12.2 s',
        label: {
          es: 'recomendación end-to-end',
          en: 'end-to-end recommendation'
        }
      },
      {
        value: '5',
        label: {
          es: 'llamadas MCP en Bedrock',
          en: 'MCP calls on Bedrock'
        }
      },
      {
        value: '~$0.04',
        label: {
          es: 'costo por incidente',
          en: 'cost per incident'
        }
      }
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Strands Agents',
      'Amazon Bedrock',
      'MCP',
      'OAuth2',
      'AWS'
    ],
    thumbnail: '/images/works/logiops/logiops_home.png',
    meta: {
      repository: 'https://github.com/aalvaropc/logiops-ai',
      demo: 'https://dir4g4n7eq982.cloudfront.net/demo',
      platform: {
        es: 'Web (dispositivo simulado + consola de operador), servidor MCP, AWS',
        en: 'Web (simulated device + operator console), MCP server, AWS'
      },
      stack: 'Python / FastAPI / Strands Agents / Amazon Bedrock / MCP / OAuth2'
    },
    features: {
      es: [
        {
          tech: 'Investiga',
          description:
            'El agente (Strands Agents sobre Amazon Bedrock) lee el incidente con herramientas MCP; código determinista calcula cada plan factible y el agente elige por costo, hora de llegada y prioridad de los pedidos'
        },
        {
          tech: 'Se verifica',
          description:
            'Cada respuesta, incluida la frase hablada, se contrasta con los datos del incidente antes de mostrarse'
        },
        {
          tech: 'Espera a una persona',
          description:
            'Ninguna herramienta puede aprobar: una aprobación nombra el plan exacto y la versión de los datos, y un cambio en los datos la invalida y dispara una alerta proactiva'
        },
        {
          tech: 'Ejecuta y reserva una vez',
          description:
            'La ejecución es idempotente y verificada; una reserva lee su precio de vuelta y se cobra una sola vez, con recibo'
        },
        {
          tech: 'Recuerda',
          description:
            'Una regla, un tope de gasto y una nota orientan la elección mediante reglas fijas, y una persona autenticada es recibida de nuevo en la siguiente sesión'
        },
        {
          tech: 'Dos vistas',
          description:
            '/demo, el dispositivo Alexa+ simulado con voz y los planes como MCP App, y /console, la consola del operador; ambas comparten un backend'
        }
      ],
      en: [
        {
          tech: 'Investigates',
          description:
            'The agent (Strands Agents on Amazon Bedrock) reads the incident through MCP tools; deterministic code calculates every feasible plan and the agent picks one by cost, arrival time and order priority'
        },
        {
          tech: 'Checks itself',
          description:
            "Every answer, the spoken line included, is checked against the incident's data before it is shown"
        },
        {
          tech: 'Waits for a person',
          description:
            'No tool can approve: an approval names the exact plan and data version, and a data change invalidates it and raises a proactive alert'
        },
        {
          tech: 'Executes and books once',
          description:
            'Execution is idempotent and verified; a booking reads its price back and is charged once, with a receipt'
        },
        {
          tech: 'Remembers',
          description:
            'A rule, a spend cap and a note steer the pick through fixed rules, and a signed-in person is welcomed back in the next session'
        },
        {
          tech: 'Two views',
          description:
            '/demo, the simulated Alexa+ device with voice and the plans as an MCP App, and /console, the operator console; both share one backend'
        }
      ]
    },
    images: [
      {
        src: '/images/works/logiops/logiops_home.png',
        alt: 'logiops-home',
        caption: {
          es: 'Inicio del dispositivo: unidades críticas en riesgo y los incidentes abiertos como carriles',
          en: 'Device home: critical units at risk and the open incidents as lanes'
        }
      },
      {
        src: '/images/works/logiops/logiops_agent.png',
        alt: 'logiops-agent',
        caption: {
          es: 'El agente trabajando: cinco llamadas a herramientas MCP sobre un riel iluminado',
          en: 'The agent at work: five MCP tool calls on a lit rail'
        }
      },
      {
        src: '/images/works/logiops/logiops_plans.png',
        alt: 'logiops-plans',
        caption: {
          es: 'Los planes como MCP App: cada plan ubicado por retraso y costo, con la recomendación resaltada',
          en: 'The plans as an MCP App: every plan placed by delay and cost, the pick highlighted'
        }
      },
      {
        src: '/images/works/logiops/logiops_confirm.png',
        alt: 'logiops-confirm',
        caption: {
          es: 'Confirmación: costo, trayecto de cada pedido hasta su promesa y Sí o No',
          en: "Confirmation: cost, each order's trail to its promise and Yes or No"
        }
      },
      {
        src: '/images/works/logiops/logiops_console.png',
        alt: 'logiops-console',
        caption: {
          es: 'Consola del operador: cola de incidentes, mapa de ruta, tabla de planes y riel del agente',
          en: 'Operator console: incident queue, route map, plans table and agent rail'
        }
      }
    ]
  },
  {
    id: 'pusaq',
    featured: false,
    date: '2026-10',
    year: '2026',
    categoryKey: 'ai-infra',
    category: {
      es: 'Infraestructura de IA',
      en: 'AI Infrastructure'
    },
    shortTitle: 'Pusaq',
    title: {
      es: 'Pusaq — Gateway de Modelos con Cuotas y Costos',
      en: 'Pusaq — Model Gateway with Quotas and Cost Accounting'
    },
    description: {
      es: 'Gateway en Go compatible con OpenAI: ruteo por alias, cuotas por tenant, fallback entre proveedores y contabilidad de costos por request.',
      en: 'OpenAI-compatible Go gateway: alias routing, tenant quotas, provider fallback and per-request cost accounting.'
    },
    fullDescription: {
      es: 'Pusaq es un gateway en Go para un subconjunto de chat completions compatible con OpenAI. Tu app apunta a su endpoint, elige un alias de modelo y Pusaq se encarga del acceso, los límites y el fallback entre proveedores. Redis guarda las cuotas y el gasto mensual con operaciones atómicas, la configuración se valida al arrancar y cada request emite un evento JSON de costo. El repositorio incluye informes de mediciones reproducibles con su protocolo, entorno y límites: exactitud del limitador, detección del circuit breaker, un corpus etiquetado de 204 filas para las reglas de contenido y failover regional. El alcance es deliberado: no implementa tool calling ni salidas estructuradas, y la caché semántica corre en modo shadow, midiendo sin servir nunca respuestas.',
      en: 'Pusaq is a Go gateway for an OpenAI-compatible chat-completions subset. Your app points at its endpoint, picks a model alias and Pusaq handles access, limits and provider fallback. Redis holds quotas and monthly spend with atomic operations, configuration is validated at startup and every request emits a JSON cost event. The repository ships reproducible measurement reports with their protocol, environment and limits: limiter exactness, circuit-breaker detection, a 204-row labeled corpus for the content rules and regional failover. The scope is deliberate: no tool calling or structured outputs, and the semantic cache runs in shadow mode, measuring without ever serving responses.'
    },
    highlights: [
      {
        value: 'OpenAI',
        label: {
          es: 'API compatible',
          en: 'compatible API'
        }
      },
      {
        value: 'Redis',
        label: {
          es: 'cuotas atómicas',
          en: 'atomic quotas'
        }
      },
      {
        value: '204 filas',
        label: {
          es: 'corpus de políticas',
          en: 'policy corpus'
        }
      }
    ],
    technologies: ['Go', 'Redis', 'SSE', 'Docker', 'k6'],
    thumbnail: '/images/works/pusaq/pusaq_thumb.png',
    meta: {
      repository: 'https://github.com/aalvaropc/pusaq',
      platform: {
        es: 'Servicio HTTP (Docker Compose, Redis)',
        en: 'HTTP service (Docker Compose, Redis)'
      },
      stack: 'Go / Redis / SSE / Docker / k6'
    },
    features: {
      es: [
        {
          tech: 'Ruteo',
          description:
            'Alias configurables (pusaq/fast, pusaq/best, pusaq/auto), reglas por feature, circuit breakers y fallback entre proveedores'
        },
        {
          tech: 'Tenants',
          description:
            'API keys, permisos por modelo y límites de gasto mensual'
        },
        {
          tech: 'Cuotas',
          description:
            'Buckets de requests y de tokens con operaciones atómicas en Redis, en modo strict o leased'
        },
        {
          tech: 'Visibilidad',
          description:
            'Respuestas buffered y SSE, uso de tokens y eventos JSON de costo con la versión de la tabla de precios'
        },
        {
          tech: 'Filtro de políticas',
          description:
            'Heurísticas de contenido y caché semántica en modo shadow'
        },
        {
          tech: 'Mediciones',
          description:
            'Informes con fecha, protocolo y límites, y recetas para reproducirlos (make loadtest, make tpmtest, make breakertest)'
        }
      ],
      en: [
        {
          tech: 'Routing',
          description:
            'Configurable aliases (pusaq/fast, pusaq/best, pusaq/auto), feature rules, circuit breakers and provider fallback'
        },
        {
          tech: 'Tenants',
          description: 'API keys, per-model permissions and monthly spending limits'
        },
        {
          tech: 'Quotas',
          description:
            'Request and token buckets with atomic Redis operations, in strict or leased mode'
        },
        {
          tech: 'Visibility',
          description:
            'Buffered and SSE responses, token usage and JSON cost events with the price-table version'
        },
        {
          tech: 'Policy filter',
          description: 'Content heuristics and a semantic cache in shadow mode'
        },
        {
          tech: 'Measurements',
          description:
            'Dated reports with protocol and limits, and recipes to reproduce them (make loadtest, make tpmtest, make breakertest)'
        }
      ]
    },
    images: [
      {
        src: '/images/works/pusaq/pusaq_request.png',
        alt: 'pusaq-request',
        caption: {
          es: 'Un request al alias pusaq/fast: el gateway responde con el modelo servido y la razón de ruteo en headers',
          en: 'A request to the pusaq/fast alias: the gateway answers with the served model and the route reason in headers'
        }
      },
      {
        src: '/images/works/pusaq/pusaq_cost.png',
        alt: 'pusaq-cost',
        caption: {
          es: 'El evento de costo de ese request: tokens cobrados, intentos, proveedor y costo en USD',
          en: 'The cost event for that request: tokens charged, attempts, provider and cost in USD'
        }
      },
      {
        src: '/images/works/pusaq/pusaq_quota.png',
        alt: 'pusaq-quota',
        caption: {
          es: 'Una ráfaga de 60 requests contra el stack local: 11 pasan y 49 reciben 429 rate_limited con Retry-After',
          en: 'A burst of 60 requests against the local stack: 11 pass and 49 get 429 rate_limited with Retry-After'
        }
      }
    ]
  },
  {
    id: 'mcp-apps-web-host',
    featured: false,
    date: '2026-10',
    year: '2026',
    categoryKey: 'ai-infra',
    category: {
      es: 'Infraestructura de IA',
      en: 'AI Infrastructure'
    },
    shortTitle: 'mcp-apps-web-host',
    title: {
      es: 'mcp-apps-web-host — Host Sandbox de MCP Apps sin Dependencias',
      en: 'mcp-apps-web-host — Zero-Dependency MCP Apps Web Host'
    },
    description: {
      es: 'Módulo ES sin dependencias y proxy sandbox de segundo origen para renderizar vistas MCP Apps (ui://) de forma segura en la web.',
      en: 'Zero-dependency ES module and second-origin sandbox proxy to safely render MCP Apps (ui://) views inside web pages.'
    },
    fullDescription: {
      es: 'mcp-apps-web-host permite mostrar vistas MCP Apps (especificación 2026-01-26) en cualquier página web sin otorgarles el origen del host. Extraído directamente de LogiOps AI, consta de un módulo ES (src/host.js) con declaraciones TypeScript y una página estática (sandbox.html) servida desde un segundo origen aislado. Gestiona el handshake, el contexto del host, timeouts de carga, ruteo de ui/message y teardown limpio.',
      en: 'mcp-apps-web-host renders MCP Apps views (2026-01-26 spec) inside web pages without exposing the host origin. Extracted directly from LogiOps AI, it ships as one ES module (src/host.js) with TypeScript declarations and one static sandbox proxy page (sandbox.html) on a second origin. Handles handshake, host context syncing, readiness timeouts, ui/message routing and clean teardown.'
    },
    highlights: [
      {
        value: '0 deps',
        label: {
          es: 'ES module + HTML estático',
          en: 'ES module + static HTML'
        }
      },
      {
        value: '2026-01-26',
        label: {
          es: 'spec MCP Apps',
          en: 'MCP Apps spec'
        }
      },
      {
        value: '2 orígenes',
        label: {
          es: 'aislamiento por iframe',
          en: 'iframe origin isolation'
        }
      }
    ],
    technologies: ['JavaScript', 'MCP', 'MCP Apps', 'postMessage', 'Security'],
    thumbnail: '/images/works/mcp-apps-web-host/sandbox_architecture.svg',
    meta: {
      repository: 'https://github.com/aalvaropc/mcp-apps-web-host',
      platform: {
        es: 'Paquete npm (ES Module + página sandbox estática)',
        en: 'npm package (ES Module + static sandbox page)'
      },
      stack: 'JavaScript / TypeScript d.ts / MCP Apps / iframe sandbox'
    },
    features: {
      es: [
        {
          tech: 'Aislamiento real',
          description:
            'Carga vistas ui:// a través de un proxy sandbox en un segundo origen, validando MIME text/html;profile=mcp-app y prefijos permitidos'
        },
        {
          tech: 'Ciclo de vida completo',
          description:
            'Ejecuta handshake, sincroniza hostContext, enruta ui/message y garantiza teardown limpio al reemplazar o destruir vistas'
        },
        {
          tech: 'Cero dependencias',
          description:
            'Sin paso de build obligatorio; incluye definiciones TypeScript y se instala directo con npm install mcp-apps-web-host'
        }
      ],
      en: [
        {
          tech: 'True isolation',
          description:
            'Loads ui:// views through a second-origin sandbox proxy, validating text/html;profile=mcp-app MIME type and URI prefixes'
        },
        {
          tech: 'Full lifecycle',
          description:
            'Runs handshake, syncs hostContext, routes ui/message events and performs clean teardown when replacing or destroying views'
        },
        {
          tech: 'Zero dependencies',
          description:
            'No build step required; ships TypeScript declarations and installs cleanly via npm install mcp-apps-web-host'
        }
      ]
    },
    images: [
      {
        src: '/images/works/mcp-apps-web-host/sandbox_architecture.svg',
        alt: 'mcp-apps-web-host sandbox architecture diagram',
        caption: {
          es: 'Arquitectura de doble origen entre host.js, sandbox.html y la vista ui://',
          en: 'Dual-origin architecture between host.js, sandbox.html and the ui:// tool view'
        }
      }
    ]
  },
  {
    id: 'onesqlx',
    featured: false,
    date: '2026-08',
    year: '2026',
    categoryKey: 'data-platforms',
    category: {
      es: 'Plataformas de Datos',
      en: 'Data Platforms'
    },
    shortTitle: 'OneSQLx',
    title: {
      es: 'OneSQLx — Plataforma de Analítica SQL-First',
      en: 'OneSQLx — SQL-First Analytics Platform'
    },
    description: {
      es: 'Plataforma de analítica open source en Elixir/Phoenix: conecta bases PostgreSQL, explora el catálogo, corre queries de solo lectura, arma dashboards y automatiza reportes.',
      en: 'Open source analytics platform in Elixir/Phoenix: connect PostgreSQL databases, explore the catalog, run read-only queries, build dashboards and automate reports.'
    },
    fullDescription: {
      es: 'OneSQLx es una plataforma de analítica open source construida con Elixir y Phoenix LiveView, pensada para equipos que prefieren escribir SQL antes que pelear con un constructor visual de queries. Conecta bases PostgreSQL externas con credenciales cifradas (AES-256-GCM), sincroniza el catálogo vía pg_catalog para alimentar el autocompletado, y ejecuta consultas forzando modo de solo lectura a nivel de sesión. Sobre esa base se apilan colecciones de queries guardadas, dashboards con cross-filtering y compartición pública, reportes programados con alertas, linaje de datos, bitácora de auditoría y una API REST versionada con tokens por scope.',
      en: 'OneSQLx is an open source analytics platform built with Elixir and Phoenix LiveView, aimed at teams who would rather write SQL than fight a visual query builder. It connects external PostgreSQL databases with encrypted credentials (AES-256-GCM), syncs the catalog through pg_catalog to power autocomplete, and executes queries with read-only enforced at the session level. On top of that sit saved query collections, dashboards with cross-filtering and public sharing, scheduled reports with alerts, data lineage, an audit trail and a versioned REST API with scoped tokens.'
    },
    highlights: [
      {
        value: 'AES-256-GCM',
        label: {
          es: 'credenciales cifradas',
          en: 'encrypted credentials'
        }
      },
      {
        value: 'Read-only',
        label: {
          es: 'guard por sesión',
          en: 'session-level guard'
        }
      },
      {
        value: 'LiveView',
        label: {
          es: 'dashboards en tiempo real',
          en: 'real-time dashboards'
        }
      }
    ],
    technologies: [
      'Elixir',
      'Phoenix LiveView',
      'PostgreSQL',
      'Oban',
      'Chart.js',
      'Docker'
    ],
    thumbnail: '/images/works/onesqlx/onesqlx_editor.png',
    meta: {
      repository: 'https://github.com/aalvaropc/onesqlx',
      platform: {
        es: 'Web (self-hosted, Docker)',
        en: 'Web (self-hosted, Docker)'
      },
      stack: 'Elixir / Phoenix LiveView / PostgreSQL / Oban / Chart.js'
    },
    features: {
      es: [
        {
          tech: 'Fuentes de datos',
          description:
            'Conexión a PostgreSQL externo con credenciales cifradas (AES-256-GCM), soporte SSL y solo lectura forzada por sesión'
        },
        {
          tech: 'Catalog Explorer',
          description:
            'Introspección automática de esquemas, tablas y columnas vía pg_catalog, sincronizada en background con Oban'
        },
        {
          tech: 'Editor SQL',
          description:
            'CodeMirror 6 con autocompletado desde el catálogo, guard que bloquea escrituras, parámetros con nombre, EXPLAIN ANALYZE y cancelación de queries'
        },
        {
          tech: 'Dashboards',
          description:
            'Tarjetas KPI, tabla, barra, línea, torta, área y scatter con Chart.js, cross-filtering, modo presentación y enlaces públicos revocables'
        },
        {
          tech: 'Reportes programados',
          description:
            'Cron de 5 campos sobre Oban, alertas condicionales por resultado y notificación vía email o webhook'
        },
        {
          tech: 'Gobernanza',
          description:
            'Workspaces con roles, linaje dashboard → query → tabla, bitácora de auditoría y analítica de uso'
        },
        {
          tech: 'API REST',
          description:
            'Versionada en /api/v1 con tokens por scope (read/execute/manage), rate limiting, spec OpenAPI 3 y Swagger UI'
        }
      ],
      en: [
        {
          tech: 'Data sources',
          description:
            'Connect external PostgreSQL with encrypted credentials (AES-256-GCM), SSL support and read-only enforced per session'
        },
        {
          tech: 'Catalog Explorer',
          description:
            'Automatic schema, table and column introspection via pg_catalog, synced in the background with Oban'
        },
        {
          tech: 'SQL Editor',
          description:
            'CodeMirror 6 with catalog-driven autocomplete, a guard that blocks writes, named parameters, EXPLAIN ANALYZE and query cancellation'
        },
        {
          tech: 'Dashboards',
          description:
            'KPI, table, bar, line, pie, area and scatter cards with Chart.js, cross-filtering, presentation mode and revocable public links'
        },
        {
          tech: 'Scheduled reports',
          description:
            '5-field cron on top of Oban, conditional alerts on results and notification via email or webhook'
        },
        {
          tech: 'Governance',
          description:
            'Workspaces with roles, dashboard → query → table lineage, audit trail and usage analytics'
        },
        {
          tech: 'REST API',
          description:
            'Versioned under /api/v1 with scoped tokens (read/execute/manage), rate limiting, OpenAPI 3 spec and Swagger UI'
        }
      ]
    },
    images: [
      {
        src: '/images/works/onesqlx/onesqlx_editor.png',
        alt: 'onesqlx-sql-editor',
        caption: {
          es: 'Editor SQL — autocompletado desde el catálogo, resultados e historial con tiempos de ejecución',
          en: 'SQL Editor — catalog-driven autocomplete, results and history with execution times'
        }
      },
      {
        src: '/images/works/onesqlx/onesqlx_dashboard.png',
        alt: 'onesqlx-dashboard',
        caption: {
          es: 'Dashboard — KPI, torta por estado, serie de tiempo, barras y tabla de pedidos recientes',
          en: 'Dashboard — KPI, orders by status, time series, bar chart and recent-orders table'
        }
      },
      {
        src: '/images/works/onesqlx/onesqlx_catalog.png',
        alt: 'onesqlx-catalog',
        caption: {
          es: 'Catalog Explorer — introspección de esquemas, tablas y columnas vía pg_catalog',
          en: 'Catalog Explorer — schema, table and column introspection via pg_catalog'
        }
      }
    ]
  },
  {
    id: 'lynix',
    featured: false,
    date: '2026-01',
    year: '2026',
    categoryKey: 'devtools',
    category: {
      es: 'Herramientas para Desarrolladores',
      en: 'Developer Tools'
    },
    shortTitle: 'Lynix',
    title: {
      es: 'Lynix — CLI de Testing de APIs para CI/CD',
      en: 'Lynix — API Testing CLI for CI/CD'
    },
    description: {
      es: 'CLI en Go para testing declarativo de APIs en pipelines CI/CD: colecciones YAML, aserciones JSONPath/JSON Schema y reportes JUnit.',
      en: 'Go CLI for declarative API testing in CI/CD pipelines: YAML collections, JSONPath/JSON Schema assertions and JUnit reports.'
    },
    fullDescription: {
      es: 'Lynix es una herramienta CLI escrita en Go para testing declarativo de APIs en pipelines de CI/CD. Las peticiones HTTP se definen en colecciones YAML versionables, se ejecutan contra distintos entornos y se validan con aserciones sobre status, latencia, JSONPath y JSON Schema. Sigue arquitectura hexagonal (dominio, puertos, casos de uso, adaptadores), enmascara datos sensibles antes de guardarlos como artefactos y genera reportes JUnit XML listos para cualquier pipeline.',
      en: 'Lynix is a Go CLI for declarative API testing in CI/CD pipelines. HTTP requests are defined in version-controlled YAML collections, run against different environments, and validated with assertions on status, latency, JSONPath, and JSON Schema. It follows hexagonal architecture (domain, ports, use cases, adapters), redacts sensitive data before storing run artifacts, and generates JUnit XML reports ready for any pipeline.'
    },
    highlights: [
      {
        value: 'YAML',
        label: {
          es: 'colecciones declarativas',
          en: 'declarative collections'
        }
      },
      {
        value: 'JUnit XML',
        label: {
          es: 'reportes CI/CD',
          en: 'CI/CD reports'
        }
      },
      {
        value: 'Hexagonal',
        label: {
          es: 'arquitectura en Go',
          en: 'Go architecture'
        }
      }
    ],
    technologies: [
      'Go',
      'Cobra',
      'YAML',
      'JSON Schema',
      'CI/CD',
      'Hexagonal Architecture'
    ],
    thumbnail: '/images/works/lynix/lynix_run.png',
    meta: {
      repository: 'https://github.com/aalvaropc/lynix',
      platform: {
        es: 'CLI (Linux/macOS/Windows)',
        en: 'CLI (Linux/macOS/Windows)'
      },
      stack: 'Go / Cobra / YAML / JSON Schema'
    },
    features: {
      es: [
        {
          tech: 'Colecciones declarativas',
          description:
            'Requests HTTP definidos en YAML versionable, sin código'
        },
        {
          tech: 'Aserciones',
          description:
            'Status, latencia, JSONPath y validación contra JSON Schema'
        },
        {
          tech: 'Encadenado de variables',
          description:
            'Extracción de valores de una respuesta para usarlos en el siguiente request'
        },
        {
          tech: 'Reportes CI/CD',
          description:
            'Salida JSON, reportes JUnit XML y códigos de salida listos para pipelines'
        },
        {
          tech: 'Redacción de datos',
          description:
            'Enmascara headers, tokens y secretos antes de guardar artefactos de ejecución'
        },
        {
          tech: 'Import curl/Postman',
          description:
            'Convierte comandos curl o colecciones Postman a colecciones Lynix'
        }
      ],
      en: [
        {
          tech: 'Declarative collections',
          description:
            'HTTP requests defined in version-controlled YAML, no code required'
        },
        {
          tech: 'Assertions',
          description: 'Status, latency, JSONPath, and JSON Schema validation'
        },
        {
          tech: 'Variable chaining',
          description:
            'Extract values from one response to use in the next request'
        },
        {
          tech: 'CI/CD reporting',
          description:
            'JSON output, JUnit XML reports, and pipeline-ready exit codes'
        },
        {
          tech: 'Data redaction',
          description:
            'Masks headers, tokens, and secrets before saving run artifacts'
        },
        {
          tech: 'curl/Postman import',
          description:
            'Converts curl commands or Postman collections into Lynix collections'
        }
      ]
    },
    images: [
      {
        src: '/images/works/lynix/lynix_run.png',
        alt: 'lynix-run',
        caption: {
          es: 'lynix run — ejecución de una colección con aserciones en verde',
          en: 'lynix run — running a collection with passing assertions'
        }
      },
      {
        src: '/images/works/lynix/lynix_chain.png',
        alt: 'lynix-chain',
        caption: {
          es: 'Encadenado de variables: login → extracción de token → request autenticado',
          en: 'Variable chaining: login → extract token → authenticated request'
        }
      },
      {
        src: '/images/works/lynix/lynix_collections.png',
        alt: 'lynix-collections',
        caption: {
          es: 'lynix collections list — colecciones de un workspace',
          en: 'lynix collections list — collections in a workspace'
        }
      },
      {
        src: '/images/works/lynix/lynix_import.png',
        alt: 'lynix-import',
        caption: {
          es: 'lynix import curl — conversión de un comando curl a YAML',
          en: 'lynix import curl — converting a curl command to YAML'
        }
      }
    ]
  }
]

export function getVisibleProjects() {
  return projects.filter(project => isProjectVisible(project.id))
}

export function getFeaturedProjects() {
  return getVisibleProjects().filter(project => project.featured)
}

export function getProjectBySlug(slug) {
  return projects.find(project => project.id === slug) || null
}

export function getProjectCategories(locale = 'es') {
  const seen = new Map()
  for (const project of getVisibleProjects()) {
    if (!seen.has(project.categoryKey)) {
      seen.set(
        project.categoryKey,
        project.category[locale] || project.category.es
      )
    }
  }
  return Array.from(seen.entries()).map(([key, label]) => ({ key, label }))
}

export function getLocalizedWorks(locale = 'es') {
  const loc = locale === 'en' ? 'en' : 'es'
  return {
    title: loc === 'en' ? 'Projects' : 'Proyectos',
    subtitle: loc === 'en' ? 'Featured Projects' : 'Proyectos destacados',
    projects: getVisibleProjects().map(project => ({
      ...project,
      title: project.title[loc] || project.title.es,
      description: project.description[loc] || project.description.es,
      category: project.category[loc] || project.category.es
    })),
    comingSoon:
      loc === 'en'
        ? {
            title: 'Working on new projects',
            description: "I'm building new things. Check back soon."
          }
        : {
            title: 'Trabajando en nuevos proyectos',
            description:
              'Estoy construyendo cosas nuevas. Vuelve pronto para verlas.'
          }
  }
}
