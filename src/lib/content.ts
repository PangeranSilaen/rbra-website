// Site metadata
export interface SiteConfig {
  name: string;
  description: string;
  location: string;
  tagline: string;
}

// Navigation
export interface NavItem {
  label: string;
  href: string;
}

// Facility
export interface Facility {
  id: string;
  name: string;
  description: string;
  image?: string;
}

// Activity
export interface Activity {
  id: string;
  name: string;
  description: string;
  category: "edukasi" | "kerajinan" | "permainan";
  image?: string;
}

// Schedule
export interface ScheduleItem {
  day: string;
  time: string;
  activity: string;
  type: "regular" | "supplementary";
}

// Gallery Image
export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  category?: string;
}

// Achievement
export interface Achievement {
  id: string;
  title: string;
  description: string;
  image?: string;
}

// Hero content
export interface HeroContent {
  title: string;
  subtitle: string;
  backgroundImage: string;
  ctaText?: string;
  ctaHref?: string;
}

// About content
export interface AboutContent {
  history: string;
  objectives: string[];
  location: string;
}

// ============================================
// CONTENT DATA
// ============================================

export const siteConfig: SiteConfig = {
  name: "RBRA Taman Bekapai",
  description:
    "Ruang Belajar Ramah Anak Taman Bekapai - Ruang publik edukatif untuk anak-anak di Kota Balikpapan",
  location: "Taman Bekapai, Kota Balikpapan, Kalimantan Timur",
  tagline: "Ruang Belajar, Bermain, dan Berkreasi untuk Anak-anak Balikpapan",
};

export const navItems: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/tentang" },
  { label: "Fasilitas", href: "/fasilitas" },
  { label: "Jadwal", href: "/jadwal" },
  { label: "Kegiatan", href: "/kegiatan" },
  { label: "Prestasi", href: "/prestasi" },
  { label: "Dokumentasi", href: "/dokumentasi" },
];

export const heroContent: HeroContent = {
  title: "RBRA Taman Bekapai",
  subtitle:
    "Ruang Belajar Ramah Anak - Tempat belajar, bermain, dan berkreasi untuk anak-anak Balikpapan",
  backgroundImage: "https://images.unsplash.com/photo-1606092195730-5d7b9af1ef4d?q=80&w=2070&auto=format&fit=crop",
  ctaText: "Pelajari Lebih Lanjut",
  ctaHref: "/tentang",
};


export const aboutContent: AboutContent = {
  history:
    "[Sejarah RBRA Taman Bekapai akan ditambahkan setelah konfirmasi dari pengelola. RBRA ini merupakan bagian dari program Kota Layak Anak (KLA) yang diinisiasi oleh Pemerintah Kota Balikpapan melalui DP3AKB.]",
  objectives: [
    "Menyediakan ruang belajar yang aman dan nyaman bagi anak-anak",
    "Memfasilitasi kegiatan edukatif dan kreatif untuk pengembangan anak",
    "Mendukung program Kota Layak Anak (KLA) Balikpapan",
    "Menjadi wadah sosialisasi dan bermain yang positif bagi anak-anak",
  ],
  location:
    "Taman Bekapai, Kota Balikpapan, Kalimantan Timur. RBRA Taman Bekapai merupakan salah satu dari tiga RBRA yang dibangun oleh DP3AKB Kota Balikpapan.",
};

