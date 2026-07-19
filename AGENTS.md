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
- **SEO:** react-helmet-async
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
    ScrollToTop.tsx       # Floating scroll-to-top button
    ImageWithLoader.tsx   # Image with skeleton loader
    ErrorBoundary.tsx     # Error boundary wrapper
    NotFound.tsx          # 404 page
    Stats.tsx             # Statistics section
  data/           # Static data files (projects.ts)
  i18n/           # Internationalization
    locales/      # en.json, es.json
    index.ts      # i18n config
  lib/            # Utility functions (cn)
  App.tsx         # Routes and layout
  main.tsx        # Entry point with BrowserRouter + HelmetProvider
  index.css       # Tailwind imports and theme
public/
  projects/       # Project images
```

## Conventions

### Routing
- `/` — Single-page layout with all sections
- `/project/:id` — Project detail page
- `*` — 404 Not Found page

### Sections
- Each section is `min-h-screen` with full-viewport coverage
- Sections alternate background: denim gradient → white → denim gradient → white → denim gradient
- White sections use dark text (`denim-700`, `denim-900`)
- Denim sections use `grain` class for subtle texture overlay
- All sections use Framer Motion `whileInView` for scroll-triggered animations

### Color Palette
Defined in `index.css` via Tailwind `@theme`. Use `denim-{50-950}` classes.

### i18n
- English default, Spanish secondary
- Language detected automatically, toggle via LanguageSwitcher
- All user-facing text goes through `useTranslation()`
- Translation files are flat JSON under `src/i18n/locales/`
- Project data stores both `en` and `es` locales per project

### Styling
- TailwindCSS v4 with `@import "tailwindcss"` and `@theme` directive
- Use `cn()` from `src/lib/utils.ts` for conditional class merging
- Cards: `bg-denim-800/40 border border-denim-700/50 rounded-2xl`
- Tags: `bg-denim-800/70 text-denim-200 border border-denim-600/50`
- Gradient text: use `text-gradient` class
- Grain texture: add `grain` class to any section

### Components
- **Navbar**: fixed top, backdrop blur, smooth scroll navigation, language switcher, profile photo linked to GitHub
- **ScrollToTop**: appears after 400px scroll, fades in/out
- **ImageWithLoader**: lazy loads images with pulse skeleton
- **ErrorBoundary**: catches rendering errors gracefully
- **Projects**: horizontal carousel with snap scrolling, filterable by tech
- **Stats**: dynamic statistics (project count, tech count, etc.)

### Project Data
Each project in `src/data/projects.ts` must implement:
```ts
interface Project {
  id: string
  image: string
  tech: string[]
  live: string
  code: string
  en: ProjectLocale
  es: ProjectLocale
}
```
Images go in `public/projects/`. Tech array is ordered by recruiter impact.

### Commit Style
Conventional Commits in English:
```
feat: new feature
fix: bug fix
style: styling changes
refactor: code restructuring
docs: documentation changes
```

## Environment Variables
Create a `.env` file for EmailJS:
```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```
