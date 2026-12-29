# Project Overview

Terakhir diperbarui: 2026-12-29 (setelah `npm install`, `npm run build`, dan `npm run lint` dijalankan).

## Ringkasan

Portofolio pribadi **Ananggi Widian** dengan branding **Azcurt**, berupa **single-page personal portfolio website**. Aplikasi murni **frontend statis** yang dibangun dengan React 19, TypeScript, Vite 7, dan Tailwind CSS v4. Tidak ada backend, API, database, autentikasi, maupun server-side rendering.

Semua konten (profil, statistik, skills, pengalaman, pendidikan, portofolio, sosial media) bersumber dari satu objek statis `personalData` di `src/data/data.ts`.

## Status singkat

- **Sudah ada dan berfungsi secara kode:** layout satu halaman, loading screen dengan logo Azcurt, navbar dengan logo + scroll-spy, dark mode toggle, animasi masuk saat scroll, custom cursor, section About/Skills/Experience/Education/Portfolio/Contact/Footer.
- **Aset utama tersedia:** logo Azcurt (mark + logo lengkap), favicon, foto profil, CV (`/file/cv.docx`), dan gambar 2 proyek portofolio.
- **Terverifikasi:** `npm run build` dan `npm run lint` lolos pada 2026-12-29. Build masih menampilkan 2 peringatan: urutan `@import` Google Fonts di CSS dan `/grain.png` yang belum ada.
- **Belum lengkap / bermasalah:** `/grain.png` belum ada, form kontak belum terhubung ke mana pun, menu navigasi mobile tidak tersedia, email kontak masih placeholder/inkonsisten, dan beberapa sisa template (nama "Alessandra", typo `AI Enginer`) masih tertinggal.

## Teknologi & dependency

Sumber: `package.json`, `vite.config.ts`, `eslint.config.js`, `tsconfig*.json`.

| Kategori | Nama | Versi (rentang di package.json) | Catatan |
|---|---|---|---|
| Runtime | React / React DOM | `^19.2.0` | `StrictMode` aktif |
| Build tool | Vite | `^7.3.1` | plugin `@vitejs/plugin-react` `^5.1.1` |
| Bahasa | TypeScript | `~5.9.3` | strict, project references |
| Styling | Tailwind CSS | `^4.2.1` | via `@tailwindcss/vite`, CSS-first (tanpa `tailwind.config`) |
| Animasi | framer-motion | `^12.35.2` | animasi section, loading screen |
| Ikon | react-icons | `^5.6.0` | set `Fi*` (Feather) |
| Scroll observer | react-intersection-observer | `^10.0.3` | `useInView` |
| Routing | react-router-dom | `^7.13.1` | `BrowserRouter` dipasang, tetapi belum ada `Route` |
| Lint | ESLint | `^9.39.1` | flat config + typescript-eslint + react-hooks + react-refresh |

Tidak ada dependency backend, testing, formatter, atau state management eksternal.

## Struktur folder

```
.
├── AGENTS.md                  # instruksi singkat untuk sesi OpenCode
├── README.md                  # masih template bawaan Vite (bukan dokumentasi project)
├── index.html                 # HTML shell, mount #root, title "Azcurt — Build, Deploy, Scale"
├── package.json               # scripts: dev, build, lint, preview
├── vite.config.ts             # plugin react + tailwindcss
├── eslint.config.js           # lint TS/TSX untuk src
├── tsconfig*.json             # app (src) & node (vite.config.ts)
├── public/
│   ├── favicon.png            # favicon dari logo Azcurt
│   ├── file/cv.docx           # CV untuk tombol "Unduh CV"
│   └── images/
│       ├── azcurt-logo.jpg    # logo lengkap (mark + tulisan AZCURT + tagline)
│       ├── azcurt-mark.png    # mark Azcurt untuk navbar & loading screen
│       ├── profile.jpg        # foto profil Hero
│       ├── portfolio1.PNG     # gambar proyek 1
│       └── portfolio2.PNG     # gambar proyek 2
├── src/
│   ├── main.tsx               # entry React + BrowserRouter
│   ├── App.tsx                # komposisi seluruh section
│   ├── index.css              # Tailwind v4 import, tema, base style
│   ├── data/data.ts           # sumber semua konten (`personalData`)
│   ├── hooks/useDarkMode.ts   # state + localStorage tema
│   └── components/            # 12 komponen UI per section/fitur
└── docs/                      # dokumentasi project
```

## Cara menjalankan

Prasyarat: Node.js + npm (versi Node belum dipatok di repo; `@types/node` ^24). Ikuti `package-lock.json`.

```bash
npm install
npm run dev      # dev server Vite
npm run build    # tsc -b && vite build (satu-satunya typecheck)
npm run lint     # eslint .
npm run preview  # preview hasil build
```

Tidak ada script `test`, `typecheck`, atau `format`. Detail konvensi ada di `AGENTS.md`.

## Backend / API / Database

- **Backend:** tidak ada.
- **API:** tidak ada (tidak ada `fetch`/`axios`, tidak ada endpoint).
- **Database:** tidak ada.
- Karena itu `docs/DATABASE.md` dan `docs/API_DOCUMENTATION.md` sengaja tidak dibuat.

## Hal yang belum diketahui / belum terverifikasi

- Aset `/grain.png` yang direferensikan `src/index.css` belum ada.
- Rencana apakah form kontak akan memakai backend/email service pihak ketiga atau sekadar `mailto:`.
- Apakah `react-router-dom` memang direncanakan untuk multi-halaman atau sisa template.
- Apakah email kontak `example@gmail.com` / `mailto:hello@alessandra.dev` akan diganti.
- Apakah typo `AI Enginer` di `personalData.title` sengaja dipertahankan atau akan diperbaiki.

## Dokumen terkait

- `docs/ARCHITECTURE.md` — alur aplikasi dan hubungan modul
- `docs/FEATURES.md` — status fitur
- `docs/DEVELOPMENT_LOG.md` — riwayat & catatan sesi pengembangan
- `docs/ROADMAP.md` — prioritas pengembangan berikutnya
