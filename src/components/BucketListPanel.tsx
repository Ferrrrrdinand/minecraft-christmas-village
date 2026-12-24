import { useState } from 'react';
import type { BucketItem, QuestionMode } from '../types';
import { playMcClick, playXpChime } from '../utils/audio';
import { FernovaLogo } from './FernovaLogo';
import { QuestMiniGameModal } from './QuestMiniGameModal';

interface BucketListPanelProps {
  items: BucketItem[];
  hearts: number;
  maxHearts: number;
  regenCountdown: string | null;
  onWrongAnswer: () => void;
  onAdd: (item: BucketItem) => void;
  onCompleteAndClaim: (questId: string) => void;
  onResetAll: () => void;
  onDelete: (id: string) => void;
  onNotify: (title: string, desc: string, icon: string) => void;
}

const CATEGORIES = ['❄️ Cozy', '🎁 Gift', '🍪 Food', '🎮 Fun', '📸 Memories'];

export const MAX_LEVEL = 5;
export const XP_PER_LEVEL = 100;
export const MAX_LEVEL_XP = (MAX_LEVEL - 1) * XP_PER_LEVEL; // 400 XP -> Lv. 5 (MAX)

export function getLevelInfo(totalXp: number): { level: number; isMax: boolean; pct: number; rank: string } {
  const level = Math.min(MAX_LEVEL, Math.floor(totalXp / XP_PER_LEVEL) + 1);
  const isMax = level >= MAX_LEVEL;
  const pct = isMax ? 100 : totalXp % XP_PER_LEVEL;
  const ranks = [
    'Novice Crafter',
    'Snowy Explorer',
    'Taiga Hero',
    'Winter Guardian',
    "Santa's Legend",
  ];
  return { level, isMax, pct, rank: ranks[level - 1] };
}

const SOCIAL_REWARD_QUOTES = [
  {
    quote:
      'Natal bukan tentang seberapa megah hadiahnya, tapi seberapa hangat hati kita berbagi cahaya di tengah dinginnya musim.',
    tags: '#MerryChristmas #Fernova #IdeasCraftEvolve #ChristmasVibes',
  },
  {
    quote:
      'Bangun kebahagiaanmu blok demi blok, syukuri setiap langkah tahun ini, dan sambut hari esok yang lebih terang. Selamat Natal!',
    tags: '#SelamatNatal #MinecraftChristmas #Fernova #YourIdeasToday',
  },
  {
    quote:
      'Secangkir cokelat hangat, tawa keluarga, dan hati yang penuh syukur—itulah definisi kemewahan sejati di Malam Natal.',
    tags: '#ChristmasEve #WarmthAndWonder #Fernova #HolidaySpirit',
  },
];

