export type Lang = 'es' | 'en';

export const t = {
  es: {
    greeting: 'Hola, soy',
    role: 'Desarrollador Full Stack',
    about:
      'Desarrollador full stack con experiencia en diseño, desarrollo y mantenimiento de aplicaciones web utilizando tecnologías front-end y back-end. Especialista en crear soluciones interactivas y funcionales.',
    contact: 'Contacto',
    viewProjects: 'Ver proyectos',
    projects: 'Proyectos',
    code: 'Código',
    backToTop: 'Volver arriba',
    aboutMe: 'Sobre mí',
    experience: 'Experiencia',
    education: 'Educación',
    available: 'Abierto a oportunidades',
  },
  en: {
    greeting: "Hi, I'm",
    role: 'Full Stack Developer',
    about:
      'Full stack developer experienced in designing, building, and maintaining web applications using front-end and back-end technologies. Focused on creating interactive, functional solutions.',
    contact: 'Contact',
    viewProjects: 'View projects',
    projects: 'Projects',
    code: 'Code',
    backToTop: 'Back to top',
    aboutMe: 'About me',
    experience: 'Experience',
    education: 'Education',
    available: 'Open to opportunities',
  },
} as const;

export const experience = [
  {
    role: { es: 'Desarrollador de software', en: 'Software Developer' },
    org: 'Haibu',
    period: { es: '2024 – Presente', en: '2024 – Present' },
    desc: {
      es: 'Desarrollo de un sistema de reclutamiento y gestión de candidatos y personal, con .NET y SQL Server, incluyendo la integración de un bot de WhatsApp dedicado al reclutamiento automatizado y el uso de inteligencia artificial para apoyar la selección de candidatos y automatizar procesos internos.',
      en: 'Development of a recruitment and candidate/workforce management system with .NET and SQL Server, including a dedicated WhatsApp bot for automated recruitment and the use of AI to support candidate screening and automate internal processes.',
    },
  },
];

export const education = [
  {
    title: {
      es: 'Ingeniería en Desarrollo y Gestión de Software',
      en: 'Software Development & Management Engineering',
    },
    org: 'Universidad Tecnológica Metropolitana (UTM), Mérida',
    period: { es: '2023 – Presente', en: '2023 – Present' },
    desc: {
      es: 'Formación en desarrollo de software full stack (web y móvil), diseño de bases de datos y arquitectura de aplicaciones, con proyectos que abarcan desde APIs y aplicaciones web progresivas hasta la automatización de procesos y la integración de inteligencia artificial.',
      en: 'Training in full-stack software development (web and mobile), database design, and application architecture, with projects ranging from APIs and progressive web apps to process automation and AI integration.',
    },
  },
];

export const projects = [
  {
    title: 'StockAlert',
    tech: ['Vue 3', 'TypeScript', 'Node.js', 'PostgreSQL', 'n8n'],
    repo: 'https://github.com/Jess4lxy/StockAlert-project',
    demo: 'https://stockalert-beta.vercel.app',
    description: {
      es: 'Inventario inteligente para pequeños negocios: registra movimientos, detecta stock bajo y dispara alertas y reposición automática.',
      en: 'Smart inventory for small businesses: tracks stock movements, detects low stock, and triggers automatic alerts and restock requests.',
    },
  },
  {
    title: 'Tailo',
    tech: ['Python', 'Ollama', 'RAG', 'ChromaDB', 'FastAPI'],
    repo: 'https://github.com/Jess4lxy/tailo-swingtails',
    demo: null,
    description: {
      es: 'Asistente conversacional con IA local (Ollama + Llama 3.1): RAG con ChromaDB, function calling y memoria persistente. Sin nube.',
      en: 'Conversational assistant powered by local AI (Ollama + Llama 3.1): RAG with ChromaDB, function calling, and persistent memory. No cloud.',
    },
  },
  {
    title: 'Mis Actividades',
    tech: ['PWA', 'JavaScript', 'Service Worker', 'IndexedDB'],
    repo: 'https://github.com/Jess4lxy/mis-actividades-pwa',
    demo: null,
    description: {
      es: 'PWA para gestionar actividades: funciona offline con IndexedDB, notificaciones push y sincronización en segundo plano.',
      en: 'PWA to manage activities: works offline with IndexedDB, push notifications, and background sync.',
    },
  },
  {
    title: 'API Fixya',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'Swagger'],
    repo: 'https://github.com/Jess4lxy/api-fixya',
    demo: null,
    description: {
      es: 'API REST en capas (controladores, servicios, repositorios) con validación, autenticación JWT y documentación Swagger.',
      en: 'Layered REST API (controllers, services, repositories) with validation, JWT auth, and Swagger docs.',
    },
  },
];
