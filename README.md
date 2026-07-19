# Portfolio — Full Stack Developer

Personal portfolio built with React, TypeScript, and TailwindCSS. Features bilingual support (EN/ES), project showcases with detail pages, and a contact form powered by EmailJS.

## Tech Stack

- **Frontend:** React 19, TypeScript 6, Vite 8
- **Styling:** TailwindCSS 4 with custom denim palette
- **Routing:** React Router DOM 7
- **i18n:** i18next + react-i18next
- **Animations:** Framer Motion 12
- **Icons:** Lucide React
- **Email:** EmailJS

## Features

- 🌐 Bilingual (English / Spanish) with auto-detection
- 🎨 Smooth scroll animations with Framer Motion
- 📱 Fully responsive design
- 🔍 Project filtering by technology
- 🎯 SEO meta tags per page
- 📦 Lazy-loaded images with skeleton loaders
- 🚀 Route transitions with AnimatePresence
- ✨ Typewriter effect on hero section
- 🔄 Horizontal project carousel

## Getting Started

```bash
cp .env.example .env   # Add your EmailJS keys
npm install
npm run dev
```

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run oxlint |

## Project Structure

```
src/
├── components/    # Section components & shared UI
├── data/          # Static data (projects)
├── i18n/          # Internationalization
│   └── locales/   # en.json, es.json
├── lib/           # Utility functions
├── App.tsx        # Routes and layout
├── main.tsx       # Entry point
└── index.css      # Tailwind theme & globals
```

## Color Palette

Custom `denim` palette defined via Tailwind `@theme` in `index.css`.
