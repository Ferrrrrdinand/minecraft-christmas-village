const BULBS = [
  { color: 'bg-[#ff4d4d] shadow-[0_4px_18px_#ff4d4d]', delay: '0s' },
  { color: 'bg-[#4dff7a] shadow-[0_4px_18px_#4dff7a]', delay: '0.45s' },
  { color: 'bg-[#ffd84d] shadow-[0_4px_18px_#ffd84d]', delay: '0.9s' },
  { color: 'bg-[#4de8ff] shadow-[0_4px_18px_#4de8ff]', delay: '1.35s' },
];

const STARS = [
  { top: '10%', left: '8%', size: 'w-1 h-1', delay: '0s' },
  { top: '18%', left: '22%', size: 'w-1.5 h-1.5', delay: '0.6s' },
  { top: '8%', left: '37%', size: 'w-1 h-1', delay: '1.1s' },
  { top: '22%', left: '54%', size: 'w-1.5 h-1.5', delay: '0.3s' },
  { top: '12%', left: '70%', size: 'w-1 h-1', delay: '1.4s' },
  { top: '25%', left: '85%', size: 'w-1.5 h-1.5', delay: '0.8s' },
  { top: '32%', left: '14%', size: 'w-1 h-1', delay: '0.5s' },
  { top: '30%', left: '64%', size: 'w-1 h-1', delay: '1.2s' },
];

