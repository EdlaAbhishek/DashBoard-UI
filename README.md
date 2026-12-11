# Cadence — Release Tracker Dashboard

A focused, readable release tracker dashboard for monitoring **upcoming** and **past** product releases across **Web**, **iOS**, **Android**, and **API** platforms.

---

## 01 · The Code & How to Run It

### What It Does
- **At-a-glance status tiles:** Filter instantly by clicking `Upcoming`, `In Progress`, `Delayed`, or `Released` summary cards with animated counters.
- **Fast multi-axis filtering:** Switch between `All`, `Upcoming`, and `Past` timelines, filter by status or platform, and search with the `/` keyboard shortcut.
- **Interactive release inspector:** Click any row to open the slide-over drawer, track rollout stage progress, toggle QA checklist items, and update release status.
- **Schedule releases & live activity:** Add new releases via modal (`+ New release`) and track updates inside the animated updates popover and toast alerts.
- **Theme & palette controls:** Switch between `Pastel`, `Mono`, `Ocean`, and `Sage` palettes, toggle light/dark mode with a view transition, or replay the opening splash intro from the dock.

### Run Locally

```bash
npm install
npm run dev
```

Available scripts:
- `npm run dev` — Start local Vite dev server
- `npm run typecheck` — Run TypeScript checks (`tsc --noEmit`)
- `npm run build` — Type-check and generate production assets in `dist/`
- `npm run preview` — Preview the production build locally

### Project Structure

```text
├── docs/
│   └── screenshots/                 # Desktop & mobile verification captures
├── public/
│   ├── fonts/                       # Self-hosted Public Sans & JetBrains Mono
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── dashboard/               # DashboardHeader, FloatingDock, StatusSummaryGrid
│   │   ├── releases/                # FilterToolbar, ReleaseTable, ReleaseInspector, ScheduleModal, StatusPill
│   │   └── ui/                      # Toast, AnimatedList/MessageCard, Corbel primitives, DashboardOpeningSplash
│   ├── data/                        # Palette presets & release seed data
│   ├── lib/                         # Utility helpers (cn)
│   ├── styles/                      # Design tokens (tokens.css) & Tailwind component rules (app.css)
│   ├── types/                       # Shared TypeScript interfaces
│   ├── App.tsx
│   └── main.tsx
├── components.json
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## 02 · Proof It Works

> **Live Link:** _Add your deployed Vercel URL here after importing the repo_

| Desktop Overview (`1440×900`) | Release Inspector Drawer | Mobile Responsive (`390×844`) |
| --- | --- | --- |
| ![Cadence desktop overview](docs/screenshots/desktop-overview.png) | ![Cadence release inspector drawer](docs/screenshots/desktop-inspector.png) | ![Cadence mobile overview](docs/screenshots/mobile-overview.png) |

---

## 03 · My Thinking

### How I Built It
I built Cadence as a modular **React 19 + TypeScript + Vite** SPA styled with **Tailwind CSS v4** and semantic CSS variables (`src/styles/tokens.css` and `src/styles/app.css`). Splitting the codebase into `dashboard/`, `releases/`, and `ui/` layers keeps state flow simple in `src/App.tsx`—with single-pass `useMemo` count derivation, stable `useCallback` handlers, and `motion/react` (`LazyMotion`) animations—while allowing instant runtime switching across four palettes and light/dark themes.

### UI/UX Choices Made
- **Clarity before complexity:** Instead of crowding the screen with dense charts, the top workspace leads with four color-coded status tiles that act directly as one-click filters above a scannable release list.
- **Inspect details without losing context:** Clicking a release opens a slide-over drawer (`Sheet`) containing the 3-stage rollout progress bar, interactive checklist items, release notes, and status controls—with scroll containment (`overscroll-contain`), focus restoration, and `Escape` / `/` keyboard shortcuts.
- **Purposeful motion:** Added an SVG ink-wipe opening splash (`DashboardOpeningSplash`, replayable from the dock), animated count-ups, an `AnimatedList` updates feed, and toast confirmations—all honoring `prefers-reduced-motion`.
- **Responsive ergonomics:** Paired self-hosted `Public Sans` and `JetBrains Mono` (`tabular-nums`) typography with a floating navigation pill that shifts smoothly from a desktop left rail to a thumb-reachable mobile bottom dock.

### Tools Used
- **Core Stack:** React 19, TypeScript, Vite 6, Tailwind CSS v4
- **Motion & Icons:** Motion (`motion/react`), Lucide Icons (`lucide-react`)
- **Tooling & QA:** Chrome Headless / DevTools Protocol screenshots (desktop & mobile), automated UI/accessibility linting, and `vercel.json` SPA routing config

### What I'd Add Next
1. **Live integrations:** Connect GitHub Releases, Linear, or Jira webhooks with persistent storage instead of local in-memory state.
2. **Shareable views & exports:** Sync active filters to URL query params (`?horizon=upcoming&platform=iOS`) and add Markdown/CSV changelog export.
3. **Team sign-offs & conflict alerts:** Support multi-reviewer checklist approvals and highlight overlapping release dates targeting the same platform.

---

## Vercel Deployment Settings

[vercel.json](vercel.json) is preconfigured for Vite SPA routing and immutable font caching. When importing `EdlaAbhishek/DashBoard-UI` into Vercel, confirm:

| Setting | Value |
| --- | --- |
| **Framework Preset** | `Vite` |
| **Root Directory** | `./` |
| **Install Command** | `npm install` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Production Branch** | `main` |
| **Environment Variables** | None required |
