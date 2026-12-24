import { useState } from 'react';
import type { QuoteItem } from '../types';
import { playMcClick, playXpChime } from '../utils/audio';

interface QuotesPanelProps {
  quotes: QuoteItem[];
  onAdd: (item: QuoteItem) => void;
  onDelete: (id: string) => void;
  onNotify: (title: string, desc: string, icon: string) => void;
}

export function QuotesPanel({ quotes, onAdd, onDelete, onNotify }: QuotesPanelProps) {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('');

  const safeIdx = quotes.length > 0 ? featuredIdx % quotes.length : 0;
  const activeQuote = quotes[safeIdx];

  const handlePrev = () => {
    playMcClick();
    if (quotes.length === 0) return;
    setFeaturedIdx((safeIdx - 1 + quotes.length) % quotes.length);
  };

  const handleNext = () => {
    playMcClick();
    if (quotes.length === 0) return;
    setFeaturedIdx((safeIdx + 1) % quotes.length);
  };

  const handleRandom = () => {
    playMcClick();
    if (quotes.length <= 1) return;
    let next = safeIdx;
    while (next === safeIdx) {
      next = Math.floor(Math.random() * quotes.length);
    }
    setFeaturedIdx(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const finalAuthor = author.trim() || 'Crafter';
    onAdd({
      id: 'q-' + Date.now(),
      text: text.trim(),
      author: finalAuthor,
    });
    setFeaturedIdx(0);
    setText('');
    setAuthor('');
    playXpChime();
    onNotify('Oak Sign Placed!', `Quote oleh ${finalAuthor}`, '🪧');
  };

  return (
    <section role="tabpanel" aria-label="Enchanted Quotes & Oak Signs">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3.5 border-b-4 border-[#3c4559] pb-4">
        <div>
          <h2 className="font-pixel mb-1.5 text-[clamp(14px,2.2vw,20px)] text-[#ffff55] [text-shadow:2px_2px_0_#2b2b00]">
            🪧 Enchanted Quotes &amp; Oak Signs ({quotes.length})
          </h2>
          <p className="text-[20px] text-[#c5d4ec]">
            Kutipan hangat Natal di atas papan kayu Minecraft. Ambil inspirasi atau tulis milikmu!
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handlePrev} className="mc-btn" title="Quote Sebelumnya">
            ◀ Prev
          </button>
          <button type="button" onClick={handleRandom} className="mc-btn mc-btn-gold">
            ✨ Acak Quote
          </button>
          <button type="button" onClick={handleNext} className="mc-btn" title="Quote Berikutnya">
            Next ▶
          </button>
        </div>
      </div>

      {/* Featured Oak Sign */}
      <div className="mb-6 flex flex-col items-center">
        <div
          className="w-full max-w-[740px] border-[5px] border-[#6b4924] px-7 py-6 text-center text-[#241405] shadow-[0_8px_0_rgba(0,0,0,0.45)]"
          style={{
            background: 'repeating-linear-gradient(0deg, #b88b52, #b88b52 22px, #966c3c 22px, #966c3c 25px)',
          }}
        >
          <div className="mb-2 flex items-center justify-between" aria-hidden="true">
            <span className="h-2.5 w-2.5 bg-[#3d2812]" />
            <span className="font-pixel text-[9px] text-[#4f2d0d]">
              Sign #{quotes.length > 0 ? safeIdx + 1 : 0} / {quotes.length}
            </span>
            <span className="h-2.5 w-2.5 bg-[#3d2812]" />
          </div>
          <blockquote className="mb-3 text-[clamp(24px,3vw,30px)] font-bold leading-snug">
            &ldquo;{activeQuote ? activeQuote.text : 'Tambahkan quote Natal pertamamu di bawah!'}&rdquo;
          </blockquote>
          <cite className="font-pixel block text-[11px] not-italic text-[#4f2d0d]">
            — {activeQuote ? activeQuote.author : 'Oak Sign'}
          </cite>
        </div>
        <div className="h-7 w-6 border-x-4 border-l-[#3f2810] border-r-[#8a6236] bg-[#6b4924]" aria-hidden="true" />
      </div>

      {/* Add Quote Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-5 border-[3px] border-[#4d5870] bg-[#222836] p-4 shadow-[inset_0_0_0_2px_#141821]"
      >
        <h3 className="font-pixel mb-3 text-[12px] text-white">Tulis Quote Baru di Papan Kayu</h3>
        <div className="flex flex-wrap gap-2.5">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tulis pesan atau quote Natal..."
            required
            maxLength={180}
            className="min-w-[240px] flex-1 border-[3px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[21px] text-white outline-none focus:border-[#55ffff]"
          />
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Nama / Penulis"
            maxLength={40}
            className="w-full border-[3px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[21px] text-white outline-none focus:border-[#55ffff] sm:w-[180px]"
          />
          <button type="submit" className="mc-btn mc-btn-green">
            Pasang Sign
          </button>
        </div>
      </form>

      {/* Quotes Wall */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {quotes.map((q, idx) => {
          const isFeatured = idx === safeIdx;
          return (
            <div
              key={q.id}
              className={`flex flex-col justify-between gap-2.5 border-4 p-3.5 text-[#221304] transition-transform hover:-translate-y-0.5 ${
                isFeatured ? 'border-[#ffdd44] bg-[#b0834b]' : 'border-[#6b4924] bg-[#9f7542]'
              }`}
            >
              <p className="text-[21px] leading-snug">&ldquo;{q.text}&rdquo;</p>
              <div className="font-pixel flex items-center justify-between gap-2 text-[9px] text-[#4a2a0c]">
                <span className="truncate">— {q.author}</span>
                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      playMcClick();
                      setFeaturedIdx(idx);
                    }}
                    className="mc-btn mc-btn-xs"
                  >
                    {isFeatured ? 'Aktif' : 'Tampilkan'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playMcClick();
                      onDelete(q.id);
                      setFeaturedIdx(0);
                    }}
                    className="mc-btn mc-btn-red mc-btn-xs"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
