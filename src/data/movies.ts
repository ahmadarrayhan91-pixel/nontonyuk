export type MovieCategory =
  | 'all'
  | 'indonesia'
  | 'luar'
  | 'komedi'
  | 'horor'
  | 'aksi'
  | 'terbaru';

export type MovieOrigin = 'indonesia' | 'luar';

export interface CatalogMovie {
  id: string;
  title: string;
  year: string;
  origin: MovieOrigin;
  genreCategory: 'komedi' | 'horor' | 'drama' | 'aksi';
  genreLabel: string;
  resolution: '1080p' | '720p';
  duration: string;
  director: string;
  cast: string;
  synopsis: string;
  imageUrl: string;
  isNewRelease?: boolean;
  posterTone: {
    bgFrom: string;
    bgTo: string;
    accent: string;
  };
}

export interface PricingPackage {
  id: string;
  name: string;
  durationLabel: string;
  originalPrice: string;
  price: string;
  savingsLabel: string;
  monthlyNote: string;
  isPopular?: boolean;
  features: string[];
}

export interface ProofItem {
  id: string;
  title: string;
  source: string;
  metric: string;
  quote: string;
  customer: string;
  detailLines: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '6285139472830';
export const SHOPEE_OFFICIAL_URL = 'https://s.shopee.co.id/9pgjGdY0lB';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(packageName?: string, selectedTitles: string[] = []): string {
  const base = packageName
    ? `Halo Admin GDRIVEFILM, saya mau order *${packageName}* (harga lebih murah via WA).`
    : 'Halo Admin GDRIVEFILM, saya mau tanya / order paket akses 500++ Film Indonesia & Luar Negeri via WA.';

  if (selectedTitles.length === 0) {
    return `${base} Mohon info pembayarannya.`;
  }

  const list = selectedTitles.map((title, idx) => `${idx + 1}. ${title}`).join('\n');
  return `${base}\n\nDaftar film pilihan saya:\n${list}\n\nMohon info akses dan pembayarannya ya Admin.`;
}

export const CATEGORY_FILTERS: { id: MovieCategory; label: string }[] = [
  { id: 'all', label: 'Semua Film' },
  { id: 'indonesia', label: 'Film Indonesia' },
  { id: 'luar', label: 'Film Luar Negeri' },
  { id: 'komedi', label: 'Komedi' },
  { id: 'horor', label: 'Horor & Thriller' },
  { id: 'aksi', label: 'Aksi & Perang' },
  { id: 'terbaru', label: 'Rilis 2025–2026' },
];

export const CATALOG_MOVIES: CatalogMovie[] = [
  {
    id: 'agak-laen-2024',
    title: 'Agak Laen',
    year: '2024',
    origin: 'indonesia',
    genreCategory: 'komedi',
    genreLabel: 'Komedi Horor · Indonesia',
    resolution: '1080p',
    duration: '1j 59m',
    director: 'Muhadkly Acho',
    cast: 'Bene Dion, Oki Rengga, Indra Jegel, Boris Bokir',
    synopsis:
      'Empat sahabat penjaga rumah hantu pasar malam mendadak panik saat seorang pengunjung meninggal karena serangan jantung di dalam wahana yang sepi peminat.',
    imageUrl: 'https://down-id.img.susercontent.com/file/id-11134207-822wr-mp99alr5jcp87c',
    posterTone: { bgFrom: '#1f1210', bgTo: '#090d16', accent: '#f59e0b' },
  },
  {
    id: 'agak-laen-menyala-pantiku',
    title: 'Agak Laen: Menyala Pantiku!',
    year: '2025',
    origin: 'indonesia',
    genreCategory: 'komedi',
    genreLabel: 'Komedi · Indonesia',
    resolution: '1080p',
    duration: '1j 56m',
    director: 'Muhadkly Acho',
    cast: 'Boris Bokir, Bene Dion, Indra Jegel, Oki Rengga',
    synopsis:
      'Kuartet detektif gagal kembali menjalankan misi penyamaran terakhir yang penuh kekacauan di sebuah panti jompo misterius.',
    imageUrl: 'https://down-id.img.susercontent.com/file/id-11134207-822wo-moyvpu2rvt3i8b',
    isNewRelease: true,
    posterTone: { bgFrom: '#1c1510', bgTo: '#090d16', accent: '#fbbf24' },
  },
  {
    id: 'spider-man-brand-new-day',
    title: 'Spider-Man: Brand New Day',
    year: '2026',
    origin: 'luar',
    genreCategory: 'aksi',
    genreLabel: 'Aksi Superhero · Luar Negeri',
    resolution: '1080p',
    duration: '2j 22m',
    director: 'Destin Daniel Cretton',
    cast: 'Tom Holland, Zendaya, Sadie Sink',
    synopsis:
      'Babak baru Peter Parker menjalani hidup sendirian di New York sambil menghadapi ancaman musuh jalanan paling berbahaya dengan kualitas 1080p Sub Indo.',
    imageUrl: 'https://down-id.img.susercontent.com/file/id-11134207-81zth-mry08x6o9tz447',
    isNewRelease: true,
    posterTone: { bgFrom: '#1e1015', bgTo: '#060913', accent: '#ef4444' },
  },
  {
    id: 'sekawan-limo-2',
    title: 'Sekawan Limo 2: Gunung Klawih',
    year: '2026',
    origin: 'indonesia',
    genreCategory: 'horor',
    genreLabel: 'Horor Komedi · Indonesia',
    resolution: '1080p',
    duration: '1j 54m',
    director: 'Bayu Skak',
    cast: 'Bayu Skak, Nadya Arina, Keisya Levronka, Dono Pradana',
    synopsis:
      'Kelanjutan petualangan Bagas dan sahabat-sahabatnya mendaki jalur mistis Gunung Klawih dengan pantangan adat yang kembali dilanggar di tengah kabut malam.',
    imageUrl: 'https://down-id.img.susercontent.com/file/id-11134207-81zte-mw3u86j1f7d35e',
    isNewRelease: true,
    posterTone: { bgFrom: '#0f1c19', bgTo: '#070b14', accent: '#10b981' },
  },
  {
    id: 'the-odyssey-2026',
    title: 'The Odyssey',
    year: '2026',
    origin: 'luar',
    genreCategory: 'aksi',
    genreLabel: 'Epik Petualangan · Luar Negeri',
    resolution: '1080p',
    duration: '2j 45m',
    director: 'Christopher Nolan',
    cast: 'Matt Damon, Tom Holland, Anne Hathaway, Robert Pattinson',
    synopsis:
      'Kisah epik perjalanan pulang Raja Odysseus melintasi lautan berbahaya penuh monster mitologi setelah berakhirnya Perang Troya. Audio jernih & Sub Indo.',
    imageUrl: 'https://down-id.img.susercontent.com/file/id-11134207-81ztp-mry08x6o5m9sda',
    isNewRelease: true,
    posterTone: { bgFrom: '#0f172a', bgTo: '#060913', accent: '#38bdf8' },
  },
  {
    id: 'immortal-combat-2026',
    title: 'Immortal Combat',
    year: '2026',
    origin: 'luar',
    genreCategory: 'aksi',
    genreLabel: 'Aksi Laga · Luar Negeri',
    resolution: '1080p',
    duration: '1j 52m',
    director: 'Simon McQuoid',
    cast: 'Karl Urban, Hiroyuki Sanada, Lewis Tan',
    synopsis:
      'Turnamen pertarungan antar dunia kembali pecah dengan koreografi laga intens dan efek sinematik Full HD Sub Indo.',
    imageUrl: 'https://down-id.img.susercontent.com/file/id-11134207-822wm-mptw256ezx1q6e',
    isNewRelease: true,
    posterTone: { bgFrom: '#1c1110', bgTo: '#060913', accent: '#f97316' },
  },
  {
    id: 'pengabdi-setan-2',
    title: 'Pengabdi Setan 2: Communion',
    year: '2022',
    origin: 'indonesia',
    genreCategory: 'horor',
    genreLabel: 'Horor · Indonesia',
    resolution: '1080p',
    duration: '1j 59m',
    director: 'Joko Anwar',
    cast: 'Tara Basro, Endy Arfian, Nasar Anuz, Bront Palarae',
    synopsis:
      'Keluarga Suwono pindah ke rumah susun tua demi keamanan, namun teror sekte pemuja Ibu justru menjebak seluruh penghuni saat badai melanda.',
    imageUrl: '/src/assets/images/poster_horor_apartemen_1797516137666.jpg',
    posterTone: { bgFrom: '#1e1012', bgTo: '#070910', accent: '#ef4444' },
  },
  {
    id: 'war-machine-2026',
    title: 'War Machine',
    year: '2026',
    origin: 'luar',
    genreCategory: 'aksi',
    genreLabel: 'Perang & Militer · Luar Negeri',
    resolution: '1080p',
    duration: '2j 04m',
    director: 'Patrick Hughes',
    cast: 'Alan Ritchson, Dennis Quaid, Stephan James',
    synopsis:
      'Regu pasukan khusus terjebak dalam misi bertahan hidup menghadapi mesin tempur mematikan di medan latihan terpencil. Full HD Sub Indo.',
    imageUrl: 'https://down-id.img.susercontent.com/file/id-11134207-822wh-mpsyjl88xekt93',
    isNewRelease: true,
    posterTone: { bgFrom: '#111827', bgTo: '#050811', accent: '#f59e0b' },
  },
  {
    id: '13-bom-jakarta',
    title: '13 Bom di Jakarta',
    year: '2023',
    origin: 'indonesia',
    genreCategory: 'aksi',
    genreLabel: 'Aksi Spionase · Indonesia',
    resolution: '1080p',
    duration: '2j 23m',
    director: 'Angga Dwimas Sasongko',
    cast: 'Chicco Kurniawan, Ardhito Pramono, Rio Dewanto, Ganindra Bimo',
    synopsis:
      'Badan Kontra Terorisme berpacu dengan waktu selama delapan jam untuk menggagalkan ancaman peledakan 13 bom di titik vital ibu kota.',
    imageUrl: '/src/assets/images/poster_aksi_metropolis_1797516138282.jpg',
    posterTone: { bgFrom: '#111827', bgTo: '#050811', accent: '#fb923c' },
  },
  {
    id: 'obsession-2026',
    title: 'Obsession',
    year: '2026',
    origin: 'luar',
    genreCategory: 'horor',
    genreLabel: 'Thriller Misteri · Luar Negeri',
    resolution: '1080p',
    duration: '1j 44m',
    director: 'Curry Barker',
    cast: 'Michael Johnston, Inde Navarrette, Megan Lawless',
    synopsis:
      'Permohonan sederhana seorang pria berubah menjadi obsesi kelam yang perlahan menghancurkan hidupnya dan orang-orang di sekitarnya. 1080p Sub Indo.',
    imageUrl: 'https://down-id.img.susercontent.com/file/id-11134207-81ztc-mrxtgz587vnk13',
    isNewRelease: true,
    posterTone: { bgFrom: '#18101c', bgTo: '#060913', accent: '#e11d48' },
  },
  {
    id: 'jatuh-cinta-film',
    title: 'Jatuh Cinta Seperti di Film-Film',
    year: '2023',
    origin: 'indonesia',
    genreCategory: 'drama',
    genreLabel: 'Drama Romantis · Indonesia',
    resolution: '1080p',
    duration: '1j 58m',
    director: 'Yandy Laurens',
    cast: 'Ringgo Agus Rahman, Nirina Zubir, Alex Abbad, Sheila Dara',
    synopsis:
      'Bagus, seorang penulis skenario film, diam-diam menuangkan kisah cintanya pada sahabat lama yang masih berduka ke dalam naskah film hitam-putih.',
    imageUrl: '/src/assets/images/poster_drama_romansa_1797516137817.jpg',
    posterTone: { bgFrom: '#18181b', bgTo: '#09090b', accent: '#e2e8f0' },
  },
  {
    id: 'pirates-2005',
    title: 'Pirates',
    year: '2005',
    origin: 'luar',
    genreCategory: 'aksi',
    genreLabel: 'Petualangan · Luar Negeri',
    resolution: '720p',
    duration: '2j 09m',
    director: 'Joone',
    cast: 'Jesse Jane, Carmen Luvana, Evan Stone',
    synopsis:
      'Petualangan epik di lautan lepas memburu armada bajak laut legendaris dengan kualitas gambar bersih 720p Subtitle Indonesia.',
    imageUrl: 'https://down-id.img.susercontent.com/file/id-11134207-81ztq-mseatfuqedxmb6',
    posterTone: { bgFrom: '#171510', bgTo: '#060913', accent: '#eab308' },
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'paket-3-bulan',
    name: 'Paket 3 Bulan Akses',
    durationLabel: '3 Bulan',
    originalPrice: '299.000',
    price: '199.000',
    savingsLabel: 'Hemat Rp 100.000',
    monthlyNote: 'Cocok untuk maraton akhir pekan',
    features: [
      'Akses 500++ Film Indonesia & Luar Negeri Full HD',
      'Streaming langsung & download bebas kuota',
      'Support HP Android, iOS, PC, & Smart TV',
      'Garansi penuh akses 3 bulan aktif',
    ],
  },
  {
    id: 'paket-7-bulan',
    name: 'Paket 7 Bulan Akses',
    durationLabel: '7 Bulan',
    originalPrice: '699.000',
    price: '499.000',
    savingsLabel: 'Paling Laris · Hemat Rp 200.000',
    monthlyNote: 'Pilihan favorit penonton Box Office',
    isPopular: true,
    features: [
      'Akses 500++ Film Indonesia & Box Office Barat/Asia',
      'Update film bioskop terbaru rutin tiap minggu',
      'Bebas request judul film ke Admin',
      'Support HP Android, iOS, PC, & Smart TV',
      'Garansi penuh akses 7 bulan aktif',
    ],
  },
  {
    id: 'paket-1-tahun',
    name: 'Paket 1 Tahun Akses',
    durationLabel: '1 Tahun',
    originalPrice: '999.000',
    price: '699.000',
    savingsLabel: 'Paling Hemat · Rp 58rb/bln',
    monthlyNote: 'Akses jangka panjang paling ekonomis',
    features: [
      'Akses 500++ Film Indonesia, Hollywood, Anime & Drakor',
      'Prioritas request judul film lokal & luar negeri',
      'Update film bioskop terbaru rutin',
      'Support semua perangkat tanpa iklan',
      'Garansi penuh akses 1 tahun aktif',
    ],
  },
];

export const PROOF_ITEMS: ProofItem[] = [
  {
    id: 'proof-shopee-drivefilmid',
    title: 'Penilaian Toko Resmi Shopee',
    source: 'DriveFilmID · Shopee Official',
    metric: '4.92 / 5.0 (26 ulasan)',
    quote:
      '“Agak Laen, Sekawan Limo 2, sama Spider-Man bening banget 1080p, langsung dikasih link GDrive kurang dari 5 menit.”',
    customer: 'Pembeli Terverifikasi · Paket Akses GDrive',
    detailLines: [
      'Produk: Film Indonesia & Box Office 1080p Google Drive',
      'Kecepatan kirim: 1–5 menit setelah konfirmasi',
      'Kualitas gambar: 1080p jernih, audio bersih & Sub Indo',
    ],
  },
  {
    id: 'proof-shopee-muvimate',
    title: 'Layanan Request Film Per Judul',
    source: 'Muvimate · Shopee Partner',
    metric: '4.99 / 5.0 (1.666 ulasan)',
    quote:
      '“Request film Indonesia lawas sampai Box Office Hollywood 2026 semua ada. Admin ramah dan fast response di WA.”',
    customer: 'Rizal P. · Jakarta Selatan',
    detailLines: [
      'Total ulasan: 1.666 penilaian bintang 5',
      'Bisa request judul film Indonesia & luar negeri',
      'File tersusun rapi per tahun & genre',
    ],
  },
  {
    id: 'proof-wa-1',
    title: 'Testimoni Order via WhatsApp',
    source: 'Chat WhatsApp Pelanggan',
    metric: 'Proses 3 Menit Masuk',
    quote:
      '“Lebih murah lewat WA ternyata daripada checkout marketplace. Link langsung bisa diputar di Smart TV ruang tamu.”',
    customer: 'Nadia K. · Bandung',
    detailLines: [
      'Paket: 7 Bulan Best Seller (Rp 499.000)',
      'Perangkat: Smart TV & HP Android',
      'Status: Akses aktif & bebas biaya admin',
    ],
  },
  {
    id: 'proof-gdrive-folder',
    title: 'Struktur Folder Google Drive Rapi',
    source: 'Hai.Digital · Shared Drive 17TB+',
    metric: '4.96 / 5.0 (256 ulasan)',
    quote:
      '“Isinya lengkap banget, folder dipisah rapi antara Film Indonesia, Box Office Barat, Horor, Komedi, Drakor, dan Anime.”',
    customer: 'Dimas W. · Surabaya',
    detailLines: [
      'Folder: /Film-Indonesia/ & /Box-Office-Sub-Indo/',
      'Format: MP4 / MKV 720p–1080p kompatibel semua TV',
      'Subtitle: Indonesia & Inggris tersedia',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Bagaimana cara mengakses film Indonesia & luar negeri via Google Drive?',
    answer:
      'Setelah pembayaran dikonfirmasi, admin akan mengirimkan link akses Google Drive langsung ke email Gmail dan WhatsApp kamu. Cukup buka linknya, pilih folder Film Indonesia atau Box Office Luar Negeri, lalu putar langsung atau download untuk ditonton offline.',
  },
  {
    question: 'Apakah semua film luar negeri sudah ada Subtitle Indonesia?',
    answer:
      'Ya, seluruh film luar negeri mulai dari rilisan Box Office 2026 hingga film klasik sudah dilengkapi Subtitle Indonesia yang rapi dan sinkron.',
  },
  {
    question: 'Apakah bisa diputar di Smart TV, HP, dan Laptop?',
    answer:
      'Bisa. Semua film menggunakan format standar 720p–1080p yang lancar diputar melalui aplikasi Google Drive di Android/iOS, browser Laptop/PC, maupun Smart TV dan Google TV.',
  },
  {
    question: 'Apakah bisa memilih atau request judul film tertentu?',
    answer:
      'Bisa sekali. Kamu bisa langsung menandai judul favorit di katalog halaman ini untuk dikirim ke WhatsApp admin, atau request judul film Indonesia maupun luar negeri yang belum ada di daftar.',
  },
  {
    question: 'Kenapa harga order via WhatsApp lebih murah daripada Shopee?',
    answer:
      'Pembelian lewat marketplace dikenakan biaya administrasi platform. Dengan memesan langsung via WhatsApp, kamu terbebas dari biaya admin tambahan sehingga harga jauh lebih hemat dan proses aktivasi lebih cepat.',
  },
];
