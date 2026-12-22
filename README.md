# davidalonsodev.com

Portfolio personal de David Alonso, construido con [Astro](https://astro.build) y desplegado en Cloudflare Pages.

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
| Nombre, textos, tecnologías y enlaces de contacto | `src/config.ts` |
| Proyectos | `src/content/proyectos/*.md` |
| Colores, tipografía y estilos generales | `src/styles/global.css` |
| Página principal | `src/pages/index.astro` |
| Página de cada proyecto | `src/pages/proyectos/[...id].astro` |
| Imágenes, CV y otros archivos | `public/` |

## Añadir un proyecto

1. Copia `src/content/proyectos/_plantilla.md` y renómbralo sin el `_` (por ejemplo `app-gastos.md`).
2. Rellena los datos de la cabecera y escribe el contenido.
3. Pon las capturas en `public/proyectos/app-gastos/` y enlázalas como `/proyectos/app-gastos/captura.png`.
4. `git push`: Cloudflare publica la nueva versión sola.

La página del proyecto queda en `/proyectos/app-gastos/`.

## Despliegue

Ver [DESPLIEGUE.md](DESPLIEGUE.md).
