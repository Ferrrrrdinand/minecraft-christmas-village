import { useState } from 'react';
import type { BucketItem, QuestDifficulty } from '../types';
import { playMcClick, playXpChime } from '../utils/audio';
import { QuestMiniGameModal } from './QuestMiniGameModal';

interface BucketListPanelProps {
  items: BucketItem[];
  onAdd: (item: BucketItem) => void;
  onToggleObjective: (questId: string, objectiveId: string) => void;
  onCompleteAllObjectives: (questId: string) => void;
  onClaimReward: (questId: string) => void;
  onResetAll: () => void;
  onDelete: (id: string) => void;
  onNotify: (title: string, desc: string, icon: string) => void;
}

const CATEGORIES = ['❄️ Cozy', '🎁 Gift', '🍪 Food', '🎮 Fun', '📸 Memories'];
const DIFFICULTIES: QuestDifficulty[] = ['Easy', 'Medium', 'Hard', 'Epic'];

const DIFF_STYLE: Record<QuestDifficulty, string> = {
  Easy: 'border-[#4da83b] bg-[#1a3318] text-[#8cff66]',
  Medium: 'border-[#3b8fa8] bg-[#152d38] text-[#66e6ff]',
  Hard: 'border-[#d4961a] bg-[#36260d] text-[#ffd24d]',
  Epic: 'border-[#a64dff] bg-[#2a1542] text-[#d9a6ff]',
};

const DIFF_XP: Record<QuestDifficulty, number> = {
  Easy: 35,
  Medium: 60,
  Hard: 90,
  Epic: 140,
};

export function getPlayerRank(xp: number): string {
  if (xp >= 700) return "Santa's Champion";
  if (xp >= 400) return 'Taiga Hero';
  if (xp >= 150) return 'Snowy Explorer';
  return 'Novice Crafter';
}

