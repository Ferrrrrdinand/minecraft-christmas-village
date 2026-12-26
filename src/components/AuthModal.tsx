import { useState } from 'react';
import { playMcClick, playXpChime } from '../utils/audio';

export interface PlayerAccount {
  username: string;
  pin: string;
}

interface AuthModalProps {
  accounts: Record<string, PlayerAccount>;
  onLoginSuccess: (username: string) => void;
  onRegisterSuccess: (account: PlayerAccount) => void;
  onClose: () => void;
}

export function AuthModal({
  accounts,
  onLoginSuccess,
  onRegisterSuccess,
  onClose,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = username.trim();
    const key = cleanName.toLowerCase();
    const cleanPin = pin.trim();

    if (cleanName.length < 3) {
      setError('Username minimal 3 karakter.');
      return;
    }
    if (cleanPin.length < 4) {
      setError('PIN / Password minimal 4 karakter.');
      return;
    }

    if (mode === 'register') {
      if (accounts[key]) {
        setError('Username sudah terdaftar! Silakan Login.');
        return;
      }
      playXpChime();
      onRegisterSuccess({ username: cleanName, pin: cleanPin });
      onClose();
    } else {
      const acc = accounts[key];
      if (!acc) {
        setError('Akun tidak ditemukan. Silakan Daftar terlebih dahulu.');
        return;
      }
      if (acc.pin !== cleanPin) {
        setError('PIN / Password salah!');
        return;
      }
      playXpChime();
      onLoginSuccess(acc.username);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center overflow-y-auto p-3 sm:p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-[#050a14]/85 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-[2] my-auto max-h-[88dvh] w-full max-w-[440px] overflow-y-auto rounded-xl border-[3px] border-[#3B82F6]/60 bg-[#151e30] p-4 text-white shadow-[0_18px_45px_rgba(0,0,0,0.8)] sm:p-5">
        <div className="mb-4 flex items-center justify-between border-b-2 border-[#2a3854] pb-3">
          <div>
            <div className="font-pixel text-[10px] text-[#7ae8ff]">👤 AKUN PEMAIN</div>
            <h3 className="font-pixel mt-1 text-[13px] text-[#ffff55]">
              {mode === 'login' ? 'Masuk ke Akunmu' : 'Daftar Pemain Baru'}
            </h3>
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

        {/* Mode Switcher */}
        <div className="mb-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              playMcClick();
              setMode('login');
              setError('');
            }}
            className={`mc-btn mc-btn-xs ${mode === 'login' ? 'mc-btn-gold' : ''}`}
          >
            🔐 Login
          </button>
          <button
            type="button"
            onClick={() => {
              playMcClick();
              setMode('register');
              setError('');
            }}
            className={`mc-btn mc-btn-xs ${mode === 'register' ? 'mc-btn-green' : ''}`}
          >
            ✨ Daftar Baru
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <label className="font-pixel mb-1 block text-[10px] text-[#c5d4ec]">Username Pemain</label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError('');
              }}
              placeholder="cth: SteveNatal"
              required
              maxLength={24}
              autoFocus
              className="w-full rounded-lg border-2 border-[#4d5d7a] bg-[#0e1421] px-3.5 py-2 text-[20px] text-white outline-none focus:border-[#55ffff]"
            />
          </div>

          <div>
            <label className="font-pixel mb-1 block text-[10px] text-[#c5d4ec]">PIN / Password</label>
            <input
              type="password"
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setError('');
              }}
              placeholder="Minimal 4 karakter"
              required
              maxLength={24}
              className="w-full rounded-lg border-2 border-[#4d5d7a] bg-[#0e1421] px-3.5 py-2 text-[20px] text-white outline-none focus:border-[#55ffff]"
            />
          </div>

          {error && (
            <div className="rounded border border-[#c9342c] bg-[#361616] px-3 py-2 text-[18px] text-[#ffb3b3]">
              {error}
            </div>
          )}

          <p className="text-[17px] text-[#9eb0cc]">
            Data jawaban quest, nyawa hati, dan XP tersimpan otomatis untuk masing-masing akun pemain.
          </p>

          <button type="submit" className="mc-btn mc-btn-green mt-1">
            {mode === 'login' ? '🔓 Masuk Sekarang' : '🚀 Buat Akun & Mulai'}
          </button>
        </form>
      </div>
    </div>
  );
}
