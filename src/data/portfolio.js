export const portfolio = [
  {
    id: 1,
    title: 'Portal Potensi Desa Karamatwangi',
    client: 'Desa Karamatwangi, Garut',
    category: 'website',
    categoryLabel: 'Website Desa',
    serviceTarget: 'Website Desa',
    tags: ['React 19', 'Tailwind v4', 'Express', 'PostgreSQL'],
    year: '2026',
    motif: 'browser',
    color: '#093FB4',
    accent: '#3DF0C4',
    impact: 'Portal potensi desa, UMKM & layanan publik online',
    liveUrl: 'https://potensikaramatwangi.vercel.app',
    description:
      'Portal digital resmi untuk mempublikasikan potensi pertanian, produk UMKM lokal, destinasi wisata, budaya, dan layanan publik Desa Karamatwangi di dataran tinggi Garut, Jawa Barat.',
    challenge:
      'Informasi potensi lokal, produk UMKM warga, dan layanan desa sebelumnya tersebar dan sulit diakses masyarakat luas maupun calon wisatawan.',
    solution:
      'Membangun portal web fullstack dengan antarmuka responsif berbasis React 19 & Tailwind v4 yang terhubung ke backend Express + PostgreSQL (Prisma) serta autentikasi JWT.',
    deliverables: [
      'Portal Profil & Potensi Wilayah',
      'Direktori UMKM & Wisata Desa',
      'Backend Express + PostgreSQL (Prisma)',
      'Panel Admin Terproteksi JWT',
    ],
  },
  {
    id: 2,
    title: 'ScanCafe — QR Cafe Ordering',
    client: 'ScanCafe Digital F&B',
    category: 'ecommerce',
    categoryLabel: 'E-Commerce & POS',
    serviceTarget: 'POS (Kasir)',
    tags: ['React', 'QR Code', 'Real-Time', 'Dashboard'],
    year: '2026',
    motif: 'store',
    color: '#020F2C',
    accent: '#3DF0C4',
    impact: 'Pesan langsung dari meja via scan QR tanpa antre',
    liveUrl: 'https://scancafe.vercel.app',
    description:
      'Sistem pemesanan dan manajemen cafe modern: pelanggan cukup memindai QR Code di meja untuk melihat menu, memesan, dan melacak status pesanan secara real-time, sementara kasir mengelola operasional lewat dashboard.',
    challenge:
      'Antrean kasir saat jam ramai membuat pelayanan melambat dan pencatatan pesanan manual rawan salah menu serta selisih stok.',
    solution:
      'Merancang alur pemesanan QR mandiri untuk pelanggan (menu digital, keranjang, opsi bayar cash/online, tracking status) yang langsung tersambung ke dashboard pegawai dan monitoring stok kritis.',
    deliverables: [
      'Menu Digital & Keranjang via QR Meja',
      'Tracking Status Pesanan Real-Time',
      'Dashboard Penjualan & Stok Kritis',
      'Manajemen Menu & Konfirmasi Bayar',
    ],
  },
  {
    id: 3,
    title: 'Voxora — E-Voting Hybrid LKBB',
    client: 'Event LKBB Paskibra (SMP & SMA)',
    category: 'application',
    categoryLabel: 'Web Application',
    serviceTarget: 'Web Application',
    tags: ['Next.js 15', 'TypeScript', 'Supabase', 'QRIS'],
    year: '2026',
    motif: 'dashboard',
    color: '#062C80',
    accent: '#3DF0C4',
    impact: 'Pemungutan suara real-time & klasemen panggung 16:9',
    liveUrl: 'https://e-voting-six-green.vercel.app',
    description:
      'Platform e-voting publik hybrid dan sistem rekapitulasi penilaian dewan juri internal untuk Lomba Keterampilan Baris-Berbaris (LKBB) Paskibra dengan pemisahan ketat jenjang SMP dan SMA.',
    challenge:
      'Rekapitulasi suara favorit dan nilai juri secara manual menyita waktu lama, rawan human error, serta kurang transparan bagi peserta maupun penonton.',
    solution:
      'Mengembangkan aplikasi Next.js 15 + Supabase dengan dukungan suara publik hybrid (Google OAuth & dukungan QRIS), layar klasemen panggung 16:9 real-time, dan ekspor laporan PDF/Excel otomatis.',
    deliverables: [
      'E-Voting Publik Hybrid (OAuth & QRIS)',
      'Layar Klasemen Panggung 16:9 Real-Time',
      'Sistem Rekap Penilaian Dewan Juri',
      'Ekspor Laporan Otomatis PDF & Excel',
    ],
  },
  {
    id: 4,
    title: 'LogistikApp — Manajemen Logistik',
    client: 'Operasional Logistik & Pengiriman',
    category: 'application',
    categoryLabel: 'Dashboard Admin',
    serviceTarget: 'Dashboard Admin',
    tags: ['React', 'Tailwind CSS', 'Express', 'MySQL'],
    year: '2026',
    motif: 'dashboard',
    color: '#031747',
    accent: '#7DD3FC',
    impact: 'Kelola pelanggan, kurir, gudang & pengiriman terpusat',
    liveUrl: 'https://tb-logistik.vercel.app',
    description:
      'Aplikasi web fullstack untuk mengelola operasional logistik secara menyeluruh: dashboard ringkasan statistik, data pelanggan, kurir, gudang, inventori barang, hingga pelacakan pengiriman.',
    challenge:
      'Data pelanggan, kurir, stok gudang, dan jadwal pengiriman sebelumnya terpisah sehingga menyulitkan pemantauan operasional harian.',
    solution:
      'Membangun dashboard operasional terpadu dengan frontend React (Vite) + Tailwind CSS dan API Node.js/Express + MySQL untuk manajemen CRUD seluruh entitas logistik.',
    deliverables: [
      'Dashboard Statistik Operasional',
      'Manajemen Pelanggan & Kurir',
      'Pengelolaan Gudang & Data Barang',
      'Pelacakan Status Pengiriman Terpadu',
    ],
  },
  {
    id: 5,
    title: 'Cozy Pixel Art — Interactive Portfolio',
    client: 'Rizki Dzulfikar Al-Qatiri',
    category: 'website',
    categoryLabel: 'Custom Website',
    serviceTarget: 'Custom Website',
    tags: ['Nuxt 3', 'Vue', 'TresJS', 'Web Audio'],
    year: '2026',
    motif: 'browser',
    color: '#072F8A',
    accent: '#3DF0C4',
    impact: 'Pengalaman interaktif pixel-art dengan transisi siang–malam',
    liveUrl: 'https://eeqyy.vercel.app',
    description:
      'Website portofolio interaktif bertema Cozy Pixel Art dengan dunia mercusuar pesisir yang berubah dari siang ke malam, parallax berlapis, maskot interaktif, galeri horizontal, dan efek audio retro.',
    challenge:
      'Menghadirkan pengalaman storytelling web yang unik dan berkesan di luar template portofolio konvensional sambil tetap cepat dimuat.',
    solution:
      'Menggabungkan Nuxt 3 (SSR), TresJS/Three.js, Tailwind CSS, serta Web Audio API menjadi pengalaman visual interaktif yang ringan dan responsif.',
    deliverables: [
      'Dunia Interaktif Pixel Art Siang–Malam',
      'Parallax Berlapis & Maskot Interaktif',
      'Galeri Proyek Horizontal',
      'Efek Audio Retro (Web Audio API)',
    ],
  },
]

export const portfolioFilters = [
  { value: 'semua', label: 'Semua' },
  { value: 'website', label: 'Website' },
  { value: 'application', label: 'Aplikasi' },
  { value: 'ecommerce', label: 'E-Commerce' },
]
