import { FernovaLogo } from './FernovaLogo';

const BULBS = [
  { color: 'bg-[#ff5252] shadow-[0_4px_18px_#ff5252]', delay: '0s' },
  { color: 'bg-[#52ff88] shadow-[0_4px_18px_#52ff88]', delay: '0.45s' },
  { color: 'bg-[#ffe052] shadow-[0_4px_18px_#ffe052]', delay: '0.9s' },
  { color: 'bg-[#52e8ff] shadow-[0_4px_18px_#52e8ff]', delay: '1.35s' },
];

export function HeroScene() {
  return (
    <header className="relative overflow-hidden border-b-[6px] border-[#3d2817]">
      <div className="relative min-h-[430px] pt-10 md:min-h-[470px]">
        {/* Realistic Shader-Lit 3D Minecraft Christmas Village Background */}
        <img
          src="/images/hero-village.jpg"
          alt="Minecraft Christmas Snowy Taiga Village"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Atmospheric Gradient Overlay for Readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5, 10, 24, 0.72) 0%, rgba(10, 22, 45, 0.35) 50%, rgba(7, 13, 31, 0.78) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Garland */}
        <div className="absolute inset-x-0 top-0 z-10 flex justify-around border-t-4 border-[#183314] px-3" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => {
            const b = BULBS[i % BULBS.length];
            return (
              <span
                key={i}
                className={`animate-blink -mt-[2px] h-[18px] w-[14px] rounded-b-full border-t-4 border-[#232323] ${b.color}`}
                style={{ animationDelay: b.delay }}
              />
            );
          })}
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 mx-auto max-w-[1080px] px-5 pb-16 pt-10 text-center md:pb-20 md:pt-14">
          <div className="font-pixel mb-4 inline-block rounded-md border-[2px] border-[#6bb5ff]/70 bg-[#0a162d]/80 px-4 py-2 text-[10px] text-[#7ae8ff] shadow-[0_6px_16px_rgba(0,0,0,0.45)] backdrop-blur-sm">
            ❄ SNOWY TAIGA VILLAGE • CHRISTMAS EVE ❄
          </div>

          <div className="mb-4">
            <h1 className="font-pixel relative inline-block text-[clamp(26px,4.8vw,46px)] leading-tight text-white [text-shadow:0_4px_0_#7d1914,0_10px_24px_rgba(0,0,0,0.8)]">
              MERRY CHRISTMAS
              <span className="animate-splash mt-2 block text-[11px] text-[#ffff55] [text-shadow:0_2px_8px_rgba(0,0,0,0.85)] md:absolute md:-bottom-3.5 md:-right-6 md:mt-0 md:whitespace-nowrap">
                Warmth &amp; Wonder!
              </span>
            </h1>
          </div>

          <p className="mx-auto mt-4 max-w-[680px] rounded-lg bg-[#081020]/55 px-4 py-2.5 text-[22px] leading-snug text-[#f0f6ff] shadow-lg backdrop-blur-xs">
            Selamat datang di desa Natal Minecraft yang hangat. Jelajahi 4 peti spesial:{' '}
            <strong>Memories</strong>, <strong>Song</strong>, <strong>Quotes</strong>, dan{' '}
            <strong>Bucket List</strong>.
          </p>
        </div>

        {/* Fernova Official Brand Watermark on Hero */}
        <div
          className="pointer-events-none absolute bottom-7 right-4 z-10 select-none rounded-lg border border-[#3B82F6]/40 bg-[#0B1F44]/80 px-3 py-1.5 shadow-[0_6px_18px_rgba(11,31,68,0.65)] backdrop-blur-sm"
          aria-hidden="true"
        >
          <FernovaLogo compact showTagline />
        </div>

        {/* Snowy Grass Ground Strip */}
        <div
          className="absolute inset-x-0 bottom-0 z-10 h-5 shadow-[inset_0_3px_10px_rgba(255,255,255,0.4)]"
          style={{
            background: 'linear-gradient(180deg, #f4f9ff 0 7px, #498a35 7px 12px, #634127 12px 20px)',
          }}
          aria-hidden="true"
        />
      </div>
    </header>
  );
}
