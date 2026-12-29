# AGENTS.md

Single-page personal portfolio: React 19 + Vite 7 + TypeScript 5.9 + Tailwind CSS v4 (via `@tailwindcss/vite`), with framer-motion, react-icons, and react-intersection-observer.

## Commands

- `npm run dev` — Vite dev server.
- `npm run build` — `tsc -b && vite build`. This is the only typecheck; there is no standalone `typecheck` or `test` script. Run `npx tsc -b` for a fast type-only check.
- `npm run lint` — ESLint flat config (`eslint.config.js`), recommended + react-hooks + react-refresh rules; `dist/` ignored.
- `npm run preview` — preview the production build.

No test suite and no CI workflows exist.

## Architecture / conventions

- Entry: `index.html` → `src/main.tsx` (`BrowserRouter` is mounted but `App.tsx` has no routes) → `src/App.tsx`, which renders `LoadingScreen` then a fixed order of section components.
- All portfolio content (profile, stats, skills, experience, education, portfolio, socials) lives in `personalData` in `src/data/data.ts`. Edit data there instead of hardcoding copy in components.
- Navbar scroll-spy in `src/components/Navbar.tsx` relies on section `id`s (`hero`, `about`, `skills`, `experience`, `education`, `portfolio`, `contact`); keep section IDs in sync with the nav list. Some entries (`testimonials`) exist in the scroll list without a rendered section.
- Tailwind v4 is CSS-first: there is no `tailwind.config.*`. Custom colors (`charcoal`, `offwhite`, `gold`), fonts (`font-display`, `font-body`), and animations are defined in `@theme` in `src/index.css`. Do not add a v3-style JS config.
- Dark mode is class-based (`@variant dark (&:where(.dark, .dark *))`), toggled by `src/hooks/useDarkMode.ts` which adds/removes `.dark` on `<html>` and persists `theme` in `localStorage` (defaults to light). Use `dark:` classes alongside light defaults.
- TypeScript is strict with `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` (use `import type` for type-only imports), and `erasableSyntaxOnly` (no enums/parameter properties). `tsconfig.json` references `tsconfig.app.json` (`src/`) and `tsconfig.node.json` (`vite.config.ts`).
- UI copy/labels are in Indonesian; keep new copy consistent.
- `public/` currently contains only `vite.svg`, but code references `/grain.png` (`src/index.css`) and `/images/profile.jpg` (`src/data/data.ts`); these 404 until assets are added.
- `README.md` is the stock Vite template, not project documentation.
