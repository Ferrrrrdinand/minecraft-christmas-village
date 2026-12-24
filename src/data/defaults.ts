import type { BucketItem, MemoryItem, QuoteItem, TrackItem } from '../types';

export const DEFAULT_MEMORIES: MemoryItem[] = [
  {
    id: 'm1',
    title: 'Malam Natal di Snowy Taiga',
    date: '24 Des 2025',
    icon: '🎄',
    desc: 'Menghias pohon cemara dengan lampu glowstone sambil menunggu salju turun di luar jendela.',
  },
  {
    id: 'm2',
    title: 'Cokelat Panas Dekat Furnace',
    date: '25 Des 2025',
    icon: '🔥',
    desc: 'Minum cokelat hangat dan makan kue jahe bersama keluarga setelah seharian bermain salju.',
  },
  {
    id: 'm3',
    title: 'Membuka Peti Kado Pertama',
    date: '25 Des 2025',
    icon: '🎁',
    desc: 'Kejutan pagi hari di bawah pohon Natal—rasanya seperti menemukan diamond di kedalaman Y=-58!',
  },
];

export const DEFAULT_QUOTES: QuoteItem[] = [
  {
    id: 'q1',
    text: 'Natal bukan hanya tentang membuka kado, tapi membuka hati untuk kebahagiaan sederhana.',
    author: 'Steve • Snowy Village',
  },
  {
    id: 'q2',
    text: 'Di tengah malam paling dingin, kehangatan selalu datang dari orang-orang yang kita sayangi.',
    author: 'Alex • Cozy Cabin',
  },
  {
    id: 'q3',
    text: 'Bangunlah kenangan indah blok demi blok, karena momen kecil hari ini adalah harta karun esok hari.',
    author: 'Villager #25',
  },
  {
    id: 'q4',
    text: 'May your days be merry, bright, and full of diamonds under the Christmas tree!',
    author: 'Santa Crafter',
  },
  {
    id: 'q5',
    text: 'Salju tidak pernah jatuh untuk merusak, ia datang untuk menyelimuti dunia dengan ketenangan baru.',
    author: 'Penjaga Mercusuar Taiga',
  },
  {
    id: 'q6',
    text: 'Lampu kecil di pohon Natal mengajarkan kita bahwa secercah cahaya cukup untuk mengusir gelap.',
    author: 'Redstone Engineer',
  },
  {
    id: 'q7',
    text: 'Hadiah terbaik di bawah pohon Natal bukanlah barang mahal, melainkan waktu dan tawa bersama.',
    author: 'Keluarga Oakwood',
  },
  {
    id: 'q8',
    text: 'Even the coldest winter night melts away when shared with a warm mug and a kind heart.',
    author: 'Snow Golem Guardian',
  },
  {
    id: 'q9',
    text: 'Bersyukurlah atas setiap langkah tahun ini—yang berat menguatkan, yang indah menjadi kenangan.',
    author: 'Catatan Akhir Tahun',
  },
  {
    id: 'q10',
    text: 'Natal adalah pengingat bahwa harapan selalu lahir kembali, seberapa pun panjangnya musim dingin.',
    author: 'Bintang Utara',
  },
  {
    id: 'q11',
    text: 'Secangkir cokelat panas, api unggun yang menyala, dan orang terkasih—itulah definisi rumah.',
    author: 'Perapian Hangat',
  },
  {
    id: 'q12',
    text: 'Peace on earth begins with a gentle smile and a forgiving heart this Christmas Eve.',
    author: 'Midnight Choir',
  },
  {
    id: 'q13',
    text: 'Jangan tunggu momen sempurna untuk bahagia; ciptakan kehangatanmu sendiri hari ini.',
    author: 'Petualang Biome Salju',
  },
  {
    id: 'q14',
    text: 'Setiap keping salju itu unik, sama seperti setiap doa dan harapan baik yang kita kirimkan di malam Natal.',
    author: 'Winter Chronicler',
  },
  {
    id: 'q15',
    text: 'Semoga damai, sukacita, dan kesehatan selalu menyertai langkahmu menuju tahun yang baru.',
    author: 'Selamat Hari Natal 2026',
  },
];

