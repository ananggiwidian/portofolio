# Features

Status berdasarkan pembacaan kode dan verifikasi per 2026-12-29 setelah pengerjaan Prioritas 1 & 2. `npm run lint` dan `npm run build` lolos (build memiliki 2 warning: urutan `@import` Google Fonts dan `/grain.png` yang belum ada).

## Ringkasan status

| Fitur | Status | Keterangan |
|---|---|---|
| Loading screen | Berjalan (ada catatan bug) | Overlay 2 detik menampilkan logo mark Azcurt + teks `AZCURT`. Animasi exit `AnimatePresence` belum sempat tampil karena komponen langsung di-unmount saat `loading` false; animasi masuk Hero juga selesai saat konten masih `hidden`. |
| Navbar desktop + scroll-spy | Berjalan | Brand logo Azcurt (`/images/azcurt-mark.png` + teks `AZCURT`), link anchor, highlight section aktif (`aria-current="page"`). Scroll-spy memakai satu array `navLinks` berisi 7 section yang benar-benar dirender (tidak ada lagi `testimonials`). Listener scroll `passive`. |
| Navigasi mobile | Berjalan | Tombol hamburger (`aria-expanded`, `aria-controls="mobile-menu"`) di bawah `md`, panel menu solid berisi 7 link, menutup otomatis saat link diklik, `Escape`, klik di luar nav, atau viewport mencapai `md`. |
| Dark mode toggle | Berjalan | Class `.dark` di `<html>`, persist ke `localStorage` (`theme`), default light. Tombol memakai ikon `FiMoon`/`FiSun` dengan `aria-label` + `aria-pressed`. |
| Custom cursor | Berjalan (ada catatan aksesibilitas) | Dot + ring mengikuti mouse; dinonaktifkan di layar ≤768px. `prefers-reduced-motion` belum dihormati. |
| Hero section | Berjalan | Konten dari `personalData` (`Full Stack Web Developer`), CTA "Lihat Portofolio" + "Unduh CV" (`/file/CV_Ananggi_Widian.pdf`, `download`), tombol menumpuk vertikal di mobile (`flex-col sm:flex-row`), foto profil bulat. `overflow-hidden` mencegah ring `animate-ping` memicu scroll horizontal. |
| About section | Berjalan | Ringkasan profil, 3 statistik dari `personalData.stats` (`2` tahun belajar & membangun, `12` proyek selesai, `2` pelatihan & sertifikasi), Soft Skills, dan Bahasa (Indonesia, Inggris, Jepang JLPT N3). |
| Skills section | Berjalan | 6 kartu kategori dari `personalData.skills`: Front-end, Back-end, Database & BaaS, DevOps & Tools, AI & Machine Learning (badge "Sedang dipelajari"), Lainnya. Tiap kartu berisi chip teknologi (bukan progress bar persentase). |
| Experience section | Berjalan | Timeline 2 entri: Full Stack Web Developer Bootcamp (Harisenin.com, 2025) dan Self-Taught Web & AI Developer (Independent Learning, 2024 – Sekarang). |
| Education section | Berjalan | Kartu pendidikan (S1 Sistem Informasi, Universitas Terbuka; Japanese Language & Culture, Human Academy Osaka, Japan; Pendidikan Matematika, Universitas Lampung) dengan `note` (IPK, status studi) + blok "Pelatihan & Sertifikasi" (Harisenin.com, Udemy). |
| Portfolio section | Berjalan | 3 kartu proyek: Web Manajemen Toko (POS), E-Learning Website (sampul SVG, tanpa Demo), Online Course Platform. Judul, deskripsi, tag teknologi, dan link Demo/GitHub **selalu terlihat** di bawah gambar (tidak bergantung hover); hover hanya zoom gambar + border. `loading="lazy"`, `decoding="async"`. |
| Form kontak | Berfungsi | Field terkontrol Nama/Email/Pesan dengan `required`, `minLength`, `name`, `autoComplete`; honeypot `_gotcha`; tombol disabled saat mengirim; pesan status `role="status"`. Tanpa env → fallback `mailto:ananggiwidian@gmail.com` dengan draf terisi. Dengan `VITE_CONTACT_FORM_ENDPOINT` → `POST` JSON + status sukses/gagal. |
| Informasi kontak | Berfungsi | Email asli `ananggiwidian@gmail.com` (mailto + tombol salin), WhatsApp `+62 857-8330-8131` (`https://wa.me/6285783308131`), lokasi `Lampung, Indonesia`, ikon sosial dengan `aria-label`. |
| Sosial media | Berfungsi sebagai link | Ikon LinkedIn/GitHub/Instagram dengan URL akun nyata + `aria-label`, `target="_blank"`, `rel="noopener noreferrer"`. |
| Footer | Berjalan | Nama, tagline (`Membangun web yang rapi dari front-end hingga database.`), tahun otomatis. |
| Divider antar-section | Berjalan | `<hr>` dekoratif. |
| Background grain | Belum ada aset | CSS masih merujuk `/grain.png` dari `public/`, file belum ada (warning build). |
| SEO / metadata | Dasar | `index.html`: `lang="id"`, title `Azcurt — Build, Deploy, Scale`, meta description (Full Stack Web Developer), favicon `/favicon.png`. Open Graph/Twitter tags belum ada. |

