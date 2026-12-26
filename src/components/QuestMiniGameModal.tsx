import { useState } from 'react';
import type { BucketItem } from '../types';
import { playMcClick, playTone, playXpChime } from '../utils/audio';

interface QuestMiniGameModalProps {
  quest: BucketItem;
  hearts: number;
  maxHearts: number;
  regenCountdown: string | null;
  onWrongAnswer: () => void;
  onCompleteAndClaim: (questId: string) => void;
  onClose: () => void;
}

export function QuestMiniGameModal({
  quest,
  hearts,
  maxHearts,
  regenCountdown,
  onWrongAnswer,
  onCompleteAndClaim,
  onClose,
}: QuestMiniGameModalProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [wrongAttempt, setWrongAttempt] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const outOfHearts = hearts <= 0 && !isCorrect;

  const submitCorrectAnswer = () => {
    setWrongAttempt(false);
    setIsCorrect(true);
    playXpChime();
    // Langsung kirim & tambahkan XP seketika
    onCompleteAndClaim(quest.id);
  };

  const handleSelectOption = (idx: number) => {
    if (isCorrect || outOfHearts) return;
    setSelectedIdx(idx);
    if (idx === (quest.correctIdx ?? 0)) {
      submitCorrectAnswer();
    } else {
      setWrongAttempt(true);
      onWrongAnswer();
      playTone(180, 0.18, 'square', 0.06);
    }
  };

  const handleCheckTyped = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCorrect || outOfHearts) return;
    const normalized = typedAnswer.trim().toLowerCase();
    const accepted = (quest.acceptedAnswers ?? []).map((a) => a.trim().toLowerCase());

    if (normalized && accepted.some((ans) => normalized === ans || normalized.includes(ans))) {
      submitCorrectAnswer();
    } else {
      setWrongAttempt(true);
      onWrongAnswer();
      playTone(180, 0.18, 'square', 0.06);
    }
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center overflow-y-auto p-3 sm:p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-[#050a14]/85 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-[2] my-auto max-h-[88dvh] w-full max-w-[560px] overflow-y-auto rounded-xl border-[3px] border-[#5b6987] bg-[#1c2333] p-4 text-white shadow-[0_18px_45px_rgba(0,0,0,0.75)] sm:p-5">
        {/* Header */}
        <div className="mb-3 flex items-center justify-between border-b-2 border-[#313c54] pb-3">
          <div>
            <div className="font-pixel text-[10px] text-[#66e6ff]">
              {quest.mode === 'text' ? '⌨️ KETIK JAWABAN' : '❓ PILIHAN GANDA'} • +{quest.xp} XP
            </div>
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

        {/* Hearts Status Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#3a4663] bg-[#111722] px-3.5 py-2 text-[18px]">
          <span>
            {Array.from({ length: maxHearts }).map((_, i) => (i < hearts ? '❤️' : '🖤')).join('')}{' '}
            <strong>({hearts}/{maxHearts})</strong>
          </span>
          <span className="text-[17px] text-[#ffb3b3]">
            {regenCountdown ? `⏳ +1 ❤️ dalam ${regenCountdown}` : '❤️ Hati Penuh'}
          </span>
        </div>

        {/* Question Box */}
        <div className="mb-4 rounded-lg border-2 border-[#384663] bg-[#111722] p-4">
          <p className="text-[23px] leading-snug text-[#f4f7fb]">{quest.question}</p>
        </div>

        {/* Out of Hearts Lock */}
        {outOfHearts ? (
          <div className="rounded-lg border-2 border-[#c9342c] bg-[#361616] p-4 text-center">
            <div className="font-pixel mb-2 text-[12px] text-[#ff8888]">💔 HATI HABIS (0/{maxHearts})</div>
            <p className="text-[20px] text-[#ffd6d6]">
              Semua hatimu sudah habis karena jawaban salah. Tunggu regenerasi <strong>+1 ❤️</strong> dalam{' '}
              <strong>{regenCountdown ?? '60:00'}</strong> (1 hati setiap 1 jam) untuk menjawab lagi!
            </p>
          </div>
        ) : (
          <>
            {/* MODE 1: MULTIPLE CHOICE */}
            {quest.mode === 'choice' && quest.options && (
              <div className="flex flex-col gap-2.5">
                {quest.options.map((opt, idx) => {
                  const isPicked = selectedIdx === idx;
                  const isRight = idx === (quest.correctIdx ?? 0);

                  let btnStyle = 'border-[#3f4d6b] bg-[#161d2b] text-white hover:border-[#ffaa00] hover:bg-[#1e273a]';
                  if (isCorrect && isRight) {
                    btnStyle = 'border-[#55aa35] bg-[#1b3619] text-[#a3ff85]';
                  } else if (isPicked && !isRight) {
                    btnStyle = 'border-[#c9342c] bg-[#361616] text-[#ff9999]';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`flex cursor-pointer items-center justify-between rounded-lg border-[3px] px-4 py-3 text-left text-[21px] transition-all ${btnStyle}`}
                    >
                      <span>
                        <strong className="font-pixel mr-2.5 text-[11px] text-[#ffd24d]">
                          {String.fromCharCode(65 + idx)}.
                        </strong>
                        {opt}
                      </span>
                      {isCorrect && isRight && <span>✅</span>}
                      {isPicked && !isRight && <span>❌</span>}
                    </button>
                  );
                })}
              </div>
            )}

            {/* MODE 2: TYPED ANSWER */}
            {quest.mode === 'text' && (
              <form onSubmit={handleCheckTyped} className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={typedAnswer}
                    disabled={isCorrect}
                    onChange={(e) => {
                      setTypedAnswer(e.target.value);
                      setWrongAttempt(false);
                    }}
                    placeholder="Ketik jawabanmu di sini..."
                    autoFocus
                    className="min-w-[220px] flex-1 rounded-lg border-[3px] border-[#5a6680] bg-[#10141d] px-3.5 py-2.5 text-[21px] text-white outline-none focus:border-[#55ffff]"
                  />
                  <button
                    type="submit"
                    disabled={isCorrect || !typedAnswer.trim()}
                    className={`mc-btn ${!isCorrect && typedAnswer.trim() ? 'mc-btn-gold' : 'opacity-45 cursor-not-allowed'}`}
                  >
                    Kirim
                  </button>
                </div>

                {quest.hint && !isCorrect && (
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        playMcClick();
                        setShowHint((prev) => !prev);
                      }}
                      className="text-[18px] text-[#7ae8ff] underline hover:text-white"
                    >
                      {showHint ? 'Sembunyikan Petunjuk' : '💡 Butuh Petunjuk?'}
                    </button>
                    {showHint && (
                      <p className="mt-1 rounded border border-[#384663] bg-[#111722] px-3 py-1.5 text-[18px] text-[#ffd24d]">
                        Petunjuk: {quest.hint}
                      </p>
                    )}
                  </div>
                )}
              </form>
            )}

            {/* Wrong Attempt Feedback */}
            {wrongAttempt && !isCorrect && (
              <div className="mt-3 rounded-md border border-[#c9342c]/60 bg-[#361616]/70 px-3.5 py-2 text-[19px] text-[#ffb3b3]">
                💔 Jawaban salah! Berkurang <strong>-1 ❤️</strong> (Sisa: {hearts}/{maxHearts} ❤️). Coba lagi!
              </div>
            )}
          </>
        )}

        {/* Correct Answer Celebration (XP Already Added!) */}
        {isCorrect && (
          <div className="mt-4 rounded-lg border-2 border-[#4a8a38] bg-[#16291a] p-3.5">
            <div className="font-pixel mb-1 text-[11px] text-[#80ff20]">
              🎉 JAWABAN BENAR! +{quest.xp} XP LANGSUNG MASUK!
            </div>
            <p className="text-[19px] leading-snug text-[#d6f5d3]">{quest.funFact}</p>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  playMcClick();
                  onClose();
                }}
                className="mc-btn mc-btn-green"
              >
                ✅ Lanjut Pertanyaan Lain
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
