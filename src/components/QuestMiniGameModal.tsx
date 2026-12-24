import { useState } from 'react';
import type { BucketItem } from '../types';
import { playMcClick, playTone, playXpChime } from '../utils/audio';

interface QuestMiniGameModalProps {
  quest: BucketItem;
  onComplete: (questId: string) => void;
  onClose: () => void;
}

interface ChristmasQuestion {
  question: string;
  options: string[];
  correctIdx: number;
  funFact: string;
}

const QUEST_QUESTIONS: Record<string, ChristmasQuestion> = {
  'q-tree': {
    question: 'Hiasan apa yang biasanya diletakkan di puncak paling atas pohon Natal?',
    options: ['Bintang atau Malaikat', 'Sepatu Bot Salju', 'Bola Basket'],
    correctIdx: 0,
    funFact: 'Bintang melambangkan Bintang Betlehem yang menuntun para majus di malam Natal!',
  },
  'q-cocoa': {
    question: 'Topping lembut berwarna putih apa yang paling sering ditaburkan di atas cokelat panas Natal?',
    options: ['Marshmallow', 'Kerupuk Udang', 'Irisan Lemon'],
    correctIdx: 0,
    funFact: 'Marshmallow meleleh perlahan di atas cokelat panas dan bikin rasanya makin creamy!',
  },
  'q-gingerbread': {
    question: 'Rempah utama yang memberikan aroma khas hangat pada kue jahe (Gingerbread) adalah?',
    options: ['Jahe & Kayu Manis', 'Cabai Rawit', 'Daun Pandan'],
    correctIdx: 0,
    funFact: 'Aroma jahe dan kayu manis sudah menjadi ciri khas kue musim dingin sejak berabad-abad lalu!',
  },
  'q-movies': {
    question: 'Siapa nama bocah cerdik yang tertinggal di rumah sendirian dalam film Natal klasik "Home Alone"?',
    options: ['Kevin McCallister', 'Harry Potter', 'Steve Rogers'],
    correctIdx: 0,
    funFact: 'Home Alone (1990) masih menjadi salah satu film Natal paling ikonik sepanjang masa!',
  },
  'q-card': {
    question: 'Ucapan "Merry Christmas" dalam bahasa Indonesia berarti?',
    options: ['Selamat Hari Natal', 'Selamat Tahun Baru', 'Selamat Ulang Tahun'],
    correctIdx: 0,
    funFact: 'Kartu ucapan Natal pertama kali dicetak di London pada tahun 1843!',
  },
  'q-santa': {
    question: 'Hewan apa yang menarik kereta luncur Santa Claus di malam Natal?',
    options: ['Rusa Kutub (Reindeer)', 'Beruang Kutub', 'Penguin'],
    correctIdx: 0,
    funFact: 'Salah satu rusa Santa yang paling terkenal bernama Rudolph si hidung merah!',
  },
  'q-photo': {
    question: 'Dua warna yang paling identik sebagai tema klasik dekorasi Natal adalah?',
    options: ['Merah & Hijau', 'Hitam & Abu-abu', 'Ungu & Cokelat'],
    correctIdx: 0,
    funFact: 'Hijau melambangkan pohon cemara yang tetap hidup di musim dingin, sedangkan merah melambangkan kehangatan & kasih!',
  },
  'q-jukebox': {
    question: 'Lagu Natal terkenal mana yang menceritakan bunyi lonceng kereta luncur di salju?',
    options: ['Jingle Bells', 'Happy Birthday', 'Twinkle Twinkle'],
    correctIdx: 0,
    funFact: 'Jingle Bells awalnya ditulis pada tahun 1857 untuk perayaan Thanksgiving sebelum jadi lagu Natal favorit dunia!',
  },
  'q-coop': {
    question: 'Di negara bersalju, patung salju (Snowman) biasanya diberi hidung dari apa?',
    options: ['Wortel', 'Terong', 'Pisang'],
    correctIdx: 0,
    funFact: 'Wortel oranye memberi warna cerah pada wajah putih manusia salju!',
  },
  'q-feast': {
    question: 'Kue berbentuk tongkat bergaris merah-putih dengan rasa peppermint disebut?',
    options: ['Candy Cane', 'Donat Salju', 'Martabak Manis'],
    correctIdx: 0,
    funFact: 'Candy Cane sering digantung di ranting pohon Natal sebagai hiasan sekaligus camilan manis!',
  },
  'q-candle': {
    question: 'Di malam Natal yang tenang, lilin Natal biasanya melambangkan apa?',
    options: ['Cahaya harapan & kedamaian', 'Alarm bangun pagi', 'Tanda bahaya'],
    correctIdx: 0,
    funFact: 'Cahaya lilin memberi suasana hangat dan damai saat berkumpul bersama keluarga.',
  },
  'q-charity': {
    question: 'Apa makna utama dari tradisi berbagi hadiah saat Natal?',
    options: ['Menunjukkan kasih sayang & kepedulian', 'Menghabiskan uang saja', 'Lomba pamer barang'],
    correctIdx: 0,
    funFact: 'Berbagi kebahagiaan sekecil apa pun bisa membuat Natal orang lain jadi jauh lebih berarti!',
  },
  'q-gratitude': {
    question: 'Pada tanggal berapa Hari Natal dirayakan setiap tahunnya?',
    options: ['25 Desember', '1 Januari', '31 Oktober'],
    correctIdx: 0,
    funFact: 'Malam sebelum hari Natal (24 Desember) dikenal sebagai Christmas Eve!',
  },
  'q-lights': {
    question: 'Pohon jenis apa yang paling umum digunakan sebagai pohon Natal?',
    options: ['Pohon Cemara / Pinus (Evergreen)', 'Pohon Kelapa', 'Pohon Kaktus'],
    correctIdx: 0,
    funFact: 'Pohon cemara tetap hijau sepanjang musim dingin sehingga melambangkan harapan abadi.',
  },
  'q-call': {
    question: 'Jika keluarga atau sahabat berada jauh di hari Natal, hal sederhana apa yang paling bermakna?',
    options: ['Menghubungi & memberi ucapan hangat', 'Melupakan mereka', 'Menunggu tahun depan'],
    correctIdx: 0,
    funFact: 'Satu pesan atau telepon singkat bisa menghangatkan hati orang tersayang yang sedang jauh!',
  },
  'q-newyear': {
    question: 'Setelah perayaan Natal di akhir Desember, momen besar apa yang kita sambut berikutnya?',
    options: ['Tahun Baru (New Year)', 'Musim Panas', 'Hari Kartini'],
    correctIdx: 0,
    funFact: 'Pekan antara Natal dan Tahun Baru adalah waktu terbaik untuk menyusun harapan baru!',
  },
};

