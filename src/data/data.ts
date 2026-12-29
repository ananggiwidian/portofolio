// src/data/data.ts

export interface Stat {
  id: 'years' | 'projects' | 'certifications';
  value: string;
  label: string;
}

export interface Language {
  name: string;
  level: string;
}

export type SkillGroupId = 'frontend' | 'backend' | 'database' | 'devops' | 'ai' | 'other';

export interface SkillGroup {
  id: SkillGroupId;
  title: string;
  badge?: string;
  items: string[];
}

export interface Experience {
  position: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  note?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  period?: string;
}

export interface Portfolio {
  title: string;
  description: string;
  image: string;
  tags: string[];
  demo?: string;
  github: string;
}

export interface Social {
  linkedin: string;
  github: string;
  instagram: string;
}

export interface Contact {
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
}

export interface PersonalData {
  name: string;
  title: string;
  heroTagline: string;
  profileImage: string;
  about: string;
  stats: Stat[];
  softSkills: string[];
  languages: Language[];
  skills: SkillGroup[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  portfolio: Portfolio[];
  social: Social;
  contact: Contact;
  footerTagline: string;
}

export const personalData: PersonalData = {
  name: "Ananggi Widian",
  title: "Full Stack Web Developer",
  heroTagline: "Membangun aplikasi web yang responsif dan rapi, dari front-end hingga database.",
  profileImage: "/images/profile.jpg",
  about:
    "Saya Full Stack Web Developer lulusan bootcamp Harisenin.com dan mahasiswa tingkat akhir S1 Sistem Informasi (IPK 3,35). Saya terbiasa membangun aplikasi web dengan React.js, Tailwind CSS, dan Supabase — mulai dari aplikasi manajemen toko (POS) hingga website e-learning. Latar belakang studi Matematika melatih saya berpikir analitis dalam memecahkan masalah, dan saat ini saya terus mendalami AI serta Machine Learning.",
  stats: [
    { id: 'years', value: '2', label: 'Tahun Belajar & Membangun' },
    { id: 'projects', value: '12', label: 'Proyek Selesai' },
    { id: 'certifications', value: '2', label: 'Pelatihan & Sertifikasi' },
  ],
  softSkills: ["Kolaborasi", "Riset", "Komunikasi", "Detail-Orientasi"],
  languages: [
    { name: "Indonesia", level: "Bahasa ibu" },
    { name: "Inggris", level: "Aktif" },
    { name: "Jepang", level: "JLPT N3" },
  ],
  skills: [
    {
      id: 'frontend',
      title: 'Front-end',
      items: ['HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'JavaScript (ES6+)', 'React.js', 'TypeScript'],
    },
    {
      id: 'backend',
      title: 'Back-end',
      items: ['Node.js', 'Express.js', 'Python', 'Flask', 'Django'],
    },
    {
      id: 'database',
      title: 'Database & BaaS',
      items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Supabase'],
    },
    {
      id: 'devops',
      title: 'DevOps & Tools',
      items: ['Git', 'GitHub', 'Docker', 'RESTful API', 'Postman'],
    },
    {
      id: 'ai',
      title: 'AI & Machine Learning',
      badge: 'Sedang dipelajari',
      items: ['Python', 'TensorFlow', 'PyTorch', 'scikit-learn', 'Dasar-dasar NLP'],
    },
    {
      id: 'other',
      title: 'Lainnya',
      items: ['Responsive Design', 'Prinsip UI/UX', 'Agile/Scrum'],
    },
  ],
  experience: [
    {
      position: "Full Stack Web Developer Bootcamp",
      company: "Harisenin.com",
      period: "2025",
      description:
        "Lulus Januari 2025 setelah menyelesaikan program bootcamp full stack web development. Membangun proyek nyata dari front-end hingga back-end dan berkolaborasi dengan sesama peserta.",
    },
    {
      position: "Self-Taught Web & AI Developer",
      company: "Independent Learning",
      period: "2024 – Sekarang",
      description:
        "Terus mengembangkan kemampuan lewat kursus online dan proyek pribadi, termasuk menyelesaikan The Complete Web Development Bootcamp di Udemy. Saat ini mendalami AI dan Machine Learning.",
    },
  ],
  education: [
    {
      degree: "S1 Sistem Informasi",
      institution: "Universitas Terbuka",
      year: "2022 – 2027 (perkiraan)",
      note: "IPK 3,35 (sementara) · Seluruh mata kuliah selesai, menunggu wisuda",
    },
    {
      degree: "Japanese Language & Culture",
      institution: "Human Academy Osaka, Japan",
      year: "2022 – 2024",
    },
    {
      degree: "Pendidikan Matematika",
      institution: "Universitas Lampung",
      year: "Mulai 2018",
      note: "Studi tidak dilanjutkan",
    },
  ],
  certifications: [
    {
      title: "Full Stack Web Developer Bootcamp",
      issuer: "Harisenin.com",
      period: "Lulus Januari 2025",
    },
    {
      title: "The Complete Web Development Bootcamp",
      issuer: "Udemy",
    },
  ],
  // 3 proyek unggulan yang ditampilkan di section Portofolio.
  // Total 12 proyek sudah dikerjakan; tidak semua ditampilkan di sini.
  portfolio: [
    {
      title: "Web Manajemen Toko (POS)",
      description:
        "Aplikasi web pengelolaan toko dan transaksi dengan login multi-user dua peran (kasir & admin), berbagai metode pembayaran, pemantauan stok, dan laporan penjualan mingguan. Terintegrasi dengan database Supabase.",
      image: "/images/portfolio1.PNG",
      tags: ["React.js", "Tailwind CSS", "Supabase"],
      demo: "https://web-manajemen-toko.vercel.app/",
      github: "https://github.com/ananggiwidian/web-manajemen-toko",
    },
    {
      title: "E-Learning Website",
      description:
        "Website pendukung kegiatan pembelajaran online dengan halaman landing, autentikasi, katalog produk, checkout, dan notifikasi. Antarmuka responsif di berbagai ukuran layar.",
      image: "/images/elearning-cover.svg",
      tags: ["React.js", "Vite", "Tailwind CSS"],
      github: "https://github.com/ananggiwidian/E-Learning-website",
    },
    {
      title: "Online Course Platform",
      description:
        "Platform kursus online dengan katalog kursus, keranjang belanja, dan alur checkout yang terhubung ke REST API Express. State produk dan keranjang dikelola dengan Redux Toolkit.",
      image: "/images/portfolio2.PNG",
      tags: ["React.js", "Redux Toolkit", "Express.js"],
      demo: "https://online-couse2.vercel.app/",
      github: "https://github.com/ananggiwidian/OnlineCouse2",
    },
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/ananggi-widian/",
    github: "https://github.com/ananggiwidian",
    instagram: "https://instagram.com/ananggiwidian",
  },
  contact: {
    email: "ananggiwidian@gmail.com",
    phone: "+62 857-8330-8131",
    whatsapp: "https://wa.me/6285783308131",
    location: "Lampung, Indonesia",
  },
  footerTagline: "Membangun web yang rapi dari front-end hingga database.",
};
