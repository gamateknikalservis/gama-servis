export type ProjectCategory = 'Semua' | 'Gedung' | 'Infrastruktur' | 'Industri';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  location: string;
  year: string;
  areaOrLength: string;
  client: string;
  duration: string;
  contractValue: string;
  outcome: string;
  summary: string;
  scope: string[];
  image?: string;
  imageAlt?: string;
  blueprintCode: string;
  specs: ProjectMetric[];
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  metricLabel: string;
  metricValue: string;
  span: 'wide' | 'narrow';
  image?: string;
  imageAlt?: string;
}

export interface MethodologyPhase {
  step: string;
  title: string;
  duration: string;
  description: string;
  output: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  projectRef: string;
}

export interface OfficeLocation {
  city: string;
  label: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_construction_site_1798786183154.jpg';

export const PROOF_STATS = [
  { value: '24+', label: 'Tahun pengalaman', detail: 'Berdiri sejak 2002' },
  { value: '148', label: 'Proyek selesai', detail: 'Swasta & BUMN' },
  { value: '1,8 jt m²', label: 'Luas terbangun', detail: 'Gedung & kawasan industri' },
  { value: '0', label: 'Insiden fatal K3', detail: 'Audit 2021–2026' },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Konstruksi Gedung Komersial',
    summary:
      'Pembangunan gedung perkantoran Grade-A, rumah sakit, hotel, dan ruang ritel bertingkat tinggi dengan manajemen waktu ketat serta kontrol mutu struktural di setiap pengecoran.',
    deliverables: ['Struktur beton & baja komposit', 'Fasad curtain wall & MEP terpadu', 'Sertifikasi Green Building (EDGE / Greenship)'],
    metricLabel: 'Rata-rata ketepatan jadwal',
    metricValue: '98,4%',
    span: 'wide',
    image: '/src/assets/images/service_engineering_site_1798786184001.jpg',
    imageAlt: 'Tim insinyur sipil meninjau gambar struktur dan tablet di dek proyek gedung bertingkat',
  },
  {
    number: '02',
    title: 'Infrastruktur & Jalan Raya',
    summary:
      'Pekerjaan jalan tol, jembatan bentang panjang, underpass, dan sistem drainase perkotaan sesuai standar Bina Marga.',
    deliverables: ['Jembatan cable-stayed & box girder', 'Perkerasan kaku & aspal modifikasi', 'Rekayasa pondasi dalam & bore pile'],
    metricLabel: 'Total panjang jembatan & jalan',
    metricValue: '92 km',
    span: 'narrow',
  },
  {
    number: '03',
    title: 'Kawasan Industri & Pergudangan',
    summary:
      'Fasilitas manufaktur, gudang logistik bentang lebar, dan pabrik berstandar lantai beban berat untuk operasional 24 jam.',
    deliverables: ['Rangka baja bentang lebar 40+ m', 'Lantai beton datar (superflat slab)', 'Loading dock & utilitas kawasan'],
    metricLabel: 'Kapasitas gudang terbangun',
    metricValue: '640.000 m²',
    span: 'narrow',
  },
  {
    number: '04',
    title: 'Desain & Rancang Bangun (Design-Build)',
    summary:
      'Satu pintu kontrak dari perencanaan arsitektur, pemodelan BIM 3D untuk pencegahan bentrokan instalasi, pengurusan PBG/SLF, hingga konstruksi fisik dan pemeliharaan awal.',
    deliverables: ['Koordinasi BIM LOD 350–400', 'Optimasi biaya (value engineering)', 'Garansi struktur hingga 10 tahun'],
    metricLabel: 'Penghematan biaya variasi rata-rata',
    metricValue: '11,5%',
    span: 'wide',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'menara-sudirman-park',
    title: 'Menara Perkantoran Sudirman Park',
    category: 'Gedung',
    location: 'Jakarta Selatan',
    year: '2025',
    areaOrLength: '48.200 m²',
    client: 'PT Graha Sentosa Properti',
    duration: '22 bulan',
    contractValue: 'Rp 610 Miliar',
    outcome: 'Selesai 3 minggu lebih awal dari kontrak awal dengan sertifikasi Greenship Gold.',
    summary:
      'Menara perkantoran 28 lantai dengan 4 lapis basement di koridor bisnis utama Jakarta. Sistem curtain wall low-e dan pendingin sentral efisiensi tinggi mengurangi konsumsi energi operasional gedung sebesar 24%.',
    scope: [
      'Pekerjaan pondasi bored pile kedalaman 42 meter & dinding diafragma',
      'Struktur utama beton bertulang mutu K-500 dan core wall slipform',
      'Pemasangan fasad batu alam limestone & kaca ganda low-e',
      'Instalasi MEP lengkap termasuk BMS, genset cadangan, dan proteksi kebakaran',
    ],
    image: '/src/assets/images/project_commercial_tower_1798786183834.jpg',
    imageAlt: 'Gedung perkantoran modern Menara Perkantoran Sudirman Park berfasad batu alam dan kaca di Jakarta',
    blueprintCode: 'NKK-GDG-2025-01',
    specs: [
      { label: 'Jumlah lantai', value: '28 Lt + 4 Basement' },
      { label: 'Luas total lantai', value: '48.200 m²' },
      { label: 'Jam kerja aman', value: '2.140.000 jam' },
      { label: 'Efisiensi energi', value: '-24% beban HVAC' },
    ],
  },
  {
    id: 'jembatan-selat-barat',
    title: 'Jembatan Layang & Akses Pelabuhan Barat',
    category: 'Infrastruktur',
    location: 'Balikpapan',
    year: '2024',
    areaOrLength: '3,4 km',
    client: 'PT Trans Maritim Infrastruktur',
    duration: '30 bulan',
    contractValue: 'Rp 1,18 Triliun',
    outcome: 'Memangkas waktu tempuh angkutan logistik pelabuhan dari 55 menit menjadi 14 menit.',
    summary:
      'Jembatan cable-stayed bentang utama 380 meter dan jalan layang penghubung kawasan industri pesisir. Didesain terhadap beban gempa zona tinggi dan korosi lingkungan laut dengan pelapisan epoksi kelautan.',
    scope: [
      'Pembangunan dua pylon utama beton prategang setinggi 118 meter',
      'Pemasangan 64 kabel pancang (stay cables) berselubung HDPE anti-UV',
      'Ereksi segmen dek baja ortotropik menggunakan derrick crane laut',
      'Sistem monitoring getaran & tegangan struktural permanen',
    ],
    image: '/src/assets/images/project_toll_bridge_1798786183193.jpg',
    imageAlt: 'Foto udara jembatan cable-stayed modern melintasi perairan pesisir pada sore hari',
    blueprintCode: 'NKK-INF-2024-04',
    specs: [
      { label: 'Panjang koridor', value: '3,4 km (4 lajur)' },
      { label: 'Bentang utama', value: '380 meter' },
      { label: 'Tinggi pylon', value: '118 meter' },
      { label: 'Umur rencana', value: '100 tahun' },
    ],
  },
  {
    id: 'sentra-logistik-cikarang',
    title: 'Sentra Logistik Terpadu Cikarang',
    category: 'Industri',
    location: 'Bekasi',
    year: '2025',
    areaOrLength: '112.000 m²',
    client: 'PT Lintas Rantai Pasok Nusantara',
    duration: '14 bulan',
    contractValue: 'Rp 435 Miliar',
    outcome: 'Beroperasi penuh dengan 68 loading dock aktif dan lantai kapasitas 5 ton/m² tanpa retak susut.',
    summary:
      'Kompleks pergudangan modern dan pusat distribusi rantai dingin seluas 11,2 hektare. Dirancang menggunakan atap skylight alami dan panel surya siap pasang untuk menekan biaya listrik siang hari.',
    scope: [
      'Pemadatan tanah, drainase kolam retensi, dan perkerasan rigid apron',
      'Struktur portal baja WF bentang bebas 36 meter tanpa kolom tengah',
      'Pengecoran lantai beton superflat dengan laser screed',
      'Pekerjaan kantor operasional 2 lantai dan gerbang kontrol armada',
    ],
    image: '/src/assets/images/project_industrial_warehouse_1798786183757.jpg',
    imageAlt: 'Foto udara kompleks gudang logistik modern Sentra Logistik Terpadu Cikarang dengan dermaga muat tertata',
    blueprintCode: 'NKK-IND-2025-07',
    specs: [
      { label: 'Luas bangunan', value: '112.000 m²' },
      { label: 'Kuat lantai', value: '5,0 ton/m²' },
      { label: 'Tinggi bebas', value: '13,5 meter' },
      { label: 'Loading dock', value: '68 unit hidrolik' },
    ],
  },
  {
    id: 'rsud-harapan-surabaya',
    title: 'Gedung Rawat Inap & Diagnostik RS Harapan',
    category: 'Gedung',
    location: 'Surabaya',
    year: '2024',
    areaOrLength: '26.400 m²',
    client: 'Yayasan Kesehatan Harapan Timur',
    duration: '18 bulan',
    contractValue: 'Rp 340 Miliar',
    outcome: 'Menambah kapasitas 320 tempat tidur rawat inap dan 8 ruang operasi bertekanan negatif.',
    summary:
      'Perluasan rumah sakit tipe B dengan metode pelaksanaan minim kebisingan dan getaran agar operasional gedung lama tetap berjalan tanpa gangguan layanan pasien.',
    scope: [
      'Struktur tahan gempa 12 lantai terhubung jembatan skybridge ke gedung utama',
      'Ruang radiologi & MRI dengan perisai timbal dan beton berat',
      'Sistem tata udara HEPA, gas medis sentral, dan IPAL rumah sakit',
    ],
    blueprintCode: 'NKK-GDG-2024-09',
    specs: [
      { label: 'Kapasitas baru', value: '320 tempat tidur' },
      { label: 'Ruang operasi', value: '8 ruang modular' },
      { label: 'Luas lantai', value: '26.400 m²' },
      { label: 'Durasi kontrak', value: '18 bulan' },
    ],
  },
  {
    id: 'pabrik-pangan-gresik',
    title: 'Fasilitas Produksi Pangan Modern Gresik',
    category: 'Industri',
    location: 'Gresik',
    year: '2023',
    areaOrLength: '38.500 m²',
    client: 'PT Sari Agro Industri',
    duration: '12 bulan',
    contractValue: 'Rp 228 Miliar',
    outcome: 'Lolos audit keamanan pangan ISO 22000 pada inspeksi pertama pasca serah terima.',
    summary:
      'Bangunan pabrik pengolahan higienis dengan dinding sandwich panel, lantai epoxy food-grade anti-slip, dan jaringan utilitas uap bertekanan tinggi.',
    scope: [
      'Pekerjaan fondasi mesin produksi presisi anti-getaran',
      'Ruang produksi tertutup dengan pelapisan dinding & lantai higienis',
      'Instalasi pengolahan limbah cair industri kapasitas 1.200 m³/hari',
    ],
    blueprintCode: 'NKK-IND-2023-12',
    specs: [
      { label: 'Luas pabrik', value: '38.500 m²' },
      { label: 'Kapasitas IPAL', value: '1.200 m³/hari' },
      { label: 'Lantai produksi', value: 'Epoxy food-grade' },
      { label: 'Durasi kerja', value: '12 bulan' },
    ],
  },
  {
    id: 'underpass-kawasan-semarang',
    title: 'Underpass Simpang Industri Semarang',
    category: 'Infrastruktur',
    location: 'Semarang',
    year: '2023',
    areaOrLength: '1,2 km',
    client: 'Dinas Bina Marga Jawa Tengah',
    duration: '16 bulan',
    contractValue: 'Rp 284 Miliar',
    outcome: 'Mengurai antrean simpang padat hingga 62% pada jam sibuk pagi dan sore.',
    summary:
      'Konstruksi terowongan jalan bawah tanah dengan sistem pengalihan lalu lintas bertahap serta pompa banjir otomatis guna menjaga jalan tetap kering saat pasang tinggi pesisir.',
    scope: [
      'Pemasangan secant pile & strutting baja penahan tanah',
      'Konstruksi box culvert kedap air dan dinding penahan gravitasi',
      'Rumah pompa kapasitas tinggi dengan sensor elevasi air otomatis',
    ],
    blueprintCode: 'NKK-INF-2023-03',
    specs: [
      { label: 'Panjang segmen', value: '1,2 km' },
      { label: 'Kedalaman galian', value: '8,4 meter' },
      { label: 'Kapasitas pompa', value: '3 × 600 L/detik' },
      { label: 'Penurunan macet', value: '-62% waktu tunggu' },
    ],
  },
];

