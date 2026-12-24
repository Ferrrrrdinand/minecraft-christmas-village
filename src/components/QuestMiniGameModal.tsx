import { useState } from 'react';
import type { BucketItem } from '../types';
import { playMcClick, playTone, playXpChime } from '../utils/audio';

interface QuestMiniGameModalProps {
  quest: BucketItem;
  onComplete: (questId: string) => void;
  onClose: () => void;
}

export function QuestMiniGameModal({
  quest,
  onComplete,
  onClose,
}: QuestMiniGameModalProps) {
  const questId = quest.id;

  // 1. Hot Chocolate (q-cocoa)
  const [waterLevel, setWaterLevel] = useState(0);
  const [cocoaAdded, setCocoaAdded] = useState(0);
  const [stirCount, setStirCount] = useState(0);
  const [marshmallowCount, setMarshmallowCount] = useState(0);
  const [isPouring, setIsPouring] = useState(false);

  // 2. Gingerbread (q-gingerbread)
  const [bakeStage, setBakeStage] = useState(0);

  // 3. Tree (q-tree)
  const [treeLights, setTreeLights] = useState(false);
  const [treeOrnaments, setTreeOrnaments] = useState(0);
  const [treeStar, setTreeStar] = useState(false);

  // 4. Cinema (q-movies)
  const [cinemaStep, setCinemaStep] = useState(0); // 0: pick movie, 1: popcorn, 2: dim & play, 3: done

  // 5. Gift Wrap (q-santa, q-charity)
  const [giftStep, setGiftStep] = useState(0); // 0: pick item, 1: wrap, 2: ribbon, 3: done

  // 6. Camera Snap (q-photo, q-lights)
  const [snaps, setSnaps] = useState(0); // 0 -> 2 photos
  const [flashOn, setFlashOn] = useState(false);

  // 7. Letter / Writing / Goals (q-card, q-gratitude, q-newyear)
  const [letterText, setLetterText] = useState('');
  const [letterSealed, setLetterSealed] = useState(false);

  // 8. Rhythm / Jukebox (q-jukebox)
  const [notesHit, setNotesHit] = useState(0); // 0 -> 4

  // 9. Co-Op Snowball Target (q-coop)
  const [targetsHit, setTargetsHit] = useState(0); // 0 -> 3

  // 10. Feast Table (q-feast)
  const [feastItems, setFeastItems] = useState(0); // 0 -> 3

  // 11. Candles (q-candle)
  const [candlesLit, setCandlesLit] = useState([false, false, false]);

  // 12. Call / Signal (q-call)
  const [callStage, setCallStage] = useState(0); // 0: dial, 1: connected, 2: waved

  // 13. Universal Custom Quest Runner
  const [customDoneIds, setCustomDoneIds] = useState<string[]>([]);

  const playSplashSound = () => {
    playTone(340, 0.08, 'sine', 0.08, 0);
    playTone(480, 0.1, 'sine', 0.07, 0.06);
  };

  const stirRatio = stirCount / 6;
  const liquidColor =
    cocoaAdded === 0
      ? 'linear-gradient(180deg, #e0f4ff 0%, #b3e0ff 100%)'
      : stirRatio < 0.4
      ? 'linear-gradient(180deg, #c7a98d 0%, #8c6244 100%)'
      : stirRatio < 0.85
      ? 'linear-gradient(180deg, #9c5c38 0%, #6b3b20 100%)'
      : 'linear-gradient(180deg, #7a4122 0%, #4f2510 100%)';

  const isGameFinished = (() => {
    switch (questId) {
      case 'q-cocoa':
        return marshmallowCount >= 4;
      case 'q-gingerbread':
        return bakeStage >= 3;
      case 'q-tree':
        return treeLights && treeOrnaments >= 4 && treeStar;
      case 'q-movies':
        return cinemaStep >= 3;
      case 'q-santa':
      case 'q-charity':
        return giftStep >= 3;
      case 'q-photo':
      case 'q-lights':
        return snaps >= 2;
      case 'q-card':
      case 'q-gratitude':
      case 'q-newyear':
        return letterSealed;
      case 'q-jukebox':
        return notesHit >= 4;
      case 'q-coop':
        return targetsHit >= 3;
      case 'q-feast':
        return feastItems >= 3;
      case 'q-candle':
        return candlesLit.every(Boolean);
      case 'q-call':
        return callStage >= 2;
      default:
        return customDoneIds.length >= quest.objectives.length;
    }
  })();

  const handleFinishAndClose = () => {
    playXpChime();
    onComplete(questId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] grid place-items-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-[#050a14]/85 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-[2] w-full max-w-[560px] rounded-xl border-[3px] border-[#5b6987] bg-[#1c2333] p-5 text-white shadow-[0_18px_45px_rgba(0,0,0,0.75)]">
        {/* Modal Header */}
        <div className="mb-4 flex items-center justify-between border-b-2 border-[#313c54] pb-3">
          <div>
            <div className="font-pixel text-[10px] text-[#66e6ff]">🎮 MINI-GAME MISI</div>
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

        {/* 1. HOT CHOCOLATE */}
        {questId === 'q-cocoa' && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {waterLevel < 100 && 'Langkah 1/4: Tuangkan air / susu hangat ke dalam mug!'}
              {waterLevel >= 100 && cocoaAdded < 3 && `Langkah 2/4: Masukkan 3 sendok bubuk cokelat! (${cocoaAdded}/3)`}
              {cocoaAdded >= 3 && stirCount < 6 && `Langkah 3/4: Aduk cokelat sampai larut & creamy! (${stirCount}/6)`}
              {stirCount >= 6 && marshmallowCount < 4 && `Langkah 4/4: Taburkan 4 marshmallow manis! (${marshmallowCount}/4)`}
              {marshmallowCount >= 4 && '🎉 Yummy! Cokelat Panas Taiga sudah siap diminum!'}
            </div>

            <div className="relative mb-5 flex h-[220px] w-[240px] items-end justify-center rounded-xl border-2 border-[#2d384f] bg-gradient-to-b from-[#131b2b] to-[#1f2c42] p-4 shadow-inner">
              {isPouring && (
                <div className="absolute top-2 z-20 h-[110px] w-4 animate-pulse rounded-full bg-gradient-to-b from-[#ffffff] to-[#99dcff] shadow-[0_0_12px_#99dcff]" />
              )}
              {waterLevel >= 100 && (
                <div className="pointer-events-none absolute top-4 flex gap-5">
                  <span className="animate-smoke text-2xl opacity-75">♨</span>
                  <span className="animate-smoke text-xl opacity-60" style={{ animationDelay: '0.8s' }}>☁</span>
                </div>
              )}
              {cocoaAdded >= 3 && (
                <div
                  className="absolute top-12 z-10 h-24 w-2.5 rounded-full bg-gradient-to-b from-[#d9e2ec] to-[#9aa5b1] transition-transform duration-150"
                  style={{
                    transform: `translateX(${stirCount % 2 === 0 ? -14 : 14}px) rotate(${stirCount % 2 === 0 ? -12 : 12}deg)`,
                  }}
                />
              )}
              <div className="relative flex h-[126px] w-[124px] items-end overflow-hidden rounded-b-3xl rounded-t-md border-4 border-[#f2f6fa] bg-[#28344a] shadow-xl">
                <div className="relative w-full transition-all duration-300 ease-out" style={{ height: `${waterLevel * 0.85}%`, background: liquidColor }}>
                  {cocoaAdded > 0 && stirCount < 6 && (
                    <div className="absolute inset-x-0 top-1 flex justify-around">
                      {Array.from({ length: cocoaAdded }).map((_, i) => (
                        <span key={i} className="h-3.5 w-5 rounded-full bg-[#4a220c] opacity-90 transition-transform" style={{ transform: `scale(${1 - stirCount * 0.14})` }} />
                      ))}
                    </div>
                  )}
                  {marshmallowCount > 0 && (
                    <div className="absolute inset-x-1 -top-2.5 flex justify-around">
                      {Array.from({ length: marshmallowCount }).map((_, i) => (
                        <span key={i} className="h-4 w-5 rounded-md border border-[#e3d7d3] bg-gradient-to-b from-[#ffffff] to-[#fff0eb] shadow-sm" />
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="mb-6 -ml-1 h-16 w-7 rounded-r-full border-4 border-l-0 border-[#f2f6fa]" />
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (waterLevel >= 100) return;
                  setIsPouring(true);
                  playSplashSound();
                  setWaterLevel((p) => Math.min(100, p + 34));
                  window.setTimeout(() => setIsPouring(false), 380);
                }}
                disabled={waterLevel >= 100}
                className={`mc-btn ${waterLevel < 100 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}
              >
                💧 Tuang Air ({waterLevel}%)
              </button>
              <button
                type="button"
                onClick={() => {
                  if (waterLevel < 100 || cocoaAdded >= 3) return;
                  playTone(220 + cocoaAdded * 40, 0.12, 'triangle', 0.09);
                  setCocoaAdded((p) => p + 1);
                }}
                disabled={waterLevel < 100 || cocoaAdded >= 3}
                className={`mc-btn ${waterLevel >= 100 && cocoaAdded < 3 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}
              >
                🍫 Tambah Cokelat ({cocoaAdded}/3)
              </button>
              <button
                type="button"
                onClick={() => {
                  if (cocoaAdded < 3 || stirCount >= 6) return;
                  playTone(580 + stirCount * 35, 0.07, 'triangle', 0.07);
                  setStirCount((p) => p + 1);
                }}
                disabled={cocoaAdded < 3 || stirCount >= 6}
                className={`mc-btn ${cocoaAdded >= 3 && stirCount < 6 ? 'mc-btn-green' : 'opacity-45 cursor-not-allowed'}`}
              >
                🥄 Aduk ({stirCount}/6)
              </button>
              <button
                type="button"
                onClick={() => {
                  if (stirCount < 6 || marshmallowCount >= 4) return;
                  playTone(720 + marshmallowCount * 60, 0.09, 'sine', 0.08);
                  const next = marshmallowCount + 1;
                  setMarshmallowCount(next);
                  if (next === 4) playXpChime();
                }}
                disabled={stirCount < 6 || marshmallowCount >= 4}
                className={`mc-btn ${stirCount >= 6 && marshmallowCount < 4 ? 'mc-btn-green' : 'opacity-45 cursor-not-allowed'}`}
              >
                ☁️ Marshmallow ({marshmallowCount}/4)
              </button>
            </div>
          </div>
        )}

        {/* 2. GINGERBREAD */}
        {questId === 'q-gingerbread' && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {bakeStage === 0 && 'Langkah 1/3: Uleni adonan kue jahe!'}
              {bakeStage === 1 && 'Langkah 2/3: Panggang adonan di dalam oven hangat!'}
              {bakeStage === 2 && 'Langkah 3/3: Hias kue jahe dengan icing gula!'}
              {bakeStage >= 3 && '🎉 Kue Jahe Natal harum dan siap disajikan!'}
            </div>
            <div className="mb-5 grid h-[190px] w-[240px] place-items-center rounded-xl border-2 border-[#2d384f] bg-[#141c2b] text-7xl shadow-inner">
              {bakeStage === 0 && '🥣'}
              {bakeStage === 1 && '🔥'}
              {bakeStage === 2 && '🍪'}
              {bakeStage >= 3 && '🎄'}
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              <button type="button" onClick={() => { playSplashSound(); setBakeStage(1); }} disabled={bakeStage !== 0} className={`mc-btn ${bakeStage === 0 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}>🥣 Campur Adonan</button>
              <button type="button" onClick={() => { playTone(440, 0.15, 'triangle', 0.08); setBakeStage(2); }} disabled={bakeStage !== 1} className={`mc-btn ${bakeStage === 1 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}>🔥 Panggang Oven</button>
              <button type="button" onClick={() => { playXpChime(); setBakeStage(3); }} disabled={bakeStage !== 2} className={`mc-btn ${bakeStage === 2 ? 'mc-btn-green' : 'opacity-45 cursor-not-allowed'}`}>🧁 Hias Icing</button>
            </div>
          </div>
        )}

        {/* 3. TREE */}
        {questId === 'q-tree' && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {!treeLights && 'Langkah 1/3: Pasang lampu Natal pada pohon!'}
              {treeLights && treeOrnaments < 4 && `Langkah 2/3: Gantung 4 ornamen (${treeOrnaments}/4)`}
              {treeLights && treeOrnaments >= 4 && !treeStar && 'Langkah 3/3: Pasang bintang di puncak pohon!'}
              {treeLights && treeOrnaments >= 4 && treeStar && '🎉 Pohon Cemara Natal menyala indah!'}
            </div>
            <div className="relative mb-5 flex h-[200px] w-[240px] flex-col items-center justify-center rounded-xl border-2 border-[#2d384f] bg-[#121a29]">
              <div className={`text-3xl transition-opacity ${treeStar ? 'opacity-100 text-[#ffff55]' : 'opacity-20 text-gray-500'}`}>★</div>
              <div className="text-7xl leading-none">🌲</div>
              <div className="mt-2 flex gap-2 text-xl">
                {treeLights && <span className="animate-pulse">💡💡💡</span>}
                {treeOrnaments > 0 && <span>{'🔴🟡🔵🟢'.slice(0, treeOrnaments * 2)}</span>}
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              <button type="button" onClick={() => { playTone(620, 0.1, 'sine', 0.08); setTreeLights(true); }} disabled={treeLights} className={`mc-btn ${!treeLights ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}>💡 Pasang Lampu</button>
              <button type="button" onClick={() => { playTone(540 + treeOrnaments * 50, 0.08, 'triangle', 0.08); setTreeOrnaments((p) => Math.min(4, p + 1)); }} disabled={!treeLights || treeOrnaments >= 4} className={`mc-btn ${treeLights && treeOrnaments < 4 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}>🔴 Ornamen ({treeOrnaments}/4)</button>
              <button type="button" onClick={() => { playXpChime(); setTreeStar(true); }} disabled={treeOrnaments < 4 || treeStar} className={`mc-btn ${treeOrnaments >= 4 && !treeStar ? 'mc-btn-green' : 'opacity-45 cursor-not-allowed'}`}>⭐ Pasang Bintang</button>
            </div>
          </div>
        )}

        {/* 4. CINEMA (q-movies) */}
        {questId === 'q-movies' && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {cinemaStep === 0 && 'Langkah 1/3: Pilih kaset film Natal favoritmu!'}
              {cinemaStep === 1 && 'Langkah 2/3: Siapkan ember popcorn hangat!'}
              {cinemaStep === 2 && 'Langkah 3/3: Redupkan lampu & putar filmnya!'}
              {cinemaStep >= 3 && '🎉 Selamat menonton maraton film Natal!'}
            </div>
            <div className={`mb-5 flex h-[190px] w-[260px] flex-col items-center justify-center rounded-xl border-4 border-[#3a4663] transition-colors ${cinemaStep >= 2 ? 'bg-[#070b14]' : 'bg-[#1a2438]'}`}>
              <div className="text-6xl">{cinemaStep === 0 ? '🎞️' : cinemaStep === 1 ? '🍿' : '🎬'}</div>
              <div className="font-pixel mt-3 text-[10px] text-[#7ae8ff]">
                {cinemaStep >= 3 ? 'NOW SHOWING: HOME ALONE' : 'COZY SNOW CINEMA'}
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              <button type="button" onClick={() => { playMcClick(); setCinemaStep(1); }} disabled={cinemaStep !== 0} className={`mc-btn ${cinemaStep === 0 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}>🎞️ Pilih Film</button>
              <button type="button" onClick={() => { playSplashSound(); setCinemaStep(2); }} disabled={cinemaStep !== 1} className={`mc-btn ${cinemaStep === 1 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}>🍿 Buat Popcorn</button>
              <button type="button" onClick={() => { playXpChime(); setCinemaStep(3); }} disabled={cinemaStep !== 2} className={`mc-btn ${cinemaStep === 2 ? 'mc-btn-green' : 'opacity-45 cursor-not-allowed'}`}>▶️ Putar Film</button>
            </div>
          </div>
        )}

        {/* 5. GIFT WRAP (q-santa, q-charity) */}
        {(questId === 'q-santa' || questId === 'q-charity') && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {giftStep === 0 && 'Langkah 1/3: Masukkan hadiah ke dalam kotak!'}
              {giftStep === 1 && 'Langkah 2/3: Bungkus rapi dengan kertas kado Natal!'}
              {giftStep === 2 && 'Langkah 3/3: Ikat dengan pita emas berkilau!'}
              {giftStep >= 3 && '🎉 Kado spesial siap dibagikan!'}
            </div>
            <div className="mb-5 grid h-[190px] w-[240px] place-items-center rounded-xl border-2 border-[#2d384f] bg-[#141c2b] text-7xl shadow-inner">
              {giftStep === 0 && '🧸'}
              {giftStep === 1 && '📦'}
              {giftStep === 2 && '🎀'}
              {giftStep >= 3 && '🎁'}
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              <button type="button" onClick={() => { playMcClick(); setGiftStep(1); }} disabled={giftStep !== 0} className={`mc-btn ${giftStep === 0 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}>📦 Masuk Kotak</button>
              <button type="button" onClick={() => { playSplashSound(); setGiftStep(2); }} disabled={giftStep !== 1} className={`mc-btn ${giftStep === 1 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}>📄 Bungkus Kado</button>
              <button type="button" onClick={() => { playXpChime(); setGiftStep(3); }} disabled={giftStep !== 2} className={`mc-btn ${giftStep === 2 ? 'mc-btn-green' : 'opacity-45 cursor-not-allowed'}`}>🎀 Ikat Pita</button>
            </div>
          </div>
        )}

        {/* 6. CAMERA SNAP (q-photo, q-lights) */}
        {(questId === 'q-photo' || questId === 'q-lights') && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {snaps < 2 ? `Ambil 2 foto momen Natal terbaik! (${snaps}/2)` : '🎉 Foto Natal berhasil diabadikan!'}
            </div>
            <div className={`relative mb-5 flex h-[190px] w-[260px] flex-col items-center justify-center overflow-hidden rounded-xl border-4 border-[#3a4663] transition-colors ${flashOn ? 'bg-white text-black' : 'bg-[#0f1726]'}`}>
              <div className="text-6xl">{snaps === 0 ? '🌲' : snaps === 1 ? '✨' : '🖼️'}</div>
              <div className="font-pixel mt-2 text-[10px] text-[#80ff20]">
                {snaps >= 2 ? '2/2 POLAROID TERSIMPAN' : '[ + ] VIEWFINDER'}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (snaps >= 2) return;
                setFlashOn(true);
                playTone(880, 0.06, 'square', 0.06);
                const next = snaps + 1;
                setSnaps(next);
                if (next >= 2) playXpChime();
                window.setTimeout(() => setFlashOn(false), 180);
              }}
              disabled={snaps >= 2}
              className={`mc-btn ${snaps < 2 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}
            >
              📸 Jepret Foto ({snaps}/2)
            </button>
          </div>
        )}

        {/* 7. LETTER / WRITING (q-card, q-gratitude, q-newyear) */}
        {(questId === 'q-card' || questId === 'q-gratitude' || questId === 'q-newyear') && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {!letterSealed ? 'Tulis pesan singkat atau harapanmu lalu segel suratnya!' : '🎉 Surat/Catatan berhasil disegel dengan lilin Natal!'}
            </div>
            <div className="mb-4 w-full max-w-[380px] rounded-lg border-4 border-[#8a6439] bg-[#f5e6cc] p-4 text-[#2e1b0b] shadow-lg">
              <div className="font-pixel mb-2 text-[10px] text-[#6b421c]">📜 KERTAS HARAPAN NATAL</div>
              <textarea
                rows={3}
                value={letterText}
                disabled={letterSealed}
                onChange={(e) => setLetterText(e.target.value)}
                placeholder="Tulis ucapan, rasa syukur, atau target tahun barumu di sini..."
                className="w-full rounded border border-[#b59467] bg-[#fff8eb] p-2 text-[19px] text-[#2e1b0b] outline-none"
              />
              {letterSealed && (
                <div className="mt-2 flex items-center justify-end gap-2 text-[18px] font-bold text-[#a3221b]">
                  <span>🔴 Segel Lilin Kutub Utara</span>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                playXpChime();
                setLetterSealed(true);
              }}
              disabled={letterSealed || letterText.trim().length < 3}
              className={`mc-btn ${!letterSealed && letterText.trim().length >= 3 ? 'mc-btn-green' : 'opacity-45 cursor-not-allowed'}`}
            >
              ✉️ Segel Surat (Min. 3 huruf)
            </button>
          </div>
        )}

        {/* 8. JUKEBOX RHYTHM (q-jukebox) */}
        {questId === 'q-jukebox' && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {notesHit < 4 ? `Tap 4 balok nada secara berurutan! (${notesHit}/4)` : '🎉 Melodi Natal berkumandang indah!'}
            </div>
            <div className="mb-5 grid grid-cols-4 gap-3">
              {['♪', '♫', '♩', '♬'].map((sym, idx) => {
                const isNext = notesHit === idx;
                const isDone = notesHit > idx;
                return (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => {
                      if (!isNext) return;
                      playTone(523.25 + idx * 110, 0.16, 'triangle', 0.1);
                      const next = notesHit + 1;
                      setNotesHit(next);
                      if (next === 4) playXpChime();
                    }}
                    className={`grid h-20 w-20 cursor-pointer place-items-center rounded-xl border-4 text-3xl transition-all ${
                      isDone
                        ? 'border-[#55aa35] bg-[#1c381a] text-[#80ff20]'
                        : isNext
                        ? 'animate-bounce border-[#ffdd44] bg-[#423612] text-[#ffff55]'
                        : 'border-[#3a4663] bg-[#141c2b] text-gray-500'
                    }`}
                  >
                    {sym}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 9. CO-OP TARGET (q-coop) */}
        {questId === 'q-coop' && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {targetsHit < 3 ? `Lempar bola salju ke target! (${targetsHit}/3)` : '🎉 Skor Sempurna! Co-Op Natal berhasil!'}
            </div>
            <div className="mb-5 flex gap-4">
              {[0, 1, 2].map((idx) => {
                const hit = targetsHit > idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (hit) return;
                      playTone(400 + idx * 120, 0.1, 'sine', 0.09);
                      const next = targetsHit + 1;
                      setTargetsHit(next);
                      if (next === 3) playXpChime();
                    }}
                    className={`grid h-24 w-24 cursor-pointer place-items-center rounded-full border-4 text-4xl transition-transform ${
                      hit ? 'scale-90 border-[#55aa35] bg-[#1c381a]' : 'border-[#ff4d4d] bg-[#3b1515] hover:scale-105'
                    }`}
                  >
                    {hit ? '❄️' : '🎯'}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 10. FEAST TABLE (q-feast) */}
        {questId === 'q-feast' && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {feastItems < 3 ? `Tata 3 hidangan di meja perjamuan! (${feastItems}/3)` : '🎉 Meja makan Natal siap dinikmati bersama!'}
            </div>
            <div className="mb-5 flex h-[150px] w-[300px] items-center justify-around rounded-xl border-4 border-[#6b4924] bg-[#4a2e16] px-4 shadow-inner">
              <span className="text-5xl">{feastItems >= 1 ? '🍽️' : '▫️'}</span>
              <span className="text-5xl">{feastItems >= 2 ? '🍗' : '▫️'}</span>
              <span className="text-5xl">{feastItems >= 3 ? '🕯️' : '▫️'}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                if (feastItems >= 3) return;
                playSplashSound();
                const next = feastItems + 1;
                setFeastItems(next);
                if (next === 3) playXpChime();
              }}
              disabled={feastItems >= 3}
              className={`mc-btn ${feastItems < 3 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}
            >
              🍽️ Sajikan Hidangan ({feastItems}/3)
            </button>
          </div>
        )}

        {/* 11. CANDLES (q-candle) */}
        {questId === 'q-candle' && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {!candlesLit.every(Boolean) ? 'Klik ketiga lilin untuk menyalakan cahaya hangat!' : '🎉 Ruangan terasa hangat dan damai!'}
            </div>
            <div className="mb-5 flex gap-6">
              {candlesLit.map((lit, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (lit) return;
                    playTone(550 + idx * 80, 0.12, 'sine', 0.08);
                    const next = candlesLit.map((v, i) => (i === idx ? true : v));
                    setCandlesLit(next);
                    if (next.every(Boolean)) playXpChime();
                  }}
                  className={`flex h-28 w-20 cursor-pointer flex-col items-center justify-center rounded-xl border-2 transition-all ${
                    lit ? 'border-[#ffaa00] bg-[#36260d] shadow-[0_0_24px_rgba(255,170,0,0.45)]' : 'border-[#3a4663] bg-[#141c2b]'
                  }`}
                >
                  <span className="text-4xl">{lit ? '🔥' : '🕯️'}</span>
                  <span className="font-pixel mt-2 text-[9px] text-[#ffdd88]">{lit ? 'NYALA' : 'KLIK'}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 12. CALL / SIGNAL (q-call) */}
        {questId === 'q-call' && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {callStage === 0 && 'Langkah 1/2: Hubungi keluarga/sahabat yang jauh!'}
              {callStage === 1 && 'Langkah 2/2: Tersambung! Kirim salam hangat Natal!'}
              {callStage >= 2 && '🎉 Salam Natal terkirim lintas biome!'}
            </div>
            <div className="mb-5 grid h-[170px] w-[240px] place-items-center rounded-xl border-2 border-[#2d384f] bg-[#141c2b] text-6xl">
              {callStage === 0 && '📱'}
              {callStage === 1 && '📶'}
              {callStage >= 2 && '🥰'}
            </div>
            <div className="flex gap-2.5">
              <button type="button" onClick={() => { playTone(660, 0.15, 'sine', 0.08); setCallStage(1); }} disabled={callStage !== 0} className={`mc-btn ${callStage === 0 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}>📞 Panggil</button>
              <button type="button" onClick={() => { playXpChime(); setCallStage(2); }} disabled={callStage !== 1} className={`mc-btn ${callStage === 1 ? 'mc-btn-green' : 'opacity-45 cursor-not-allowed'}`}>👋 Kirim Salam</button>
            </div>
          </div>
        )}

        {/* 13. UNIVERSAL CUSTOM QUEST MINI-GAME */}
        {![
          'q-cocoa',
          'q-gingerbread',
          'q-tree',
          'q-movies',
          'q-santa',
          'q-charity',
          'q-photo',
          'q-lights',
          'q-card',
          'q-gratitude',
          'q-newyear',
          'q-jukebox',
          'q-coop',
          'q-feast',
          'q-candle',
          'q-call',
        ].includes(questId) && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              Klik setiap langkah di bawah untuk menjalankan misimu!
            </div>
            <div className="mb-4 flex w-full flex-col gap-2">
              {quest.objectives.map((obj, idx) => {
                const done = customDoneIds.includes(obj.id);
                return (
                  <button
                    key={obj.id}
                    type="button"
                    onClick={() => {
                      if (done) return;
                      playTone(540 + idx * 80, 0.1, 'triangle', 0.08);
                      const next = [...customDoneIds, obj.id];
                      setCustomDoneIds(next);
                      if (next.length >= quest.objectives.length) playXpChime();
                    }}
                    className={`flex cursor-pointer items-center justify-between rounded-lg border-2 px-4 py-2.5 text-left text-[20px] transition-all ${
                      done ? 'border-[#55aa35] bg-[#1c381a] text-[#a3d49c]' : 'border-[#4a5a78] bg-[#141c2b] hover:border-[#ffaa00]'
                    }`}
                  >
                    <span>{obj.label}</span>
                    <span>{done ? '✅' : '▶ Kerjakan'}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Complete Mission Footer */}
        {isGameFinished && (
          <div className="mt-5 flex justify-center border-t-2 border-[#313c54] pt-4">
            <button type="button" onClick={handleFinishAndClose} className="mc-btn mc-btn-green">
              ✅ Selesaikan Misi &amp; Lanjut Klaim XP!
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
