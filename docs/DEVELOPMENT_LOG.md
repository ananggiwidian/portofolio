# Development Log

Catatan riwayat dan sesi pengembangan. Tambahkan entri baru di bagian atas.

## 2026-12-29 — Merge Prioritas 1 & 2 ke `master`

Branch `feat/prioritas-1-2` (commit `1185a7c` dan `12cc91a`) di-merge secara fast-forward ke branch `master` di working tree utama setelah direview. `AGENTS.md`, `README.md`, dan seluruh `docs/` sudah diperbarui sesuai kondisi terbaru. `origin/master` belum di-push.

## 2026-12-29 — Revisi setelah review: 12 proyek selesai & pendidikan Jepang dikembalikan

- `personalData.stats`: nilai proyek diubah dari `3` menjadi `12` dengan label `Proyek Selesai`; 3 kartu portofolio yang ditampilkan tetap merupakan proyek unggulan (dari total 12 proyek yang sudah dikerjakan, tidak semua ditampilkan).
- `personalData.education`: entri **Japanese Language & Culture — Human Academy Osaka, Japan (2022 – 2024)** ditambahkan kembali, sehingga pendidikan berisi 3 entri (Universitas Terbuka, Human Academy Osaka, Universitas Lampung).
- Dokumentasi (`AGENTS.md`, `docs/PROJECT_OVERVIEW.md`, `docs/FEATURES.md`) diperbarui mengikuti perubahan data.

## 2026-12-29 — Prioritas 1 & 2: UX mobile/portofolio/kontak + sinkronisasi konten dengan CV baru

**Cakupan:** mengerjakan Prioritas 1 (kartu portofolio, menu mobile, CTA Hero, form kontak) dan Prioritas 2 (konten & skill dari CV baru, tanpa proyek AI) di branch `feat/prioritas-1-2`; perubahan sudah di-merge ke `master` setelah direview.

**Perubahan utama:**
1. **Portofolio (`PortfolioSection.tsx`, `data.ts`):** overlay hover yang menyembunyikan info dihapus; judul, deskripsi, tag, dan tombol Demo/GitHub selalu tampil di bawah gambar. `demo` kini opsional. Dipakai tipe `Portfolio` dari `data.ts` (interface lokal dihapus). Isi 3 proyek diselaraskan dengan CV: Web Manajemen Toko (POS) (React.js, Tailwind CSS, Supabase), E-Learning Website (React.js, Vite, Tailwind CSS; sampul `public/images/elearning-cover.svg`; tanpa Demo), Online Course Platform (React.js, Redux Toolkit, Express.js). Grid `md:grid-cols-2 lg:grid-cols-3`.
2. **Navbar (`Navbar.tsx`):** menu mobile (hamburger `FiMenu`/`FiX` + panel `#mobile-menu` via framer-motion) dengan `aria-expanded`, `aria-controls`, `aria-label`; menutup saat link diklik, `Escape`, klik di luar nav, atau breakpoint `md`. `navLinks` menjadi satu sumber (ID `testimonials` dihapus), `aria-current="page"` pada link aktif, listener scroll `passive`, toggle tema memakai `FiMoon`/`FiSun` + `aria-pressed`.
3. **Hero (`HeroSection.tsx`):** CTA `flex-col sm:flex-row` + lebar penuh di mobile; link CV `/file/CV_Ananggi_Widian.pdf` dengan `download`; `hover:bg-gold/80` (mengganti `hover:bg-opacity-80` Tailwind v3 yang tidak berfungsi di v4); `focus-visible` ring; ring `animate-ping` `aria-hidden` + `overflow-hidden` di section; `overflow-x: clip` di `html`/`body` (`index.css`) menghilangkan scroll horizontal di mobile.
4. **Konten (`data.ts`):** title `Full Stack Web Developer`; `about`, `heroTagline`, `footerTagline` Bahasa Indonesia; `stats` menjadi array 3 item (2 tahun belajar & membangun, 12 proyek selesai, 2 pelatihan & sertifikasi; `clients` dihapus); `languages` (Indonesia, Inggris, Jepang JLPT N3); `skills` menjadi 6 grup (`SkillGroup`: front-end, back-end, database, DevOps, AI/ML dengan badge "Sedang dipelajari", lainnya) diambil dari CV; experience, education (Universitas Terbuka, Human Academy Osaka, & Universitas Lampung), `certifications` (Harisenin.com, Udemy), `contact` (email `ananggiwidian@gmail.com`, telepon/WhatsApp `+62 857-8330-8131`, lokasi Lampung, Indonesia). Komentar `testimonials` dihapus. Semua interface diekspor.
5. **Section lain:** `SkillsSection` diubah dari progress bar persentase menjadi kartu kategori + chip teknologi; `AboutSection` memakai `statIcons` dan menambah blok Bahasa; `ExperienceSection` judul "Pengalaman" + key stabil; `EducationSection` menambah `note` dan blok Pelatihan & Sertifikasi.
6. **Kontak (`ContactSection.tsx`):** form terkontrol dengan `required`, `minLength`, `name`, `autoComplete`, honeypot `_gotcha`, tombol disabled saat submit, dan pesan status `role="status"`. Bila `VITE_CONTACT_FORM_ENDPOINT` kosong → `mailto:` dengan draf terisi; bila diisi → `POST` JSON `{ name, email, message, _gotcha }`. Ditambahkan info kontak (email asli + tombol salin, WhatsApp, lokasi), ikon sosial dengan `aria-label`, dan `focus-visible` ring.
7. **Aset & konfigurasi:** `public/file/cv.docx` dihapus, diganti `public/file/CV_Ananggi_Widian.pdf` (dari `Downloads/CV_Ananggi_Widian.pdf`); `public/images/elearning-cover.svg` ditambahkan; `index.html` `lang="id"` + meta description baru; `.env.example` dan aturan ignore `.env` di `.gitignore`.
8. **Dokumentasi:** `README.md` ditulis ulang sebagai dokumentasi project; `AGENTS.md`, `docs/PROJECT_OVERVIEW.md`, `docs/ARCHITECTURE.md`, `docs/FEATURES.md`, `docs/ROADMAP.md`, dan log ini diperbarui.

