# Project Overview

Terakhir diperbarui: 2026-12-29 (setelah pengerjaan Prioritas 1 & 2: perbaikan UX mobile/portofolio/kontak dan sinkronisasi konten dengan CV terbaru).

## Ringkasan

Portofolio pribadi **Ananggi Widian** dengan branding **Azcurt**, berupa **single-page personal portfolio website**. Aplikasi murni **frontend statis** yang dibangun dengan React 19, TypeScript, Vite 7, dan Tailwind CSS v4. Tidak ada backend, API, database, autentikasi, maupun server-side rendering.

Semua konten (profil, statistik, bahasa, skill, pengalaman, pendidikan, sertifikasi, portofolio, sosial media, kontak) bersumber dari satu objek statis `personalData` di `src/data/data.ts`.

## Status singkat

- **Sudah ada dan berfungsi secara kode:** layout satu halaman, loading screen dengan logo Azcurt, navbar dengan logo + scroll-spy + menu mobile + toggle dark mode (ikon), custom cursor, section Hero/About/Skills/Experience/Education/Portfolio/Contact/Footer, kartu portofolio yang selalu menampilkan info + link (tanpa bergantung hover), dan form kontak dengan validasi + pesan status + honeypot (endpoint opsional via env, fallback `mailto:`).
- **Konten:** diselaraskan dengan `CV_Ananggi_Widian.pdf` terbaru — title `Full Stack Web Developer`, ringkasan profil, statistik (2 tahun belajar & membangun, **12 proyek selesai**, 2 pelatihan & sertifikasi), 3 proyek unggulan yang ditampilkan (Web Manajemen Toko (POS), E-Learning Website, Online Course Platform), skill per kategori (front-end, back-end, database, DevOps, AI/ML yang sedang dipelajari, lainnya), pengalaman, pendidikan (Universitas Terbuka, Human Academy Osaka, Universitas Lampung), pelatihan & sertifikasi, bahasa (Indonesia, Inggris, Jepang JLPT N3), serta kontak asli (`ananggiwidian@gmail.com`, WhatsApp `+62 857-8330-8131`, Lampung, Indonesia). Tidak ada klaim proyek AI (masih dipelajari).
- **Aset tersedia:** logo Azcurt (mark + logo lengkap), favicon, foto profil, CV PDF (`/file/CV_Ananggi_Widian.pdf`, menggantikan `cv.docx`), gambar 2 proyek, dan sampul SVG proyek E-Learning (`/images/elearning-cover.svg`).
- **Terverifikasi:** `npx tsc -b`, `npm run lint`, dan `npm run build` lolos. Build masih menampilkan 2 warning yang sudah diketahui: urutan `@import` Google Fonts di CSS dan `/grain.png` yang belum tersedia. Pengecekan browser (desktop + mobile 390px via Chrome): tanpa error console, menu mobile berfungsi, tidak ada overflow horizontal, kartu portofolio terbaca di mobile, dan submit form menampilkan pesan status.
- **Belum ditangani (lihat `docs/ROADMAP.md`):** kontras `gold` di light mode, durasi loading 2 detik & animasi Hero yang tidak terlihat, aksesibilitas/kustom cursor & `prefers-reduced-motion`, `/grain.png` + warning CSS, optimasi berat gambar, SEO lanjutan (OG/Twitter/JSON-LD/sitemap), analytics, test/CI, dan `BrowserRouter` yang tidak terpakai.

## Teknologi & dependency

Sumber: `package.json`, `vite.config.ts`, `eslint.config.js`, `tsconfig*.json`.

