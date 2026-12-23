// Single source of truth for your profile, experience, tech stack, and certificates.
// To update your role, add a job, or add a certificate, edit this file only —
// Home, /certificates, and /cv automatically stay in sync.

export const profile = {
  role: {
    es: 'Software Engineer',
    en: 'Software Engineer'
  },
  summary: {
    es: 'Construyo sistemas backend confiables, gateways de modelos y agentes de IA verificables.',
    en: 'I build reliable backend systems, model gateways and verifiable AI agents.'
  },
  availability: {
    active: true,
    label: {
      es: 'Disponible para proyectos',
      en: 'Available for projects'
    }
  },
  about: {
    es: [
      'Ingeniero de software enfocado en construir sistemas backend confiables y servicios que escalan. Me interesan las arquitecturas simples, el buen tooling y enviar cosas que de verdad funcionan.',
      'Me gusta profundizar en los problemas, trabajar con buenos equipos y aportar a la comunidad tech local.'
    ],
    en: [
      'Software engineer focused on building reliable backend systems and services that scale. I care about simple architectures, solid tooling, and shipping things that actually work.',
      'I enjoy digging deep into problems, working with strong teams, and giving back to the local tech community.'
    ]
  },
  specFacts: {
    currentRole: 'Support Engineer · Shinkansen',
    location: {
      es: 'Ica, Perú · UTC-5',
      en: 'Ica, Peru · UTC-5'
    },
    certification: 'GCP Associate Cloud Engineer'
  },
  experience: [
    {
      id: 'shinkansen',
      period: {
        es: '2026 ene — Presente',
        en: 'Jan 2026 — Present'
      },
      position: {
        es: 'Support Engineer',
        en: 'Support Engineer'
      },
      company: 'Shinkansen',
      active: true,
      description: {
        es: 'Soporte técnico e ingeniería de soluciones para sistemas críticos.',
        en: 'Technical support and solution engineering for critical systems.'
      },
      technologies: ['Go', 'Python', 'PostgreSQL', 'GCP']
    },
    {
      id: 'guinea-mobile',
      period: {
        es: '2025 feb — 2025 sep',
        en: 'Feb 2025 — Sep 2025'
      },
      position: {
        es: 'Backend Developer',
        en: 'Backend Developer'
      },
      company: 'Guinea Mobile',
      active: false,
      description: {
        es: 'Diseño y desarrollo de microservicios en Go y Python para automatizar la activación de líneas móviles.',
        en: 'Design and development of Go and Python microservices to automate mobile line activation.'
      },
      technologies: ['Go', 'Python', 'FastAPI', 'RabbitMQ', 'Docker']
    },
    {
      id: 'ntt-data',
      period: {
        es: '2024 feb — 2025 feb',
        en: 'Feb 2024 — Feb 2025'
      },
      position: {
        es: 'Centers Junior',
        en: 'Centers Junior'
      },
      company: 'NTT Data',
      active: false,
      description: {
        es: 'Desarrollo de mejoras para sistemas críticos de servicios públicos.',
        en: 'Development of enhancements for critical public service systems.'
      },
      technologies: ['Backend', 'SQL', 'APIs']
    },
    {
      id: 'proveedy',
      period: {
        es: '2023 oct — 2024 ene',
        en: 'Oct 2023 — Jan 2024'
      },
      position: {
        es: 'Full-Stack Junior',
        en: 'Full-Stack Junior'
      },
      company: 'Proveedy',
      active: false,
      description: {
        es: 'Diseño y optimización de bases de datos PostgreSQL con Django ORM.',
        en: 'Design and optimization of PostgreSQL databases with Django ORM.'
      },
      technologies: ['Python', 'Django', 'PostgreSQL']
    }
  ],
  stack: [
    {
      id: 'languages',
      label: { es: 'Lenguajes', en: 'Languages' },
      items: ['Go', 'Python', 'Elixir', 'TypeScript']
    },
    {
      id: 'backend-data',
      label: { es: 'Backend y Datos', en: 'Backend & Data' },
      items: [
        'FastAPI',
        'Phoenix LiveView',
        'PostgreSQL',
        'Redis',
        'RabbitMQ'
      ]
    },
    {
      id: 'ai-engineering',
      label: { es: 'AI y Agentes', en: 'AI & Agents' },
      items: [
        'Claude',
        'Codex',
        'Antigravity',
        'MCP',
        'Strands Agents',
        'LLM Gateways'
      ]
    },
    {
      id: 'cloud-devops',
      label: { es: 'Cloud y DevOps', en: 'Cloud & DevOps' },
      items: ['Docker', 'Terraform', 'GCP', 'AWS', 'GitHub Actions']
    }
  ]
}

// Add new certifications at the TOP of this array.
export const certificates = [
  {
    id: 'gcp-associate-cloud-engineer',
    title: 'Associate Cloud Engineer',
    issuer: 'Google Cloud',
    date: '',
    badgeUrl:
      'https://www.credly.com/badges/e6dbdcde-1b34-4ef2-b033-1eb226cff06f',
    image: '/images/certificates/gcp-ace.png'
  }
]
