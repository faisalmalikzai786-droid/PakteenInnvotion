# Pakteen Innovation Center — Corporate Website

Multilingual corporate website and future content management system for Pakteen Innovation Center.

**Current phase:** Phase 01 — Project foundation, design system, multilingual routing, header, and homepage hero.

## Technology stack

| Layer | Technology | Notes |
|---|---|---|
| Frontend | React 19.3, Vite 8.4, Tailwind CSS 3.4 | JavaScript/JSX only |
| Routing | React Router DOM 7.18 | Locale-prefixed public routes |
| i18n | i18next 27.2 + react-i18next 18.0 | Dari, Pashto, English |
| Icons | Lucide React 1.83 | Lightweight SVG icons |
| Fonts | Inter + Noto Sans Arabic (@fontsource) | Locally hosted via npm |
| Backend (future) | Native PHP + REST JSON API | No PHP framework |
| Database (future) | MySQL InnoDB utf8mb4 | PDO prepared statements |

Node.js is used only for frontend development and builds.

## Requirements

- Node.js 20+ (tested with Node 24.15.0 / npm 11.12.1)
- Modern evergreen browser for local preview

## Installation

```bash
cd frontend
npm install
```

## Development

```bash
cd frontend
npm run dev
```

Default Vite URL: [http://localhost:5173](http://localhost:5173)  
Default locale redirect: `/fa-AF`

## Production build

```bash
cd frontend
npm run build
npm run preview
```

## Lint

```bash
cd frontend
npm run lint
```

## Repository structure

```text
pakteen/
├── .cursor/rules/project-standards.mdc
├── docs/
│   ├── PRD.md / PRD.docx
│   ├── design-references/
│   ├── DESIGN_SYSTEM.md
│   ├── ASSET_REQUIREMENTS.md
│   └── DEVELOPMENT_PROGRESS.md
├── frontend/                 # Phase 01 implementation
├── backend/                  # Placeholder for future PHP API
├── database/                 # Placeholder for migrations/seeds
├── .env.example
├── .gitignore
└── README.md
```

## Languages

| Language | Locale | Direction | Default |
|---|---|---|---|
| Dari — دری | `fa-AF` | RTL | Yes (provisional) |
| Pashto — پښتو | `ps` | RTL | |
| English | `en` | LTR | |

Translations in Phase 01 are **development drafts** and require native-speaker review before launch.

## Known limitations (Phase 01)

- Homepage sections below the hero are not implemented.
- Internal pages show localized development placeholders only.
- Official logo, leadership portrait, and office photography are placeholders.
- No PHP API, MySQL, authentication, or admin CMS yet.
- Sample hero copy and leadership captions are unverified development content.

## Documentation

- Product requirements: `docs/PRD.md`
- Design system: `docs/DESIGN_SYSTEM.md`
- Missing assets: `docs/ASSET_REQUIREMENTS.md`
- Progress log: `docs/DEVELOPMENT_PROGRESS.md`

## Development principle

**Design accuracy first. Clean architecture second. Functionality third. One approved phase at a time.**