| Kategori | Nama | Versi (rentang di package.json) | Catatan |
|---|---|---|---|
| Runtime | React / React DOM | `^19.2.0` | `StrictMode` aktif |
| Build tool | Vite | `^7.3.1` | plugin `@vitejs/plugin-react` `^5.1.1` |
| Bahasa | TypeScript | `~5.9.3` | strict, project references |
| Styling | Tailwind CSS | `^4.2.1` | via `@tailwindcss/vite`, CSS-first (tanpa `tailwind.config`) |
| Animasi | framer-motion | `^12.35.2` | animasi section, navbar mobile, loading screen |
| Ikon | react-icons | `^5.6.0` | set `Fi*` (Feather) + `FaWhatsapp` |
| Scroll observer | react-intersection-observer | `^10.0.3` | `useInView` |
| Routing | react-router-dom | `^7.13.1` | `BrowserRouter` dipasang, tetapi belum ada `Route` |
| Lint | ESLint | `^9.39.1` | flat config + typescript-eslint + react-hooks + react-refresh |

Tidak ada dependency backend, testing, formatter, atau state management eksternal.

## Struktur folder

```
.
├── AGENTS.md                  # instruksi singkat untuk sesi OpenCode
├── README.md                  # dokumentasi project
├── index.html                 # HTML shell (lang="id"), mount #root, title "Azcurt — Build, Deploy, Scale"
├── package.json               # scripts: dev, build, lint, preview
├── vite.config.ts             # plugin react + tailwindcss
├── eslint.config.js           # lint TS/TSX
├── tsconfig*.json             # app (src) & node (vite.config.ts)
├── .env.example               # contoh VITE_CONTACT_FORM_ENDPOINT
├── public/
│   ├── favicon.png
│   ├── file/CV_Ananggi_Widian.pdf  # CV untuk tombol "Unduh CV"
│   └── images/
│       ├── azcurt-logo.jpg    # logo lengkap
│       ├── azcurt-mark.png    # mark Azcurt untuk navbar & loading screen
│       ├── profile.jpg        # foto profil Hero
│       ├── portfolio1.PNG     # gambar proyek Web Manajemen Toko (POS)
│       ├── portfolio2.PNG     # gambar proyek Online Course Platform
│       └── elearning-cover.svg # sampul proyek E-Learning Website
├── src/
│   ├── main.tsx               # entry React + BrowserRouter
│   ├── App.tsx                # komposisi seluruh section
│   ├── index.css              # Tailwind v4 import, tema, base style
│   ├── data/data.ts           # sumber semua konten (`personalData`) + tipe ekspor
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

## Form kontak

- Default (tanpa env): submit tervalidasi membuka `mailto:ananggiwidian@gmail.com` dengan subjek & isi terisi, lalu menampilkan pesan status.
- Jika `VITE_CONTACT_FORM_ENDPOINT` diisi (lihat `.env.example`), form mengirim `POST` JSON `{ name, email, message, _gotcha }` ke endpoint tersebut dan menampilkan status mengirim/berhasil/gagal.
- Field `_gotcha` adalah honeypot anti-spam (off-screen, `tabIndex={-1}`).

## Backend / API / Database

- **Backend:** tidak ada.
- **API:** tidak ada bawaan; form kontak opsional memanggil endpoint eksternal yang dikonfigurasi lewat env.
- **Database:** tidak ada.
- Karena itu `docs/DATABASE.md` dan `docs/API_DOCUMENTATION.md` sengaja tidak dibuat.

## Hal yang belum diketahui / belum terverifikasi

- Apakah `VITE_CONTACT_FORM_ENDPOINT` akan diisi layanan pihak ketiga (Formspree/Getform) atau cukup fallback `mailto:`.
- Apakah `react-router-dom` memang direncanakan untuk multi-halaman atau sisa template.
- Kapan `/grain.png` akan ditambahkan (atau referensinya dihapus) dan kapan warning urutan `@import` Google Fonts dibereskan.
- Kapan proyek AI pertama akan ditambahkan ke portofolio (saat ini fokus belajar AI/ML dan belum ada proyek yang dipublikasikan).

## Dokumen terkait

- `docs/ARCHITECTURE.md` — alur aplikasi dan hubungan modul
- `docs/FEATURES.md` — status fitur
- `docs/DEVELOPMENT_LOG.md` — riwayat & catatan sesi pengembangan
- `docs/ROADMAP.md` — prioritas pengembangan berikutnya
