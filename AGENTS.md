# AGENTS.md

Single-page personal portfolio milik **Ananggi Widian** dengan branding **Azcurt**: React 19 + Vite 7 + TypeScript 5.9 + Tailwind CSS v4 (via `@tailwindcss/vite`), dengan framer-motion, react-icons, dan react-intersection-observer.

## Commands

- `npm run dev` — Vite dev server.
- `npm run build` — `tsc -b && vite build`. This is the only typecheck; there is no standalone `typecheck` or `test` script. Run `npx tsc -b` for a fast type-only check.
- `npm run lint` — ESLint flat config (`eslint.config.js`), recommended + react-hooks + react-refresh rules; `dist/` ignored.
- `npm run preview` — preview the production build.

No test suite and no CI workflows exist. `node_modules` perlu di-install dengan `npm install`/`npm ci` sebelum menjalankan script. Build saat ini masih mengeluarkan 2 warning CSS yang sudah diketahui: urutan `@import` Google Fonts dan `/grain.png` yang belum ada.

## Architecture / conventions

- Entry: `index.html` (`lang="id"`, `<title>Azcurt — Build, Deploy, Scale</title>`, meta description, favicon `/favicon.png`) → `src/main.tsx` (`BrowserRouter` is mounted but `App.tsx` has no routes) → `src/App.tsx`, which renders `LoadingScreen` then a fixed order of section components.
- Branding: logo Azcurt memakai `/images/azcurt-mark.png` + teks `AZCURT` di `Navbar` dan `LoadingScreen`; logo lengkap `/images/azcurt-logo.jpg` dan favicon `/favicon.png` juga tersedia. Nama pemilik tetap `Ananggi Widian` di `personalData.name` (dipakai Hero & Footer).
- All portfolio content lives in `personalData` in `src/data/data.ts`: profil, `title` (`Full Stack Web Developer`), `about`, `stats` (array `{ id, value, label }`; `projects` = 12 proyek selesai), `softSkills`, `languages`, `skills` (array grup `SkillGroup` per kategori, bukan persentase), `experience`, `education` (3 entri: Universitas Terbuka, Human Academy Osaka, Universitas Lampung; dengan `note` opsional), `certifications`, `portfolio` (3 proyek unggulan yang ditampilkan dari total 12 proyek), `social`, `contact` (email, telepon, WhatsApp, lokasi), dan `footerTagline`. Semua interface diekspor dari `data.ts`; jangan duplikasi tipe di komponen.
- Navbar scroll-spy in `src/components/Navbar.tsx` relies on the single `navLinks` array whose IDs must match rendered sections (`hero`, `about`, `skills`, `experience`, `education`, `portfolio`, `contact`). Navbar juga punya menu mobile (tombol hamburger + panel `#mobile-menu`) yang menutup saat link diklik, `Escape`, klik di luar nav, atau saat viewport mencapai `md`. Active link memakai `aria-current="page"`.
- Hero: CTA menumpuk vertikal di mobile (`flex-col sm:flex-row`), tombol Unduh CV mengarah ke `/file/CV_Ananggi_Widian.pdf` (PDF, bukan `.docx`). Section Hero memakai `overflow-hidden` untuk menahan ring `animate-ping`.
- Portfolio: kartu **tidak** menyembunyikan judul/deskripsi/tag/link di balik hover — semua info selalu tampil di bawah gambar; hover hanya memperbesar gambar dan mengubah border. `Portfolio.demo` opsional; tombol Demo hanya dirender jika `demo` diisi. Cover proyek E-Learning Website memakai `/images/elearning-cover.svg`.
- Skills: `SkillsSection` merender kartu per `SkillGroup` dengan ikon berdasarkan `SkillGroupId` (`frontend`, `backend`, `database`, `devops`, `ai`, `other`) dan `badge` opsional (mis. "Sedang dipelajari" untuk AI/ML). About merender statistik via `statIcons` dan blok `Bahasa`.
- Contact: form terkontrol dengan `required`, `minLength`, `name`, `autoComplete`, honeypot `_gotcha`, dan pesan status `role="status"`. Jika env `VITE_CONTACT_FORM_ENDPOINT` diisi (lihat `.env.example`), form mengirim `POST` JSON `{ name, email, message, _gotcha }` ke endpoint tersebut (Formspree/Getform dsb.); jika kosong, form memakai fallback `mailto:` ke `personalData.contact.email`. Email nyata: `ananggiwidian@gmail.com`; WhatsApp `https://wa.me/6285783308131`.
- Tailwind v4 is CSS-first: there is no `tailwind.config.*`. Custom colors (`charcoal`, `offwhite`, `gold`), fonts (`font-display`, `font-body`), and animations are defined in `@theme` in `src/index.css`. Do not add a v3-style JS config. `html`/`body` memakai `overflow-x: clip` untuk mencegah scroll horizontal.
- Dark mode is class-based (`@variant dark (&:where(.dark, .dark *))`), toggled by `src/hooks/useDarkMode.ts` which adds/removes `.dark` on `<html>` and persists `theme` in `localStorage` (defaults to light). Use `dark:` classes alongside light defaults.
- TypeScript is strict with `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` (use `import type` for type-only imports), and `erasableSyntaxOnly` (no enums/parameter properties). `tsconfig.json` references `tsconfig.app.json` (`src/`) and `tsconfig.node.json` (`vite.config.ts`).
- UI copy/labels and content data are in Indonesian (istilah teknis tetap Inggris); keep new copy consistent. Konten `data.ts` mengikuti `CV_Ananggi_Widian.pdf` terbaru.
- Aset `public/` yang dipakai: `favicon.png`, `file/CV_Ananggi_Widian.pdf` (tombol Unduh CV di Hero → `/file/CV_Ananggi_Widian.pdf`), `images/azcurt-logo.jpg`, `images/azcurt-mark.png`, `images/profile.jpg` (Hero), `images/portfolio1.PNG`, `images/portfolio2.PNG`, `images/elearning-cover.svg` (sampul proyek E-Learning). Semua path aset dirujuk absolut dari root (`/images/...`, `/file/...`). `/grain.png` masih direferensikan `src/index.css` tetapi belum ada. `file/cv.docx` sudah dihapus.
- Environment: `.env`/`.env.*` di-ignore kecuali `.env.example`; hanya `VITE_CONTACT_FORM_ENDPOINT` yang dipakai aplikasi.
- `README.md` now documents the project (not the Vite template). Detail status/fitur ada di `docs/`.
