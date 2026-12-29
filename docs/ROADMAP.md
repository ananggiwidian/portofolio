# Roadmap

Urutan prioritas disusun berdasarkan audit 2026-12-29 dan pembaruan setelah pengerjaan Prioritas 1 & 2 (perbaikan UX mobile/portofolio/kontak + sinkronisasi konten dengan CV terbaru). Setiap perubahan sebaiknya diverifikasi dengan `npm run lint` dan `npm run build`.

## Sudah selesai (2026-12-29, Prioritas 1 & 2)

- **Portofolio:** kartu tidak lagi bergantung hover — judul, deskripsi, tag, dan link Demo/GitHub selalu tampil; `demo` opsional; 3 proyek (Web Manajemen Toko (POS), E-Learning Website dengan sampul SVG, Online Course Platform) dengan data sesuai CV; grid `md:grid-cols-2 lg:grid-cols-3`; `loading="lazy"`.
- **Navigasi mobile:** tombol hamburger + panel `#mobile-menu` dengan `aria-expanded`/`aria-controls`, menutup saat link diklik, Escape, klik di luar, atau viewport `md`; `aria-current` untuk section aktif.
- **Hero:** CTA menumpuk di mobile (`flex-col sm:flex-row`), `hover:bg-gold/80`, `focus-visible` ring, tombol Unduh CV → `/file/CV_Ananggi_Widian.pdf`; `overflow-hidden` + `overflow-x: clip` menghilangkan scroll horizontal akibat ring `animate-ping`.
- **Kontak:** form terkontrol dengan validasi, honeypot, status `role="status"`, tombol disabled saat mengirim; fallback `mailto:ananggiwidian@gmail.com`; endpoint opsional via `VITE_CONTACT_FORM_ENDPOINT` (`.env.example`); tombol salin email, WhatsApp, lokasi, dan ikon sosial ber-`aria-label`.
- **Konten & CV:** title menjadi `Full Stack Web Developer` (typo `AI Enginer` dan klaim yang belum terbukti dihapus); seluruh konten konsisten Bahasa Indonesia dan mengikuti `CV_Ananggi_Widian.pdf`; skill berbentuk kartu kategori (bukan persentase); statistik 2 tahun belajar & membangun, 12 proyek selesai, 2 pelatihan & sertifikasi; pengalaman, pendidikan (Universitas Terbuka, Human Academy Osaka, Universitas Lampung), pelatihan & sertifikasi, bahasa (JLPT N3), dan kontak asli diperbarui; `public/file/cv.docx` diganti `public/file/CV_Ananggi_Widian.pdf`.
- **Kebersihan kode & dokumen:** tipe diekspor dari `data.ts` (duplikasi `interface Project` dihapus), `testimonials` dihapus dari scroll-spy & data, `index.html` `lang="id"`, README ditulis ulang, `AGENTS.md` + seluruh `docs/` diperbarui.

## P0 — Perbaikan yang terlihat pengguna (sisa)

1. Tambahkan `public/grain.png` (atau hapus referensinya di `src/index.css`) agar tidak ada request 404 dan warning build hilang.

## P1 — Perbaikan bug & aksesibilitas

1. **Kontras `gold` di light mode:** `#C9A84C` di atas `#F5F0E8` hanya ~2:1 (gagal WCAG AA). Buat token emas terpisah yang lebih gelap untuk light mode (mis. `--color-gold-strong`) dan pakai untuk teks/link/label, sementara emas terang tetap untuk dark mode.
2. **Loading screen:** durasi tetap 2 detik menunda LCP; animasi exit `AnimatePresence` tidak sempat tampil; animasi masuk Hero selesai saat konten masih `hidden`. Pertimbangkan durasi lebih singkat/sekali per sesi, render konten setelah loading, dan trigger animasi Hero setelah loading selesai.
3. **Flash tema:** class `.dark` baru dipasang setelah paint; tambahkan inline script kecil di `index.html` (atau `color-scheme`) agar tidak ada kilatan tema terang di loading screen.
4. **CSS warnings:** hapus duplikasi `@variant dark` di `src/index.css`, pindahkan Google Fonts ke `<link rel="preconnect">` + `<link rel="stylesheet">` di `index.html` (atau self-host via `@fontsource`).
5. **Aksesibilitas lanjutan:** hormati `prefers-reduced-motion` (smooth scroll, framer-motion, `animate-ping`, custom cursor); batasi `cursor: none` ke `@media (hover: hover) and (pointer: fine)` dan kembalikan kursor normal di input teks; pertimbangkan `skip-to-content` link.
6. **Evaluasi `BrowserRouter`:** hapus `react-router-dom` + `BrowserRouter` jika tidak butuh routing, atau tambahkan route nyata (mis. halaman detail proyek/404).

## P2 — Kelengkapan fitur & kualitas konten

1. **Optimasi aset:** `portfolio1.PNG` (~963 KB) dan `portfolio2.PNG` (~490 KB) masih berat; konversi ke WebP/AVIF + `srcset`, perkecil favicon (`84 KB`) dan `azcurt-mark.png` (`123 KB`, pertimbangkan SVG), pindahkan gambar ke `src/assets` agar diproses Vite. Tambahkan `width`/`height` untuk mencegah CLS.
2. **SEO lanjutan:** Open Graph/Twitter tags, `og:image` 1200×630, JSON-LD `Person`, `sitemap.xml`, `robots.txt`, canonical.
3. **Tema default sistem:** gunakan `prefers-color-scheme` saat `localStorage.theme` belum ada dan ikuti perubahan sistem.
4. **Analytics ringan** (Plausible/Umami) + event klik "Unduh CV"/"Demo".
5. **Konten lanjutan:** studi kasus singkat per proyek (masalah → solusi → hasil), tombol back-to-top, dan tambahkan proyek AI pertama saat sudah ada karya nyata.
6. **Form kontak tanpa mailto:** daftarkan endpoint Formspree/Getform dan isi `VITE_CONTACT_FORM_ENDPOINT` di environment hosting (kode sudah siap).
7. Testimoni hanya ditambahkan jika ada testimoni nyata.

## P3 — Engineering hygiene

1. Tambahkan script `typecheck` terpisah bila perlu dan minimal satu test smoke (mis. render `App`) beserta setup Vitest/Testing Library.
2. Tambahkan CI (install → lint → build → test) di GitHub Actions.
3. Tambahkan formatter (Prettier) dan/atau `eslint-plugin-jsx-a11y` untuk menangkap isu aksesibilitas otomatis.

## Kriteria selesai tahap awal

- `npm run lint` dan `npm run build` lolos. *(tercapai; build masih punya 2 warning CSS: Google Fonts dan `/grain.png`)*
- Tidak ada request aset 404 untuk gambar/CV yang direferensikan. *(tinggal `/grain.png`)*
- Section portofolio terisi proyek nyata. *(tercapai: 3 proyek)*
- Form kontak berperilaku jelas dan tidak me-reload halaman tanpa umpan balik. *(tercapai: validasi + status + fallback mailto/endpoint)*
- Navigasi dapat digunakan di mobile. *(tercapai: menu hamburger)*