export function HeroScene() {
  return (
    <header className="relative overflow-hidden border-b-[6px] border-[#3d2817]">
      <div
        className="relative pt-10"
        style={{
          background:
            'radial-gradient(circle at 84% 16%, rgba(255, 244, 190, 0.22), transparent 34%), linear-gradient(180deg, #050a18 0%, #0d1d3b 50%, #19355c 100%)',
        }}
      >
        {/* Aurora Borealis Shimmer */}
        <div
          className="pointer-events-none absolute inset-x-0 top-6 h-40 opacity-35 blur-2xl"
          style={{
            background:
              'linear-gradient(115deg, transparent 10%, rgba(45, 212, 191, 0.35) 35%, rgba(56, 189, 248, 0.3) 55%, rgba(167, 139, 250, 0.25) 75%, transparent 90%)',
          }}
          aria-hidden="true"
        />

        {/* Twinkling Stars */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {STARS.map((s, idx) => (
            <span
              key={idx}
              className={`animate-blink absolute rounded-full bg-white/90 shadow-[0_0_6px_#fff] ${s.size}`}
              style={{ top: s.top, left: s.left, animationDelay: s.delay }}
            />
          ))}
        </div>

        {/* Realistic Glowing Moon */}
        <div
          className="absolute right-[8%] top-7 h-16 w-16 rounded-sm bg-gradient-to-br from-[#fffce6] via-[#f7e7a8] to-[#d9c173] shadow-[inset_-6px_-6px_0_rgba(160,135,60,0.35),0_0_45px_rgba(255,244,190,0.65)]"
          aria-hidden="true"
        />

        {/* Garland */}
        <div className="absolute inset-x-0 top-0 z-10 flex justify-around border-t-4 border-[#183314] px-3" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => {
            const b = BULBS[i % BULBS.length];
            return (
              <span
                key={i}
                className={`animate-blink -mt-[2px] h-[18px] w-[14px] rounded-b-sm border-t-4 border-[#232323] ${b.color}`}
                style={{ animationDelay: b.delay }}
              />
            );
          })}
        </div>

        {/* Distant Snowy Pine Mountains Silhouette */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-6 h-28 opacity-45"
          style={{
            background:
              'linear-gradient(135deg, transparent 48%, #0f243d 49%) 0 0 / 120px 100%, linear-gradient(225deg, transparent 48%, #132c4a 49%) 60px 0 / 120px 100%',
            backgroundRepeat: 'repeat-x',
          }}
          aria-hidden="true"
        />

        {/* Hero Copy */}
        <div className="relative z-10 mx-auto max-w-[1080px] px-5 pt-4 text-center">
          <div className="font-pixel mb-4 inline-block border-[3px] border-[#4b72a6] bg-[#0a162d]/85 px-4 py-2 text-[10px] text-[#7ae8ff] shadow-[0_4px_14px_rgba(0,0,0,0.4)]">
            ❄ SNOWY TAIGA VILLAGE • CHRISTMAS EVE ❄
          </div>

          <div className="mb-3.5">
            <h1 className="font-pixel relative inline-block text-[clamp(24px,4.5vw,44px)] leading-tight text-white [text-shadow:4px_4px_0_#7d1914,8px_8px_0_rgba(0,0,0,0.5)]">
              MERRY CHRISTMAS
              <span className="animate-splash mt-2 block text-[11px] text-[#ffff55] [text-shadow:2px_2px_0_#3f3f00] md:absolute md:-bottom-3.5 md:-right-6 md:mt-0 md:whitespace-nowrap">
                Warmth &amp; Wonder!
              </span>
            </h1>
          </div>

          <p className="mx-auto mb-7 mt-3.5 max-w-[680px] text-[22px] leading-tight text-[#e2edff] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
            Selamat datang di desa Natal Minecraft yang hangat. Jelajahi 4 peti spesial:{' '}
            <strong>Memories</strong>, <strong>Song</strong>, <strong>Quotes</strong>, dan{' '}
            <strong>Bucket List</strong>.
          </p>

          {/* Realistic Pixel-Art Village Scene */}
          <div className="flex min-h-[186px] items-end justify-center gap-4 pt-3 md:gap-11" aria-hidden="true">
            {/* Cozy Log Cabin with Warm Light Spill */}
            <div className="relative h-[120px] w-[124px]">
              {/* Chimneys & Smoke */}
              <div className="absolute right-4 top-0 h-8 w-4 border-2 border-[#363636] bg-gradient-to-b from-[#7a7a7a] to-[#525252]">
                <div className="animate-smoke absolute left-0.5 h-3 w-3 rounded-sm bg-[#eef5ff]/70 blur-[1px]" />
                <div
                  className="animate-smoke absolute left-0.5 h-2.5 w-2.5 rounded-sm bg-[#eef5ff]/60 blur-[1px]"
                  style={{ animationDelay: '1.4s' }}
                />
              </div>
              {/* Snowy Roof */}
              <div className="absolute -left-2 top-[18px] z-[2] h-3 w-[140px] rounded-t-sm bg-gradient-to-b from-[#ffffff] to-[#d5e6f7] shadow-sm" />
              <div className="absolute -left-1 top-[28px] h-[24px] w-[132px] border-b-4 border-[#2b180a] bg-gradient-to-b from-[#5e3c1f] to-[#3f2612]" />
              {/* Cabin Body */}
              <div
                className="absolute bottom-0 left-1.5 flex h-[68px] w-[112px] items-end justify-around border-[3px] border-[#321e0d] px-2 shadow-[0_8px_24px_rgba(255,195,80,0.22)]"
                style={{
                  background:
                    'repeating-linear-gradient(0deg, #9b6e3b, #9b6e3b 12px, #6e4a22 12px, #6e4a22 14px)',
                }}
              >
                <div className="mb-[24px] h-[20px] w-[20px] border-[3px] border-[#422813] bg-gradient-to-br from-[#fff3a6] to-[#ffb833] shadow-[0_0_18px_rgba(255,205,90,0.9)]" />
                <div className="relative h-10 w-[24px] border-[3px] border-b-0 border-[#2f1c0b] bg-gradient-to-b from-[#664121] to-[#4a2d15]">
                  <span className="absolute right-1 top-4 h-1.5 w-1.5 bg-[#ffd95e]" />
                </div>
                <div className="mb-[24px] h-[20px] w-[20px] border-[3px] border-[#422813] bg-gradient-to-br from-[#fff3a6] to-[#ffb833] shadow-[0_0_18px_rgba(255,205,90,0.9)]" />
              </div>
              {/* Lantern */}
              <div className="absolute bottom-8 left-[38px] h-2.5 w-2 border border-[#222] bg-[#ffdd66] shadow-[0_0_12px_#ffaa22]" />
            </div>

            {/* Campfire with Warm Glow */}
            <div className="hidden flex-col items-center sm:flex">
              <div className="h-5 w-4 animate-pulse rounded-t-full bg-gradient-to-t from-[#ff5500] via-[#ffaa00] to-[#ffff88] shadow-[0_0_20px_rgba(255,130,30,0.9)]" />
              <div className="flex gap-0.5">
                <div className="h-2 w-4 bg-[#4a2d15]" />
                <div className="h-2 w-4 bg-[#36200f]" />
              </div>
            </div>

            {/* Layered Spruce Christmas Tree */}
            <div className="flex flex-col items-center drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]">
              <div className="z-[2] -mb-1 text-[24px] text-[#fff266] [text-shadow:0_0_14px_#ffdd33]">★</div>
              <div className="relative h-7 w-11 border-b-4 border-t-[6px] border-b-[#103318] border-t-[#f5faff] bg-gradient-to-b from-[#256b36] to-[#194d26]">
                <span className="animate-blink absolute bottom-1.5 left-[18%] h-2.5 w-2.5 bg-[#ff4d4d] shadow-[0_0_8px_#ff4d4d]" />
              </div>
              <div className="relative h-8 w-[76px] border-b-4 border-t-[6px] border-b-[#103318] border-t-[#f5faff] bg-gradient-to-b from-[#256b36] to-[#174622]">
                <span className="animate-blink absolute bottom-1.5 left-[46%] h-2.5 w-2.5 bg-[#ffd84d] shadow-[0_0_8px_#ffd84d]" style={{ animationDelay: '0.5s' }} />
                <span className="animate-blink absolute bottom-1.5 right-[16%] h-2.5 w-2.5 bg-[#4de8ff] shadow-[0_0_8px_#4de8ff]" style={{ animationDelay: '1s' }} />
              </div>
              <div className="relative h-9 w-[110px] border-b-4 border-t-[6px] border-b-[#103318] border-t-[#f5faff] bg-gradient-to-b from-[#216131] to-[#143d1d]">
                <span className="animate-blink absolute bottom-1.5 left-[14%] h-2.5 w-2.5 bg-[#ff4d4d] shadow-[0_0_8px_#ff4d4d]" />
                <span className="animate-blink absolute bottom-1.5 left-[48%] h-2.5 w-2.5 bg-[#ffd84d] shadow-[0_0_8px_#ffd84d]" style={{ animationDelay: '0.5s' }} />
                <span className="animate-blink absolute bottom-1.5 right-[14%] h-2.5 w-2.5 bg-[#4dff7a] shadow-[0_0_8px_#4dff7a]" style={{ animationDelay: '0.8s' }} />
              </div>
              <div className="h-[24px] w-7 border-2 border-[#2a1709] bg-gradient-to-r from-[#57371b] to-[#3f2611]" />
            </div>

            {/* Gift Chests */}
            <div className="flex items-end gap-2">
              <div className="relative h-9 w-[36px] border-[3px] border-[#23160a] bg-gradient-to-b from-[#d93d34] to-[#a6231c] shadow-md">
                <div className="absolute inset-x-0 top-[10px] h-1.5 bg-[#ffdd44]" />
                <div className="absolute left-[12px] top-[8px] h-2.5 w-1.5 border border-[#8a6c00] bg-[#fff4a3]" />
              </div>
              <div className="relative h-[28px] w-7 border-[3px] border-[#23160a] bg-gradient-to-b from-[#48a336] to-[#2e7320] shadow-md">
                <div className="absolute inset-x-0 top-[9px] h-1 bg-[#ffdd44]" />
                <div className="absolute left-2 top-[7px] h-2 w-1.5 border border-[#8a6c00] bg-[#fff4a3]" />
              </div>
            </div>

            {/* Snow Golem */}
            <div className="flex flex-col items-center">
              <div className="relative h-[28px] w-7 border-[3px] border-[#9bb5d4] bg-gradient-to-b from-[#ffffff] to-[#dceaf7]">
                <span className="absolute left-[5px] top-[8px] h-1 w-1 bg-[#1b1b1b]" />
                <span className="absolute right-[5px] top-[8px] h-1 w-1 bg-[#1b1b1b]" />
                <span className="absolute left-2.5 top-[14px] h-1 w-2 bg-[#ff7700]" />
              </div>
              <div className="h-2 w-8 bg-gradient-to-r from-[#d9382f] to-[#a3221b]" />
              <div className="flex h-[36px] w-[40px] flex-col items-center justify-evenly border-[3px] border-[#9bb5d4] bg-gradient-to-b from-[#ffffff] to-[#d6e6f5]">
                <span className="h-[5px] w-[5px] bg-[#222]" />
                <span className="h-[5px] w-[5px] bg-[#222]" />
              </div>
            </div>
          </div>
        </div>

        {/* Snowy Grass Ground Strip */}
        <div
          className="h-6 shadow-[inset_0_4px_10px_rgba(255,255,255,0.45)]"
          style={{
            background: 'linear-gradient(180deg, #f4f9ff 0 8px, #498a35 8px 14px, #634127 14px 24px)',
          }}
          aria-hidden="true"
        />
      </div>
    </header>
  );
}
