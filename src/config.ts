// ─────────────────────────────────────────────────────────────
// Datos personales del portfolio.
// Edita este archivo para cambiar textos, enlaces y tecnologías:
// el resto de la web los lee desde aquí.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'David Alonso',
  role: 'Desarrollador Full Stack',
  url: 'https://www.davidalonsodev.com',
  description:
    'Portfolio de David Alonso, desarrollador full stack. Proyectos, tecnologías y contacto.',
  lang: 'es',
};

export const HERO = {
  greeting: 'Hola, soy David',
  // Frase principal: qué haces, en una línea.
  headline: 'Construyo aplicaciones web de principio a fin.',
  // Subtítulo: 1–2 frases sobre qué te interesa o qué buscas.
  intro:
    'Me gusta llevar una idea desde la base de datos hasta la interfaz: APIs claras, interfaces rápidas y código que se pueda mantener.',
};

export const ABOUT = [
  'Soy estudiante de DAW, con trabajo y la ayuda de la IA voy a convertirme en desarrollador full stack.',
  'También mantengo un homelab en casa, donde despliego mis proyectos con Docker y aprendo sobre servidores, redes y automatización con N8N.',
  'Ahora mismo busco nuevas oportunidades y proyectos en los que participar y aprender. Si crees que puedo encajar en tu equipo, escríbeme.',
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Astro'] },
  { group: 'Backend', items: ['Java', 'Spring Boot', 'PHP', 'Symfony', 'Node.js'] },
  { group: 'Bases de datos', items: ['PostgreSQL', 'MariaDB', 'SQL'] },
  { group: 'Herramientas', items: ['GitHub', 'Docker', 'Cloudflare', 'Hermes Agent'] },
];

export const CONTACT = {
  email: 'contacto@davidalonsodev.com',
  github: 'https://github.com/DavidAlonsoDev',
  linkedin: 'https://www.linkedin.com/in/david-alonso-fern%C3%A1ndez-2b5529396/',
  cv: '/cv-david-alonso.pdf',
};
