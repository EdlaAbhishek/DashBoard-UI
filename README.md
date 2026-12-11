# Cadence Studio — AI Film & Music Production Queue

A fast, tactile studio queue built for an **AI film and music studio** to track shots, music stems, voice/foley layers, and final masters—complete with one-click prompt reuse, QC checklists, and persistent browser storage.

---

## 01 · The Code & How to Run It

### What It Does
- **At-a-glance pipeline overview:** Filter instantly across `Queued`, `In Progress`, `Needs Fix`, and `Approved` studio tiles with live animated counters.
- **Multi-axis filtering by track & stage:** Switch between `All`, `In Pipeline`, and `Delivered`, filter across `Film`, `Music`, `Voice`, and `Master` tracks, or search shots, cues, projects, and prompts using the `/` shortcut.
- **One-click prompt & mix recipe reuse:** Open any shot or audio cue in the slide-over inspector drawer to copy its exact generation prompt or mastering settings (`Veo 3`, `Kling 2.1`, `Suno v4.5`, `ElevenLabs v3`, `DaVinci + Ozone 11`) cleanly to your clipboard.
- **Interactive studio QC & status flow:** Check off frame/audio QC items, update stage status with toast alerts and an animated studio activity feed, and save new shots or cues—all persisted in `localStorage`.
- **Theme & palette controls:** Switch between `Pastel`, `Mono`, `Ocean`, and `Sage` palettes, flip light/dark mode with a smooth circular view transition, or replay the SVG ink-wipe opening splash.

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
│   ├── demo/                        # 20s motion demo (inline WebP preview, 1080p MP4, poster)
│   └── screenshots/                 # Desktop & mobile verification captures
├── public/
│   ├── fonts/                       # Self-hosted Public Sans & JetBrains Mono
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── dashboard/               # DashboardHeader, FloatingDock, StatusSummaryGrid
│   │   ├── studio/                  # FilterToolbar, CueTable, CueInspector, NewCueModal, StatusPill
│   │   └── ui/                      # Toast, AnimatedList/MessageCard, Corbel primitives, DashboardOpeningSplash
│   ├── data/                        # Palette presets and AI film/music cue seed data
│   ├── lib/                         # Classname helper (cn) & versioned localStorage persistence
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

- **20s Motion Demo Preview** ([Download full `1080p` MP4 with audio](https://github.com/EdlaAbhishek/DashBoard-UI/raw/main/docs/demo/cadence-studio-demo.mp4))

![Cadence Studio 20s motion demo](docs/demo/cadence-studio-preview.webp)

| Desktop Overview (`1440×900`) | Cue Inspector & Prompt Copy | Mobile Responsive (`390×844`) |
| --- | --- | --- |
| ![Cadence Studio desktop overview](docs/screenshots/desktop-overview.png) | ![Cadence Studio cue inspector drawer](docs/screenshots/desktop-inspector.png) | ![Cadence Studio mobile overview](docs/screenshots/mobile-overview.png) |

---

## 03 · My Thinking

### How I Built It
I built **Cadence Studio** using **React 19, TypeScript, Vite 6, Tailwind CSS v4, Motion (`motion/react`), and Lucide Icons** in a **shadcn-style** modular architecture (`dashboard/`, `studio/`, and `ui/`). State changes persist automatically via versioned `localStorage` (`src/lib/storage.ts`), while CSS custom properties (`src/styles/tokens.css` & `app.css`) power four palettes and light/dark view transitions without re-rendering layout styles.

I developed and verified the application inside **Antigravity** using specialized agent skills—including **Impeccable** (design review, contrast, and live desktop/mobile checks), **Emil Design Eng** (micro-interaction and scroll polish), **shadcn** & **UI Styling** (component structure and design tokens), **Accessibility**, and **Vercel React Best Practices** (single-pass state counts, stable callbacks, and versioned storage).

### UI/UX Choices Made
- **Built to save studio time without visual clutter:** AI film and music crews waste minutes digging through chats for exact camera prompts, BPM targets, or LUFS specs. Keeping a scannable queue up front and placing a **Copy prompt** recipe + interactive QC checklist inside a slide-over inspector drawer solves the problem in two clicks.
- **Clarity in one glance:** Four color-coded pastel tiles (`Queued`, `In Progress`, `Needs Fix`, `Approved`) act directly as one-click filters while clearly highlighting blocked lip-sync or flicker takes.
- **Smooth drawers & keyboard flow:** Locked background scroll behind the inspector/modal (`overscroll-contain`), added `/` quick search and `Escape` dismissal, and kept scroll performance isolated from animated backdrop gradients.
- **Intentional motion:** Used an SVG ink-wipe opening splash (`CADENCE STUDIO`, replayable from the dock), animated counters, and an `AnimatedList` studio feed while respecting `prefers-reduced-motion`.

### What I'd Add Next
1. **Asset previews & waveform/frame thumbnails:** Inline video frame scrubs and waveform playback right inside the inspector drawer.
2. **Cloud project sync & webhooks:** Connect Runway/Veo/Suno render completion webhooks and shared team storage so edits sync live across producers.
3. **Exportable call sheets:** One-click Markdown/CSV delivery sheet generation for client sign-offs and edit-bin handoffs.
