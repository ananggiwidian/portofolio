# Roadmap

Urutan prioritas disusun berdasarkan audit 2026-12-29. Setiap fase sebaiknya diverifikasi dengan `npm run lint` dan `npm run build` (setelah `npm install`).

## P0 — Verifikasi baseline & perbaikan yang terlihat pengguna

1. Jalankan `npm install`, `npm run lint`, `npm run build`; catat error yang muncul (terutama kompatibilitas utility Tailwind v4 seperti `hover:bg-opacity-80`).
2. Lengkapi aset yang hilang di `public/`: `grain.png`, `images/profile.jpg`, `cv.pdf` (atau ganti referensinya bila aset tidak dipakai).
3. Isi `personalData.portfolio` dengan proyek nyata (atau sembunyikan section bila masih kosong) beserta gambar proyeknya.
4. Ganti data placeholder: URL sosial, email kontak (samakan teks dan `mailto:`), typo `AI Enginer` → `AI Engineer`.
5. Ganti sisa identitas template: inisial loading `"AL"` → inisial pemilik, title/favicon di `index.html`, README, gambar/komentar bernama "Alessandra".

## P1 — Perbaikan bug & konsistensi

1. Pastikan form kontak punya perilaku yang jelas: minimal handler `onSubmit` + `mailto:`/validasi, atau hubungkan ke layanan email/backend. Saat ini submit me-reload halaman.
2. Tambahkan navigasi mobile (tombol hamburger + menu) karena link desktop tersembunyi di bawah `md`.
3. Bersihkan ID `testimonials` dari daftar scroll-spy `Navbar` atau implementasikan section testimoni.
4. Hapus duplikasi `@variant dark` di `src/index.css`.
5. Perbaiki animasi exit `LoadingScreen` (saat ini komponen langsung unmount saat `loading` menjadi false) dan pastikan tidak ada flash tema saat load.
6. Evaluasi `BrowserRouter` yang tidak terpakai: hapus jika tidak butuh routing, atau tambahkan routes nyata.

## P2 — Kelengkapan fitur & kualitas konten

1. Rapikan konsistensi bahasa konten (UI Indonesia vs isi `about`/experience Inggris) dan perbaiki typo.
2. SEO dasar: meta description, Open Graph, favicon kustom, judul halaman yang bermakna.
3. Aksesibilitas: pastikan dark-mode toggle punya `aria-label`, cek kontras dan fokus keyboard pada custom cursor/form.
4. Pertimbangkan preferensi dark mode sistem sebagai default sebelum tersimpan di `localStorage`.
5. Jika form kontak butuh backend, dokumentasikan dan buat `docs/API_DOCUMENTATION.md` serta `docs/DATABASE.md` saat itu juga.

## P3 — Engineering hygiene

1. Ekspor tipe dari `src/data/data.ts` dan hilangkan duplikasi `interface Project` di `PortfolioSection.tsx`.
2. Tambahkan script `typecheck` terpisah bila perlu dan minimal satu test smoke (mis. render `App`) beserta setup Vitest/Testing Library.
3. Tambahkan CI (install → lint → build → test) bila repository dipindahkan ke platform yang mendukungnya.
4. Tambahkan formatter (Prettier) atau aturan konsistensi bila diinginkan; saat ini tidak ada.
5. Pertimbangkan `loading="lazy"` untuk gambar non-hero dan pembersihan komentar sisa development di komponen/data.

## Kriteria selesai tahap awal

- `npm run lint` dan `npm run build` lolos.
- Tidak ada request aset 404 untuk gambar/CV yang direferensikan.
- Section portofolio terisi atau disembunyikan secara sengaja.
- Form kontak berperilaku jelas dan tidak me-reload halaman tanpa umpan balik.
- Navigasi dapat digunakan di mobile.
