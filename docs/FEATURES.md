# Features

Status berdasarkan pembacaan kode dan verifikasi build/lint per 2026-12-29. `npm run build` dan `npm run lint` lolos (build memiliki 2 warning: urutan `@import` Google Fonts dan `/grain.png` yang belum ada).

## Ringkasan status

| Fitur | Status | Keterangan |
|---|---|---|
| Loading screen | Berjalan (ada catatan bug) | Overlay 2 detik menampilkan logo mark Azcurt + teks `AZCURT`. Animasi exit `AnimatePresence` kemungkinan tidak sempat tampil karena komponen langsung di-unmount saat `loading` false. |
| Navbar desktop + scroll-spy | Sebagian | Brand logo Azcurt (`/images/azcurt-mark.png` + teks `AZCURT`), link anchor, dan highlight section aktif berfungsi di desktop (`md+`). Array scroll-spy menyertakan `testimonials` yang section-nya tidak ada. |
| Navigasi mobile | Belum ada | `navLinks` dibungkus `hidden md:flex`; tidak ada hamburger/menu alternatif. |
| Dark mode toggle | Berjalan | Class `.dark` di `<html>`, persist ke `localStorage` (`theme`), default light. Tidak mengikuti preferensi sistem. |
| Custom cursor | Berjalan | Dot + ring mengikuti mouse; dinonaktifkan di layar ≤768px. |
| Hero section | Berjalan | Konten dari `personalData` (nama tetap Ananggi Widian); tombol "Lihat Portofolio" ke `#portfolio`; tombol "Unduh CV" mengarah ke `/file/cv.docx` yang sudah tersedia; foto profil `/images/profile.jpg` sudah tersedia dan tampil dalam frame lingkaran. |
| About section | Berjalan | Statistik (tahun, proyek, klien) dan soft skills dari data; animasi in-view. |
| Skills section | Berjalan | Progress bar skill dari data; animasi in-view. |
| Experience section | Berjalan | Timeline pengalaman dari data. |
| Education section | Berjalan | Kartu pendidikan dari data. |
| Portfolio section | Berjalan | Grid dan kartu proyek sudah tampil dengan 2 entri: "Web Management Toko" dan "Online Course Platform", lengkap dengan gambar (`/images/portfolio1.PNG`, `/images/portfolio2.PNG`), tags, link demo, dan GitHub. |
| Form kontak | Belum fungsional | Hanya UI: tanpa `onSubmit`, tanpa `name`/state, tanpa endpoint. Submit memicu perilaku default browser (reload halaman). |
| Sosial media | Berfungsi sebagai link | Ikon LinkedIn/GitHub/Instagram; URL sudah mengarah ke akun nyata (`linkedin.com/in/ananggi-widian`, `github.com/ananggiwidian`, `instagram.com/ananggiwidian`). |
| Email kontak | Placeholder/inkonsisten | Teks menampilkan `example@gmail.com`, tetapi `href` menuju `mailto:hello@alessandra.dev`. |
| Footer | Berjalan | Nama, tagline, tahun otomatis. |
| Divider antar-section | Berjalan | `<hr>` dekoratif. |
| Background grain | Belum ada aset | CSS merujuk `/grain.png` dari `public/`, file belum ada. |
| SEO / metadata | Dasar | `index.html`: title `Azcurt — Build, Deploy, Scale`, meta description, favicon `/favicon.png`. Open Graph/Twitter tags belum ada. |

## Detail per fitur

### Loading screen
`src/App.tsx` + `src/components/LoadingScreen.tsx`. Durasi tetap 2 detik (`setTimeout`). Menampilkan logo mark Azcurt (`/images/azcurt-mark.png`, tinggi `h-20 md:h-28`) di atas teks `AZCURT`. Selama loading konten disembunyikan dengan class `hidden`.

### Navbar
Brand di kiri berupa logo mark Azcurt (`h-8 lg:h-10`) + teks `AZCURT`. Item: Beranda (`#hero`), Tentang (`#about`), Keahlian (`#skills`), Pengalaman (`#experience`), Pendidikan (`#education`), Portofolio (`#portfolio`), Kontak (`#contact`). Scroll-spy mengecek daftar ID yang juga memuat `testimonials` (tidak dirender). Tombol tema memakai emoji matahari/bulan.

### Konten
Semua konten utama berasal dari `personalData` (`src/data/data.ts`): identitas, tagline, `about`, statistik, soft skills, 4 skill dengan level, 2 pengalaman, 3 pendidikan, 2 proyek portofolio, sosial, `footerTagline`.

### Kontak
Form fields: Nama, Email, Pesan + tombol Kirim. Tidak ada validasi custom, status sukses/gagal, maupun integrasi email/backend. Kontak langsung tersedia via tautan `mailto:` dan ikon sosial.

## Fitur yang belum ada (tidak ditemukan di kode)

- Backend/API/database.
- Pengiriman pesan kontak.
- Routing multi-halaman/404.
- Test otomatis dan CI.
- Internasionalisasi (teks UI Indonesia, sebagian konten Inggris).
- Analytics, sitemap, Open Graph metadata.
- Menu mobile.
- Section testimoni (pernah ada di data, sekarang dikomentari).