## Detail per fitur

### Loading screen
`src/App.tsx` + `src/components/LoadingScreen.tsx`. Durasi tetap 2 detik (`setTimeout`). Menampilkan logo mark Azcurt (`/images/azcurt-mark.png`, tinggi `h-20 md:h-28`) di atas teks `AZCURT`. Selama loading konten disembunyikan dengan class `hidden`.

### Navbar
`src/components/Navbar.tsx`. Brand di kiri berupa logo mark Azcurt (`h-8 lg:h-10`) + teks `AZCURT`. Item: Beranda (`#hero`), Tentang (`#about`), Keahlian (`#skills`), Pengalaman (`#experience`), Pendidikan (`#education`), Portofolio (`#portfolio`), Kontak (`#contact`). Di kanan ada toggle tema dan (di mobile) tombol hamburger; panel `#mobile-menu` berisi daftar link yang sama.

### Konten
Semua konten utama berasal dari `personalData` (`src/data/data.ts`): identitas, tagline, `about`, `stats` (3 item; proyek = 12 proyek selesai), `softSkills` (4), `languages` (3), `skills` (6 grup), `experience` (2), `education` (3), `certifications` (2), `portfolio` (3 proyek unggulan yang ditampilkan dari total 12), `social` (3), `contact` (email, telepon, WhatsApp, lokasi), `footerTagline`. Konten mengikuti `CV_Ananggi_Widian.pdf` terbaru; tidak ada proyek AI karena masih dalam tahap belajar.

### Kontak
Form: Nama, Email, Pesan + tombol Kirim. Validasi native (`required`, `type="email"`, `minLength={10}` untuk pesan) + pengecekan trim di handler. Submit tanpa endpoint membuka `mailto:` (draf subjek + isi) dan menampilkan pesan info; dengan endpoint mengirim `POST` JSON dan menampilkan status mengirim/sukses/gagal. Kolom kanan menampilkan sosial media, email + tombol salin, WhatsApp, dan lokasi.

## Fitur yang belum ada (tidak ditemukan di kode)

- Backend/API/database bawaan.
- Routing multi-halaman/404.
- Test otomatis dan CI.
- Internasionalisasi (konten sudah konsisten Bahasa Indonesia).
- Analytics, sitemap, robots.txt, Open Graph/Twitter metadata, JSON-LD.
- Section testimoni (data sudah dihapus).
- Proyek AI (menunggu proyek nyata; AI/ML masih dipelajari).
