// Single source of truth for talks, study groups and engineering posts.
// Add new entries at the top of the array.

export const posts = [
  {
    id: 'ArqBasadaEventos',
    date: '2024-01-15',
    year: '2024',
    readTime: '12 min',
    category: {
      es: 'Arquitectura',
      en: 'Architecture'
    },
    title: {
      es: 'Arquitectura Basada en Eventos',
      en: 'Event-Driven Architecture'
    },
    description: {
      es: 'Exploración completa de la arquitectura basada en eventos, patrones de diseño y mejores prácticas para sistemas distribuidos.',
      en: 'Complete exploration of event-driven architecture, design patterns and best practices for distributed systems.'
    },
    fullDescription: {
      es: 'Participé como ponente en el evento Weekend Learning Path organizado por la Facultad de Ingeniería de Sistemas de la Universidad Nacional San Luis Gonzaga, donde compartí conocimientos sobre la innovadora Arquitectura Basada en Eventos en la construcción de sistemas.',
      en: 'I participated as a speaker at the Weekend Learning Path event organized by the Faculty of Systems Engineering at Universidad Nacional San Luis Gonzaga, where I shared knowledge about Event-Driven Architecture in system construction.'
    },
    thumbnail: '/images/posts/wlp/EdaWlp.png',
    tags: {
      es: [
        'Arquitectura',
        'Eventos',
        'Sistemas Distribuidos',
        'Microservicios'
      ],
      en: [
        'Architecture',
        'Events',
        'Distributed Systems',
        'Microservices'
      ]
    },
    meta: {
      presentation: 'https://www.youtube.com/watch?v=Q7ZIF0fzN_0',
      event: 'https://www.facebook.com/WeekendLearningPath',
      tags: {
        es: 'Software / Arquitectura / AWS / Serverless',
        en: 'Software / Architecture / AWS / Serverless'
      }
    },
    sectionTitle: {
      es: 'Temas cubiertos',
      en: 'Covered topics'
    },
    items: {
      es: [
        {
          topic: 'Arquitectura Basada en Eventos',
          description: 'Conceptos fundamentales y patrones de diseño'
        },
        {
          topic: 'Sistemas Distribuidos',
          description: 'Comunicación asíncrona entre servicios'
        },
        {
          topic: 'Serverless Architecture',
          description: 'Implementación con AWS Lambda y Event-driven patterns'
        }
      ],
      en: [
        {
          topic: 'Event-Driven Architecture',
          description: 'Fundamental concepts and design patterns'
        },
        {
          topic: 'Distributed Systems',
          description: 'Asynchronous communication between services'
        },
        {
          topic: 'Serverless Architecture',
          description: 'Implementation with AWS Lambda and Event-driven patterns'
        }
      ]
    },
    images: [
      {
        src: '/images/posts/wlp/EdaWlpFB.jpg',
        alt: 'Weekend Learning Path — afiche del evento',
        caption: {
          es: 'Weekend Learning Path — afiche de la charla',
          en: 'Weekend Learning Path — talk announcement'
        }
      },
      {
        src: '/images/posts/wlp/EdaWlp.png',
        alt: 'Arquitectura Basada en Eventos — portada',
        caption: {
          es: 'Portada de la presentación sobre arquitectura basada en eventos',
          en: 'Cover slide for the event-driven architecture talk'
        }
      }
    ],
    video: {
      url: 'https://www.youtube.com/embed/Q7ZIF0fzN_0',
      title: {
        es: 'Arquitectura Basada en Eventos — Presentación',
        en: 'Event-Driven Architecture — Presentation'
      }
    }
  },
  {
    id: 'GrupoEstadistica',
    date: '2023-11-20',
    year: '2024',
    readTime: '15 min',
    category: {
      es: 'Ciencia de Datos',
      en: 'Data Science'
    },
    title: {
      es: 'Estadística Práctica para Ciencia de Datos',
      en: 'Practical Statistics for Data Science'
    },
    description: {
      es: 'Guía práctica para análisis estadístico utilizando Python, pandas y visualizaciones interactivas para proyectos de ciencia de datos.',
      en: 'Practical guide for statistical analysis using Python, pandas and interactive visualizations for data science projects.'
    },
    fullDescription: {
      es: "Formé parte del Grupo 2 en el estudio del libro 'Estadística Práctica para Ciencia de Datos con R y Python', donde tuvimos la responsabilidad de exponer el capítulo 1 sobre conceptos fundamentales de estadística aplicada.",
      en: "I was part of Group 2 in the study of the book 'Practical Statistics for Data Science with R and Python', where we had the responsibility of presenting Chapter 1 on fundamental concepts of applied statistics."
    },
    thumbnail: '/images/posts/estadistica/portada-diapo.png',
    tags: {
      es: ['Python', 'Estadística', 'Data Science', 'Pandas', 'Matplotlib'],
      en: ['Python', 'Statistics', 'Data Science', 'Pandas', 'Matplotlib']
    },
    meta: {
      presentation: 'https://www.youtube.com/watch?v=h9INxH6kcjc',
      tags: {
        es: 'Estadística / Ciencia de Datos / R / Python',
        en: 'Statistics / Data Science / R / Python'
      }
    },
    sectionTitle: {
      es: 'Subcapítulos presentados',
      en: 'Presented subchapters'
    },
    items: {
      es: [
        {
          topic: 'Estimación de la Variabilidad',
          description: 'Métodos para medir y entender la dispersión de datos'
        },
        {
          topic: 'Exploración de la Distribución de Datos',
          description: 'Técnicas para analizar patrones y tendencias estadísticas'
        },
        {
          topic: 'Exploración de Datos Binarios y Categóricos',
          description: 'Análisis específico para variables cualitativas'
        }
      ],
      en: [
        {
          topic: 'Variability Estimation',
          description: 'Methods to measure and understand data dispersion'
        },
        {
          topic: 'Data Distribution Exploration',
          description: 'Techniques to analyze statistical patterns and trends'
        },
        {
          topic: 'Binary and Categorical Data Exploration',
          description: 'Specific analysis for qualitative variables'
        }
      ]
    },
    images: [
      {
        src: '/images/posts/estadistica/libro-portada.jpg',
        alt: 'Portada del libro Estadística Práctica para Ciencia de Datos',
        caption: {
          es: 'Estadística Práctica para Ciencia de Datos con R y Python',
          en: 'Practical Statistics for Data Science with R and Python'
        }
      },
      {
        src: '/images/posts/estadistica/grupo-estadistica.png',
        alt: 'Grupo de estudio de estadística',
        caption: {
          es: 'Grupo 2 — sesión de exposición',
          en: 'Group 2 — presentation session'
        }
      },
      {
        src: '/images/posts/estadistica/portada-diapo.png',
        alt: 'Portada de diapositivas del capítulo 1',
        caption: {
          es: 'Portada de la presentación del capítulo 1',
          en: 'Cover slide for Chapter 1 presentation'
        }
      }
    ],
    video: {
      url: 'https://www.youtube.com/embed/h9INxH6kcjc',
      title: {
        es: 'Estadística Práctica — Capítulo 1',
        en: 'Practical Statistics — Chapter 1'
      }
    }
  }
]

export function getAllPosts() {
  return posts
}

export function getPostBySlug(slug) {
  return posts.find(post => post.id === slug) || null
}

export function getLocalizedPosts(locale = 'es') {
  const loc = locale === 'en' ? 'en' : 'es'
  return {
    title: loc === 'en' ? 'Posts' : 'Publicaciones',
    subtitle: loc === 'en' ? 'Articles and resources' : 'Artículos y recursos',
    articles: posts.map(post => ({
      ...post,
      title: post.title[loc] || post.title.es,
      description: post.description[loc] || post.description.es,
      category: post.category[loc] || post.category.es,
      tags: post.tags[loc] || post.tags.es
    }))
  }
}
