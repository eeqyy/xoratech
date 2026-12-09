// Narasi & slot foto editorial Xora.
// Untuk mengganti placeholder dengan foto asli, letakkan gambar di `public/images/...`
// lalu isi properti `image: '/images/nama-foto.jpg'`.

export const storyChapters = {
  origin: {
    index: '01',
    kicker: 'Latar Belakang',
    titleLines: ['Berawal dari tim kecil,', 'tumbuh bersama klien'],
    lead:
      'Xora lahir dari kegelisahan sederhana: terlalu banyak bisnis lokal, sekolah, dan institusi yang punya visi besar, tetapi terhambat oleh website lambat atau sistem yang rumit dipakai.',
    paragraphs: [
      'Kami memulai dari proyek-proyek pertama untuk pelaku UMKM — mendengarkan langsung masalah operasional mereka di lapangan, lalu menerjemahkannya menjadi produk digital yang bersih, cepat, dan mudah dijalankan sendiri.',
      'Delapan tahun kemudian, pendekatan yang sama membawa kami dipercaya oleh perusahaan manufaktur, lembaga pendidikan, pemerintah desa, hingga instansi publik di berbagai daerah Indonesia.',
    ],
    highlights: [
      { label: 'Berdiri Sejak', value: '2018' },
      { label: 'Basis Tim', value: 'Jakarta, ID' },
      { label: 'Fokus Utama', value: 'Web, App & IT' },
    ],
    photo: {
      image: null,
      figure: 'FIG. 01',
      aspect: 'portrait',
      tone: 'cobalt',
      photoHint: 'Foto suasana studio kerja tim Xora saat berdiskusi di depan layar / papan sketsa',
      caption: 'Ruang kerja dan sesi perancangan arsitektur proyek — Jakarta.',
    },
  },

  philosophy: {
    index: '02',
    kicker: 'Filosofi Kerja',
    titleLines: ['Bukan sekadar', 'menulis baris kode'],
    lead:
      'Teknologi yang baik tidak memamerkan kerumitannya — ia terasa tenang, cepat merespons, dan bertahan lama melayani pengguna setiap hari.',
    paragraphs: [
      'Setiap proyek di Xora dimulai dari memahami manusia di baliknya: siapa yang akan mengklik, siapa admin yang akan mengelola setiap pagi, dan bagaimana sistem itu tetap sehat 3 hingga 5 tahun ke depan.',
    ],
    principles: [
      {
        num: '01',
        title: 'Struktur Bersih & Terukur',
        desc: 'Arsitektur kode dan desain antarmuka disusun rapi agar mudah dikembangkan tanpa harus merombak dari nol.',
      },
      {
        num: '02',
        title: 'Transparan di Setiap Tahap',
        desc: 'Progres, jadwal, dan cakupan disampaikan terbuka per milestone sehingga keputusan selalu dibuat bersama.',
      },
      {
        num: '03',
        title: 'Dirawat Setelah Peluncuran',
        desc: 'Hubungan kami tidak berhenti saat deploy — tersedia garansi, pemeliharaan rutin, dan dukungan 24/7.',
      },
    ],
    photo: {
      image: null,
      figure: 'FIG. 02',
      aspect: 'tall',
      tone: 'deep',
      photoHint: 'Foto close-up proses desain UI, tipografi, atau sesi code review pada laptop',
      caption: 'Ketelitian detail antarmuka dan performa sebelum tahap peluncuran.',
    },
  },

  interlude: {
    figure: 'FIG. 03',
    aspect: 'cinema',
    tone: 'cobalt',
    image: null,
    quote:
      '“Kami percaya produk digital terbaik lahir saat rekayasa teknis yang presisi bertemu empati terhadap penggunanya.”',
    meta: 'XORA STUDIO · PRINSIP REKAYASA',
    photoHint: 'Foto widescreen tim Xora berkolaborasi bersama klien atau suasana kantor secara luas',
    caption: 'Kolaborasi langsung antara tim desain, engineer, dan pemilik proyek.',
  },

  servicesStory: {
    index: '03',
    kicker: 'Apa yang Kami Bangun',
    titleLines: ['Tiga keahlian utama', 'dalam satu partner'],
    description:
      'Daripada memecah vendor untuk desain, aplikasi, dan server, Xora menyatukan semuanya dalam satu tim yang saling berbicara sejak hari pertama.',
    photo: {
      image: null,
      figure: 'FIG. 04',
      aspect: 'landscape',
      tone: 'soft',
      photoHint: 'Foto perangkat laptop & ponsel menampilkan hasil website dan aplikasi buatan Xora',
      caption: 'Ekosistem lintas perangkat: website, aplikasi mobile, dan infrastruktur server.',
    },
  },

  processStory: {
    index: '04',
    kicker: 'Ritme Pengerjaan',
    titleLines: ['Empat babak dari ide', 'hingga siap digunakan'],
    description:
      'Setiap proyek berjalan dalam tahapan yang tenang dan jelas — Anda melihat bentuk nyatanya sejak minggu pertama, bukan baru di hari terakhir.',
    photo: {
      image: null,
      figure: 'FIG. 05',
      aspect: 'portrait',
      tone: 'deep',
      photoHint: 'Foto sesi presentasi wireframe / demo aplikasi bersama klien di meja kerja',
      caption: 'Review bersama di setiap milestone untuk memastikan arah tetap tepat.',
    },
  },

  culturePhoto: {
    image: null,
    figure: 'FIG. 06',
    aspect: 'wide',
    tone: 'soft',
    photoHint: 'Foto candid tim Xora — dokumentasi budaya kerja, diskusi santai, atau serah terima proyek',
    caption: 'Tim kecil yang solid dengan perhatian penuh pada setiap klien.',
  },
}
