import { useState } from 'react';
import { playMcClick, playTone, playXpChime } from '../utils/audio';

interface QuestMiniGameModalProps {
  questId: string;
  questTitle: string;
  onComplete: (questId: string) => void;
  onClose: () => void;
}

export function QuestMiniGameModal({
  questId,
  questTitle,
  onComplete,
  onClose,
}: QuestMiniGameModalProps) {
  // Hot Chocolate state (q-cocoa)
  const [waterLevel, setWaterLevel] = useState(0); // 0 -> 100
  const [cocoaAdded, setCocoaAdded] = useState(0); // 0 -> 3 scoops
  const [stirCount, setStirCount] = useState(0); // 0 -> 6 stirs
  const [marshmallowCount, setMarshmallowCount] = useState(0); // 0 -> 4
  const [isPouring, setIsPouring] = useState(false);

  // Gingerbread state (q-gingerbread)
  const [bakeStage, setBakeStage] = useState(0); // 0: raw, 1: mixed, 2: baked, 3: decorated

  // Tree state (q-tree)
  const [treeLights, setTreeLights] = useState(false);
  const [treeOrnaments, setTreeOrnaments] = useState(0); // 0 -> 4
  const [treeStar, setTreeStar] = useState(false);

  const playSplashSound = () => {
    playTone(340, 0.08, 'sine', 0.08, 0);
    playTone(480, 0.1, 'sine', 0.07, 0.06);
  };

  const playStirSound = () => {
    playTone(580 + stirCount * 35, 0.07, 'triangle', 0.07);
  };

  // --- HOT CHOCOLATE HANDLERS ---
  const handlePourWater = () => {
    if (waterLevel >= 100) return;
    setIsPouring(true);
    playSplashSound();
    setWaterLevel((prev) => Math.min(100, prev + 34));
    window.setTimeout(() => setIsPouring(false), 380);
  };

  const handleAddCocoa = () => {
    if (waterLevel < 100 || cocoaAdded >= 3) return;
    playTone(220 + cocoaAdded * 40, 0.12, 'triangle', 0.09);
    setCocoaAdded((prev) => prev + 1);
  };

  const handleStir = () => {
    if (cocoaAdded < 3 || stirCount >= 6) return;
    playStirSound();
    setStirCount((prev) => prev + 1);
  };

  const handleAddMarshmallow = () => {
    if (stirCount < 6 || marshmallowCount >= 4) return;
    playTone(720 + marshmallowCount * 60, 0.09, 'sine', 0.08);
    const next = marshmallowCount + 1;
    setMarshmallowCount(next);
    if (next === 4) {
      playXpChime();
    }
  };

  // Determine liquid color based on cocoa & stir progress
  const stirRatio = stirCount / 6;
  const liquidColor =
    cocoaAdded === 0
      ? 'linear-gradient(180deg, #e0f4ff 0%, #b3e0ff 100%)' // warm water/milk
      : stirRatio < 0.4
      ? 'linear-gradient(180deg, #c7a98d 0%, #8c6244 100%)' // unmixed cocoa swirl
      : stirRatio < 0.85
      ? 'linear-gradient(180deg, #9c5c38 0%, #6b3b20 100%)'
      : 'linear-gradient(180deg, #7a4122 0%, #4f2510 100%)'; // rich hot chocolate

  const cocoaDone = marshmallowCount >= 4;
  const bakeDone = bakeStage >= 3;
  const treeDone = treeLights && treeOrnaments >= 4 && treeStar;

  const isGameFinished =
    questId === 'q-cocoa'
      ? cocoaDone
      : questId === 'q-gingerbread'
      ? bakeDone
      : questId === 'q-tree'
      ? treeDone
      : false;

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
            <h3 className="font-pixel mt-1 text-[13px] text-[#ffff55]">{questTitle}</h3>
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

        {/* 1. HOT CHOCOLATE BREWING MINI-GAME */}
        {questId === 'q-cocoa' && (
          <div className="flex flex-col items-center">
            {/* Step Banner */}
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {waterLevel < 100 && 'Langkah 1/4: Tuangkan air / susu hangat ke dalam mug!'}
              {waterLevel >= 100 && cocoaAdded < 3 && `Langkah 2/4: Masukkan 3 sendok bubuk cokelat! (${cocoaAdded}/3)`}
              {cocoaAdded >= 3 && stirCount < 6 && `Langkah 3/4: Aduk cokelat sampai larut & creamy! (${stirCount}/6)`}
              {stirCount >= 6 && marshmallowCount < 4 && `Langkah 4/4: Taburkan 4 marshmallow manis! (${marshmallowCount}/4)`}
              {cocoaDone && '🎉 Yummy! Cokelat Panas Taiga sudah siap diminum!'}
            </div>

            {/* Interactive Mug Visual */}
            <div className="relative mb-5 flex h-[220px] w-[240px] items-end justify-center rounded-xl border-2 border-[#2d384f] bg-gradient-to-b from-[#131b2b] to-[#1f2c42] p-4 shadow-inner">
              {/* Pouring Water/Milk Stream */}
              {isPouring && (
                <div
                  className="absolute top-2 z-20 h-[110px] w-4 animate-pulse rounded-full bg-gradient-to-b from-[#ffffff] to-[#99dcff] shadow-[0_0_12px_#99dcff]"
                  aria-hidden="true"
                />
              )}

              {/* Rising Warm Steam */}
              {waterLevel >= 100 && (
                <div className="pointer-events-none absolute top-4 flex gap-5" aria-hidden="true">
                  <span className="animate-smoke text-2xl opacity-75">♨</span>
                  <span className="animate-smoke text-xl opacity-60" style={{ animationDelay: '0.8s' }}>
                    ☁
                  </span>
                </div>
              )}

              {/* Spoon when stirring */}
              {cocoaAdded >= 3 && (
                <div
                  className="absolute top-12 z-10 h-24 w-2.5 rounded-full bg-gradient-to-b from-[#d9e2ec] to-[#9aa5b1] transition-transform duration-150"
                  style={{
                    transform: `translateX(${stirCount % 2 === 0 ? -14 : 14}px) rotate(${
                      stirCount % 2 === 0 ? -12 : 12
                    }deg)`,
                  }}
                  aria-hidden="true"
                />
              )}

              {/* Mug Body */}
              <div className="relative flex h-[126px] w-[124px] items-end overflow-hidden rounded-b-3xl rounded-t-md border-4 border-[#f2f6fa] bg-[#28344a] shadow-xl">
                {/* Liquid inside Mug */}
                <div
                  className="relative w-full transition-all duration-300 ease-out"
                  style={{
                    height: `${waterLevel * 0.85}%`,
                    background: liquidColor,
                  }}
                >
                  {/* Unmixed cocoa powder blobs */}
                  {cocoaAdded > 0 && stirCount < 6 && (
                    <div className="absolute inset-x-0 top-1 flex justify-around">
                      {Array.from({ length: cocoaAdded }).map((_, i) => (
                        <span
                          key={i}
                          className="h-3.5 w-5 rounded-full bg-[#4a220c] opacity-90 transition-transform"
                          style={{ transform: `scale(${1 - stirCount * 0.14})` }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Marshmallows floating on top */}
                  {marshmallowCount > 0 && (
                    <div className="absolute inset-x-1 -top-2.5 flex justify-around">
                      {Array.from({ length: marshmallowCount }).map((_, i) => (
                        <span
                          key={i}
                          className="h-4 w-5 rounded-md border border-[#e3d7d3] bg-gradient-to-b from-[#ffffff] to-[#fff0eb] shadow-sm"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Mug Handle */}
              <div
                className="mb-6 -ml-1 h-16 w-7 rounded-r-full border-4 border-l-0 border-[#f2f6fa]"
                aria-hidden="true"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={handlePourWater}
                disabled={waterLevel >= 100}
                className={`mc-btn ${waterLevel < 100 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}
              >
                💧 Tuang Air ({waterLevel}%)
              </button>
              <button
                type="button"
                onClick={handleAddCocoa}
                disabled={waterLevel < 100 || cocoaAdded >= 3}
                className={`mc-btn ${waterLevel >= 100 && cocoaAdded < 3 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}
              >
                🍫 Tambah Cokelat ({cocoaAdded}/3)
              </button>
              <button
                type="button"
                onClick={handleStir}
                disabled={cocoaAdded < 3 || stirCount >= 6}
                className={`mc-btn ${cocoaAdded >= 3 && stirCount < 6 ? 'mc-btn-green' : 'opacity-45 cursor-not-allowed'}`}
              >
                🥄 Aduk ({stirCount}/6)
              </button>
              <button
                type="button"
                onClick={handleAddMarshmallow}
                disabled={stirCount < 6 || marshmallowCount >= 4}
                className={`mc-btn ${stirCount >= 6 && marshmallowCount < 4 ? 'mc-btn-green' : 'opacity-45 cursor-not-allowed'}`}
              >
                ☁️ Marshmallow ({marshmallowCount}/4)
              </button>
            </div>
          </div>
        )}

        {/* 2. GINGERBREAD MINI-GAME */}
        {questId === 'q-gingerbread' && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {bakeStage === 0 && 'Langkah 1/3: Uleni adonan kue jahe!'}
              {bakeStage === 1 && 'Langkah 2/3: Panggang adonan di dalam oven hangat!'}
              {bakeStage === 2 && 'Langkah 3/3: Hias kue jahe dengan icing gula!'}
              {bakeDone && '🎉 Kue Jahe Natal harum dan siap disajikan!'}
            </div>

            <div className="mb-5 grid h-[190px] w-[240px] place-items-center rounded-xl border-2 border-[#2d384f] bg-[#141c2b] text-7xl shadow-inner">
              {bakeStage === 0 && '🥣'}
              {bakeStage === 1 && '🔥'}
              {bakeStage === 2 && '🍪'}
              {bakeStage >= 3 && '🎄'}
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playSplashSound();
                  setBakeStage(1);
                }}
                disabled={bakeStage !== 0}
                className={`mc-btn ${bakeStage === 0 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}
              >
                🥣 Campur Adonan
              </button>
              <button
                type="button"
                onClick={() => {
                  playTone(440, 0.15, 'triangle', 0.08);
                  setBakeStage(2);
                }}
                disabled={bakeStage !== 1}
                className={`mc-btn ${bakeStage === 1 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}
              >
                🔥 Panggang Oven
              </button>
              <button
                type="button"
                onClick={() => {
                  playXpChime();
                  setBakeStage(3);
                }}
                disabled={bakeStage !== 2}
                className={`mc-btn ${bakeStage === 2 ? 'mc-btn-green' : 'opacity-45 cursor-not-allowed'}`}
              >
                🧁 Hias Icing
              </button>
            </div>
          </div>
        )}

        {/* 3. DECORATE CHRISTMAS TREE MINI-GAME */}
        {questId === 'q-tree' && (
          <div className="flex flex-col items-center">
            <div className="mb-4 rounded-full border border-[#4a5a78] bg-[#111722] px-4 py-1 text-[19px] text-[#ffe066]">
              {!treeLights && 'Langkah 1/3: Pasang lampu Natal pada pohon!'}
              {treeLights && treeOrnaments < 4 && `Langkah 2/3: Gantung 4 ornamen (${treeOrnaments}/4)`}
              {treeLights && treeOrnaments >= 4 && !treeStar && 'Langkah 3/3: Pasang bintang di puncak pohon!'}
              {treeDone && '🎉 Pohon Cemara Natal menyala indah!'}
            </div>

            <div className="relative mb-5 flex h-[200px] w-[240px] flex-col items-center justify-center rounded-xl border-2 border-[#2d384f] bg-[#121a29]">
              <div className={`text-3xl transition-opacity ${treeStar ? 'opacity-100 text-[#ffff55]' : 'opacity-20 text-gray-500'}`}>
                ★
              </div>
              <div className="text-7xl leading-none">🌲</div>
              <div className="mt-2 flex gap-2 text-xl">
                {treeLights && <span className="animate-pulse">💡💡💡</span>}
                {treeOrnaments > 0 && <span>{'🔴🟡🔵🟢'.slice(0, treeOrnaments * 2)}</span>}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playTone(620, 0.1, 'sine', 0.08);
                  setTreeLights(true);
                }}
                disabled={treeLights}
                className={`mc-btn ${!treeLights ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}
              >
                💡 Pasang Lampu
              </button>
              <button
                type="button"
                onClick={() => {
                  playTone(540 + treeOrnaments * 50, 0.08, 'triangle', 0.08);
                  setTreeOrnaments((p) => Math.min(4, p + 1));
                }}
                disabled={!treeLights || treeOrnaments >= 4}
                className={`mc-btn ${treeLights && treeOrnaments < 4 ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}
              >
                🔴 Ornamen ({treeOrnaments}/4)
              </button>
              <button
                type="button"
                onClick={() => {
                  playXpChime();
                  setTreeStar(true);
                }}
                disabled={treeOrnaments < 4 || treeStar}
                className={`mc-btn ${treeOrnaments >= 4 && !treeStar ? 'mc-btn-green' : 'opacity-45 cursor-not-allowed'}`}
              >
                ⭐ Pasang Bintang
              </button>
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
