# Portfolio — Full Stack Developer

## Tech Stack

- **Framework:** React 19 + TypeScript 6
- **Build:** Vite 8
- **Styling:** TailwindCSS 4 with custom `denim` color palette
- **Routing:** React Router DOM 7
- **i18n:** i18next + react-i18next + browser language detector
- **Animations:** Framer Motion 12
- **Icons:** Lucide React
- **Email:** EmailJS
- **Linting:** Oxlint

## Commands

```bash
npm run dev      # Start dev server
npm run build    # Type-check + build for production
npm run preview  # Preview production build
npm run lint     # Run oxlint
```

## Project Structure

```
src/
  components/     # Section components (Home, AboutMe, Projects, Skills, Contact, Navbar, etc.)
  data/           # Static data files (projects.ts)
  i18n/           # Internationalization
    locales/      # en.json, es.json
    index.ts      # i18n config
  lib/            # Utility functions (cn)
  App.tsx         # Routes and layout
  main.tsx        # Entry point with BrowserRouter
  index.css       # Tailwind imports and theme
```

## Conventions

### Routing
- `/` — Single-page layout with all sections
- `/project/:id` — Project detail page

### Sections
- Each section is `min-h-screen` with full-viewport coverage
- Sections alternate background: denim gradient → white → denim gradient → white → denim gradient
- White sections use dark text (`denim-700`, `denim-900`)
- All sections use Framer Motion `whileInView` for scroll-triggered animations

### Color Palette
Defined in `index.css` via Tailwind `@theme`. Use `denim-{50-950}` classes.

### i18n
- English default, Spanish secondary
- Language detected automatically, toggle via LanguageSwitcher
- All user-facing text goes through `useTranslation()`
- Translation files are flat JSON under `src/i18n/locales/`

### Styling
- TailwindCSS v4 with `@import "tailwindcss"` and `@theme` directive
- Use `cn()` from `src/lib/utils.ts` for conditional class merging
- Cards: `bg-denim-800/40 border border-denim-700/50 rounded-2xl`
- Tags: `bg-denim-800/70 text-denim-200 border border-denim-600/50`

### Components
- Navbar: fixed top, backdrop blur, smooth scroll navigation, language switcher
- Nav items have animated underline on hover
- Profile photo in navbar links to GitHub

### Commit Style
Conventional Commits in English:
```
feat: new feature
fix: bug fix
style: styling changes
refactor: code restructuring
```

## Environment Variables
Create a `.env` file for EmailJS:
```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```
