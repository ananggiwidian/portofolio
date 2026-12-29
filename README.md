# Azcurt — Portofolio Ananggi Widian

Website portofolio pribadi **Ananggi Widian** dengan branding **Azcurt**: Full Stack Web Developer yang membangun aplikasi web dengan React.js, Tailwind CSS, Supabase, dan Node.js.

Dibangun sebagai single-page application statis (frontend-only) menggunakan **React 19**, **TypeScript**, **Vite 7**, dan **Tailwind CSS v4**, dengan framer-motion, react-icons, dan react-intersection-observer.

## Fitur

- **Navbar responsif** dengan logo Azcurt, scroll-spy section aktif, menu mobile (hamburger), dan toggle dark mode.
- **Hero** dengan CTA portofolio, unduh CV (PDF), dan foto profil.
- **Tentang Saya** — ringkasan profil, statistik, soft skills, dan bahasa.
- **Keahlian Teknis** — kartu teknologi per kategori (front-end, back-end, database, DevOps, AI/ML, lainnya).
- **Pengalaman** — timeline bootcamp dan pembelajaran mandiri.
- **Pendidikan** — riwayat pendidikan dan pelatihan/sertifikasi.
- **Portofolio** — kartu proyek dengan deskripsi, tag teknologi, link demo (opsional), dan GitHub yang selalu terlihat (tidak bergantung hover).
- **Kontak** — form dengan validasi, honeypot anti-spam, dan pesan status; tombol salin email, link WhatsApp, lokasi, dan sosial media.
- **Tema terang/gelap** (class-based, tersimpan di `localStorage`) dan animasi masuk saat scroll.

## Menjalankan project

Prasyarat: Node.js + npm.

```bash
npm install
npm run dev      # dev server Vite
npm run build    # tsc -b && vite build
npm run lint     # eslint .
npm run preview  # preview hasil build
```

## Form kontak

Form kontak dapat bekerja tanpa backend dengan dua mode:

1. **Fallback mailto (default)** — jika `VITE_CONTACT_FORM_ENDPOINT` kosong, submit form membuka aplikasi email pengunjung dengan draf pesan yang sudah terisi, lalu menampilkan pesan status.
2. **Endpoint eksternal (opsional)** — salin `.env.example` menjadi `.env`, lalu isi `VITE_CONTACT_FORM_ENDPOINT` dengan endpoint yang menerima `POST` JSON `{ name, email, message, _gotcha }` (mis. Formspree atau Getform). Form akan menampilkan status mengirim/berhasil/gagal.

```bash
cp .env.example .env
# .env
VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx
```

## Struktur folder

```
.
├── index.html                 # HTML shell (lang="id", title, meta description, favicon)
├── public/
│   ├── favicon.png
│   ├── file/CV_Ananggi_Widian.pdf
│   └── images/                # logo, foto profil, gambar & sampul proyek
├── src/
│   ├── App.tsx                # komposisi seluruh section
│   ├── index.css              # Tailwind v4, tema, base style
│   ├── data/data.ts           # sumber semua konten (personalData)
│   ├── hooks/useDarkMode.ts
│   └── components/            # Navbar, Hero, About, Skills, Experience, Education, Portfolio, Contact, Footer, dll.
├── docs/                      # dokumentasi project
├── .env.example
└── AGENTS.md                  # panduan singkat untuk kontributor/agen
```

Semua konten (profil, skill, pengalaman, pendidikan, sertifikasi, proyek, sosial, kontak) diambil dari `personalData` di `src/data/data.ts`. Ubah data di sana untuk memperbarui isi website.

## Aset

- `public/file/CV_Ananggi_Widian.pdf` — CV terbaru untuk tombol "Unduh CV".
- `public/images/profile.jpg` — foto profil Hero.
- `public/images/portfolio1.PNG`, `public/images/portfolio2.PNG` — screenshot proyek.
- `public/images/elearning-cover.svg` — sampul proyek E-Learning Website.
- `public/images/azcurt-mark.png`, `public/images/azcurt-logo.jpg`, `public/favicon.png` — branding.

## Dokumentasi

- [`docs/PROJECT_OVERVIEW.md`](docs/PROJECT_OVERVIEW.md) — ringkasan project dan status
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — arsitektur dan alur data
- [`docs/FEATURES.md`](docs/FEATURES.md) — status fitur
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — rencana pengembangan berikutnya
- [`docs/DEVELOPMENT_LOG.md`](docs/DEVELOPMENT_LOG.md) — catatan perubahan
