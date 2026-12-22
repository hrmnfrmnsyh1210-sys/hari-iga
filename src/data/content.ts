export const ASSETS = {
  heroPurpleOcean: '/src/assets/images/hero_purple_ocean_1797950615145.jpg',
  letterLavenderBloom: '/src/assets/images/letter_lavender_bloom_1797950616108.jpg',
  concertMagicDoor: '/src/assets/images/concert_magic_door_1797950616490.jpg',
  ticketBackdrop: '/src/assets/images/mikrokosmos_ticket_bg_1797950616315.jpg',
} as const;

export interface WishItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  body: string;
  constellation: Array<{ x: number; y: number; r: number }>;
  links: Array<[number, number]>;
}

export interface PrepItem {
  id: string;
  label: string;
  note: string;
}

export const LETTER_PARAGRAPHS: string[] = [
  'Hari ini, dua puluh dua Desember, dunia berhenti sejenak untuk mengucapkan terima kasih kepada sosok-sosok yang memberi dengan tulus tanpa pernah banyak meminta. Bagi banyak orang, Hari Ibu selalu tentang rumah—tetapi bagi kami di ruang kuliah, Ibu adalah sosok yang membuat ilmu, disiplin, dan perjalanan belajar terasa jauh lebih hangat dan manusiawi.',
  'Menyandang gelar M.Kom dan berdiri di depan kelas tentu penuh dengan logika, algoritma, teori, dan jadwal yang padat. Namun hal yang paling membekas dari Ibu jauh melampaui materi di layar presentasi: kesabaran Ibu ketika membimbing, ketenangan Ibu saat menjawab pertanyaan yang rumit, dan cara Ibu selalu mendorong kami percaya pada kemampuan sendiri. Tidak ada kurikulum yang seanggun ketulusan seorang pendidik.',
  'Dan ada satu hal yang membuat Hari Ibu tahun ini terasa sangat istimewa. Besok, Ibu akhirnya berangkat menuju panggung konser yang sudah lama dinanti. Ribuan cahaya ungu akan berkumpul di satu langit yang sama—dan besok bukan giliran Ibu berdiri di depan kelas menjelaskan teori, melainkan giliran Ibu berdiri bebas di tengah lautan cahaya, merayakan mimpi dan kebahagiaan diri sendiri.',
  'Besok, biarkan semua jadwal kuliah, tumpukan tugas, revisi, dan layar laptop beristirahat sejenak. Kenakan pakaian paling nyaman, siapkan suara terbaik, dan jangan ragu meneteskan air mata haru saat lagu favorit mulai dimainkan. Jika tujuh musisi di panggung itu mengajarkan jutaan orang arti mencintai diri sendiri, maka besok adalah saat terbaik bagi Ibu untuk menerima kembali seluruh energi baik yang selama ini Ibu bagikan.',
  'Terima kasih telah menjadi dosen yang bukan hanya tajam dalam ilmu, tetapi juga begitu hangat dalam sikap. Semoga perjalanan Ibu menuju konser besok dimudahkan sejak berangkat sampai kembali pulang dengan selamat, membawa cerita paling indah yang akan selalu jadi senyum tersendiri di sela-sela kesibukan mengajar nanti.',
];

