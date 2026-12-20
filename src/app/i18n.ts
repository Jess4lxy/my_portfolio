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
  },
} as const;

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