export const DEFAULT_BUCKET_LIST: BucketItem[] = [
  { id: 'b1', text: 'Menghias pohon Natal dengan lampu hangat & ornamen favorit', cat: '❄️ Cozy', done: true },
  { id: 'b2', text: 'Membuat cokelat panas dengan marshmallow dan kayu manis', cat: '🍪 Food', done: false },
  { id: 'b3', text: 'Memanggang kue jahe (gingerbread) atau kue kering Natal', cat: '🍪 Food', done: false },
  { id: 'b4', text: 'Menonton maraton film Natal klasik sambil selimutan', cat: '🎮 Fun', done: false },
  { id: 'b5', text: 'Menyiapkan kado dan menulis kartu ucapan tulisan tangan', cat: '🎁 Gift', done: false },
  { id: 'b6', text: 'Tukar kado (Secret Santa) bersama keluarga atau sahabat', cat: '🎁 Gift', done: false },
  { id: 'b7', text: 'Foto malam Natal di depan pohon untuk disimpan di Memories', cat: '📸 Memories', done: false },
  { id: 'b8', text: 'Mendengarkan playlist lagu Natal sambil bersantai di malam hari', cat: '❄️ Cozy', done: false },
  { id: 'b9', text: 'Main board game atau Minecraft bareng di malam Natal', cat: '🎮 Fun', done: false },
  { id: 'b10', text: 'Makan malam spesial Natal bersama orang-orang terdekat', cat: '🍪 Food', done: false },
  { id: 'b11', text: 'Menyalakan lilin aromaterapi atau lampu kamar temaram yang hangat', cat: '❄️ Cozy', done: false },
  { id: 'b12', text: 'Berbagi kebaikan atau donasi kecil untuk sesama yang membutuhkan', cat: '🎁 Gift', done: false },
  { id: 'b13', text: 'Menulis 3 hal paling disyukuri sepanjang tahun ini', cat: '📸 Memories', done: false },
  { id: 'b14', text: 'Jalan-jalan malam melihat dekorasi lampu Natal di kota/mal', cat: '🎮 Fun', done: false },
  { id: 'b15', text: 'Menelpon atau video call keluarga/teman yang jauh di hari Natal', cat: '📸 Memories', done: false },
  { id: 'b16', text: 'Menyiapkan resolusi & harapan baik untuk tahun baru', cat: '❄️ Cozy', done: false },
];

export const CHRISTMAS_TRACKS: TrackItem[] = [
  {
    id: 'disc-jingle',
    title: 'Jingle Bells (8-Bit Spruce)',
    artist: 'Disc "12-25" • Note Block Mix',
    color: '#ff4444',
    tempoMs: 240,
    notes: [
      ['E4', 1], ['E4', 1], ['E4', 2],
      ['E4', 1], ['E4', 1], ['E4', 2],
      ['E4', 1], ['G4', 1], ['C4', 1.5], ['D4', 0.5], ['E4', 3], ['R', 1],
      ['F4', 1], ['F4', 1], ['F4', 1.5], ['F4', 0.5],
      ['F4', 1], ['E4', 1], ['E4', 1], ['E4', 0.5], ['E4', 0.5],
      ['E4', 1], ['D4', 1], ['D4', 1], ['E4', 1], ['D4', 2], ['G4', 2],
    ],
  },
  {
    id: 'disc-wish',
    title: 'We Wish You a Merry Christmas',
    artist: 'Disc "Taiga" • Chiptune Choir',
    color: '#55ff55',
    tempoMs: 270,
    notes: [
      ['D4', 1],
      ['G4', 1], ['G4', 0.5], ['A4', 0.5], ['G4', 0.5], ['F4', 0.5],
      ['E4', 1], ['E4', 1], ['E4', 1],
      ['A4', 1], ['A4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 0.5],
      ['F4', 1], ['D4', 1], ['D4', 1],
      ['B4', 1], ['B4', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5],
      ['G4', 1], ['E4', 1], ['D4', 0.5], ['D4', 0.5],
      ['E4', 1], ['A4', 1], ['F4', 1], ['G4', 3],
    ],
  },
  {
    id: 'disc-silent',
    title: 'Silent Night (Snowy Lullaby)',
    artist: 'Disc "Frost" • Music Box',
    color: '#55ffff',
    tempoMs: 360,
    notes: [
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['D5', 2], ['D5', 1], ['B4', 3],
      ['C5', 2], ['C5', 1], ['G4', 3],
      ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1],
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
    ],
  },
  {
    id: 'disc-deck',
    title: 'Deck the Halls (Redstone Remix)',
    artist: 'Disc "Glow" • Festive Arcade',
    color: '#ffdd44',
    tempoMs: 220,
    notes: [
      ['G5', 1.5], ['F5', 0.5], ['E5', 1], ['D5', 1],
      ['C5', 1], ['D5', 1], ['E5', 1], ['C5', 1],
      ['D5', 0.5], ['E5', 0.5], ['F5', 0.5], ['D5', 0.5], ['E5', 1.5], ['D5', 0.5],
      ['C5', 1], ['B4', 1], ['C5', 2],
      ['G5', 1.5], ['F5', 0.5], ['E5', 1], ['D5', 1],
      ['C5', 1], ['D5', 1], ['E5', 1], ['C5', 1],
    ],
  },
];