export const SEVEN_WISHES: WishItem[] = [
  {
    id: 'energi',
    index: '01',
    title: 'Langkah yang Ringan & Sehat',
    subtitle: 'Untuk tenaga penuh dari pagi sampai encore',
    body: 'Semoga tubuh Ibu selalu segar, kaki kuat berjalan menuju gerbang stadion, dan jantung hanya berdebar karena rasa bahagia yang tak tertahan.',
    constellation: [
      { x: 30, y: 78, r: 2.5 },
      { x: 64, y: 52, r: 3.5 },
      { x: 96, y: 66, r: 2 },
      { x: 132, y: 38, r: 4 },
      { x: 170, y: 58, r: 2.5 },
    ],
    links: [
      [0, 1],
      [1, 2],
      [1, 3],
      [3, 4],
    ],
  },
  {
    id: 'ruang-sendiri',
    index: '02',
    title: 'Waktu Sepenuhnya untuk Ibu',
    subtitle: 'Karena pendidik juga pantas dirayakan',
    body: 'Besok bukan tentang jadwal kuliah, revisi, penilaian, atau ruang kelas. Besok adalah ruang hening yang indah tempat Ibu merayakan diri sendiri dengan sepenuh hati.',
    constellation: [
      { x: 34, y: 56, r: 2.5 },
      { x: 74, y: 34, r: 3 },
      { x: 112, y: 76, r: 3.5 },
      { x: 148, y: 42, r: 2.5 },
      { x: 172, y: 70, r: 2 },
    ],
    links: [
      [0, 1],
      [1, 3],
      [0, 2],
      [2, 4],
    ],
  },
  {
    id: 'perjalanan',
    index: '03',
    title: 'Perjalanan yang Teduh & Aman',
    subtitle: 'Dari berangkat hingga kembali pulang',
    body: 'Semoga jalanan bersahabat, antrean mengalir lancar, cuaca sejuk menemani, dan setiap pertemuan di sepanjang perjalanan menghadirkan senyum ramah.',
    constellation: [
      { x: 26, y: 80, r: 2.2 },
      { x: 62, y: 64, r: 3 },
      { x: 100, y: 50, r: 3.8 },
      { x: 138, y: 38, r: 3 },
      { x: 174, y: 26, r: 2.5 },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  {
    id: 'nyanyi',
    index: '04',
    title: 'Suara yang Puas Bernyanyi',
    subtitle: 'Dari bait pertama hingga lampu menyala',
    body: 'Lepaskan semua fanchant, nyanyikan setiap lirik tanpa ragu, dan tertawalah selebar mungkin bersama lautan penggemar yang berbagi rasa cinta yang sama.',
    constellation: [
      { x: 38, y: 36, r: 2.5 },
      { x: 72, y: 72, r: 3.5 },
      { x: 102, y: 48, r: 4 },
      { x: 136, y: 74, r: 2.5 },
      { x: 168, y: 34, r: 3 },
    ],
    links: [
      [0, 2],
      [1, 2],
      [2, 3],
      [2, 4],
    ],
  },
  {
    id: 'mikrokosmos',
    index: '05',
    title: 'Kenangan Seindah Mikrokosmos',
    subtitle: 'Cahaya kecil yang awet selamanya',
    body: 'Malam itu mungkin selesai dalam hitungan jam, tetapi hangatnya akan menetap bertahun-tahun—menjadi kisah favorit setiap kali Ibu membutuhkan jeda di tengah kesibukan kampus.',
    constellation: [
      { x: 42, y: 62, r: 3 },
      { x: 78, y: 30, r: 2.2 },
      { x: 108, y: 58, r: 4.2 },
      { x: 140, y: 82, r: 2.5 },
      { x: 166, y: 40, r: 3 },
    ],
    links: [
      [0, 1],
      [0, 2],
      [1, 2],
      [2, 3],
      [2, 4],
    ],
  },
  {
    id: 'mimpi',
    index: '06',
    title: 'Mimpi yang Terus Dinyalakan',
    subtitle: 'Selalu ada hal baik yang menanti',
    body: 'Terima kasih telah membuktikan bahwa gelar, ilmu, dan tanggung jawab tidak pernah memadamkan rasa kagum. Semoga selalu ada konser, perjalanan, dan kegembiraan baru untuk Ibu.',
    constellation: [
      { x: 34, y: 70, r: 2.5 },
      { x: 76, y: 68, r: 3 },
      { x: 100, y: 30, r: 4 },
      { x: 126, y: 68, r: 3 },
      { x: 166, y: 66, r: 2.5 },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 3],
    ],
  },
  {
    id: 'borahae',
    index: '07',
    title: 'Rasa Hormat yang Tak Pernah Padam',
    subtitle: 'Ungu adalah warna percaya sampai akhir',
    body: 'Seperti arti warna terakhir di pelangi, semoga Ibu selalu dikelilingi rasa percaya, apresiasi tulus, dan kehangatan yang tetap tinggal jauh setelah lampu panggung padam. Borahae.',
    constellation: [
      { x: 32, y: 44, r: 2.5 },
      { x: 66, y: 74, r: 3 },
      { x: 100, y: 54, r: 4.5 },
      { x: 134, y: 74, r: 3 },
      { x: 168, y: 44, r: 2.5 },
      { x: 100, y: 24, r: 2.5 },
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [0, 5],
      [4, 5],
      [5, 2],
    ],
  },
];

export const CONCERT_PREP_ITEMS: PrepItem[] = [
  {
    id: 'ticket-id',
    label: 'Tiket konser & kartu identitas asli',
    note: 'Pastikan sudah tersimpan di kantong yang paling mudah dijangkau.',
  },
  {
    id: 'lightstick',
    label: 'Lightstick & baterai cadangan',
    note: 'Siap menerangi lautan ungu dari lagu pembuka sampai penutup.',
  },
  {
    id: 'powerbank',
    label: 'Powerbank terisi penuh & kabel',
    note: 'Supaya semua momen terbaik terekam tanpa panik baterai habis.',
  },
  {
    id: 'comfort',
    label: 'Sepatu paling nyaman & jaket tipis',
    note: 'Siaga untuk berdiri lama, berjalan jauh, dan udara malam stadion.',
  },
  {
    id: 'hydration',
    label: 'Permen pelega tenggorokan & air minum',
    note: 'Rahasia penting supaya suara Ibu tetap prima sampai lagu encore.',
  },
  {
    id: 'happy-heart',
    label: 'Hati yang ringan dan siap bahagia penuh',
    note: 'Semua jadwal kuliah, tugas, dan email boleh menunggu—besok sepenuhnya milik Ibu.',
  },
];
