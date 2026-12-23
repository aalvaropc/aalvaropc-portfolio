// Central site configuration and bilingual UI strings.
// Edit this file to update contact details, social links, or interface labels.

export const siteConfig = {
  name: 'Alvaro Peña',
  fullName: 'Alvaro Rodrigo Peña Peña',
  handle: 'aalvaropc',
  email: 'aalvaropc@gmail.com',
  location: {
    es: 'Ica, Perú',
    en: 'Ica, Peru'
  },
  timezone: 'UTC-5',
  url: 'https://aalvaropc.vercel.app',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/aalvaropc'
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/aalvarop-pe/'
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:aalvaropc@gmail.com'
    }
  ]
}

export const uiCopy = {
  es: {
    common: {
      name: siteConfig.name,
      fullName: siteConfig.fullName,
      email: siteConfig.email,
      location: siteConfig.location.es
    },
    nav: {
      home: 'Inicio',
      projects: 'Proyectos',
      posts: 'Publicaciones',
      certificates: 'Certificados',
      cv: 'CV',
      menu: 'Menú',
      openMenu: 'Abrir menú'
    },
    hero: {
      title: 'Software Engineer',
      viewProjects: 'Ver proyectos',
      contact: 'Contáctame',
      currentRoleLabel: 'Rol actual',
      locationLabel: 'Ubicación',
      certLabel: 'Certificación'
    },
    sections: {
      featuredProjects: 'Proyectos destacados',
      moreProjects: 'Más proyectos',
      about: 'Sobre mí',
      experience: 'Experiencia',
      stack: 'Stack técnico',
      certifications: 'Certificaciones',
      posts: 'Charlas y publicaciones',
      contact: 'Hablemos'
    },
    experience: {
      title: 'Experiencia',
      current: 'Actual'
    },
    works: {
      title: 'Proyectos',
      subtitle:
        'Sistemas backend, agentes de IA verificables, gateways y herramientas open source que he construido recientemente.',
      countLabel: '{count} proyectos',
      countSingular: '1 proyecto',
      allCategories: 'Todos',
      viewAll: 'Ver todos',
      readCaseStudy: 'Ver caso de estudio',
      comingSoon: {
        title: 'Trabajando en nuevos proyectos',
        description: 'Estoy construyendo cosas nuevas. Vuelve pronto para verlas.'
      }
    },
    work: {
      repository: 'Repositorio',
      platform: 'Plataforma',
      demo: 'Demo en vivo',
      stack: 'Stack',
      highlights: 'Datos clave',
      features: 'Arquitectura y capacidades',
      gallery: 'Capturas del sistema',
      zoomHint: 'Ampliar captura',
      nextProject: 'Siguiente proyecto',
      closeLightbox: 'Cerrar vista ampliada',
      prevImage: 'Imagen anterior',
      nextImage: 'Siguiente imagen'
    },
    posts: {
      title: 'Publicaciones',
      subtitle: 'Charlas técnicas, grupos de estudio y notas de ingeniería.',
      viewAll: 'Ver publicaciones'
    },
    post: {
      slides: 'Diapositivas',
      presentation: 'Presentación',
      event: 'Evento',
      tags: 'Tags',
      video: 'Grabación'
    },
    certificates: {
      title: 'Certificados',
      subtitle: 'Certificaciones y credenciales técnicas verificables.',
      viewBadge: 'Ver credencial',
      viewAll: 'Ver certificados',
      empty: 'Pronto añadiré certificaciones aquí.'
    },
    cv: {
      title: 'Curriculum Vitae',
      subtitle: 'Generado desde los mismos datos actualizados del portafolio.',
      print: 'Imprimir / Guardar PDF',
      summary: 'Resumen',
      experience: 'Experiencia',
      projects: 'Proyectos seleccionados',
      stack: 'Stack técnico',
      certifications: 'Certificaciones'
    },
    contactMe: {
      title: 'Contáctame',
      heading: '¿Tienes un proyecto técnico o una oportunidad en mente?',
      description:
        'Hablemos sobre sistemas backend, arquitectura distribuida o ingeniería de IA. Suelo responder rápido.',
      cta: 'Enviar correo'
    },
    actions: {
      copyEmail: 'Copiar correo',
      copied: 'Correo copiado',
      viewCv: 'Ver CV'
    },
    notFound: {
      code: 'Error 404',
      title: 'Página no encontrada',
      description: 'La página que buscas no existe o fue movida.',
      cta: 'Volver al inicio'
    },
    footer: {
      rights: '© {year} Alvaro Peña'
    },
    languages: {
      selector: 'Cambiar idioma'
    },
    theme: {
      toLight: 'Activar modo claro',
      toDark: 'Activar modo oscuro'
    }
  },
  en: {
    common: {
      name: siteConfig.name,
      fullName: siteConfig.fullName,
      email: siteConfig.email,
      location: siteConfig.location.en
    },
    nav: {
      home: 'Home',
      projects: 'Projects',
      posts: 'Posts',
      certificates: 'Certificates',
      cv: 'CV',
      menu: 'Menu',
      openMenu: 'Open menu'
    },
    hero: {
      title: 'Software Engineer',
      viewProjects: 'View projects',
      contact: 'Get in touch',
      currentRoleLabel: 'Current role',
      locationLabel: 'Location',
      certLabel: 'Certification'
    },
    sections: {
      featuredProjects: 'Featured projects',
      moreProjects: 'More projects',
      about: 'About',
      experience: 'Experience',
      stack: 'Technical stack',
      certifications: 'Certifications',
      posts: 'Talks & writing',
      contact: "Let's talk"
    },
    experience: {
      title: 'Experience',
      current: 'Current'
    },
    works: {
      title: 'Projects',
      subtitle:
        'Backend systems, verifiable AI agents, model gateways and open source developer tools built recently.',
      countLabel: '{count} projects',
      countSingular: '1 project',
      allCategories: 'All',
      viewAll: 'View all',
      readCaseStudy: 'Read case study',
      comingSoon: {
        title: 'Working on new projects',
        description: "I'm building new things. Check back soon."
      }
    },
    work: {
      repository: 'Repository',
      platform: 'Platform',
      demo: 'Live demo',
      stack: 'Stack',
      highlights: 'Key facts',
      features: 'Architecture & capabilities',
      gallery: 'System screenshots',
      zoomHint: 'Expand screenshot',
      nextProject: 'Next project',
      closeLightbox: 'Close preview',
      prevImage: 'Previous image',
      nextImage: 'Next image'
    },
    posts: {
      title: 'Posts',
      subtitle: 'Technical talks, study groups and engineering notes.',
      viewAll: 'View posts'
    },
    post: {
      slides: 'Slides',
      presentation: 'Presentation',
      event: 'Event',
      tags: 'Tags',
      video: 'Recording'
    },
    certificates: {
      title: 'Certificates',
      subtitle: 'Verifiable technical certifications and credentials.',
      viewBadge: 'View credential',
      viewAll: 'View certificates',
      empty: 'Certifications coming soon.'
    },
    cv: {
      title: 'Curriculum Vitae',
      subtitle: 'Generated directly from the portfolio single source of truth.',
      print: 'Print / Save PDF',
      summary: 'Summary',
      experience: 'Experience',
      projects: 'Selected projects',
      stack: 'Technical stack',
      certifications: 'Certifications'
    },
    contactMe: {
      title: 'Contact',
      heading: 'Have a technical project or role in mind?',
      description:
        "Let's talk about backend systems, distributed architecture or AI engineering. I usually reply fast.",
      cta: 'Send email'
    },
    actions: {
      copyEmail: 'Copy email',
      copied: 'Email copied',
      viewCv: 'View CV'
    },
    notFound: {
      code: 'Error 404',
      title: 'Page not found',
      description: "The page you're looking for doesn't exist or was moved.",
      cta: 'Back home'
    },
    footer: {
      rights: '© {year} Alvaro Peña'
    },
    languages: {
      selector: 'Change language'
    },
    theme: {
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode'
    }
  }
}