export function BucketListPanel({
  items,
  onAdd,
  onToggleObjective,
  onCompleteAllObjectives,
  onClaimReward,
  onResetAll,
  onDelete,
  onNotify,
}: BucketListPanelProps) {
  const [activeMiniGame, setActiveMiniGame] = useState<BucketItem | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState('');
  const [briefing, setBriefing] = useState('');
  const [cat, setCat] = useState('❄️ Cozy');
  const [difficulty, setDifficulty] = useState<QuestDifficulty>('Medium');
  const [stepsText, setStepsText] = useState('');

  const [filterCat, setFilterCat] = useState<string>('Semua');
  const [filterStatus, setFilterStatus] = useState<'Semua' | 'Aktif' | 'Siap Klaim' | 'Selesai'>('Semua');

  const completedCount = items.filter((q) => q.claimed).length;
  const totalXp = items.reduce((sum, q) => (q.claimed ? sum + q.xp : sum), 0);

  const filteredItems = items.filter((q) => {
    if (filterCat !== 'Semua' && q.cat !== filterCat) return false;
    const allObjDone = q.objectives.every((o) => o.done);
    if (filterStatus === 'Aktif') return !q.claimed && !allObjDone;
    if (filterStatus === 'Siap Klaim') return !q.claimed && allObjDone;
    if (filterStatus === 'Selesai') return q.claimed;
    return true;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const parsedSteps = stepsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const objectives =
      parsedSteps.length > 0
        ? parsedSteps.map((label, idx) => ({ id: `o-${Date.now()}-${idx}`, label, done: false }))
        : [{ id: `o-${Date.now()}-0`, label: title.trim(), done: false }];

    onAdd({
      id: 'q-' + Date.now(),
      title: title.trim(),
      briefing: briefing.trim() || 'Selesaikan seluruh objektif untuk mengklaim hadiah XP!',
      cat,
      difficulty,
      xp: DIFF_XP[difficulty],
      objectives,
      claimed: false,
    });

    setTitle('');
    setBriefing('');
    setStepsText('');
    setShowAddForm(false);
    playMcClick();
    onNotify('New Mission Added!', title.trim(), '📜');
  };

  const handleClaim = (quest: BucketItem) => {
    onClaimReward(quest.id);
    playXpChime();
    onNotify(`Mission Complete! +${quest.xp} XP`, quest.title, '🏆');
  };

  return (
    <section role="tabpanel" aria-label="Christmas Mission Log">
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3.5 border-b-4 border-[#3c4559] pb-4">
        <div>
          <h2 className="font-pixel mb-1.5 text-[clamp(14px,2.2vw,20px)] text-[#ffff55] [text-shadow:2px_2px_0_#2b2b00]">
            🗺️ Christmas Mission Log ({completedCount}/{items.length})
          </h2>
          <p className="text-[20px] text-[#c5d4ec]">
            Rank: <strong className="text-[#66e6ff]">{getPlayerRank(totalXp)}</strong> • Total XP:{' '}
            <strong className="text-[#80ff20]">{totalXp} XP</strong>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              playMcClick();
              onResetAll();
              onNotify('Misi Direset!', 'Semua 16 misi siap dimainkan ulang.', '🔄');
            }}
            className="mc-btn"
            title="Reset semua progres misi"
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
            {showAddForm ? '✕ Tutup Form' : '+ Buat Misi Baru'}
          </button>
        </div>
      </div>

      {/* Collapsible Create Mission Form */}
      {showAddForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-5 flex flex-col gap-3 rounded-lg border-[3px] border-[#4d5870] bg-[#222836] p-4 shadow-[inset_0_0_0_2px_#141821]"
        >
          <h3 className="font-pixel text-[12px] text-[#ffff55]">📜 Buat Misi Natal Baru</h3>
          <div className="flex flex-wrap gap-2.5">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nama Misi (cth: Operasi Rumah Roti Jahe)..."
              required
              maxLength={80}
              className="min-w-[240px] flex-1 rounded-md border-[2px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[20px] text-white outline-none focus:border-[#55ffff]"
            />
            <select
              value={cat}
              onChange={(e) => setCat(e.target.value)}
              aria-label="Kategori Misi"
              className="rounded-md border-[2px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[20px] text-white outline-none focus:border-[#55ffff]"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as QuestDifficulty)}
              aria-label="Tingkat Kesulitan"
              className="rounded-md border-[2px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[20px] text-white outline-none focus:border-[#55ffff]"
            >
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d} (+{DIFF_XP[d]} XP)
                </option>
              ))}
            </select>
          </div>

          <input
            type="text"
            value={briefing}
            onChange={(e) => setBriefing(e.target.value)}
            placeholder="Briefing singkat misi..."
            maxLength={140}
            className="rounded-md border-[2px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[20px] text-white outline-none focus:border-[#55ffff]"
          />

          <textarea
            rows={3}
            value={stepsText}
            onChange={(e) => setStepsText(e.target.value)}
            placeholder="Daftar langkah/objektif (pisahkan per baris, opsional)..."
            className="rounded-md border-[2px] border-[#5a6680] bg-[#10141d] px-3 py-2 text-[20px] text-white outline-none focus:border-[#55ffff]"
          />

          <div className="flex justify-end">
            <button type="submit" className="mc-btn mc-btn-green">
              Simpan Misi
            </button>
          </div>
        </form>
      )}

      {/* Status & Category Filter Bars */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="font-pixel mr-1 text-[10px] text-[#a9b9d4]">Status:</span>
        {(['Semua', 'Aktif', 'Siap Klaim', 'Selesai'] as const).map((st) => (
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

      {/* Missions Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-lg border-[3px] border-[#4d5870] bg-[#222836] p-5 text-center text-[#c5d4ec]">
          Tidak ada misi yang cocok dengan filter ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredItems.map((quest) => {
            const doneSteps = quest.objectives.filter((o) => o.done).length;
            const totalSteps = quest.objectives.length;
            const allDone = totalSteps > 0 && doneSteps === totalSteps;
            const stepPct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

            return (
              <article
                key={quest.id}
                className={`flex flex-col justify-between rounded-lg border-[3px] p-4 transition-all duration-200 ${
                  quest.claimed
                    ? 'border-[#4a8a38] bg-[#16261b]/90'
                    : allDone
                    ? 'border-[#ffaa00] bg-[#292214]/90 shadow-[0_0_20px_rgba(255,170,0,0.2)]'
                    : 'border-[#3f4a61] bg-[#181e2a]/95 hover:border-[#627499]'
                }`}
              >
                <div>
                  {/* Top Badges */}
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className={`font-pixel rounded border px-2 py-0.5 text-[9px] ${DIFF_STYLE[quest.difficulty]}`}>
                        {quest.difficulty}
                      </span>
                      <span className="font-pixel rounded border border-[#4d5d7a] bg-[#273145] px-2 py-0.5 text-[9px] text-[#dce8ff]">
                        {quest.cat}
                      </span>
                    </div>
                    <span className="font-pixel text-[10px] text-[#80ff20]">+{quest.xp} XP</span>
                  </div>

                  {/* Title & Briefing */}
                  <h3 className={`font-pixel mb-1.5 text-[12px] leading-relaxed ${quest.claimed ? 'text-[#a3d49c]' : 'text-white'}`}>
                    {quest.claimed ? '✓ ' : ''}
                    {quest.title}
                  </h3>
                  <p className="mb-3 text-[19px] leading-snug text-[#b9c8e0]">{quest.briefing}</p>

                  {/* Sub-objectives */}
                  <div className="mb-3 space-y-1.5 rounded-md border border-[#2d364a] bg-[#111620] p-2.5">
                    <div className="mb-1 flex items-center justify-between text-[16px] text-[#9eb0cc]">
                      <span>Objektif Misi</span>
                      <span className="font-pixel text-[9px] text-[#66e6ff]">
                        {doneSteps}/{totalSteps}
                      </span>
                    </div>
                    {quest.objectives.map((obj) => (
                      <label
                        key={obj.id}
                        className="flex cursor-pointer items-center gap-2.5 rounded px-1 py-0.5 hover:bg-white/5"
                      >
                        <input
                          type="checkbox"
                          checked={obj.done}
                          disabled={quest.claimed}
                          onChange={() => {
                            playMcClick();
                            onToggleObjective(quest.id, obj.id);
                          }}
                          className="h-4 w-4 shrink-0 cursor-pointer accent-[#55aa35]"
                        />
                        <span className={`text-[19px] leading-tight ${obj.done ? 'text-[#89b584] line-through' : 'text-[#e8f0fc]'}`}>
                          {obj.label}
                        </span>
                      </label>
                    ))}
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#1e2533]">
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${stepPct}%`,
                          backgroundColor: quest.claimed ? '#55aa35' : allDone ? '#ffaa00' : '#38bdf8',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playMcClick();
                        setActiveMiniGame(quest);
                      }}
                      className="mc-btn mc-btn-green mc-btn-xs"
                    >
                      {quest.claimed || allDone ? '🎮 Main Lagi' : '🎮 Mainkan Misi'}
                    </button>

                    {quest.claimed ? (
                      <span className="font-pixel text-[10px] text-[#80ff20]">🏆 Diklaim</span>
                    ) : (
                      allDone && (
                        <button type="button" onClick={() => handleClaim(quest)} className="mc-btn mc-btn-gold mc-btn-xs">
                          🎁 Klaim +{quest.xp} XP
                        </button>
                      )
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      playMcClick();
                      onDelete(quest.id);
                    }}
                    className="mc-btn mc-btn-red mc-btn-xs"
                    aria-label="Hapus misi"
                  >
                    ✕
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {activeMiniGame && (
        <QuestMiniGameModal
          quest={activeMiniGame}
          onComplete={(id) => {
            onCompleteAllObjectives(id);
            onNotify('Objektif Selesai!', 'Klik Klaim XP untuk mengambil hadiahmu!', '🎁');
          }}
          onClose={() => setActiveMiniGame(null)}
        />
      )}
    </section>
  );
}