export const facilities: Facility[] = [
  {
    id: "ruang-belajar",
    name: "Ruang Belajar",
    description:
      "Area belajar yang nyaman dengan perlengkapan edukatif untuk mendukung kegiatan pembelajaran anak-anak.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop",
  },
  {
    id: "area-bermain",
    name: "Area Bermain",
    description:
      "Tempat bermain yang aman dengan berbagai permainan edukatif untuk mengembangkan motorik dan kreativitas anak.",
    image: "https://images.unsplash.com/photo-1560759226-1483a2ebe7b7?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "pojok-baca",
    name: "Pojok Baca",
    description:
      "Koleksi buku bacaan anak-anak untuk menumbuhkan minat baca dan literasi sejak dini.",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2098&auto=format&fit=crop",
  },
  {
    id: "area-kerajinan",
    name: "Area Kerajinan",
    description:
      "Ruang khusus untuk kegiatan kerajinan tangan dan aktivitas kreatif anak-anak.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "ruang-serbaguna",
    name: "Ruang Serbaguna",
    description:
      "Area multifungsi untuk berbagai kegiatan kelompok, presentasi, dan acara edukatif.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop",
  },
  {
    id: "taman-outdoor",
    name: "Taman Outdoor",
    description:
      "Area terbuka di Taman Bekapai yang dapat digunakan untuk kegiatan luar ruangan dan permainan aktif.",
    image: "https://images.unsplash.com/photo-1596464716127-f9a8759fa213?q=80&w=2070&auto=format&fit=crop",
  },
];


export const activities: Activity[] = [
  // Edukasi
  {
    id: "edukasi-etika",
    name: "Edukasi Etika dan Perilaku",
    description:
      "Pembelajaran tentang etika, sopan santun, dan perilaku positif untuk membentuk karakter anak yang baik.",
    category: "edukasi",
    image: "/images/activities/edukasi-etika.jpg",
  },
  {
    id: "edukasi-sampah",
    name: "Edukasi Pemilahan Sampah",
    description:
      "Pengenalan cara memilah sampah berdasarkan jenisnya (organik, anorganik, B3) untuk menanamkan kesadaran lingkungan sejak dini.",
    category: "edukasi",
    image: "/images/activities/edukasi-sampah.jpg",
  },
  {
    id: "edukasi-sejarah",
    name: "Pengenalan Sejarah",
    description:
      "Pembelajaran sejarah dengan metode yang menyenangkan untuk menumbuhkan rasa cinta tanah air.",
    category: "edukasi",
    image: "/images/activities/edukasi-sejarah.jpg",
  },
  {
    id: "belajar-membaca",
    name: "Belajar Membaca",
    description:
      "Kegiatan belajar membaca untuk anak-anak dengan pendekatan yang menyenangkan dan interaktif.",
    category: "edukasi",
    image: "/images/activities/belajar-membaca.jpg",
  },
  // Kerajinan
  {
    id: "membuat-celengan",
    name: "Membuat Celengan",
    description:
      "Kegiatan kerajinan tangan membuat celengan dari bahan daur ulang untuk mengajarkan kreativitas dan kebiasaan menabung.",
    category: "kerajinan",
    image: "/images/activities/membuat-celengan.jpg",
  },
  {
    id: "membuat-surat",
    name: "Membuat Surat dan Kartu",
    description:
      "Aktivitas menulis surat atau membuat kartu ucapan untuk melatih kemampuan menulis dan mengekspresikan perasaan.",
    category: "kerajinan",
    image: "/images/activities/membuat-surat.jpg",
  },
  {
    id: "mewarnai",
    name: "Mewarnai",
    description:
      "Kegiatan mewarnai gambar untuk mengembangkan kreativitas dan kemampuan motorik halus anak.",
    category: "kerajinan",
    image: "/images/activities/mewarnai.jpg",
  },
  {
    id: "kerajinan-kertas",
    name: "Kerajinan Kertas",
    description:
      "Membuat berbagai kreasi dari kertas seperti origami dan kolase untuk melatih ketelitian dan kreativitas.",
    category: "kerajinan",
    image: "/images/activities/kerajinan-kertas.jpg",
  },
  // Permainan
  {
    id: "permainan-edukatif",
    name: "Permainan Edukatif",
    description:
      "Berbagai permainan yang dirancang untuk mengasah kemampuan berpikir dan kerjasama anak.",
    category: "permainan",
    image: "/images/activities/permainan-edukatif.jpg",
  },
  {
    id: "permainan-tradisional",
    name: "Permainan Tradisional",
    description:
      "Pengenalan dan praktik permainan tradisional Indonesia untuk melestarikan budaya lokal.",
    category: "permainan",
    image: "/images/activities/permainan-tradisional.jpg",
  },
  {
    id: "permainan-kelompok",
    name: "Permainan Kelompok",
    description:
      "Aktivitas bermain bersama untuk melatih kemampuan sosial, kerjasama, dan sportivitas anak.",
    category: "permainan",
    image: "/images/activities/permainan-kelompok.jpg",
  },
];