export const METHODOLOGY_PHASES: MethodologyPhase[] = [
  {
    step: '01',
    title: 'Survei, Perencanaan & BIM',
    duration: 'Minggu 1–4',
    description:
      'Penyelidikan tanah (sondir & boring), verifikasi anggaran biaya (RAB) transparan, serta pemodelan BIM 3D untuk mendeteksi potensi konflik struktur dan utilitas sejak awal.',
    output: 'Dokumen RAB final, jadwal kurva-S, dan model koordinasi BIM',
  },
  {
    step: '02',
    title: 'Rekayasa Teknis & Pengadaan',
    duration: 'Minggu 5–8',
    description:
      'Penyiapan shop drawing terperinci, penguncian harga material utama dari pabrik terverifikasi, serta uji laboratorium beton dan baja sebelum mobilisasi.',
    output: 'Shop drawing disetujui, kontrak vendor, dan jadwal kedatangan material',
  },
  {
    step: '03',
    title: 'Pelaksanaan & Pengawasan K3',
    duration: 'Sesuai jadwal kontrak',
    description:
      'Konstruksi diawasi insinyur lapangan bersertifikat dengan laporan progres mingguan bergambar, inspeksi mutu bertahap, serta protokol keselamatan kerja nol-toleransi.',
    output: 'Laporan mingguan progres, hasil uji mutu, dan catatan audit K3',
  },
  {
    step: '04',
    title: 'Uji Fungsi, Serah Terima & Garansi',
    duration: 'Masa pemeliharaan 12 bulan',
    description:
      'Commissioning seluruh sistem MEP, penyelesaian daftar periksa (punch list) bersama pemilik proyek, penyerahan dokumen as-built, serta garansi struktur jangka panjang.',
    output: 'Berita acara BAST, gambar as-built, dan sertifikat garansi resmi',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Sebelumnya kami khawatir keterlambatan akibat kondisi tanah lunak di Jakarta Selatan. Tim Nusantara Konstruksi mengajukan revisi metodologi pondasi di minggu kedua, menjaga biaya tetap sesuai plafon, dan menyerahkan gedung tiga minggu lebih cepat.',
    name: 'Hendra Wijaya',
    role: 'Direktur Pengembangan Properti',
    company: 'PT Graha Sentosa Properti',
    projectRef: 'Menara Perkantoran Sudirman Park',
  },
  {
    quote:
      'Laporan mingguan mereka sangat rapi dan berbasis data lapangan nyata—tidak ada kejutan biaya tambah-kurang di akhir proyek. Seluruh 68 loading dock kami berfungsi tepat saat puncak musim pengiriman.',
    name: 'Ratna Kusuma',
    role: 'VP Operasi & Fasilitas',
    company: 'PT Lintas Rantai Pasok Nusantara',
    projectRef: 'Sentra Logistik Terpadu Cikarang',
  },
  {
    quote:
      'Membangun gedung baru menempel di rumah sakit yang aktif penuh menuntut disiplin tinggi. Tim lapangan mereka mengelola kebisingan, debu, dan akses ambulans dengan sangat tertib selama 18 bulan pengerjaan.',
    name: 'dr. Bambang Setiawan',
    role: 'Kepala Pengadaan & Sarana',
    company: 'Yayasan Kesehatan Harapan Timur',
    projectRef: 'Gedung Rawat Inap RS Harapan',
  },
];

