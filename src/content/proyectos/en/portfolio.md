---
title: Personal portfolio
description: This very website. A fast, accessible portfolio built with Astro and deployed on Cloudflare Workers.
tech: [Astro, TypeScript, CSS, Cloudflare Workers]
status: in-progress
date: 2026-12-21
repo: https://github.com/DavidAlonsoDev/DavidAlonsoDev.com
demo: https://davidalonsodev.com
featured: true
---

## The goal

I wanted a website of my own to bring my projects together, one that loads very fast and is easy to maintain: adding a new project should be as simple as creating a file.

## How it's built

- **Astro** generates static HTML, with no unnecessary JavaScript in the browser.
- Each project is a **Markdown** file validated against a TypeScript schema, so if a field is missing the site won't build.
- **Light and dark mode**, which remembers the visitor's preference.
- **Responsive** and accessible design (keyboard navigation, contrast, semantic links).
- **Continuous deployment** on Cloudflare Workers: every `git push` publishes a new version.

## What I've learned

<!-- Fill in this section when you finish: what was hardest, what you would do differently… -->