**Verifikasi:**
- `npx tsc -b` lolos.
- `npm run lint` lolos tanpa error.
- `npm run build` lolos (`dist/assets/index-*.js` ~392.6 KB / gzip ~124.9 KB), masih dengan 2 warning lama: urutan `@import` Google Fonts dan `/grain.png` yang belum ada.
- Pengecekan browser desktop (Chrome): Hero, About, Skills, Experience, Education, Portofolio, Kontak tampil; tidak ada error console.
- Pengecekan mobile 390×844 (Playwright + Chrome): tidak ada overflow horizontal (`scrollWidth` 390 = `innerWidth`), tombol CTA menumpuk vertikal, menu hamburger membuka/menutup dan mengarah ke section, 3 kartu portofolio terbaca tanpa hover, submit form menampilkan pesan fallback `mailto:`.

**Sisa yang belum ditangani:** lihat `docs/ROADMAP.md` (P0–P3) — antara lain `/grain.png`, kontras emas di light mode, loading 2 detik + animasi Hero/flash tema, warning CSS, `prefers-reduced-motion`, optimasi berat gambar, SEO lanjutan, test/CI, dan `BrowserRouter` yang belum terpakai.

## 2026-12-29 — Branding Azcurt, aset profil/CV/portofolio, merge sesi worktree

**Cakupan:** menggabungkan perubahan sesi worktree ke working tree utama, lalu menyatukan perubahan yang sudah ada di repo utama (foto profil, CV, portofolio, sosial media) dengan perubahan sesi ini. `npm install`, `npm run build`, dan `npm run lint` dijalankan.

