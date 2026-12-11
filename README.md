# Cadence — Release Tracker Dashboard

A release tracker dashboard built with React, TypeScript, Tailwind CSS v4, and Motion (`motion/react`) to track upcoming and past software releases across Web, iOS, Android, and API platforms.

## Features

- **Opening Splash & Motion Sequence:** Ink-wipe SVG opening splash (`CADENCE / RELEASES`) with a subtle replay option from the dock and full `prefers-reduced-motion` support.
- **Interactive Summary Tiles:** Clickable status tiles (`Upcoming`, `In Progress`, `Delayed`, `Released`) with animated counters.
- **Multi-Axis Filtering:** Filter by release timeline (`All` / `Upcoming` / `Past`), status, platform, and live search (`/` shortcut).
- **Release Inspector Drawer:** Slide-over panel showing rollout stage, metadata, interactive QA checklist, release notes, and quick status updates.
- **Add Release Modal & Animated Updates Feed:** Schedule new releases and review live toast notifications and updates from the floating dock.
- **Four Color Palettes + Light/Dark Theme:** Switch between `Pastel`, `Mono`, `Ocean`, and `Sage` palettes with a smooth circular view-transition theme toggle.

## Project Structure

```
├── public/
│   ├── fonts/                       # Self-hosted Public Sans & JetBrains Mono fonts
│   └── favicon.svg                  # App icon
├── src/
│   ├── components/
│   │   ├── dashboard/               # Page header, floating dock, summary tiles
│   │   ├── releases/                # Filter toolbar, release table, inspector drawer, modal
│   │   └── ui/                      # Reusable UI primitives, splash screen, animated list & toast
│   ├── data/                        # Palette presets and release seed data
│   ├── lib/                         # Shared helpers
│   ├── styles/                      # Design tokens and Tailwind CSS component rules
│   ├── types/                       # TypeScript domain interfaces
│   ├── App.tsx
│   └── main.tsx
├── components.json
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

Additional scripts:

- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `npm run build` — Type-check and build production assets to `dist/`
- `npm run preview` — Preview the production build locally

## Vercel Deployment Settings

This repository includes `vercel.json` preconfigured for Vite SPA routing and font caching. If configuring manually in the Vercel dashboard:

| Setting | Value |
| --- | --- |
| **Framework Preset** | `Vite` |
| **Root Directory** | `./` |
| **Install Command** | `npm install` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Node.js Version** | `20.x` (or `22.x`) |
| **Environment Variables** | None required |
