import { useEffect, useRef, useState } from 'react';
import { CHRISTMAS_TRACKS } from '../data/defaults';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { TrackItem } from '../types';
import { playMcClick, playXpChime } from '../utils/audio';

interface SongJukeboxPanelProps {
  onNotify: (title: string, desc: string, icon: string) => void;
}

interface LocalMediaItem {
  id: string;
  title: string;
  url: string;
  isVideo: boolean;
}

function extractYoutubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '').slice(0, 11);
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    const v = url.searchParams.get('v');
    if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
    const parts = url.pathname.split('/').filter(Boolean);
    const embedIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts' || p === 'live');
    if (embedIdx !== -1 && parts[embedIdx + 1]) {
      const id = parts[embedIdx + 1].slice(0, 11);
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
  } catch {
    return null;
  }
  return null;
}

export function SongJukeboxPanel({ onNotify }: SongJukeboxPanelProps) {
  const [tracks, setTracks] = useLocalStorage<TrackItem[]>('mc_christmas_yt_tracks_v1', CHRISTMAS_TRACKS);
  const [trackIdx, setTrackIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const [localMedia, setLocalMedia] = useState<LocalMediaItem | null>(null);
  const mediaRef = useRef<HTMLVideoElement | null>(null);

  const [ytUrl, setYtUrl] = useState('');
  const [ytTitle, setYtTitle] = useState('');
  const [urlError, setUrlError] = useState('');

  const safeIdx = tracks.length > 0 ? trackIdx % tracks.length : 0;
  const track = tracks[safeIdx] ?? CHRISTMAS_TRACKS[0];

  useEffect(() => {
    return () => {
      if (localMedia) URL.revokeObjectURL(localMedia.url);
    };
  }, [localMedia]);

  const handleSelectTrack = (idx: number) => {
    playMcClick();
    setLocalMedia(null);
    const nextIdx = (idx + tracks.length) % tracks.length;
    setTrackIdx(nextIdx);
    setAutoPlay(true);
    onNotify('Diputar di Latar Belakang!', tracks[nextIdx].title, '💿');
  };

  const handleAddYoutube = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYoutubeId(ytUrl);
    if (!id) {
      setUrlError('Link YouTube tidak valid. Contoh: https://www.youtube.com/watch?v=GdZv8-MGEfI');
      return;
    }
    setUrlError('');
    setLocalMedia(null);
    const newTrack: TrackItem = {
      id: 'yt-' + Date.now(),
      title: ytTitle.trim() || 'Custom Christmas Vibes',
      artist: 'YouTube Custom Track',
      color: '#ff6b6b',
      youtubeId: id,
    };
    setTracks((prev) => [newTrack, ...prev]);
    setTrackIdx(0);
    setAutoPlay(true);
    setYtUrl('');
    setYtTitle('');
    playXpChime();
    onNotify('Lagu YouTube Ditambahkan!', newTrack.title, '🎵');
  };

  const handlePickLocalFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localMedia) URL.revokeObjectURL(localMedia.url);
    const url = URL.createObjectURL(file);
    const isVideo = file.type.startsWith('video/');
    setLocalMedia({
      id: 'local-' + Date.now(),
      title: file.name.replace(/\.[^/.]+$/, ''),
      url,
      isVideo,
    });
    playXpChime();
    onNotify('File Lokal Diputar!', file.name, '📂');
  };

  return (
    <section role="tabpanel" aria-label="YouTube Christmas Vibes Jukebox">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3.5 border-b-4 border-[#3c4559] pb-4">
        <div>
          <h2 className="font-pixel mb-1.5 text-[clamp(14px,2.2vw,20px)] text-[#ffff55] [text-shadow:2px_2px_0_#2b2b00]">
            💿 Snowy YouTube Christmas Jukebox
          </h2>
          <p className="text-[20px] text-[#c5d4ec]">
            Suara tetap diputar di latar belakang walaupun kamu pindah ke tab Memories, Quotes, atau Bucket List!
          </p>
        </div>
        <a
          href={`https://www.youtube.com/watch?v=${track.youtubeId}`}
          target="_blank"
          rel="noreferrer"
          className="mc-btn mc-btn-red no-underline"
        >
          ▶ Buka di YouTube ↗
        </a>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left: Persistent Player (YouTube or Local MP3/MP4) */}
        <div className="flex flex-col items-center rounded-lg border-[3px] border-[#4d5870] bg-[#222836] p-4 text-center shadow-[inset_0_0_0_2px_#141821]">
          <div className="mb-3 w-full overflow-hidden rounded-lg border-4 border-[#3d2210] bg-black shadow-lg">
            <div className="aspect-video w-full">
              {localMedia ? (
                <video
                  ref={mediaRef}
                  src={localMedia.url}
                  controls
                  autoPlay
                  loop
                  className="h-full w-full bg-black object-contain"
                />
              ) : (
                <iframe
                  key={`${track.youtubeId}-${autoPlay}`}
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${track.youtubeId}?autoplay=${autoPlay ? 1 : 0}&rel=0`}
                  title={track.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}
            </div>
          </div>

          <div className="mb-3">
            <div className="font-pixel mb-1 text-[9px] text-[#ffaa00]">
              {localMedia ? 'LOCAL FILE • BACKGROUND AUDIO' : 'YOUTUBE CHRISTMAS VIBES • BACKGROUND AUDIO'}
            </div>
            <div className="font-pixel mb-1 text-[12px] leading-relaxed text-white">
              {localMedia ? localMedia.title : track.title}
            </div>
            <div className="text-[19px] text-[#b4c4de]">
              {localMedia ? 'File Audio/Video dari Perangkatmu' : track.artist}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => handleSelectTrack(safeIdx - 1)} className="mc-btn">
              ⏮ Prev Disc
            </button>
            <button type="button" onClick={() => handleSelectTrack(safeIdx + 1)} className="mc-btn mc-btn-gold">
              Next Disc ⏭
            </button>
          </div>
        </div>

        {/* Right: Disc Playlist, Custom YouTube URL & Local File Picker */}
        <div className="flex flex-col gap-4 rounded-lg border-[3px] border-[#4d5870] bg-[#222836] p-4 shadow-[inset_0_0_0_2px_#141821]">
          <div>
            <h3 className="font-pixel mb-3 text-[12px] text-white">YouTube Christmas Playlist ({tracks.length})</h3>
            <div className="flex max-h-[240px] flex-col gap-2.5 overflow-y-auto pr-1">
              {tracks.map((t, idx) => {
                const active = !localMedia && idx === safeIdx;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTrack(idx)}
                    className={`flex cursor-pointer items-center gap-3 rounded-md border-[3px] px-3 py-2.5 text-left text-white transition-colors ${
                      active
                        ? 'border-[#80ff20] bg-[#1d2d22]'
                        : 'border-[#3c465c] bg-[#171c27] hover:border-[#ffaa00] hover:bg-[#202736]'
                    }`}
                  >
                    <div className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full border-[3px] border-black bg-[#222]">
                      <div className="h-3 w-3 rounded-full" style={{ backgroundColor: t.color }} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-pixel mb-1 truncate text-[10px]">{t.title}</div>
                      <div className="truncate text-[18px] text-[#aebcd4]">{t.artist}</div>
                    </div>
                    <span>{active ? '🔊' : '▶'}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Local File Picker (MP3 / MP4) */}
          <div className="border-t-2 border-[#364054] pt-3">
            <label className="font-pixel mb-2 block text-[10px] text-[#80ff20]">
              📂 Putar File Video / Musik Sendiri (MP4 / MP3)
            </label>
            <input
              type="file"
              accept="audio/*,video/*"
              onChange={handlePickLocalFile}
              className="w-full cursor-pointer rounded-md border-2 border-[#5a6680] bg-[#10141d] px-3 py-1.5 text-[18px] text-[#c5d4ec] file:mr-3 file:cursor-pointer file:rounded file:border-0 file:bg-[#55aa35] file:px-3 file:py-1 file:text-[16px] file:text-white"
            />
          </div>

          {/* Add Custom YouTube URL */}
          <form onSubmit={handleAddYoutube} className="border-t-2 border-[#364054] pt-3">
            <h4 className="font-pixel mb-2 text-[10px] text-[#66e6ff]">+ Tambah Link YouTube Sendiri</h4>
            <div className="flex flex-col gap-2">
              <input
                type="text"
                value={ytUrl}
                onChange={(e) => {
                  setYtUrl(e.target.value);
                  setUrlError('');
                }}
                placeholder="Paste link YouTube (cth: https://www.youtube.com/watch?v=...)"
                required
                className="w-full rounded-md border-2 border-[#5a6680] bg-[#10141d] px-3 py-1.5 text-[19px] text-white outline-none focus:border-[#55ffff]"
              />
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={ytTitle}
                  onChange={(e) => setYtTitle(e.target.value)}
                  placeholder="Judul lagu (opsional)"
                  maxLength={60}
                  className="min-w-[160px] flex-1 rounded-md border-2 border-[#5a6680] bg-[#10141d] px-3 py-1.5 text-[19px] text-white outline-none focus:border-[#55ffff]"
                />
                <button type="submit" className="mc-btn mc-btn-green mc-btn-xs">
                  + Tambah
                </button>
              </div>
              {urlError && <p className="text-[17px] text-[#ff9999]">{urlError}</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
