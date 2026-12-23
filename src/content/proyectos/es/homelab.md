---
title: Homelab
description: Mis servidores en casa, donde aprendo sistemas y redes y alojo mis propios servicios.
tech: [Linux, Docker, PostgreSQL, N8N, Tailscale]
status: in-progress
date: 2026-10-21
---

## El problema

No sabía realmente qué es un servidor, y la mejor forma de aprender algo es hacerlo, así que lo hice. Lo monté para aprender sistemas y redes y, al final, lo acabé convirtiendo en un sustituto de algunos servicios de pago en la nube.

## Cómo funciona

- **Vega** (Debian):
  - **Tailscale:** acceso remoto sin abrir puertos en el router.
  - **N8N:** automatizaciones creadas para mi familia, activas 24/7.
  - **Jellyfin:** servidor multimedia para mi colección de películas y series.
  - **PostgreSQL:** bases de datos compartidas para todos mis proyectos y equipos. Así libero recursos de mi pequeño MacBook Intel.
  - Otros servicios, como Portainer y Glances.
- **Frodo** (Ubuntu Server):
  - **Hermes Agent:** agente de IA que uso como asistente personal desde un bot de Telegram, con tareas programadas y acceso a mi Google Workspace. También puede gestionar el homelab.

## Qué he aprendido

He aprendido bastante sobre Docker: contenedores, imágenes, redes... Además, me he familiarizado con la terminal de Linux y sus comandos. También me ha gustado mucho aprender a montar un agente de IA, con skills y todos sus archivos de configuración como `AGENTS.md`, `SOUL.md`...
