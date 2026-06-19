# BotLeague Landing Page

Frontend-only marketing and registration landing page for **BotLeague** — India's national robotics competition platform. Built per the PRD (Figma design assignment).

## Tech Stack

- **React 19** with **TypeScript**
- **Vite** for development and production builds
- **Tailwind CSS** for styling (PRD color palette and typography)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & Run

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (default: `http://localhost:5173`).

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── App.tsx                 # Page composition
├── components/             # One component per PRD section
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── EventsSection.tsx
│   ├── UserJourney.tsx
│   ├── WhatIsBotLeague.tsx
│   ├── Categories.tsx
│   ├── Disciplines.tsx
│   ├── LeagueAdvantage.tsx
│   ├── EcosystemForms.tsx
│   ├── Sponsors.tsx
│   ├── Footer.tsx
│   └── ui/                 # Shared UI (Button, Modal, Bracket)
├── constants/images.ts     # Image asset URLs
└── utils/
    ├── validation.ts       # Form validation rules
    └── scroll.ts           # Smooth scroll helper
```

## Implemented Features

- All **11 PRD sections** in order (Nav → Hero → Events → Journey → About → Categories → Disciplines → Advantage → Ecosystem → Sponsors → Footer)
- PRD design tokens: `#0D0D0D`, `#FF3B00`, `#FFD700`, `#1C1C1C`, etc.
- **Interactions**: smooth scroll, login modal, watch live link, form validation with inline errors, loading spinner, success state
- **Responsive layout**: hamburger nav, stacked grids, 2×2 journey steps on mobile
- **No backend** — forms simulate submission client-side only

## Assignment Notes

- Images use external placeholder URLs; replace with final assets in `src/constants/images.ts` or `public/` as needed.
- Login and event registration navigate to frontend-only flows (modal / scroll to sign-up section).
