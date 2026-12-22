// ─────────────────────────────────────────────────────────────
// Datos personales del portfolio.
// Edita este archivo para cambiar textos, enlaces y tecnologías:
// el resto de la web los lee desde aquí.
// Cada texto tiene su versión en inglés (en) y en español (es).
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'David Alonso',
  url: 'https://davidalonsodev.com',
  role: {
    en: 'Full Stack Developer',
    es: 'Desarrollador Full Stack',
  },
  description: {
    en: 'Portfolio of David Alonso, full stack developer. Projects, skills and contact.',
    es: 'Portfolio de David Alonso, desarrollador full stack. Proyectos, tecnologías y contacto.',
  },
};

export const HERO = {
  en: {
    greeting: "Hi, I'm David",
    headline: 'I build web applications.',
    intro:
      'I enjoy taking an idea all the way from the database to the interface: clear APIs, fast interfaces and maintainable code.',
  },
  es: {
    greeting: 'Hola, soy David',
    // Frase principal: qué haces, en una línea.
    headline: 'Construyo aplicaciones web de principio a fin.',
    // Subtítulo: 1–2 frases sobre qué te interesa o qué buscas.
    intro:
      'Me gusta llevar una idea desde la base de datos hasta la interfaz: APIs claras, interfaces rápidas y código que se pueda mantener.',
  },
};

export const ABOUT = {
  en: [
    "I'm studying Web Application Development (DAW, a Spanish higher vocational degree). With hard work and the help of AI, I'm going to become a full stack developer.",
    'I also run a homelab, where I deploy my projects with Docker and learn about servers, networking and automation with N8N.',
    "I'm currently looking for new opportunities and projects where I can contribute and learn. If you think I could be a good fit for your team, get in touch.",
  ],
  es: [
    'Soy estudiante de DAW, con trabajo y la ayuda de la IA voy a convertirme en desarrollador full stack.',
    'También mantengo un homelab en casa, donde despliego mis proyectos con Docker y aprendo sobre servidores, redes y automatización con N8N.',
    'Ahora mismo busco nuevas oportunidades y proyectos en los que participar y aprender. Si crees que puedo encajar en tu equipo, escríbeme.',
  ],
};

export const SKILLS: { group: { en: string; es: string }; items: string[] }[] = [
  { group: { en: 'Frontend', es: 'Frontend' }, items: ['HTML', 'CSS', 'JavaScript', 'React', 'Astro'] },
  { group: { en: 'Backend', es: 'Backend' }, items: ['Java', 'Spring Boot', 'PHP', 'Symfony', 'Node.js'] },
  { group: { en: 'Databases', es: 'Bases de datos' }, items: ['PostgreSQL', 'MariaDB', 'SQL'] },
  { group: { en: 'Tools', es: 'Herramientas' }, items: ['GitHub', 'Docker', 'Cloudflare', 'Hermes Agent'] },
];

export const CONTACT = {
  email: 'contacto@davidalonsodev.com',
  github: 'https://github.com/DavidAlonsoDev',
  linkedin: 'https://www.linkedin.com/in/david-alonso-fern%C3%A1ndez-2b5529396/',
};

// El CV actual está en inglés. Si haces uno en español, guárdalo en public/ y cambia aquí su ruta y su texto.
export const CV = {
  en: { href: '/cv-david-alonso.pdf', label: 'Download CV' },
  es: { href: '/cv-david-alonso.pdf', label: 'Descargar CV (en inglés)' },
};
