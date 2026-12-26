import { useState } from 'react';
import type { MemoryItem } from '../types';
import { playMcClick, playXpChime } from '../utils/audio';

interface MemoriesPanelProps {
  memories: MemoryItem[];
  onAdd: (item: MemoryItem) => void;
  onDelete: (id: string) => void;
  onNotify: (title: string, desc: string, icon: string) => void;
}

const ICON_OPTIONS = [
  { value: '🎄', label: '🎄 Pohon Natal' },
  { value: '⛄', label: '⛄ Manusia Salju' },
  { value: '🎁', label: '🎁 Kado Spesial' },
  { value: '🔥', label: '🔥 Perapian Hangat' },
  { value: '🍪', label: '🍪 Kue & Cokelat' },
  { value: '⭐', label: '⭐ Bintang Malam' },
];

export function MemoriesPanel({ memories, onAdd, onDelete, onNotify }: MemoriesPanelProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [icon, setIcon] = useState('🎄');
  const [desc, setDesc] = useState('');

  const handleOpen = () => {
    playMcClick();
    setModalOpen(true);
  };

  const handleClose = () => {
    playMcClick();
    setModalOpen(false);
    setTitle('');
    setDate('');
    setIcon('🎄');
    setDesc('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date.trim() || !desc.trim()) return;
    onAdd({
      id: 'm-' + Date.now(),
      title: title.trim(),
      date: date.trim(),
      icon,
      desc: desc.trim(),
    });
    playXpChime();
    onNotify('Memory Stored!', title.trim(), icon);
    handleClose();
  };

  return (
    <section role="tabpanel" aria-label="Christmas Memories Chest">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3.5 border-b-4 border-[#3c4559] pb-4">
        <div>
          <h2 className="font-pixel mb-1.5 text-[clamp(14px,2.2vw,20px)] text-[#ffff55] [text-shadow:2px_2px_0_#2b2b00]">
            📖 Christmas Memories Chest
          </h2>
          <p className="text-[20px] text-[#c5d4ec]">
            Simpan momen hangat Natal &amp; musim dinginmu di dalam peti kenangan.
          </p>
        </div>
        <button type="button" onClick={handleOpen} className="mc-btn mc-btn-green">
          + Tambah Kenangan
        </button>
      </div>

      {memories.length === 0 ? (
        <div className="border-[3px] border-[#4d5870] bg-[#222836] p-4 shadow-[inset_0_0_0_2px_#141821]">
          Peti kenangan masih kosong. Klik &quot;+ Tambah Kenangan&quot; untuk mengisinya!
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {memories.map((mem) => (
            <article
              key={mem.id}
              className="flex flex-col overflow-hidden rounded-lg border-[3px] border-[#6b4924] bg-[#2b2118] shadow-[inset_0_0_0_2px_#473018] transition-all duration-200 hover:-translate-y-1 hover:border-[#ffaa00]"
            >
              {mem.image && (
                <div className="relative h-40 w-full overflow-hidden border-b-[3px] border-[#473018]">
                  <img
                    src={mem.image}
                    alt={mem.title}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <span className="font-pixel absolute right-2 top-2 rounded bg-black/65 px-2 py-1 text-[9px] text-[#ffaa00] backdrop-blur-xs">
                    {mem.date}
                  </span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-4">
                <div className="mb-2.5 flex items-start justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-md border-[2px] border-[#8a6439] bg-[#3f3021] text-[24px]">
                    {mem.icon}
                  </div>
                  {!mem.image && (
                    <span className="font-pixel rounded bg-black/35 px-2 py-1 text-[9px] text-[#ffaa00]">
                      {mem.date}
                    </span>
                  )}
                </div>
                <h3 className="font-pixel mb-2 text-[12px] leading-relaxed text-white">{mem.title}</h3>
                <p className="flex-1 text-[20px] leading-snug text-[#e2d5c3]">{mem.desc}</p>
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      playMcClick();
                      onDelete(mem.id);
                    }}
                    className="mc-btn mc-btn-red mc-btn-xs"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center overflow-y-auto p-3 sm:p-4" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-[#050a14]/80" onClick={handleClose} />
          <div className="relative z-[2] my-auto max-h-[88dvh] w-full max-w-[520px] overflow-y-auto border-[3px] border-[#4d5870] bg-[#222836] p-4 shadow-[inset_0_0_0_2px_#141821]">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-pixel text-[13px] text-[#ffff55]">📖 Tambah Kenangan Natal</h3>
              <button type="button" onClick={handleClose} className="mc-btn mc-btn-red mc-btn-xs" aria-label="Tutup">
                ✕
              </button>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
              <label className="font-pixel text-[10px] text-[#c5d4ec]">Judul Kenangan</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="cth: Malam Natal Pertama di Rumah"
                required
                maxLength={60}
                className="w-full border-[3px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[21px] text-white outline-none focus:border-[#55ffff]"
              />

              <div className="flex flex-wrap gap-2.5">
                <div className="flex flex-1 flex-col gap-1.5">
                  <label className="font-pixel text-[10px] text-[#c5d4ec]">Tanggal / Tahun</label>
                  <input
                    type="text"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="cth: 25 Des 2025"
                    required
                    maxLength={30}
                    className="w-full border-[3px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[21px] text-white outline-none focus:border-[#55ffff]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1.5">
                  <label className="font-pixel text-[10px] text-[#c5d4ec]">Ikon Pixel</label>
                  <select
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    className="w-full border-[3px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[21px] text-white outline-none focus:border-[#55ffff]"
                  >
                    {ICON_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <label className="font-pixel text-[10px] text-[#c5d4ec]">Cerita Singkat</label>
              <textarea
                rows={4}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Ceritakan momen berkesanmu..."
                required
                maxLength={320}
                className="w-full border-[3px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[21px] text-white outline-none focus:border-[#55ffff]"
              />

              <div className="mt-2 flex justify-end gap-2.5">
                <button type="button" onClick={handleClose} className="mc-btn">
                  Batal
                </button>
                <button type="submit" className="mc-btn mc-btn-green">
                  Simpan ke Chest
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
