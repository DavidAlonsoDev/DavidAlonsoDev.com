---
title: Homelab
description: My servers at home, where I learn about systems and networking and host my own services.
tech: [Linux, Docker, PostgreSQL, N8N, Tailscale]
status: in-progress
date: 2026-10-21
---

## The problem

I didn't really know what a server was, and the best way to learn something is to do it, so I did. I set it up to learn about systems and networking and, in the end, I turned it into a replacement for some paid cloud services.

## How it works

- **Vega** (Debian):
  - **Tailscale:** remote access without opening ports on the router.
  - **N8N:** automations I built for my family, running 24/7.
  - **Jellyfin:** media server for my film and series collection.
  - **PostgreSQL:** shared databases for all my projects and computers. This frees up resources on my little Intel MacBook.
  - Other services, such as Portainer and Glances.
- **Frodo** (Ubuntu Server):
  - **Hermes Agent:** an AI agent I use as a personal assistant through a Telegram bot, with scheduled tasks and access to my Google Workspace. It can also manage the homelab.

## What I've learned

I've learned a lot about Docker: containers, images, networks... I've also become familiar with the Linux terminal and its commands. And I really enjoyed learning how to set up an AI agent, with skills and all its configuration files, such as `AGENTS.md`, `SOUL.md`...
