# Roadmap

Urutan prioritas disusun berdasarkan audit 2026-12-29 dan pembaruan setelah branding Azcurt, aset foto/CV/portofolio, serta verifikasi build/lint. Setiap perubahan sebaiknya diverifikasi dengan `npm run lint` dan `npm run build`.

## P0 — Perbaikan yang terlihat pengguna

1. ~~Lengkapi aset yang hilang di `public/`: `images/profile.jpg`, `cv.pdf`~~ → selesai: `images/profile.jpg` dan `file/cv.docx` sudah tersedia. Sisa: tambahkan `public/grain.png` (atau hapus referensinya di `src/index.css`).
2. ~~Isi `personalData.portfolio` dengan proyek nyata beserta gambar proyeknya.~~ → selesai: 2 proyek sudah tampil.
3. ~~Ganti data placeholder: URL sosial.~~ → selesai. Sisa: samakan email kontak (teks `example@gmail.com` vs `mailto:hello@alessandra.dev`) dan perbaiki typo `AI Enginer` → `AI Engineer`.
4. ~~Ganti sisa identitas template: inisial loading `"AL"`, title/favicon di `index.html`.~~ → selesai: loading screen dan navbar memakai logo/teks Azcurt, title `Azcurt — Build, Deploy, Scale`, favicon `/favicon.png`. Sisa: `README.md` masih template Vite dan komentar bernama "Alessandra".

## P1 — Perbaikan bug & konsistensi

1. Pastikan form kontak punya perilaku yang jelas: minimal handler `onSubmit` + `mailto:`/validasi, atau hubungkan ke layanan email/backend. Saat ini submit me-reload halaman.
2. Tambahkan navigasi mobile (tombol hamburger + menu) karena link desktop tersembunyi di bawah `md`.
3. Bersihkan ID `testimonials` dari daftar scroll-spy `Navbar` atau implementasikan section testimoni.
4. Hapus duplikasi `@variant dark` di `src/index.css`.
5. Perbaiki animasi exit `LoadingScreen` (saat ini komponen langsung unmount saat `loading` menjadi false) dan pastikan tidak ada flash tema saat load.
6. Evaluasi `BrowserRouter` yang tidak terpakai: hapus jika tidak butuh routing, atau tambahkan routes nyata.
7. Perbaiki urutan `@import` Google Fonts di `src/index.css` agar warning build hilang (letakkan sebelum aturan lain atau pindahkan ke `index.html`).

## P2 — Kelengkapan fitur & kualitas konten

1. Rapikan konsistensi bahasa konten (UI Indonesia vs isi `about`/experience Inggris) dan perbaiki typo.
2. SEO lanjutan: Open Graph/Twitter tags, `og:image`, sitemap.
3. Aksesibilitas: pastikan dark-mode toggle punya `aria-label`, cek kontras dan fokus keyboard pada custom cursor/form.
4. Pertimbangkan preferensi dark mode sistem sebagai default sebelum tersimpan di `localStorage`.
5. Jika form kontak butuh backend, dokumentasikan dan buat `docs/API_DOCUMENTATION.md` serta `docs/DATABASE.md` saat itu juga.
6. Ganti `README.md` bawaan Vite dengan dokumentasi project yang sesuai.

## P3 — Engineering hygiene

1. Ekspor tipe dari `src/data/data.ts` dan hilangkan duplikasi `interface Project` di `PortfolioSection.tsx`.
2. Tambahkan script `typecheck` terpisah bila perlu dan minimal satu test smoke (mis. render `App`) beserta setup Vitest/Testing Library.
3. Tambahkan CI (install → lint → build → test) bila repository dipindahkan ke platform yang mendukungnya.
4. Tambahkan formatter (Prettier) atau aturan konsistensi bila diinginkan; saat ini tidak ada.
5. Pertimbangkan `loading="lazy"` untuk gambar non-hero dan pembersihan komentar sisa development di komponen/data.

## Kriteria selesai tahap awal

- `npm run lint` dan `npm run build` lolos. *(sudah tercapai; build masih punya warning CSS dan `/grain.png`)*
- Tidak ada request aset 404 untuk gambar/CV yang direferensikan. *(tinggal `/grain.png`)*
- Section portofolio terisi atau disembunyikan secara sengaja. *(sudah terisi 2 proyek)*
- Form kontak berperilaku jelas dan tidak me-reload halaman tanpa umpan balik.
- Navigasi dapat digunakan di mobile.
