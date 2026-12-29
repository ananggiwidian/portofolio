# Architecture

## Gambaran besar

Aplikasi adalah **SPA frontend-only** tanpa layer backend. Seluruh halaman dirender dari satu komponen `App` yang menyusun section-section secara vertikal berdasarkan data statis.

```
index.html (lang="id")
  └─ src/main.tsx (StrictMode + BrowserRouter)
       └─ App.tsx
            ├─ LoadingScreen (overlay 2 detik)
            └─ div#konten
                 ├─ CustomCursor
                 ├─ Navbar ── useDarkMode (localStorage "theme")
                 │    ├─ nav desktop + scroll-spy
                 │    └─ #mobile-menu (hamburger, md:hidden)
                 ├─ main
                 │    ├─ HeroSection          #hero
                 │    ├─ Divider
                 │    ├─ AboutSection         #about
                 │    ├─ Divider
                 │    ├─ SkillsSection        #skills
                 │    ├─ Divider
                 │    ├─ ExperienceSection    #experience
                 │    ├─ Divider
                 │    ├─ EducationSection     #education
                 │    ├─ Divider
                 │    ├─ PortfolioSection     #portfolio
                 │    ├─ Divider
                 │    └─ ContactSection       #contact
                 └─ Footer
```

## Alur eksekusi

1. `index.html` memuat `/src/main.tsx` dan menyediakan `<div id="root">`.
2. `main.tsx` mengimpor `src/index.css` (Tailwind v4 + tema), membungkus `App` dengan `StrictMode` dan `BrowserRouter`.
3. `App.tsx` menyimpan state `loading = true`:
   - `LoadingScreen` tampil 2 detik lalu memanggil `onComplete()` yang mengubah `loading` menjadi `false`.
   - Selama `loading` bernilai true, seluruh konten diberi class `hidden`; setelah false menjadi `block`.
4. Tidak ada routing aktif: `BrowserRouter` ada di tree tetapi tidak ada `<Routes>`/`<Route>`. Navigasi sepenuhnya memakai anchor `#id` dengan `scroll-behavior: smooth`.
5. Semua konten dibaca langsung dari `import { personalData } from '../data/data'`; tidak ada state global, context, maupun data fetching.

## Hubungan antar-modul

| Modul | Peran | Bergantung pada |
|---|---|---|
| `src/data/data.ts` | Satu-satunya sumber konten (`personalData`) dan definisi tipe yang diekspor (`Stat`, `Language`, `SkillGroup`, `SkillGroupId`, `Experience`, `Education`, `Certification`, `Portfolio`, `Social`, `Contact`, `PersonalData`) | — |
| `src/hooks/useDarkMode.ts` | Hook tema: init dari `localStorage.theme`, toggle class `.dark` di `<html>`, simpan `"dark"`/`"light"` | React |
| `src/components/Navbar.tsx` | Navigasi anchor desktop + menu mobile, scroll-spy berbasis `document.getElementById`, tombol toggle tema (ikon + aria), brand logo Azcurt | `framer-motion`, `react-icons`, `useDarkMode` |
| `src/components/HeroSection.tsx` | Nama, title, tagline, CTA `#portfolio`, tombol unduh `/file/CV_Ananggi_Widian.pdf`, foto profil `/images/profile.jpg` | `framer-motion`, `personalData` |
| `src/components/AboutSection.tsx` | About, 3 statistik (ikon dari `statIcons`), soft skills, bahasa | `react-intersection-observer`, `framer-motion`, `react-icons`, `personalData` |
| `src/components/SkillsSection.tsx` | Kartu grup keahlian + chip teknologi + badge opsional (ikon dari `skillIcons`) | idem |
| `src/components/ExperienceSection.tsx` | Timeline pengalaman | idem |
| `src/components/EducationSection.tsx` | Kartu pendidikan + catatan (`note`) + blok Pelatihan & Sertifikasi | idem |
| `src/components/PortfolioSection.tsx` | Grid kartu proyek (`PortfolioCard` lokal); info selalu tampil, tombol Demo kondisional (`project.demo`), GitHub selalu ada | idem |
| `src/components/ContactSection.tsx` | Form kontak terkontrol + honeypot + status (endpoint env opsional / fallback `mailto:`), info kontak (email + salin, WhatsApp, lokasi), sosial | `react`, `react-intersection-observer`, `framer-motion`, `react-icons`, `personalData` |
| `src/components/Footer.tsx` | Nama + tagline + tahun berjalan | `personalData` |
| `src/components/CustomCursor.tsx` | Membuat elemen `.custom-cursor` & `.custom-cursor-ring` via DOM API, mengikuti `mousemove` | `index.css` styles |
| `src/components/LoadingScreen.tsx` | Overlay loading 2 detik dengan logo mark Azcurt (`/images/azcurt-mark.png`) + teks `AZCURT` | `framer-motion` |
| `src/components/Divider.tsx` | Garis pemisah `<hr>` | — |
| `src/index.css` | `@import "tailwindcss"`, token tema `@theme`, base style (`overflow-x: clip` di html/body), style custom cursor, aturan dark variant | Google Fonts (eksternal) |

