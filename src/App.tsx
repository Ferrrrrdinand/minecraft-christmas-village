import { useCallback, useEffect, useRef, useState } from 'react';
import { BucketListPanel, getPlayerRank } from './components/BucketListPanel';
import { FernovaLogo } from './components/FernovaLogo';
import { HeroScene } from './components/HeroScene';
import { HotbarNav } from './components/HotbarNav';
import { MemoriesPanel } from './components/MemoriesPanel';
import { QuotesPanel } from './components/QuotesPanel';
import { SnowCanvas } from './components/SnowCanvas';
import { SongJukeboxPanel } from './components/SongJukeboxPanel';
import { DEFAULT_BUCKET_LIST, DEFAULT_MEMORIES, DEFAULT_QUOTES } from './data/defaults';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { AdvancementState, BucketItem, MemoryItem, QuoteItem, TabId } from './types';
import { playMcClick } from './utils/audio';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('memories');
  const [memories, setMemories] = useLocalStorage<MemoryItem[]>('mc_christmas_memories_v3', DEFAULT_MEMORIES);
  const [quotes, setQuotes] = useLocalStorage<QuoteItem[]>('mc_christmas_quotes_v2', DEFAULT_QUOTES);
  const [bucketItems, setBucketItems] = useLocalStorage<BucketItem[]>('mc_christmas_bucket_v3', DEFAULT_BUCKET_LIST);

  const [toast, setToast] = useState<AdvancementState>({
    visible: false,
    title: 'Advancement Made!',
    desc: 'Christmas Spirit Unlocked',
    icon: '★',
  });
  const toastTimerRef = useRef<number | null>(null);

  const showAdvancement = useCallback((title: string, desc: string, icon = '★') => {
    setToast({ visible: true, title, desc, icon });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3200);
  }, []);

  const handleSelectTab = useCallback((tab: TabId) => {
    playMcClick();
    setActiveTab(tab);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (document.activeElement as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === '1') handleSelectTab('memories');
      if (e.key === '2') handleSelectTab('song');
      if (e.key === '3') handleSelectTab('quotes');
      if (e.key === '4') handleSelectTab('bucketlist');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSelectTab]);

  const totalXp = bucketItems.reduce((sum, q) => (q.claimed ? sum + q.xp : sum), 0);
  const level = Math.floor(totalXp / 100) + 1;
  const levelProgressPct = totalXp % 100;
  const playerRank = getPlayerRank(totalXp);

  return (
    <>
      <SnowCanvas />

      {/* Minecraft Advancement Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed top-[18px] z-[120] flex min-w-[300px] max-w-[360px] items-center gap-3.5 rounded-lg border-[3px] border-[#555555] bg-[#212121]/95 px-4 py-3 shadow-[inset_0_0_0_2px_#111111,0_10px_24px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-all duration-300 ${
          toast.visible ? 'right-[18px]' : '-right-[420px]'
        }`}
      >
        <div className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-md border-[2px] border-[#7a7a7a] bg-[#3a3a3a] text-[22px] text-[#ffff55]">
          {toast.icon}
        </div>
        <div>
          <div className="font-pixel mb-1 text-[11px] text-[#ffff55]">{toast.title}</div>
          <div className="text-[19px] leading-none text-white">{toast.desc}</div>
        </div>
      </div>

      <HeroScene />

      <HotbarNav activeTab={activeTab} onSelect={handleSelectTab} />

      <main className="relative z-10 mx-auto max-w-[1040px] px-4">
        <div className="rounded-xl border-[3px] border-[#555555] bg-[#181e2c]/90 p-6 shadow-[inset_0_0_0_2px_#2a2a2a,0_16px_36px_rgba(0,0,0,0.55)] backdrop-blur-sm">
          {activeTab === 'memories' && (
            <MemoriesPanel
              memories={memories}
              onAdd={(item) => setMemories((prev) => [item, ...prev])}
              onDelete={(id) => setMemories((prev) => prev.filter((m) => m.id !== id))}
              onNotify={showAdvancement}
            />
          )}

          {activeTab === 'song' && <SongJukeboxPanel onNotify={showAdvancement} />}

          {activeTab === 'quotes' && (
            <QuotesPanel
              quotes={quotes}
              onAdd={(item) => setQuotes((prev) => [item, ...prev])}
              onDelete={(id) => setQuotes((prev) => prev.filter((q) => q.id !== id))}
              onNotify={showAdvancement}
            />
          )}

          {activeTab === 'bucketlist' && (
            <BucketListPanel
              items={bucketItems}
              onAdd={(item) => setBucketItems((prev) => [item, ...prev])}
              onToggleObjective={(questId, objectiveId) =>
                setBucketItems((prev) =>
                  prev.map((q) =>
                    q.id === questId
                      ? {
                          ...q,
                          objectives: q.objectives.map((o) =>
                            o.id === objectiveId ? { ...o, done: !o.done } : o
                          ),
                        }
                      : q
                  )
                )
              }
              onCompleteAllObjectives={(questId) =>
                setBucketItems((prev) =>
                  prev.map((q) =>
                    q.id === questId
                      ? { ...q, objectives: q.objectives.map((o) => ({ ...o, done: true })) }
                      : q
                  )
                )
              }
              onClaimReward={(questId) =>
                setBucketItems((prev) =>
                  prev.map((q) => (q.id === questId ? { ...q, claimed: true } : q))
                )
              }
              onResetAll={() => setBucketItems(DEFAULT_BUCKET_LIST)}
              onDelete={(id) => setBucketItems((prev) => prev.filter((b) => b.id !== id))}
              onNotify={showAdvancement}
            />
          )}
        </div>
      </main>

      {/* Official Fernova Floating Brand Watermark */}
      <div
        className="pointer-events-none fixed bottom-[86px] right-4 z-[42] select-none rounded-lg border border-[#3B82F6]/35 bg-[#0B1F44]/80 px-3 py-1.5 shadow-lg backdrop-blur-sm"
        aria-hidden="true"
      >
        <FernovaLogo compact />
      </div>

      {/* Bottom XP HUD Footer */}
      <footer className="fixed inset-x-0 bottom-0 z-[45] border-t-[3px] border-[#3e475c] bg-[#0c1018]/95 px-4 pb-2 pt-2.5 text-center backdrop-blur-sm">
        <div className="mx-auto mb-1 flex max-w-[760px] flex-wrap items-center justify-center gap-2.5 md:flex-nowrap md:gap-3">
          <div className="hidden shrink-0 text-sm tracking-[2px] md:block" aria-label="Christmas Spirit">
            ❤️❤️❤️❤️❤️
          </div>
          <div className="font-pixel shrink-0 text-[11px] text-[#80ff20]">Lv. {level}</div>
          <div className="h-3.5 min-w-[160px] flex-1 overflow-hidden rounded-full border-2 border-[#3d3d3d] bg-[#111111]">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${levelProgressPct}%`,
                background: 'linear-gradient(180deg, #aaff55 0%, #80ff20 60%, #44aa11 100%)',
              }}
            />
          </div>
          <div className="shrink-0 text-[17px] text-[#cbd8ee]">
            {totalXp} XP • {playerRank}
          </div>
        </div>
        <p className="text-[16px] text-[#8294b3]">
          <span className="font-sans text-[12px] font-semibold tracking-widest text-[#E5E7EB]">FERNOVA</span>{' '}
          <span className="text-[#FF8A3D]">•</span> Ideas, Craft, Evolve • Minecraft Christmas Edition
        </p>
      </footer>
    </>
  );
}

export default App;
