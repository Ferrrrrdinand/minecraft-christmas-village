import { useCallback, useEffect, useRef, useState } from 'react';
import { AuthModal, type PlayerAccount } from './components/AuthModal';
import { BucketListPanel, getLevelInfo, MAX_LEVEL } from './components/BucketListPanel';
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

const MAX_HEARTS = 5;
const HEART_REGEN_MS = 60 * 60 * 1000; // 1 jam per 1 hati

interface HeartsState {
  hearts: number;
  nextRegenAt: number | null;
}

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

function readPlayerData<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writePlayerData<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('memories');
  const [memories, setMemories] = useLocalStorage<MemoryItem[]>('mc_christmas_memories_v3', DEFAULT_MEMORIES);
  const [quotes, setQuotes] = useLocalStorage<QuoteItem[]>('mc_christmas_quotes_v2', DEFAULT_QUOTES);

  // Player Auth State
  const [accounts, setAccounts] = useLocalStorage<Record<string, PlayerAccount>>('mc_christmas_accounts_v1', {});
  const [currentUser, setCurrentUser] = useLocalStorage<string | null>('mc_christmas_current_user_v1', null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const playerKeyPrefix = currentUser ? `mc_christmas_player_${currentUser.toLowerCase()}` : 'mc_christmas_guest';

  const [bucketItems, setBucketItems] = useState<BucketItem[]>(() =>
    readPlayerData(`${playerKeyPrefix}_quests_v1`, DEFAULT_BUCKET_LIST)
  );
  const [heartsState, setHeartsState] = useState<HeartsState>(() =>
    readPlayerData(`${playerKeyPrefix}_hearts_v1`, { hearts: MAX_HEARTS, nextRegenAt: null })
  );
  const [nowMs, setNowMs] = useState(() => Date.now());

  // Load player-specific quests & hearts when switching user
  useEffect(() => {
    setBucketItems(readPlayerData(`${playerKeyPrefix}_quests_v1`, DEFAULT_BUCKET_LIST));
    setHeartsState(
      readPlayerData(`${playerKeyPrefix}_hearts_v1`, { hearts: MAX_HEARTS, nextRegenAt: null })
    );
  }, [playerKeyPrefix]);

  // Persist player-specific quests & hearts
  useEffect(() => {
    writePlayerData(`${playerKeyPrefix}_quests_v1`, bucketItems);
  }, [playerKeyPrefix, bucketItems]);

  useEffect(() => {
    writePlayerData(`${playerKeyPrefix}_hearts_v1`, heartsState);
  }, [playerKeyPrefix, heartsState]);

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
    }, 3400);
  }, []);

  // Heart regeneration tick (1 heart per 1 hour)
  useEffect(() => {
    const syncHearts = () => {
      const current = Date.now();
      setNowMs(current);
      setHeartsState((prev) => {
        if (prev.hearts >= MAX_HEARTS) {
          return prev.nextRegenAt !== null ? { hearts: MAX_HEARTS, nextRegenAt: null } : prev;
        }
        if (prev.nextRegenAt === null) {
          return { ...prev, nextRegenAt: current + HEART_REGEN_MS };
        }
        if (current < prev.nextRegenAt) return prev;

        const gained = 1 + Math.floor((current - prev.nextRegenAt) / HEART_REGEN_MS);
        const nextHearts = Math.min(MAX_HEARTS, prev.hearts + gained);
        const nextRegenAt =
          nextHearts >= MAX_HEARTS ? null : prev.nextRegenAt + gained * HEART_REGEN_MS;
        return { hearts: nextHearts, nextRegenAt };
      });
    };

    syncHearts();
    const interval = window.setInterval(syncHearts, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleWrongAnswer = useCallback(() => {
    setHeartsState((prev) => {
      if (prev.hearts <= 0) return prev;
      const nextHearts = prev.hearts - 1;
      const nextRegenAt = prev.nextRegenAt ?? Date.now() + HEART_REGEN_MS;
      return { hearts: nextHearts, nextRegenAt };
    });
  }, []);

  const regenText =
    heartsState.hearts < MAX_HEARTS && heartsState.nextRegenAt !== null
      ? formatCountdown(heartsState.nextRegenAt - nowMs)
      : null;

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
  const { level, isMax, pct, rank } = getLevelInfo(totalXp);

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

      {/* Player Account Bar */}
      <div className="relative z-10 mx-auto mb-3 flex max-w-[1040px] flex-wrap items-center justify-between gap-2 px-4">
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#3c4863] bg-[#121826]/90 px-3.5 py-1.5 text-[18px] text-[#dbe8ff]">
          <span>{currentUser ? `👤 Pemain: ${currentUser}` : '👤 Mode Tamu (Belum Login)'}</span>
          {currentUser && (
            <span className="rounded bg-[#1b3619] px-2 py-0.5 text-[15px] text-[#80ff20]">
              ✓ Data Tersimpan
            </span>
          )}
        </div>
        <div className="flex gap-2">
          {currentUser ? (
            <>
              <button
                type="button"
                onClick={() => {
                  playMcClick();
                  setAuthModalOpen(true);
                }}
                className="mc-btn mc-btn-xs"
              >
                🔄 Ganti Akun
              </button>
              <button
                type="button"
                onClick={() => {
                  playMcClick();
                  setCurrentUser(null);
                  showAdvancement('Logout Berhasil', 'Kembali ke Mode Tamu.', '👋');
                }}
                className="mc-btn mc-btn-red mc-btn-xs"
              >
                Keluar
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                playMcClick();
                setAuthModalOpen(true);
              }}
              className="mc-btn mc-btn-gold mc-btn-xs"
            >
              🔐 Login / Daftar Pemain
            </button>
          )}
        </div>
      </div>

      <main className="relative z-10 mx-auto max-w-[1040px] px-4">
        <div className="rounded-xl border-[3px] border-[#555555] bg-[#181e2c]/95 p-6 shadow-[inset_0_0_0_2px_#2a2a2a,0_16px_36px_rgba(0,0,0,0.55)]">
          {activeTab === 'memories' && (
            <MemoriesPanel
              memories={memories}
              onAdd={(item) => setMemories((prev) => [item, ...prev])}
              onDelete={(id) => setMemories((prev) => prev.filter((m) => m.id !== id))}
              onNotify={showAdvancement}
            />
          )}

          <div className={activeTab === 'song' ? 'block' : 'hidden'}>
            <SongJukeboxPanel onNotify={showAdvancement} />
          </div>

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
              hearts={heartsState.hearts}
              maxHearts={MAX_HEARTS}
              regenCountdown={regenText}
              onWrongAnswer={handleWrongAnswer}
              onAdd={(item) => setBucketItems((prev) => [item, ...prev])}
              onCompleteAndClaim={(questId) =>
                setBucketItems((prev) =>
                  prev.map((q) =>
                    q.id === questId
                      ? {
                          ...q,
                          objectives: q.objectives.map((o) => ({ ...o, done: true })),
                          claimed: true,
                        }
                      : q
                  )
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

      {/* Bottom XP & Hearts HUD Footer */}
      <footer className="fixed inset-x-0 bottom-0 z-[45] border-t-[3px] border-[#3e475c] bg-[#0c1018]/95 px-4 pb-2 pt-2.5 text-center backdrop-blur-sm">
        <div className="mx-auto mb-1 flex max-w-[820px] flex-wrap items-center justify-center gap-2.5 md:flex-nowrap md:gap-3">
          <div className="flex shrink-0 items-center gap-1.5 text-sm tracking-[1px]" aria-label={`Hati: ${heartsState.hearts} dari ${MAX_HEARTS}`}>
            <span>
              {Array.from({ length: MAX_HEARTS })
                .map((_, idx) => (idx < heartsState.hearts ? '❤️' : '🖤'))
                .join('')}
            </span>
            {regenText && <span className="text-[15px] text-[#ffb3b3]">+1 ({regenText})</span>}
          </div>
          <div className="font-pixel shrink-0 text-[11px] text-[#80ff20]">
            Lv. {level}/{MAX_LEVEL} {isMax ? 'MAX' : ''}
          </div>
          <div className="h-3.5 min-w-[140px] flex-1 overflow-hidden rounded-full border-2 border-[#3d3d3d] bg-[#111111]">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${pct}%`,
                background: isMax
                  ? 'linear-gradient(90deg, #3B82F6 0%, #FF8A3D 100%)'
                  : 'linear-gradient(180deg, #aaff55 0%, #80ff20 60%, #44aa11 100%)',
              }}
            />
          </div>
          <div className="shrink-0 text-[17px] text-[#cbd8ee]">
            {totalXp} XP • {rank}
          </div>
        </div>
        <p className="text-[16px] text-[#8294b3]">
          <span className="font-sans text-[12px] font-semibold tracking-widest text-[#E5E7EB]">FERNOVA</span>{' '}
          <span className="text-[#FF8A3D]">•</span> Ideas, Craft, Evolve • Minecraft Christmas Edition
        </p>
      </footer>

      {authModalOpen && (
        <AuthModal
          accounts={accounts}
          onLoginSuccess={(uname) => {
            setCurrentUser(uname);
            showAdvancement('Selamat Datang!', `Login sebagai ${uname}`, '👤');
          }}
          onRegisterSuccess={(acc) => {
            setAccounts((prev) => ({ ...prev, [acc.username.toLowerCase()]: acc }));
            setCurrentUser(acc.username);
            showAdvancement('Akun Dibuat!', `Selamat bermain, ${acc.username}!`, '🚀');
          }}
          onClose={() => setAuthModalOpen(false)}
        />
      )}
    </>
  );
}

export default App;
