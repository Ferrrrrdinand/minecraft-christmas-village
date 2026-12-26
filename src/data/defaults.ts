import type { BucketItem, MemoryItem, QuoteItem, TrackItem } from '../types';
import { CHRISTMAS_50_QUESTIONS } from './questions';

export const DEFAULT_MEMORIES: MemoryItem[] = [
  {
    id: 'm1',
    title: 'Malam Natal di Snowy Taiga',
    date: '24 Des 2025',
    icon: '🎄',
    image: '/images/hero-village.jpg',
    desc: 'Menghias pohon cemara dengan lampu glowstone sambil menunggu salju turun di luar jendela.',
  },
  {
    id: 'm2',
    title: 'Cokelat Panas Dekat Furnace',
    date: '25 Des 2025',
    icon: '🔥',
    image: '/images/memory-cocoa.jpg',
    desc: 'Minum cokelat hangat dan makan kue jahe bersama keluarga setelah seharian bermain salju.',
  },
  {
    id: 'm3',
    title: 'Membuka Peti Kado Pertama',
    date: '25 Des 2025',
    icon: '🎁',
    image: '/images/memory-fireplace.jpg',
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

export const DEFAULT_BUCKET_LIST: BucketItem[] = CHRISTMAS_50_QUESTIONS;

export const CHRISTMAS_TRACKS: TrackItem[] = [
  {
    id: 'yt-jazz-fireplace',
    title: 'Cozy Christmas Jazz by the Fireplace',
    artist: 'peace and piano • YouTube Christmas Vibes',
    color: '#ff4444',
    youtubeId: 'GdZv8-MGEfI',
  },
  {
    id: 'yt-lofi-christmas',
    title: 'Christmas Lofi — 8 Hours of Cozy Holiday Music',
    artist: 'Lofi Girl • YouTube Christmas Vibes',
    color: '#55ff55',
    youtubeId: 'suoo5_h3KWU',
  },
  {
    id: 'yt-cozy-winter',
    title: 'Cozy Winter Music • Lofi Beats to Relax To',
    artist: 'Lofi Girl • Snowy Taiga Ambience',
    color: '#55ffff',
    youtubeId: 'inmtIsvuLQ0',
  },
  {
    id: 'yt-piano-carols',
    title: 'Instrumental Christmas Piano Covers',
    artist: 'Soothing Relaxation • Classic Carols',
    color: '#ffdd44',
    youtubeId: 'ncjuqj0WN6s',
  },
];