export const schedule: ScheduleItem[] = [
  // Regular RBRA schedule (Senin-Jumat)
  {
    day: "Senin",
    time: "08:00 - 12:00",
    activity: "Kegiatan Belajar Pagi",
    type: "regular",
  },
  {
    day: "Senin",
    time: "14:00 - 17:00",
    activity: "Kegiatan Belajar Sore",
    type: "regular",
  },
  {
    day: "Selasa",
    time: "08:00 - 12:00",
    activity: "Kegiatan Belajar Pagi",
    type: "regular",
  },
  {
    day: "Selasa",
    time: "14:00 - 17:00",
    activity: "Kegiatan Belajar Sore",
    type: "regular",
  },
  {
    day: "Rabu",
    time: "08:00 - 12:00",
    activity: "Kegiatan Belajar Pagi",
    type: "regular",
  },
  {
    day: "Rabu",
    time: "14:00 - 17:00",
    activity: "Kegiatan Belajar Sore",
    type: "regular",
  },
  {
    day: "Kamis",
    time: "08:00 - 12:00",
    activity: "Kegiatan Belajar Pagi",
    type: "regular",
  },
  {
    day: "Kamis",
    time: "14:00 - 17:00",
    activity: "Kegiatan Belajar Sore",
    type: "regular",
  },
  {
    day: "Jumat",
    time: "08:00 - 12:00",
    activity: "Kegiatan Belajar Pagi",
    type: "regular",
  },
  {
    day: "Jumat",
    time: "14:00 - 17:00",
    activity: "Kegiatan Belajar Sore",
    type: "regular",
  },
  // Supplementary activities
  {
    day: "Sabtu",
    time: "19:00 - 21:00",
    activity: "Kegiatan Pendamping (Edukasi dan Kerajinan)",
    type: "supplementary",
  },
  {
    day: "Minggu",
    time: "19:00 - 21:00",
    activity: "Kegiatan Pendamping (Permainan Edukatif)",
    type: "supplementary",
  },
];

// Note: Jadwal di atas merupakan placeholder. Jadwal resmi RBRA akan diperbarui setelah konfirmasi dari pengelola.
export const scheduleNote =
  "Jadwal di atas merupakan informasi sementara. Untuk jadwal terbaru, silakan hubungi pengelola RBRA Taman Bekapai.";