const FALLBACK_QUESTION: ChristmasQuestion = {
  question: 'Apa hal terpenting yang membuat suasana Natal terasa hangat dan berkesan?',
  options: ['Kebersamaan, rasa syukur, dan kasih sayang', 'Harga kado yang mahal', 'Cuaca yang panas terik'],
  correctIdx: 0,
  funFact: 'Natal selalu tentang kehangatan hati bersama orang-orang tersayang!',
};

export function QuestMiniGameModal({ quest, onComplete, onClose }: QuestMiniGameModalProps) {
  const qData = QUEST_QUESTIONS[quest.id] ?? FALLBACK_QUESTION;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSelectOption = (idx: number) => {
    if (isCorrect) return;
    setSelectedIdx(idx);
    if (idx === qData.correctIdx) {
      setIsCorrect(true);
      playXpChime();
    } else {
      playTone(220, 0.14, 'square', 0.05);
    }
  };

  const handleFinish = () => {
    playMcClick();
    onComplete(quest.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] grid place-items-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-[#050a14]/85 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-[2] w-full max-w-[540px] rounded-xl border-[3px] border-[#5b6987] bg-[#1c2333] p-5 text-white shadow-[0_18px_45px_rgba(0,0,0,0.75)]">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between border-b-2 border-[#313c54] pb-3">
          <div>
            <div className="font-pixel text-[10px] text-[#66e6ff]">❓ TANYA JAWAB NATAL</div>
            <h3 className="font-pixel mt-1 text-[13px] text-[#ffff55]">{quest.title}</h3>
          </div>
          <button
            type="button"
            onClick={() => {
              playMcClick();
              onClose();
            }}
            className="mc-btn mc-btn-red mc-btn-xs"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>

        {/* Question Box */}
        <div className="mb-4 rounded-lg border-2 border-[#384663] bg-[#111722] p-4">
          <p className="text-[23px] leading-snug text-[#f4f7fb]">{qData.question}</p>
        </div>

        {/* Multiple Choice Options */}
        <div className="flex flex-col gap-2.5">
          {qData.options.map((opt, idx) => {
            const isPicked = selectedIdx === idx;
            const isRight = idx === qData.correctIdx;

            let btnStyle = 'border-[#3f4d6b] bg-[#161d2b] text-white hover:border-[#ffaa00] hover:bg-[#1e273a]';
            if (isCorrect && isRight) {
              btnStyle = 'border-[#55aa35] bg-[#1b3619] text-[#a3ff85]';
            } else if (isPicked && !isRight) {
              btnStyle = 'border-[#c9342c] bg-[#361616] text-[#ff9999]';
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`flex cursor-pointer items-center justify-between rounded-lg border-[3px] px-4 py-3 text-left text-[21px] transition-all ${btnStyle}`}
              >
                <span>
                  <strong className="font-pixel mr-2.5 text-[11px] text-[#ffd24d]">
                    {String.fromCharCode(65 + idx)}.
                  </strong>
                  {opt}
                </span>
                {isCorrect && isRight && <span>✅</span>}
                {isPicked && !isRight && <span>❌</span>}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {selectedIdx !== null && !isCorrect && (
          <div className="mt-3 rounded-md border border-[#c9342c]/60 bg-[#361616]/70 px-3.5 py-2 text-[19px] text-[#ffb3b3]">
            Hampir benar! Coba pilih opsi lain ya 😊
          </div>
        )}

        {isCorrect && (
          <div className="mt-4 rounded-lg border-2 border-[#4a8a38] bg-[#16291a] p-3.5">
            <div className="font-pixel mb-1 text-[11px] text-[#80ff20]">🎉 JAWABAN BENAR!</div>
            <p className="text-[19px] leading-snug text-[#d6f5d3]">{qData.funFact}</p>
            <div className="mt-3 flex justify-end">
              <button type="button" onClick={handleFinish} className="mc-btn mc-btn-green">
                ✅ Selesaikan Misi &amp; Klaim XP!
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
