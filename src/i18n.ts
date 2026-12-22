// Idiomas de la web y textos fijos de la interfaz (menú, botones, títulos).
// Los textos personales están en src/config.ts.
import { getCollection } from 'astro:content';

export type Lang = 'en' | 'es';
export type Alternates = Record<Lang, string>;

/** El inglés es el idioma principal (/) y el español está en /es/. */
export const HOME: Alternates = { en: '/', es: '/es/' };
const PROJECTS: Alternates = { en: '/projects/', es: '/es/proyectos/' };

export const UI = {
  en: {
    ogLocale: 'en_US',
    dateLocale: 'en-US',
    skip: 'Skip to content',
    home: 'Home',
    mainNav: 'Main',
    toggleTheme: 'Toggle light/dark theme',
    nav: { projects: 'Projects', about: 'About', skills: 'Skills', contact: 'Contact' },
    viewProjects: 'View projects',
    getInTouch: 'Get in touch',
    photoAlt: 'Photo of',
    projects: 'Projects',
    soonTitle: 'More projects on the way',
    soonText: "I'm working on new full stack applications. They'll be here soon.",
    about: 'About me',
    skills: 'Skills',
    contact: 'Contact',
    contactText:
      "Have a job offer, a project, or just want to talk? Write to me and I'll get back to you as soon as I can.",
    details: 'View details',
    demo: 'Demo',
    code: 'Code',
    back: 'Back to projects',
    viewDemo: 'View demo',
    viewCode: 'View code',
    status: { finished: 'Finished', 'in-progress': 'In progress' },
  },
  es: {
    ogLocale: 'es_ES',
    dateLocale: 'es-ES',
    skip: 'Saltar al contenido',
    home: 'Inicio',
    mainNav: 'Principal',
    toggleTheme: 'Cambiar tema claro/oscuro',
    nav: { projects: 'Proyectos', about: 'Sobre mí', skills: 'Tecnologías', contact: 'Contacto' },
    viewProjects: 'Ver proyectos',
    getInTouch: 'Contactar',
    photoAlt: 'Foto de',
    projects: 'Proyectos',
    soonTitle: 'Más proyectos en camino',
    soonText: 'Estoy trabajando en nuevas aplicaciones full stack. Pronto estarán aquí.',
    about: 'Sobre mí',
    skills: 'Tecnologías',
    contact: 'Contacto',
    contactText:
      '¿Tienes una oferta, un proyecto o simplemente quieres hablar? Escríbeme y te responderé lo antes posible.',
    details: 'Ver detalles',
    demo: 'Demo',
    code: 'Código',
    back: 'Volver a proyectos',
    viewDemo: 'Ver demo',
    viewCode: 'Ver código',
    status: { finished: 'Terminado', 'in-progress': 'En desarrollo' },
  },
} as const;

/** «es/portfolio» → «portfolio» */
export const slugOf = (id: string) => id.slice(id.indexOf('/') + 1);

export const projectUrl = (lang: Lang, id: string) => `${PROJECTS[lang]}${slugOf(id)}/`;

/** Proyectos publicados de un idioma: destacados primero, luego por fecha. */
export async function getProjects(lang: Lang) {
  const all = await getCollection('proyectos', ({ id, data }) => id.startsWith(`${lang}/`) && !data.draft);
  return all.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      b.data.date.getTime() - a.data.date.getTime(),
  );
}

/** Rutas de las páginas de proyecto de un idioma, con su equivalente en el otro si existe. */
export async function projectPaths(lang: Lang) {
  const other: Lang = lang === 'en' ? 'es' : 'en';
  const translated = new Set((await getProjects(other)).map((p) => slugOf(p.id)));
  return (await getProjects(lang)).map((project) => ({
    params: { id: slugOf(project.id) },
    props: {
      project,
      alternates: translated.has(slugOf(project.id))
        ? { en: projectUrl('en', project.id), es: projectUrl('es', project.id) }
        : undefined,
    },
  }));
}
