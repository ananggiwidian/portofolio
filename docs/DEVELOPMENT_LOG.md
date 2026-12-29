# Development Log

Catatan riwayat dan sesi pengembangan. Tambahkan entri baru di bagian atas.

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