export const galleryImages: GalleryImage[] = [
  {
    id: "gallery-1",
    src: "/images/gallery/kegiatan-1.jpg",
    alt: "Kegiatan belajar bersama di RBRA Taman Bekapai",
    caption: "Kegiatan belajar bersama",
    category: "edukasi",
  },
  {
    id: "gallery-2",
    src: "/images/gallery/kegiatan-2.jpg",
    alt: "Anak-anak mengikuti kegiatan mewarnai",
    caption: "Kegiatan mewarnai",
    category: "kerajinan",
  },
  {
    id: "gallery-3",
    src: "/images/gallery/kegiatan-3.jpg",
    alt: "Edukasi pemilahan sampah",
    caption: "Edukasi lingkungan",
    category: "edukasi",
  },
  {
    id: "gallery-4",
    src: "/images/gallery/kegiatan-4.jpg",
    alt: "Kegiatan kerajinan tangan membuat celengan",
    caption: "Membuat celengan",
    category: "kerajinan",
  },
  {
    id: "gallery-5",
    src: "/images/gallery/kegiatan-5.jpg",
    alt: "Permainan edukatif bersama",
    caption: "Permainan edukatif",
    category: "permainan",
  },
  {
    id: "gallery-6",
    src: "/images/gallery/kegiatan-6.jpg",
    alt: "Kegiatan belajar membaca",
    caption: "Belajar membaca",
    category: "edukasi",
  },
  {
    id: "gallery-7",
    src: "/images/gallery/kegiatan-7.jpg",
    alt: "Aktivitas bermain kelompok",
    caption: "Bermain bersama",
    category: "permainan",
  },
  {
    id: "gallery-8",
    src: "/images/gallery/kegiatan-8.jpg",
    alt: "Kegiatan membuat kartu ucapan",
    caption: "Membuat kartu ucapan",
    category: "kerajinan",
  },
  {
    id: "gallery-9",
    src: "/images/gallery/fasilitas-1.jpg",
    alt: "Ruang belajar RBRA Taman Bekapai",
    caption: "Ruang belajar",
    category: "fasilitas",
  },
  {
    id: "gallery-10",
    src: "/images/gallery/fasilitas-2.jpg",
    alt: "Area bermain RBRA Taman Bekapai",
    caption: "Area bermain",
    category: "fasilitas",
  },
  {
    id: "gallery-11",
    src: "/images/gallery/fasilitas-3.jpg",
    alt: "Pojok baca RBRA Taman Bekapai",
    caption: "Pojok baca",
    category: "fasilitas",
  },
  {
    id: "gallery-12",
    src: "/images/gallery/taman-bekapai.jpg",
    alt: "Suasana Taman Bekapai",
    caption: "Taman Bekapai",
    category: "fasilitas",
  },
];


export const achievements: Achievement[] = [
  {
    id: "karya-1",
    title: "Hasil Karya Mewarnai",
    description:
      "Koleksi hasil karya mewarnai dari anak-anak peserta kegiatan RBRA.",
    image: "/images/achievements/mewarnai.jpg",
  },
  {
    id: "karya-2",
    title: "Kerajinan Celengan",
    description:
      "Celengan kreatif hasil karya anak-anak dari bahan daur ulang.",
    image: "/images/achievements/celengan.jpg",
  },
  {
    id: "karya-3",
    title: "Kartu Ucapan Hari Guru",
    description:
      "Kartu ucapan yang dibuat anak-anak untuk memperingati Hari Guru.",
    image: "/images/achievements/kartu-guru.jpg",
  },
  {
    id: "karya-4",
    title: "Kreasi Origami",
    description: "Berbagai bentuk origami hasil kreativitas anak-anak RBRA.",
    image: "/images/achievements/origami.jpg",
  },
  {
    id: "karya-5",
    title: "Kolase Kertas",
    description: "Karya kolase dari potongan kertas warna-warni.",
    image: "/images/achievements/kolase.jpg",
  },
  {
    id: "karya-6",
    title: "Gambar Bebas",
    description: "Ekspresi kreativitas anak-anak melalui gambar bebas.",
    image: "/images/achievements/gambar.jpg",
  },
];

// Footer content
export const footerContent = {
  description:
    "RBRA Taman Bekapai adalah ruang publik edukatif yang merupakan bagian dari program Kota Layak Anak (KLA) Balikpapan.",
  address: "Taman Bekapai, Kota Balikpapan, Kalimantan Timur",
  copyright: `${new Date().getFullYear()} RBRA Taman Bekapai. Hak Cipta Dilindungi.`,
};

// Feature highlights for homepage
export const featureHighlights = [
  {
    title: "Tujuan RBRA",
    description:
      "Menyediakan ruang belajar yang aman dan nyaman untuk mendukung tumbuh kembang anak.",
    href: "/tentang",
    icon: "target",
  },
  {
    title: "Kegiatan Edukatif",
    description:
      "Berbagai kegiatan pembelajaran, kerajinan, dan permainan edukatif untuk anak-anak.",
    href: "/kegiatan",
    icon: "book",
  },
  {
    title: "Fasilitas Lengkap",
    description:
      "Ruang belajar, area bermain, pojok baca, dan fasilitas pendukung lainnya.",
    href: "/fasilitas",
    icon: "building",
  },
];
