# Features

Status berdasarkan pembacaan kode per 2026-12-29. Belum ada verifikasi runtime (build/dev belum dijalankan).

## Ringkasan status

| Fitur | Status | Keterangan |
|---|---|---|
| Loading screen | Berjalan (ada catatan bug) | Overlay `AL` selama 2 detik sebelum konten ditampilkan. Animasi exit `AnimatePresence` kemungkinan tidak sempat tampil karena komponen langsung di-unmount saat `loading` false. |
| Navbar desktop + scroll-spy | Sebagian | Link anchor dan highlight section aktif berfungsi di desktop (`md+`). Array scroll-spy menyertakan `testimonials` yang section-nya tidak ada. |
| Navigasi mobile | Belum ada | `navLinks` dibungkus `hidden md:flex`; tidak ada hamburger/menu alternatif. |
| Dark mode toggle | Berjalan | Class `.dark` di `<html>`, persist ke `localStorage` (`theme`), default light. Tidak mengikuti preferensi sistem. |
| Custom cursor | Berjalan | Dot + ring mengikuti mouse; dinonaktifkan di layar ≤768px. |
| Hero section | Sebagian | Konten dari `personalData`; tombol "Lihat Portofolio" ke `#portfolio`; tombol "Unduh CV" mengarah ke `/cv.pdf` yang **belum ada**. Foto profil `/images/profile.jpg` **belum ada**. |
| About section | Berjalan | Statistik (tahun, proyek, klien) dan soft skills dari data; animasi in-view. |
| Skills section | Berjalan | Progress bar skill dari data; animasi in-view. |
| Experience section | Berjalan | Timeline pengalaman dari data. |
| Education section | Berjalan | Kartu pendidikan dari data. |
| Portfolio section | Belum lengkap | Komponen grid dan kartu sudah ada, tetapi `personalData.portfolio` kosong (semua item dikomentari) sehingga section tampil kosong. |
| Form kontak | Belum fungsional | Hanya UI: tanpa `onSubmit`, tanpa `name`/state, tanpa endpoint. Submit memicu perilaku default browser (reload halaman). |
| Sosial media | Berfungsi sebagai link | Ikon LinkedIn/GitHub/Instagram; URL di `data.ts` masih placeholder (`https://linkedin.com/in/`, `https://github.com/`, `https://instagram.com/`). |
| Email kontak | Placeholder/inkonsisten | Teks menampilkan `example@gmail.com`, tetapi `href` menuju `mailto:hello@alessandra.dev`. |
| Footer | Berjalan | Nama, tagline, tahun otomatis. |
| Divider antar-section | Berjalan | `<hr>` dekoratif. |
| Background grain | Belum ada aset | CSS merujuk `/grain.png` dari `public/`, file belum ada. |
| SEO / metadata | Minim | `index.html`: title `portofolio`, favicon `/vite.svg` bawaan Vite, tanpa meta description/OG tags. |

## Detail per fitur

### Loading screen
`src/App.tsx` + `src/components/LoadingScreen.tsx`. Durasi tetap 2 detik (`setTimeout`), inisial hardcoded `"AL"` (tidak sesuai inisial nama di data, kemungkinan sisa template). Selama loading konten disembunyikan dengan class `hidden`.

### Navbar
Item: Beranda (`#hero`), Tentang (`#about`), Keahlian (`#skills`), Pengalaman (`#experience`), Pendidikan (`#education`), Portofolio (`#portfolio`), Kontak (`#contact`). Scroll-spy mengecek daftar ID yang juga memuat `testimonials` (tidak dirender). Tombol tema memakai emoji matahari/bulan.

### Konten
Semua konten utama berasal dari `personalData` (`src/data/data.ts`): identitas, tagline, `about`, statistik, soft skills, 4 skill dengan level, 2 pengalaman, 3 pendidikan, portofolio (kosong), sosial, `footerTagline`.

### Kontak
Form fields: Nama, Email, Pesan + tombol Kirim. Tidak ada validasi custom, status sukses/gagal, maupun integrasi email/backend. Kontak langsung tersedia via tautan `mailto:` dan ikon sosial.

## Fitur yang belum ada (tidak ditemukan di kode)

- Backend/API/database.
- Pengiriman pesan kontak.
- Routing multi-halaman/404.
- Test otomatis dan CI.
- Internasionalisasi (teks UI Indonesia, sebagian konten Inggris).
- Analytics, sitemap, SEO metadata.
- Menu mobile.
- Section testimoni (pernah ada di data, sekarang dikomentari) dan section portfolio berisi proyek.
