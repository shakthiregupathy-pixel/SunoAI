# SUNO AI

SUNO AI is a voice-first AI service navigator that helps Indian citizens discover
government welfare schemes through natural conversation. Users can ask questions by
voice or text in English, Hindi or Tamil, explore a structured scheme database,
check their eligibility with a step-by-step questionnaire, and save schemes for later.

> **Demo data notice:** Scheme information in this project is illustrative sample data
> for demonstration purposes. Always verify details on official government portals
> before applying. SUNO AI never submits applications on your behalf.

## Features

- **Voice assistant** — speak your question; speech recognition fills an editable
  transcript you confirm before sending (Web Speech API).
- **Spoken replies** — answers are read aloud with play/stop/mute controls and
  adjustable speech speed (Web Speech API).
- **Multilingual** — English, Hindi and Tamil across the assistant and responses.
- **Explore schemes** — searchable, filterable database (category, state, government
  level, beneficiary type) with scored natural-language search.
- **Scheme details** — benefits, eligibility, required documents, step-by-step
  application guidance, source links and verification status for every scheme.
- **Eligibility checker** — 7-step questionnaire producing a three-tier verdict per
  scheme (potentially eligible / needs verification / likely not eligible) with
  explanations.
- **Saved schemes** — bookmark schemes; persisted locally.
- **Conversation history** — past assistant conversations are stored and can be
  revisited.
- **Profile & settings** — preferred language, state, occupation, voice and
  accessibility options (reduce motion, high contrast, larger text).
- **Demo mode** — four realistic demo profiles (student, farmer, senior citizen,
  woman entrepreneur) for judges and reviewers to try instantly.

## Technology stack

- [Vite](https://vitejs.dev/) + [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v3](https://tailwindcss.com/) — electric-blue design system
- [Framer Motion](https://www.framer.com/motion/) — animations & micro-interactions
- [Lucide React](https://lucide.dev/) — icons
- Web Speech API — speech recognition & synthesis (browser-provided, no keys)
- localStorage — profile, settings, saved schemes and conversations
  (no sensitive data is ever stored)

## Project structure

```
├── index.html                  # Entry document
├── Dockerfile                  # Multi-stage production build (nginx on :3000)
├── docker-compose.yml          # One-command startup
├── nginx.conf                  # SPA fallback + caching config
├── .env.example                # Optional env vars (placeholders)
└── src/
    ├── App.tsx                 # View routing (landing/dashboard/assistant/…)
    ├── components/             # Screens & UI components
    │   ├── VoiceAssistant.tsx  # Voice-first AI conversation
    │   ├── ExploreSchemes.tsx  # Search & filters
    │   ├── EligibilityChecker.tsx
    │   ├── Dashboard.tsx
    │   ├── SavedSchemes.tsx
    │   ├── ProfileSettings.tsx
    │   └── sections/           # Landing page sections
    └── lib/                    # Engines, data & persistence
        ├── responseEngine.ts   # AI question processing (demo engine)
        ├── schemesData.ts      # Structured scheme database
        ├── eligibility.ts      # Eligibility rules engine
        ├── storage.ts          # localStorage persistence layer
        └── useSpeech*.ts       # Speech recognition / synthesis hooks
```

## Run with Docker (recommended)

Build and start:

```bash
docker compose up --build
```

Then open **http://localhost:3000**.

Stop:

```bash
docker compose down
```

## Local installation (without Docker)

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev        # dev server with hot reload
```

Production build and preview:

```bash
npm run build
npm run preview    # serves the production build
```

## Environment variables

Copy `.env.example` to `.env` if you want to configure anything — **the app starts
and works fully without any environment variables or API keys.**

| Variable          | Required | Purpose                                            |
| ----------------- | -------- | -------------------------------------------------- |
| `VITE_API_URL`    | No       | Backend base URL; empty runs the demo engine.      |
| `VITE_AI_API_KEY` | No       | AI provider key; without it the UI shows "AI service key not configured" and uses demo mode. |

Never commit a real `.env` file or API keys — `.gitignore` already excludes them.
All `VITE_*` variables are baked into the client bundle at build time and must never
contain secrets.

When external AI APIs are unavailable, SUNO AI automatically falls back to its
built-in, clearly labeled demo engine — the interface never shows a blank screen.

## GitHub setup

The repository is prepared for public submission:

- `.gitignore` excludes `node_modules/`, `dist/`, `.env` and secrets.
- `.env.example` contains only placeholders.
- No credentials are hardcoded anywhere in the source.

To publish:

```bash
git init
git add .
git commit -m "SUNO AI — voice-first scheme navigator"
git remote add origin https://github.com/<your-username>/suno-ai.git
git push -u origin main
```

## How to run — quick reference

| Action            | Command                      |
| ----------------- | ---------------------------- |
| Build & start     | `docker compose up --build`  |
| Stop              | `docker compose down`        |
| Access            | http://localhost:3000        |
| Local dev         | `npm run dev`                |
| Production build  | `npm run build`              |
