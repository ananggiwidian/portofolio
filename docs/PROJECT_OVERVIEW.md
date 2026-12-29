# Project Overview

Terakhir diaudit: 2026-12-29 (berdasarkan isi repository, tanpa menjalankan build/lint karena `node_modules` belum terpasang).

## Ringkasan

`portofolio` adalah **single-page personal portfolio website** milik Ananggi Widian. Aplikasi murni **frontend statis** yang dibangun dengan React 19, TypeScript, Vite 7, dan Tailwind CSS v4. Tidak ada backend, API, database, autentikasi, maupun server-side rendering.

Semua konten (profil, statistik, skills, pengalaman, pendidikan, portofolio, sosial media) bersumber dari satu objek statis `personalData` di `src/data/data.ts`.

## Status singkat

- **Sudah ada dan berfungsi secara kode:** layout satu halaman, loading screen, navbar dengan scroll-spy, dark mode toggle, animasi masuk saat scroll, custom cursor, section About/Skills/Experience/Education/Portfolio/Contact/Footer.
- **Belum lengkap / bermasalah:** aset gambar/CV belum ada di `public/`, data portofolio masih dikomentari (section kosong), form kontak belum terhubung ke mana pun, navigasi mobile tidak tersedia, beberapa sisa template/placeholder masih tertinggal.
- **Belum terverifikasi runtime:** audit ini hanya membaca kode dan konfigurasi; `npm install`, `npm run dev`, `npm run lint`, dan `npm run build` belum dijalankan.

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
├── index.html                 # HTML shell, mount #root, title "portofolio"
├── package.json               # scripts: dev, build, lint, preview
├── vite.config.ts             # plugin react + tailwindcss
├── eslint.config.js           # lint TS/TSX untuk src
├── tsconfig*.json             # app (src) & node (vite.config.ts)
├── public/
│   └── vite.svg               # hanya ini; aset lain yang direferensikan belum ada
├── src/
│   ├── main.tsx               # entry React + BrowserRouter
│   ├── App.tsx                # komposisi seluruh section
│   ├── index.css              # Tailwind v4 import, tema, base style
│   ├── data/data.ts           # sumber semua konten (`personalData`)
│   ├── hooks/useDarkMode.ts   # state + localStorage tema
│   └── components/            # 12 komponen UI per section/fitur
└── docs/                      # dokumentasi hasil audit ini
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

- Apakah `npm run build` dan `npm run lint` lolos saat ini (dependensi belum ter-install di environment audit).
- Aset asli yang dimaksud untuk `/grain.png`, `/images/profile.jpg`, `/cv.pdf`, dan gambar portofolio (tidak ada di repo).
- Rencana apakah form kontak akan memakai backend/email service pihak ketiga atau sekadar `mailto:`.
- Konten portofolio mana yang ingin ditampilkan (semua entri masih dikomentari).
- Apakah `react-router-dom` memang direncanakan untuk multi-halaman atau sisa template.

## Dokumen terkait

- `docs/ARCHITECTURE.md` — alur aplikasi dan hubungan modul
- `docs/FEATURES.md` — status fitur
- `docs/DEVELOPMENT_LOG.md` — riwayat & catatan audit
- `docs/ROADMAP.md` — prioritas pengembangan berikutnya