export const CERTIFICATIONS = [
  { code: 'ISO 9001:2015', label: 'Sistem Manajemen Mutu' },
  { code: 'ISO 45001:2018', label: 'Kesehatan & Keselamatan Kerja' },
  { code: 'ISO 14001:2015', label: 'Sistem Manajemen Lingkungan' },
  { code: 'SBU Kualifikasi B1', label: 'Konstruksi Gedung & Sipil Besar' },
  { code: 'SMK3 Kemenaker', label: 'Pencapaian Bendera Emas (93,7%)' },
];

export const OFFICES: OfficeLocation[] = [
  {
    city: 'Jakarta Pusat',
    label: 'Kantor Pusat',
    address: 'Gedung Karya Graha Lt. 12, Jl. M.H. Thamrin Kav. 48, Jakarta 10350',
    phone: '(021) 5082 4190',
    email: 'penawaran@nusantarakonstruksi.co.id',
    hours: 'Senin–Jumat, 08.30–17.30 WIB',
  },
  {
    city: 'Surabaya',
    label: 'Kantor Perwakilan Timur',
    address: 'Jl. Basuki Rahmat No. 114, Embong Kaliasin, Surabaya 60271',
    phone: '(031) 534 8820',
    email: 'timur@nusantarakonstruksi.co.id',
    hours: 'Senin–Jumat, 08.30–17.00 WIB',
  },
];
