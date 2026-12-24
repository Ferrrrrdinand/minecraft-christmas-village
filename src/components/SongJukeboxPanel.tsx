import { useEffect, useRef, useState } from 'react';
import { CHRISTMAS_TRACKS } from '../data/defaults';
import {
  ensureAudioCtx,
  NOTE_FREQ,
  playLeadPianoBell,
  playMcClick,
  playSleighBell,
  playWarmBass,
  playWarmChord,
} from '../utils/audio';

interface SongJukeboxPanelProps {
  onNotify: (title: string, desc: string, icon: string) => void;
}

function formatSec(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export function SongJukeboxPanel({ onNotify }: SongJukeboxPanelProps) {
  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [noteStep, setNoteStep] = useState(0);
  const [volume, setVolume] = useState(55);
  const [sleighBellsEnabled, setSleighBellsEnabled] = useState(true);
  const [bars, setBars] = useState<number[]>([20, 35, 50, 30, 45, 25, 40, 20]);

  const timerRef = useRef<number | null>(null);
  const volumeRef = useRef(volume);
  const bellsRef = useRef(sleighBellsEnabled);
  volumeRef.current = volume;
  bellsRef.current = sleighBellsEnabled;

  const track = CHRISTMAS_TRACKS[trackIdx];

  const totalSec = track.steps.reduce((sum, s) => sum + s.beats, 0) * (track.tempoMs / 1000);
  const elapsedSec =
    track.steps.slice(0, noteStep).reduce((sum, s) => sum + s.beats, 0) * (track.tempoMs / 1000);
  const progressPct = totalSec > 0 ? Math.min(100, (elapsedSec / totalSec) * 100) : 0;

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setBars([18, 22, 16, 24, 18, 20, 16, 18]);
      return;
    }

    const currentTrack = CHRISTMAS_TRACKS[trackIdx];
    const safeStep = noteStep >= currentTrack.steps.length ? 0 : noteStep;
    const step = currentTrack.steps[safeStep];
    const durMs = step.beats * currentTrack.tempoMs;
    const durSec = durMs / 1000;
    const masterGain = volumeRef.current / 100;

    if (masterGain > 0.01) {
      // 1. Lead Celesta / Acoustic Bell Melody
      if (step.melody !== 'R' && NOTE_FREQ[step.melody]) {
        playLeadPianoBell(NOTE_FREQ[step.melody], durSec, masterGain * 0.2);
      }
      // 2. Warm Harmony Strings Pad
      if (step.chord && step.chord.length > 0) {
        playWarmChord(step.chord, durSec * 2.2, masterGain * 0.075);
      }
      // 3. Acoustic Bassline
      if (step.bass) {
        playWarmBass(step.bass, durSec * 1.8, masterGain * 0.16);
      }
      // 4. Festive Sleigh Bells
      if (step.bell && bellsRef.current) {
        playSleighBell(masterGain * 0.055);
      }
    }

    setBars(
      Array.from({ length: 8 }, (_, idx) => {
        const base = step.melody === 'R' ? 20 : 45 + ((idx * 17 + safeStep * 23) % 50);
        return Math.min(100, base);
      })
    );

    timerRef.current = window.setTimeout(() => {
      setNoteStep((prev) => (prev + 1 >= currentTrack.steps.length ? 0 : prev + 1));
    }, durMs);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [isPlaying, trackIdx, noteStep]);

  const handleTogglePlay = () => {
    ensureAudioCtx();
    setIsPlaying((prev) => !prev);
  };

  const handleSelectTrack = (idx: number, autoPlay: boolean) => {
    const nextIdx = (idx + CHRISTMAS_TRACKS.length) % CHRISTMAS_TRACKS.length;
    setTrackIdx(nextIdx);
    setNoteStep(0);
    if (autoPlay) {
      ensureAudioCtx();
      setIsPlaying(true);
      onNotify('Music Disc Inserted!', CHRISTMAS_TRACKS[nextIdx].title, '💿');
    } else {
      playMcClick();
    }
  };

  return (
    <section role="tabpanel" aria-label="Snowy Jukebox & Acoustic Ensemble">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3.5 border-b-4 border-[#3c4559] pb-4">
        <div>
          <h2 className="font-pixel mb-1.5 text-[clamp(14px,2.2vw,20px)] text-[#ffff55] [text-shadow:2px_2px_0_#2b2b00]">
            💿 Snowy Jukebox &amp; Acoustic Ensemble
          </h2>
          <p className="text-[20px] text-[#c5d4ec]">
            Audio polifonik dengan melodi celesta, harmoni strings, bass hangat, reverb, &amp; sleigh bells!
          </p>
        </div>
        <div
          className={`font-pixel border-[3px] bg-[#141923] px-3 py-2 text-[10px] ${
            isPlaying ? 'border-[#80ff20] text-[#80ff20]' : 'border-[#4d5870] text-[#a9b9d4]'
          }`}
        >
          {isPlaying ? '🎵 Playing Ensemble' : '⏸ Jukebox Idle'}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Jukebox Stage */}
        <div className="relative flex flex-col items-center border-[3px] border-[#4d5870] bg-[#222836] p-4 text-center shadow-[inset_0_0_0_2px_#141821]">
          <div
            className={`pointer-events-none absolute top-3.5 flex gap-4 text-2xl transition-opacity ${
              isPlaying ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden="true"
          >
            <span className="animate-note text-[#55ffff]">♪</span>
            <span className="animate-note text-[#ffff55]" style={{ animationDelay: '0.3s' }}>♫</span>
            <span className="animate-note text-[#ff6b6b]" style={{ animationDelay: '0.6s' }}>♩</span>
            <span className="animate-note text-[#80ff20]" style={{ animationDelay: '0.9s' }}>♬</span>
          </div>

          <div
            className="my-5 flex h-[136px] w-[136px] flex-col items-center justify-center gap-3.5 border-4 border-[#3d2210] shadow-[inset_0_0_0_4px_#945c37]"
            style={{
              background: 'repeating-linear-gradient(90deg, #784829, #784829 16px, #633a1f 16px, #633a1f 32px)',
            }}
          >
            <div className="grid h-4 w-[90px] place-items-center border-2 border-[#442712] bg-[#141414]">
              <div
                className={`grid h-11 w-11 -translate-y-3.5 place-items-center rounded-full border-[3px] border-[#111] ${
                  isPlaying ? 'animate-disc' : ''
                }`}
                style={{ background: 'radial-gradient(circle, #222 0 14px, #3b3b3b 15px 22px)' }}
              >
                <div className="h-4 w-4 rounded-full" style={{ backgroundColor: track.color }} />
              </div>
            </div>
            <div className="h-10 w-[72px] border-[3px] border-[#2b180b] bg-[#472814]" />
          </div>

          {/* Live Spectrum Visualizer */}
          <div className="mb-3 flex h-8 items-end gap-1.5" aria-hidden="true">
            {bars.map((h, i) => (
              <span
                key={i}
                className="w-2.5 transition-all duration-150"
                style={{
                  height: `${h}%`,
                  backgroundColor: isPlaying ? track.color : '#4d5870',
                }}
              />
            ))}
          </div>

          <div className="mb-3.5">
            <div className="font-pixel mb-1.5 text-[9px] text-[#ffaa00]">NOW PLAYING</div>
            <div className="font-pixel mb-1 text-[13px] text-white">{track.title}</div>
            <div className="text-[19px] text-[#b4c4de]">{track.artist}</div>
          </div>

          <div className="mb-3.5 w-full">
            <div className="h-3.5 w-full overflow-hidden border-2 border-[#3d3d3d] bg-[#111111]">
              <div
                className="h-full transition-all duration-200"
                style={{
                  width: `${progressPct}%`,
                  background: 'linear-gradient(180deg, #aaff55 0%, #80ff20 60%, #44aa11 100%)',
                }}
              />
            </div>
            <div className="mt-1 flex justify-between text-[17px] text-[#a9b9d4]">
              <span>{formatSec(elapsedSec)}</span>
              <span>{formatSec(totalSec)}</span>
            </div>
          </div>

          <div className="mb-3.5 flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => handleSelectTrack(trackIdx - 1, isPlaying)} className="mc-btn">
              ⏮ Prev
            </button>
            <button type="button" onClick={handleTogglePlay} className="mc-btn mc-btn-red">
              {isPlaying ? '⏸ Pause' : '▶ Play'}
            </button>
            <button type="button" onClick={() => handleSelectTrack(trackIdx + 1, isPlaying)} className="mc-btn">
              Next ⏭
            </button>
          </div>

          <div className="flex w-full flex-wrap items-center justify-center gap-4 text-[18px]">
            <div className="flex items-center gap-2">
              <label htmlFor="volume-slider">🔊 Volume</label>
              <input
                id="volume-slider"
                type="range"
                min={0}
                max={100}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="cursor-pointer accent-[#80ff20]"
              />
            </div>
            <label className="flex cursor-pointer items-center gap-1.5 text-[18px] text-[#dce8ff]">
              <input
                type="checkbox"
                checked={sleighBellsEnabled}
                onChange={(e) => setSleighBellsEnabled(e.target.checked)}
                className="h-4 w-4 accent-[#ffaa00]"
              />
              🔔 Sleigh Bells
            </label>
          </div>
        </div>

        {/* Disc Inventory */}
        <div className="border-[3px] border-[#4d5870] bg-[#222836] p-4 shadow-[inset_0_0_0_2px_#141821]">
          <h3 className="font-pixel mb-3 text-[12px] text-white">Music Discs ({CHRISTMAS_TRACKS.length} Tracks)</h3>
          <div className="flex flex-col gap-2.5">
            {CHRISTMAS_TRACKS.map((t, idx) => {
              const active = idx === trackIdx;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectTrack(idx, true)}
                  className={`flex cursor-pointer items-center gap-3 border-[3px] px-3 py-2.5 text-left text-white transition-colors ${
                    active
                      ? 'border-[#80ff20] bg-[#1d2d22]'
                      : 'border-[#3c465c] bg-[#171c27] hover:border-[#ffaa00] hover:bg-[#202736]'
                  }`}
                >
                  <div className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full border-[3px] border-black bg-[#222]">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: t.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="font-pixel mb-1 text-[10px]">{t.title}</div>
                    <div className="text-[18px] text-[#aebcd4]">{t.artist}</div>
                  </div>
                  <span>{active && isPlaying ? '🔊' : '▶'}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
