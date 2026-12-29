# AGENTS.md

Single-page personal portfolio milik **Ananggi Widian** dengan branding **Azcurt**: React 19 + Vite 7 + TypeScript 5.9 + Tailwind CSS v4 (via `@tailwindcss/vite`), dengan framer-motion, react-icons, dan react-intersection-observer.

## Commands

- `npm run dev` — Vite dev server.
- `npm run build` — `tsc -b && vite build`. This is the only typecheck; there is no standalone `typecheck` or `test` script. Run `npx tsc -b` for a fast type-only check.
- `npm run lint` — ESLint flat config (`eslint.config.js`), recommended + react-hooks + react-refresh rules; `dist/` ignored.
- `npm run preview` — preview the production build.

No test suite and no CI workflows exist. `node_modules` perlu di-install dengan `npm install`/`npm ci` sebelum menjalankan script.

## Architecture / conventions

- Entry: `index.html` (`<title>Azcurt — Build, Deploy, Scale</title>`, meta description, favicon `/favicon.png`) → `src/main.tsx` (`BrowserRouter` is mounted but `App.tsx` has no routes) → `src/App.tsx`, which renders `LoadingScreen` then a fixed order of section components.
- Branding: logo Azcurt memakai `/images/azcurt-mark.png` + teks `AZCURT` di `Navbar` dan `LoadingScreen`; logo lengkap `/images/azcurt-logo.jpg` dan favicon `/favicon.png` juga tersedia. Nama pemilik tetap `Ananggi Widian` di `personalData.name` (dipakai Hero & Footer).
- All portfolio content (profile, stats, skills, experience, education, portfolio, socials) lives in `personalData` in `src/data/data.ts`. Edit data there instead of hardcoding copy in components. `personalData.portfolio` sudah terisi 2 proyek.
- Navbar scroll-spy in `src/components/Navbar.tsx` relies on section `id`s (`hero`, `about`, `skills`, `experience`, `education`, `portfolio`, `contact`); keep section IDs in sync with the nav list. Some entries (`testimonials`) exist in the scroll list without a rendered section.
- Tailwind v4 is CSS-first: there is no `tailwind.config.*`. Custom colors (`charcoal`, `offwhite`, `gold`), fonts (`font-display`, `font-body`), and animations are defined in `@theme` in `src/index.css`. Do not add a v3-style JS config.
- Dark mode is class-based (`@variant dark (&:where(.dark, .dark *))`), toggled by `src/hooks/useDarkMode.ts` which adds/removes `.dark` on `<html>` and persists `theme` in `localStorage` (defaults to light). Use `dark:` classes alongside light defaults.
- TypeScript is strict with `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` (use `import type` for type-only imports), and `erasableSyntaxOnly` (no enums/parameter properties). `tsconfig.json` references `tsconfig.app.json` (`src/`) and `tsconfig.node.json` (`vite.config.ts`).
- UI copy/labels are in Indonesian; keep new copy consistent.
- Aset `public/` yang dipakai: `favicon.png`, `file/cv.docx` (tombol Unduh CV di Hero → `/file/cv.docx`), `images/azcurt-logo.jpg`, `images/azcurt-mark.png`, `images/profile.jpg` (Hero), `images/portfolio1.PNG`, `images/portfolio2.PNG` (Portfolio). Semua path aset dirujuk absolut dari root (`/images/...`, `/file/...`). `/grain.png` masih direferensikan `src/index.css` tetapi belum ada. `vite.svg` sudah dihapus.
- `README.md` is the stock Vite template, not project documentation.