**Perubahan utama:**
1. **Branding Azcurt:** logo mark `public/images/azcurt-mark.png` + teks `AZCURT` dipakai di `Navbar` dan `LoadingScreen` (menggantikan inisial `AW`/`AL`); logo lengkap `public/images/azcurt-logo.jpg` dan favicon `public/favicon.png` ditambahkan. `public/vite.svg` dihapus. `index.html` kini memakai title `Azcurt — Build, Deploy, Scale`, meta description, dan favicon `/favicon.png`.
2. **Nama & foto pemilik:** `personalData.name` tetap **Ananggi Widian**; foto profil dipulihkan ke desain lingkaran semula di HeroSection dan tersedia di `public/images/profile.jpg`.
3. **Aset & konten dari repo utama:** `public/file/cv.docx` (tombol Unduh CV), 2 gambar portofolio (`portfolio1.PNG`, `portfolio2.PNG`), 2 entri portofolio nyata (Web Management Toko, Online Course Platform), serta URL sosial media asli.
4. **Path aset dinormalkan** ke path absolut dari root yang dilayani Vite (`/images/profile.jpg`, `/file/cv.docx`) agar konsisten di dev dan build.
5. **Navbar responsif:** ukuran logo, teks brand, dan spacing link disesuaikan (`text-xs lg:text-sm`, `md:space-x-4 lg:space-x-8`) agar tidak bertabrakan di layar `md`.
6. **Dokumentasi:** `AGENTS.md`, `docs/PROJECT_OVERVIEW.md`, `docs/ARCHITECTURE.md`, `docs/FEATURES.md`, `docs/DEVELOPMENT_LOG.md`, dan `docs/ROADMAP.md` diperbarui sesuai kondisi terbaru.

**Verifikasi:**
- `npm install` / `npm ci` berhasil.
- `npm run build` lolos (`tsc -b && vite build`), dengan 2 warning yang sudah ada: urutan `@import` Google Fonts di CSS dan `/grain.png` yang belum tersedia.
- `npm run lint` lolos tanpa error.

**Sisa yang belum ditangani:** `/grain.png`, handler form kontak, menu mobile, email kontak placeholder (`example@gmail.com` vs `mailto:hello@alessandra.dev`), typo `AI Enginer`, dan sisa komentar/template lama.

## 2026-12-29 — Audit awal (tanpa perubahan kode aplikasi)

**Cakupan:** membaca seluruh file konfigurasi, `src/`, dokumentasi, dan riwayat git. Tidak menjalankan `npm install`, build, lint, atau dev server; tidak ada file aplikasi yang diubah/dihapus.

**Riwayat git saat audit:**
- `1e6cdc8` — `first`: inisialisasi project React + TS + Vite, seluruh komponen dan data awal.
- `23e26be` — `fix:testimoni section`: perubahan pada `src/data/data.ts`.
- `eb917d9` — `fix:index.css`: rename `src/App.css` → `src/index.css`, update import di `main.tsx`.

**Temuan utama:**
1. Aset yang direferensikan tidak ada di `public/`: `/grain.png`, `/images/profile.jpg`, `/cv.pdf`, dan gambar portofolio. `public/` hanya berisi `vite.svg`.
2. `personalData.portfolio` kosong (semua item dikomentari) → section portofolio tampil kosong.
3. Form kontak tidak memiliki handler; email kontak inkonsisten (`mailto:hello@alessandra.dev` vs teks `example@gmail.com`).
4. Navigasi mobile tidak tersedia; link navbar `hidden md:flex`.
5. Scroll-spy menyertakan ID `testimonials` yang section-nya tidak ada.
6. Sisa template/placeholder: `README.md` bawaan Vite, favicon `vite.svg`, title `portofolio`, inisial loading `"AL"`, nama file data/komentar "Alessandra", typo `AI Enginer`, URL sosial placeholder.
7. `src/index.css` menduplikasi deklarasi `@variant dark` (baris 3 dan 5).
8. Beberapa utility Tailwind v3 masih dipakai di v4 (mis. `hover:bg-opacity-80`) — perlu verifikasi saat build.
9. `BrowserRouter` dipasang tanpa routes; tipe `Project` diduplikasi di `PortfolioSection.tsx`.
10. Tidak ada test, CI, `.env`, atau konfigurasi rahasia (bagian ini tidak relevan karena project statis).

**Dokumentasi yang dibuat:**
- `docs/PROJECT_OVERVIEW.md`
- `docs/ARCHITECTURE.md`
- `docs/FEATURES.md`
- `docs/DEVELOPMENT_LOG.md`
- `docs/ROADMAP.md`
- (`DATABASE.md` dan `API_DOCUMENTATION.md` tidak dibuat karena tidak ada database/API.)
- `AGENTS.md` dibuat di sesi sebelumnya pada tanggal yang sama.

**Belum dilakukan:** instalasi dependency, verifikasi build/lint, perbaikan bug, pengisian aset/konten.