export function BucketListPanel({
  items,
  hearts,
  maxHearts,
  regenCountdown,
  onWrongAnswer,
  onAdd,
  onCompleteAndClaim,
  onResetAll,
  onDelete,
  onNotify,
}: BucketListPanelProps) {
  const [activeQuest, setActiveQuest] = useState<BucketItem | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  // Custom question form state
  const [title, setTitle] = useState('');
  const [cat, setCat] = useState('❄️ Cozy');
  const [mode, setMode] = useState<QuestionMode>('choice');
  const [question, setQuestion] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [typedAns, setTypedAns] = useState('');

  const [filterCat, setFilterCat] = useState<string>('Semua');
  const [filterStatus, setFilterStatus] = useState<'Semua' | 'Belum Dijawab' | 'Selesai'>('Semua');
  const [filterMode, setFilterMode] = useState<'Semua' | 'Pilihan Ganda' | 'Ketik'>('Semua');

  const [rewardQuoteIdx, setRewardQuoteIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const completedCount = items.filter((q) => q.claimed).length;
  const totalXp = items.reduce((sum, q) => (q.claimed ? sum + q.xp : sum), 0);
  const { level, isMax, rank } = getLevelInfo(totalXp);

  const filteredItems = items.filter((q) => {
    if (filterCat !== 'Semua' && q.cat !== filterCat) return false;
    if (filterStatus === 'Belum Dijawab' && q.claimed) return false;
    if (filterStatus === 'Selesai' && !q.claimed) return false;
    if (filterMode === 'Pilihan Ganda' && q.mode !== 'choice') return false;
    if (filterMode === 'Ketik' && q.mode !== 'text') return false;
    return true;
  });

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !question.trim()) return;

    const newItem: BucketItem = {
      id: 'qz-custom-' + Date.now(),
      title: title.trim(),
      briefing: mode === 'choice' ? 'Pertanyaan Pilihan Ganda' : 'Pertanyaan Isian Singkat',
      cat,
      difficulty: mode === 'choice' ? 'Easy' : 'Medium',
      xp: mode === 'choice' ? 20 : 25,
      mode,
      question: question.trim(),
      options: mode === 'choice' ? [optA.trim() || 'Benar', optB.trim() || 'Salah 1', optC.trim() || 'Salah 2'] : undefined,
      correctIdx: mode === 'choice' ? 0 : undefined,
      acceptedAnswers:
        mode === 'text'
          ? typedAns
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : undefined,
      funFact: 'Hebat! Kamu berhasil menjawab pertanyaan buatanmu sendiri!',
      objectives: [{ id: `obj-${Date.now()}`, label: 'Jawab pertanyaan Natal', done: false }],
      claimed: false,
    };

    onAdd(newItem);
    setTitle('');
    setQuestion('');
    setOptA('');
    setOptB('');
    setOptC('');
    setTypedAns('');
    setShowAddForm(false);
    playMcClick();
    onNotify('Pertanyaan Ditambahkan!', newItem.title, '❓');
  };

  const handleCompleteAndClaim = (questId: string) => {
    const target = items.find((q) => q.id === questId);
    const prevLevel = getLevelInfo(totalXp).level;
    onCompleteAndClaim(questId);
    if (target && !target.claimed) {
      const nextLevel = getLevelInfo(totalXp + target.xp).level;
      playXpChime();
      if (nextLevel > prevLevel && nextLevel === MAX_LEVEL) {
        onNotify('🎉 MAX LEVEL 5 REACHED!', 'Hadiah Quote Sosial Media Terbuka!', '🏆');
      } else if (nextLevel > prevLevel) {
        onNotify(`LEVEL UP! Lv. ${nextLevel}`, `Rank: ${getLevelInfo(totalXp + target.xp).rank}`, '⭐');
      } else {
        onNotify(`+${target.xp} XP Diperoleh!`, target.title, '✅');
      }
    }
  };

  const activeReward = SOCIAL_REWARD_QUOTES[rewardQuoteIdx % SOCIAL_REWARD_QUOTES.length];
  const shareText = `"${activeReward.quote}"\n— Crafted with FERNOVA\n\n${activeReward.tags}`;

  const handleCopyQuote = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      playXpChime();
      setCopied(true);
      onNotify('Quote Tersalin!', 'Siap di-paste ke Instagram, TikTok, atau X!', '📋');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section role="tabpanel" aria-label="Christmas Quiz Quests">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3.5 border-b-4 border-[#3c4559] pb-4">
        <div>
          <h2 className="font-pixel mb-1.5 text-[clamp(14px,2.2vw,20px)] text-[#ffff55] [text-shadow:2px_2px_0_#2b2b00]">
            🗺️ Christmas Trivia Quests ({completedCount}/{items.length})
          </h2>
          <p className="text-[20px] text-[#c5d4ec]">
            Level: <strong className="text-[#80ff20]">Lv. {level}/{MAX_LEVEL} {isMax ? '(MAX)' : ''}</strong> •{' '}
            <strong className="text-[#66e6ff]">{rank}</strong> •{' '}
            <strong className="text-[#ffd24d]">{totalXp} XP</strong>
          </p>
          <p className="mt-1 text-[18px] text-[#ffb3b3]">
            Nyawa: {Array.from({ length: maxHearts }).map((_, i) => (i < hearts ? '❤️' : '🖤')).join('')}{' '}
            ({hearts}/{maxHearts})
            {regenCountdown ? ` • +1 ❤️ dalam ${regenCountdown} (1 hati/jam)` : ' • Penuh!'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              playMcClick();
              onResetAll();
              onNotify('Misi Direset!', 'Semua 50 pertanyaan siap dijawab ulang.', '🔄');
            }}
            className="mc-btn"
          >
            🔄 Reset Misi
          </button>
          <button
            type="button"
            onClick={() => {
              playMcClick();
              setShowAddForm((prev) => !prev);
            }}
            className="mc-btn mc-btn-green"
          >
            {showAddForm ? '✕ Tutup Form' : '+ Tambah Pertanyaan'}
          </button>
        </div>
      </div>

      {/* LEVEL 5 GRAND REWARD CARD (SOCIAL MEDIA QUOTE) */}
      <div
        className={`mb-6 rounded-xl border-[3px] p-5 transition-all ${
          isMax
            ? 'border-[#FF8A3D] bg-gradient-to-br from-[#0B1F44] via-[#132952] to-[#1a2236] shadow-[0_0_28px_rgba(59,130,246,0.3)]'
            : 'border-[#3d4a66] bg-[#141a26]'
        }`}
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="font-pixel text-[11px] text-[#ffd24d]">
            {isMax ? '🏆 HADIAH LEVEL 5 (MAX) TERBUKA!' : '🔒 HADIAH LEVEL 5 (MAX): QUOTE SOSIAL MEDIA'}
          </div>
          <span className="font-pixel text-[10px] text-[#7ae8ff]">
            {Math.min(totalXp, MAX_LEVEL_XP)} / {MAX_LEVEL_XP} XP
          </span>
        </div>

        {!isMax ? (
          <div>
            <p className="mb-2.5 text-[19px] text-[#c5d4ec]">
              Jawab pertanyaan Natal (Pilihan Ganda atau Ketik) untuk mengumpulkan <strong>{MAX_LEVEL_XP} XP</strong> dan mencapai <strong>Level 5 (MAX)</strong> guna membuka Quote Keren siap post ke media sosial!
            </p>
            <div className="h-3 w-full overflow-hidden rounded-full border border-[#3a4663] bg-[#0b101a]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${Math.min(100, Math.round((totalXp / MAX_LEVEL_XP) * 100))}%`,
                  background: 'linear-gradient(90deg, #3B82F6 0%, #FF8A3D 100%)',
                }}
              />
            </div>
          </div>
        ) : (
          <div>
            {/* Shareable Quote Card */}
            <div className="mb-4 rounded-xl border-2 border-[#3B82F6]/50 bg-[#071329]/90 p-5 text-center shadow-inner">
              <div className="mb-3 flex justify-center">
                <FernovaLogo compact showTagline />
              </div>
              <blockquote className="mb-3 text-[clamp(22px,3vw,28px)] font-bold leading-snug text-white">
                &ldquo;{activeReward.quote}&rdquo;
              </blockquote>
              <p className="font-sans text-[13px] tracking-wide text-[#7ae8ff]">{activeReward.tags}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playMcClick();
                  setRewardQuoteIdx((p) => (p + 1) % SOCIAL_REWARD_QUOTES.length);
                }}
                className="mc-btn"
              >
                🔄 Ganti Pilihan Quote
              </button>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={handleCopyQuote} className="mc-btn mc-btn-gold">
                  {copied ? '✅ Tersalin!' : '📋 Copy Quote & Hashtags'}
                </button>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mc-btn mc-btn-green inline-block no-underline"
                >
                  🐦 Post ke X
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mc-btn inline-block no-underline"
                >
                  💬 Share WA
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Collapsible Add Question Form */}
      {showAddForm && (
        <form
          onSubmit={handleSubmitCustom}
          className="mb-5 flex flex-col gap-3 rounded-lg border-[3px] border-[#4d5870] bg-[#222836] p-4 shadow-[inset_0_0_0_2px_#141821]"
        >
          <h3 className="font-pixel text-[12px] text-[#ffff55]">❓ Tambah Pertanyaan Natal Baru</h3>
          <div className="flex flex-wrap gap-2.5">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Judul Pertanyaan..."
              required
              maxLength={60}
              className="min-w-[200px] flex-1 rounded-md border-[2px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[20px] text-white outline-none focus:border-[#55ffff]"
            />
            <select
              value={cat}
              onChange={(e) => setCat(e.target.value)}
              className="rounded-md border-[2px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[20px] text-white outline-none focus:border-[#55ffff]"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as QuestionMode)}
              className="rounded-md border-[2px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[20px] text-white outline-none focus:border-[#55ffff]"
            >
              <option value="choice">❓ Pilihan Ganda (+20 XP)</option>
              <option value="text">⌨️ Ketik Jawaban (+25 XP)</option>
            </select>
          </div>

          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Tulis pertanyaan seputar Natal..."
            required
            maxLength={180}
            className="rounded-md border-[2px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[20px] text-white outline-none focus:border-[#55ffff]"
          />

          {mode === 'choice' ? (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <input
                type="text"
                value={optA}
                onChange={(e) => setOptA(e.target.value)}
                placeholder="Opsi A (Jawaban Benar)"
                required
                className="rounded-md border-[2px] border-[#4a8a38] bg-[#10141d] px-3 py-2 text-[19px] text-white outline-none"
              />
              <input
                type="text"
                value={optB}
                onChange={(e) => setOptB(e.target.value)}
                placeholder="Opsi B"
                required
                className="rounded-md border-[2px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[19px] text-white outline-none"
              />
              <input
                type="text"
                value={optC}
                onChange={(e) => setOptC(e.target.value)}
                placeholder="Opsi C"
                required
                className="rounded-md border-[2px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[19px] text-white outline-none"
              />
            </div>
          ) : (
            <input
              type="text"
              value={typedAns}
              onChange={(e) => setTypedAns(e.target.value)}
              placeholder="Jawaban benar (pisahkan koma jika >1, cth: salju, snow)"
              required
              className="rounded-md border-[2px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[20px] text-white outline-none focus:border-[#55ffff]"
            />
          )}

          <div className="flex justify-end">
            <button type="submit" className="mc-btn mc-btn-green">
              Simpan Pertanyaan
            </button>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="mb-2.5 flex flex-wrap items-center gap-2">
        <span className="font-pixel mr-1 text-[10px] text-[#a9b9d4]">Status:</span>
        {(['Semua', 'Belum Dijawab', 'Selesai'] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => {
              playMcClick();
              setFilterStatus(st);
            }}
            className={`mc-btn mc-btn-xs ${filterStatus === st ? 'mc-btn-green' : ''}`}
          >
            {st}
          </button>
        ))}

        <span className="font-pixel ml-2 mr-1 text-[10px] text-[#a9b9d4]">Tipe:</span>
        {(['Semua', 'Pilihan Ganda', 'Ketik'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              playMcClick();
              setFilterMode(m);
            }}
            className={`mc-btn mc-btn-xs ${filterMode === m ? 'mc-btn-gold' : ''}`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="font-pixel mr-1 text-[10px] text-[#a9b9d4]">Kategori:</span>
        {['Semua', ...CATEGORIES].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              playMcClick();
              setFilterCat(c);
            }}
            className={`mc-btn mc-btn-xs ${filterCat === c ? 'mc-btn-gold' : ''}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Questions Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-lg border-[3px] border-[#4d5870] bg-[#222836] p-5 text-center text-[#c5d4ec]">
          Tidak ada pertanyaan yang cocok dengan filter ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {filteredItems.map((quest) => (
            <article
              key={quest.id}
              className={`flex flex-col justify-between rounded-lg border-[3px] p-4 transition-all duration-200 ${
                quest.claimed
                  ? 'border-[#4a8a38] bg-[#16261b]/90'
                  : 'border-[#3f4a61] bg-[#181e2a]/95 hover:border-[#627499]'
              }`}
            >
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-pixel rounded border border-[#4d5d7a] bg-[#273145] px-2 py-0.5 text-[9px] text-[#dce8ff]">
                      {quest.cat}
                    </span>
                    <span
                      className={`font-pixel rounded border px-2 py-0.5 text-[9px] ${
                        quest.mode === 'text'
                          ? 'border-[#3b8fa8] bg-[#152d38] text-[#66e6ff]'
                          : 'border-[#4da83b] bg-[#1a3318] text-[#8cff66]'
                      }`}
                    >
                      {quest.mode === 'text' ? '⌨️ Ketik' : '❓ Pilihan'}
                    </span>
                  </div>
                  <span className="font-pixel text-[10px] text-[#80ff20]">+{quest.xp} XP</span>
                </div>

                <h3 className={`font-pixel mb-1.5 text-[12px] leading-relaxed ${quest.claimed ? 'text-[#a3d49c]' : 'text-white'}`}>
                  {quest.claimed ? '✅ ' : '🔒 '}
                  {quest.title}
                </h3>
                <p className="mb-3 text-[19px] leading-snug text-[#c5d4ec]">{quest.question}</p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    playMcClick();
                    setActiveQuest(quest);
                  }}
                  className={`mc-btn mc-btn-xs ${quest.claimed ? '' : 'mc-btn-green'}`}
                >
                  {quest.claimed ? '❓ Jawab Lagi' : '❓ Jawab Pertanyaan'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playMcClick();
                    onDelete(quest.id);
                  }}
                  className="mc-btn mc-btn-red mc-btn-xs"
                  aria-label="Hapus pertanyaan"
                >
                  ✕
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {activeQuest && (
        <QuestMiniGameModal
          quest={activeQuest}
          hearts={hearts}
          maxHearts={maxHearts}
          regenCountdown={regenCountdown}
          onWrongAnswer={onWrongAnswer}
          onCompleteAndClaim={handleCompleteAndClaim}
          onClose={() => setActiveQuest(null)}
        />
      )}
    </section>
  );
}