## Data flow

- **Konten:** `data.ts` → props/import langsung di komponen → render. Mengubah teks/proyek/skill cukup di `data.ts` (kecuali label section dan teks UI yang masih hardcoded di komponen).
- **Tema:** `Navbar` memanggil `useDarkMode` → state lokal hook → `useEffect` menambah/menghapus `.dark` pada `<html>` + menulis `localStorage`. Tailwind memakai `@variant dark (&:where(.dark, .dark *))` sehingga class `dark:*` aktif.
- **Navigasi:** anchor href → scroll native (`scroll-behavior: smooth`). Scroll-spy `Navbar` mendengarkan event `scroll` (passive) dan mengecek posisi section berdasarkan array `navLinks`. Menu mobile dikelola state lokal `menuOpen` di `Navbar`; listener `keydown` (Escape), `pointerdown` (klik di luar), dan `matchMedia` (`md`) aktif hanya saat menu terbuka.
- **Animasi scroll:** komponen section memakai `useInView({ triggerOnce: true, threshold })` dan meneruskan `inView` ke `animate` framer-motion.
- **Form kontak:** state lokal `form`, `status`, `copied` di `ContactSection`. Konstanta modul `CONTACT_ENDPOINT` diambil dari `import.meta.env.VITE_CONTACT_FORM_ENDPOINT`; jika kosong → `mailto:`; jika ada → `fetch` `POST` JSON `{ name, email, message, _gotcha }`.

## Styling

- **Tailwind v4 CSS-first**: tidak ada `tailwind.config.*`. Token didefinisikan di `@theme` dalam `src/index.css`:
  - Warna: `charcoal` `#0D0D0D`, `offwhite` `#F5F0E8`, `gold` `#C9A84C`
  - Font: `font-display` (Playfair Display), `font-body` (DM Sans), dimuat dari Google Fonts via `@import url(...)`
  - Animasi: `fade-in`, `slide-up` + keyframes
- **Dark mode** berbasis class `.dark`, bukan preferensi sistem. Default light.
- **Custom cursor**: `html { cursor: none }` di desktop; cursor kustom dibuat lewat DOM di `CustomCursor.tsx` dan disembunyikan pada layar ≤768px.
- **Responsif**: layout memakai utility `md:`/`lg:`; navbar memakai spacing lebih rapat di `md` dan lebih lega di `lg` (`text-xs lg:text-sm`, `md:space-x-4 lg:space-x-8`). Di bawah `md`, link desktop disembunyikan dan diganti tombol hamburger + panel `#mobile-menu`. CTA Hero menumpuk vertikal di mobile. `html`/`body` memakai `overflow-x: clip` dan Hero memakai `overflow-hidden` untuk mencegah scroll horizontal dari ring `animate-ping`.
- **Fokus keyboard**: elemen interaktif utama (link navbar, tombol tema/hamburger, CTA Hero, tombol/kartu portofolio, link & tombol kontak) memakai `focus-visible:outline-*` dengan warna `gold`.
- **Branding & aset**: logo Azcurt memakai mark `/images/azcurt-mark.png` di navbar/loading screen, logo lengkap `/images/azcurt-logo.jpg`, dan favicon `/favicon.png`; foto profil `/images/profile.jpg`; CV `/file/CV_Ananggi_Widian.pdf`; gambar portofolio `/images/portfolio1.PNG`, `/images/portfolio2.PNG`, dan sampul SVG `/images/elearning-cover.svg`. Semua aset ada di `public/` dan direferensikan dengan path absolut dari root.

## Batasan arsitektural saat ini

- Tipe sudah terpusat dan diekspor dari `data.ts`; `PortfolioSection.tsx` mengimpor `Portfolio` (tidak ada duplikasi interface).
- Tidak ada layer service/API bawaan; form kontak hanya memanggil endpoint eksternal opsional via env atau fallback `mailto:`.
- `/grain.png` yang direferensikan `src/index.css` masih belum tersedia di `public/`.
- `BrowserRouter` + dependency `react-router-dom` belum dipakai untuk routing nyata.
- Belum ada penanganan `prefers-reduced-motion`, dan `/grain.png`/Google Fonts masih memunculkan warning build.
