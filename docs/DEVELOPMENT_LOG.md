# Development Log

Catatan riwayat dan sesi pengembangan. Tambahkan entri baru di bagian atas.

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
