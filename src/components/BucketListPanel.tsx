import { useState } from 'react';
import type { BucketItem } from '../types';
import { playMcClick, playXpChime } from '../utils/audio';

interface BucketListPanelProps {
  items: BucketItem[];
  onAdd: (item: BucketItem) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onNotify: (title: string, desc: string, icon: string) => void;
}

const CATEGORIES = ['❄️ Cozy', '🎁 Gift', '🍪 Food', '🎮 Fun', '📸 Memories'];

export function BucketListPanel({ items, onAdd, onToggle, onDelete, onNotify }: BucketListPanelProps) {
  const [text, setText] = useState('');
  const [cat, setCat] = useState('❄️ Cozy');
  const [filterCat, setFilterCat] = useState<string>('Semua');

  const doneCount = items.filter((b) => b.done).length;
  const filteredItems = filterCat === 'Semua' ? items : items.filter((b) => b.cat === filterCat);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd({
      id: 'b-' + Date.now(),
      text: text.trim(),
      cat,
      done: false,
    });
    setText('');
    playMcClick();
  };

  const handleToggle = (item: BucketItem) => {
    const nextDone = !item.done;
    onToggle(item.id);
    if (nextDone) {
      playXpChime();
      onNotify('Quest Complete! +1 XP', item.text, '🗺️');
    } else {
      playMcClick();
    }
  };

  return (
    <section role="tabpanel" aria-label="Christmas Bucket List Quests">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3.5 border-b-4 border-[#3c4559] pb-4">
        <div>
          <h2 className="font-pixel mb-1.5 text-[clamp(14px,2.2vw,20px)] text-[#ffff55] [text-shadow:2px_2px_0_#2b2b00]">
            🗺️ Christmas Bucket List Quests ({items.length})
          </h2>
          <p className="text-[20px] text-[#c5d4ec]">
            Selesaikan misi Natalmu untuk mengumpulkan XP dan naik level!
          </p>
        </div>
        <div className="font-pixel border-[3px] border-[#3f5c35] bg-[#141a24] px-3 py-2 text-[11px] text-[#80ff20]">
          {doneCount} / {items.length} Selesai
        </div>
      </div>

      {/* Add Quest Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-4 border-[3px] border-[#4d5870] bg-[#222836] p-4 shadow-[inset_0_0_0_2px_#141821]"
      >
        <div className="flex flex-wrap gap-2.5">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tambah misi Natal baru (cth: Bikin rumah roti jahe)..."
            required
            maxLength={120}
            className="min-w-[240px] flex-1 border-[3px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[21px] text-white outline-none focus:border-[#55ffff]"
          />
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            aria-label="Kategori Misi"
            className="w-full border-[3px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[21px] text-white outline-none focus:border-[#55ffff] sm:w-[170px]"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <button type="submit" className="mc-btn mc-btn-green">
            + Tambah Misi
          </button>
        </div>
      </form>

      {/* Category Filter Bar */}
      <div className="mb-4 flex flex-wrap gap-2">
        {['Semua', ...CATEGORIES].map((c) => {
          const active = filterCat === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => {
                playMcClick();
                setFilterCat(c);
              }}
              className={`mc-btn mc-btn-xs ${active ? 'mc-btn-gold' : ''}`}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* Quest List */}
      {filteredItems.length === 0 ? (
        <div className="border-[3px] border-[#4d5870] bg-[#222836] p-4 shadow-[inset_0_0_0_2px_#141821]">
          Belum ada misi pada kategori ini.
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`flex items-center gap-3 border-[3px] px-3.5 py-3 transition-colors ${
                item.done ? 'border-[#4a8a38] bg-[#18291e]' : 'border-[#3f4a61] bg-[#181e2a]'
              }`}
            >
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => handleToggle(item)}
                aria-label="Tandai selesai"
                className="h-6 w-6 shrink-0 cursor-pointer accent-[#55aa35]"
              />
              <span className="font-pixel shrink-0 border-2 border-[#4d5d7a] bg-[#273145] px-2 py-1 text-[9px] text-[#dce8ff]">
                {item.cat}
              </span>
              <span className={`flex-1 text-[22px] ${item.done ? 'text-[#93b590] line-through' : 'text-white'}`}>
                {item.text}
              </span>
              <button
                type="button"
                onClick={() => {
                  playMcClick();
                  onDelete(item.id);
                }}
                className="mc-btn mc-btn-red mc-btn-xs"
                aria-label="Hapus misi"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
