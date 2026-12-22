---
title: Portfolio personal
description: Esta misma web. Un portfolio rápido y accesible construido con Astro y desplegado en Cloudflare Workers.
tech: [Astro, TypeScript, CSS, Cloudflare Workers]
status: En desarrollo
date: 2026-12-21
repo: https://github.com/DavidAlonsoDev/DavidAlonsoDev.com
demo: https://www.davidalonsodev.com
featured: true
---

## El objetivo

Quería una web propia donde reunir mis proyectos, que cargase muy rápido y que fuese fácil de mantener: añadir un proyecto nuevo tiene que ser tan sencillo como crear un archivo.

## Cómo está hecho

- **Astro** genera HTML estático, sin JavaScript innecesario en el navegador.
- Cada proyecto es un archivo **Markdown** validado con un esquema de TypeScript, así que si falta un campo la web no compila.
- **Modo claro y oscuro**, que recuerda la preferencia del visitante.
- Diseño **responsive** y accesible (navegación por teclado, contraste, enlaces semánticos).
- **Despliegue continuo** en Cloudflare Workers: cada `git push` publica una nueva versión.

## Qué he aprendido

<!-- Rellena esta sección cuando termines: qué fue lo más difícil, qué harías distinto… -->
