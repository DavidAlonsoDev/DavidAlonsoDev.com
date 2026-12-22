# DavidAlonsoDev.com

Portfolio personal de David Alonso, construido con [Astro](https://astro.build) y desplegado en Cloudflare Workers.

## Desarrollo

Requiere Node.js 22.23 o superior (ver `.nvmrc`).

```bash
npm install      # instalar dependencias (solo la primera vez)
npm run dev      # servidor local en http://localhost:4321
npm run build    # generar la web en dist/
npm run preview  # previsualizar la versión generada
```

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Nombre, textos, tecnologías y enlaces de contacto (en inglés y español) | `src/config.ts` |
| Menú, botones y títulos en cada idioma | `src/i18n.ts` |
| Proyectos | `src/content/proyectos/en/*.md` y `src/content/proyectos/es/*.md` |
| Colores, tipografía y estilos generales | `src/styles/global.css` |
| Página principal | `src/components/HomePage.astro` |
| Página de cada proyecto | `src/components/ProjectPage.astro` |
| Imágenes, CV y otros archivos | `public/` |

## Idiomas

El inglés es el idioma principal (`/`) y el español está en `/es/`. El botón de la cabecera cambia entre ambos.

## Añadir un proyecto

1. Copia `src/content/proyectos/_plantilla.md` en las carpetas `en/` y `es/` con el mismo nombre (por ejemplo `app-gastos.md`).
2. Rellena los datos de la cabecera y escribe el contenido de cada archivo en su idioma.
3. Pon las capturas en `public/proyectos/app-gastos/` y enlázalas como `/proyectos/app-gastos/captura.png`.
4. `git push`: Cloudflare publica la nueva versión sola.

Las páginas quedan en `/projects/app-gastos/` y `/es/proyectos/app-gastos/`. Si falta la traducción, el proyecto solo sale en el idioma que tenga archivo.
