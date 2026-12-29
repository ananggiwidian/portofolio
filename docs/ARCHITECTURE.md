# Architecture

## Gambaran besar

Aplikasi adalah **SPA frontend-only** tanpa layer backend. Seluruh halaman dirender dari satu komponen `App` yang menyusun section-section secara vertikal berdasarkan data statis.

```
index.html
  └─ src/main.tsx (StrictMode + BrowserRouter)
       └─ App.tsx
            ├─ LoadingScreen (overlay 2 detik)
            └─ div#konten
                 ├─ CustomCursor
                 ├─ Navbar ── useDarkMode (localStorage "theme")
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
| `src/data/data.ts` | Satu-satunya sumber konten (`personalData`) dan definisi tipe internal (`PersonalData`, `Skill`, `Experience`, dll.) | — |
| `src/hooks/useDarkMode.ts` | Hook tema: init dari `localStorage.theme`, toggle class `.dark` di `<html>`, simpan `"dark"`/`"light"` | React |
| `src/components/Navbar.tsx` | Navigasi anchor, scroll-spy berbasis `document.getElementById`, tombol toggle tema, brand logo Azcurt (`/images/azcurt-mark.png` + teks `AZCURT`) | `useDarkMode`, section IDs |
| `src/components/HeroSection.tsx` | Nama, title, tagline, CTA `#portfolio`, tombol unduh `/file/cv.docx`, foto profil `/images/profile.jpg` | `personalData` |
| `src/components/AboutSection.tsx` | About, 3 statistik, soft skills dengan animasi in-view | `react-intersection-observer`, `framer-motion`, `personalData` |
| `src/components/SkillsSection.tsx` | Progress bar skills beranimasi | idem |
| `src/components/ExperienceSection.tsx` | Timeline pengalaman kerja | idem |
| `src/components/EducationSection.tsx` | Kartu pendidikan | idem |
| `src/components/PortfolioSection.tsx` | Grid kartu proyek + `PortfolioCard` lokal | idem |
| `src/components/ContactSection.tsx` | Form kontak (UI saja) + link sosial + email | idem |
| `src/components/Footer.tsx` | Nama + tagline + tahun berjalan | `personalData` |
| `src/components/CustomCursor.tsx` | Membuat elemen `.custom-cursor` & `.custom-cursor-ring` via DOM API, mengikuti `mousemove` | `index.css` styles |
| `src/components/LoadingScreen.tsx` | Overlay loading 2 detik dengan logo mark Azcurt (`/images/azcurt-mark.png`) + teks `AZCURT` | `framer-motion` |
| `src/components/Divider.tsx` | Garis pemisah `<hr>` | — |
| `src/index.css` | `@import "tailwindcss"`, token tema `@theme`, base style, style custom cursor, aturan dark variant | Google Fonts (eksternal) |

## Data flow

- **Konten:** `data.ts` → props/import langsung di komponen → render. Mengubah teks/proyek/skill cukup di `data.ts` (kecuali label section dan teks UI yang masih hardcoded di komponen).
- **Tema:** `Navbar` memanggil `useDarkMode` → state lokal hook → `useEffect` menambah/menghapus `.dark` pada `<html>` + menulis `localStorage`. Tailwind memakai `@variant dark (&:where(.dark, .dark *))` sehingga class `dark:*` aktif.
- **Navigasi:** anchor href → scroll native (`scroll-behavior: smooth`). Scroll-spy `Navbar` mendengarkan event `scroll` dan mengecek posisi section berdasarkan array ID.
- **Animasi scroll:** komponen section memakai `useInView({ triggerOnce: true, threshold })` dan meneruskan `inView` ke `animate` framer-motion.

## Styling

- **Tailwind v4 CSS-first**: tidak ada `tailwind.config.*`. Token didefinisikan di `@theme` dalam `src/index.css`:
  - Warna: `charcoal` `#0D0D0D`, `offwhite` `#F5F0E8`, `gold` `#C9A84C`
  - Font: `font-display` (Playfair Display), `font-body` (DM Sans), dimuat dari Google Fonts via `@import url(...)`
  - Animasi: `fade-in`, `slide-up` + keyframes
- **Dark mode** berbasis class `.dark`, bukan preferensi sistem. Default light.
- **Custom cursor**: `html { cursor: none }` di desktop; cursor kustom dibuat lewat DOM di `CustomCursor.tsx` dan disembunyikan pada layar ≤768px.
- **Responsif**: layout memakai utility `md:`/`lg:`; navbar memakai spacing lebih rapat di `md` dan lebih lega di `lg` (`text-xs lg:text-sm`, `md:space-x-4 lg:space-x-8`). Menu navigasi masih disembunyikan di bawah `md` tanpa pengganti (tidak ada menu mobile).
- **Branding & aset**: logo Azcurt memakai mark `/images/azcurt-mark.png` di navbar/loading screen, logo lengkap `/images/azcurt-logo.jpg`, dan favicon `/favicon.png`; foto profil `/images/profile.jpg`; CV `/file/cv.docx`; gambar portofolio `/images/portfolio1.PNG` dan `/images/portfolio2.PNG`. Semua aset ada di `public/` dan direferensikan dengan path absolut dari root.

## Batasan arsitektural saat ini

- Tidak ada pemisahan tipe: `Project` di `PortfolioSection.tsx` diduplikasi dari `interface Portfolio` di `data.ts`; beberapa tipe `data.ts` tidak diekspor.
- Tidak ada layer service/API; form kontak belum memiliki handler.
- `/grain.png` yang direferensikan `src/index.css` masih belum tersedia di `public/`.
- Bahasa kode/komentar bercampur Indonesia–Inggris; konten UI utama berbahasa Indonesia.
