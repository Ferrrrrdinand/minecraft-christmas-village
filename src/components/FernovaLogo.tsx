interface FernovaLogoProps {
  compact?: boolean;
  showTagline?: boolean;
}

export function FernovaLogo({ compact = false, showTagline = false }: FernovaLogoProps) {
  const iconSize = compact ? 22 : 28;

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Fernova Dual-Wing "F" + 4-Pointed Nova Star */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fernovaBlue" x1="12" y1="34" x2="58" y2="6" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id="fernovaOrange" x1="10" y1="54" x2="48" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6B1A" />
            <stop offset="60%" stopColor="#FF8A3D" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
        </defs>

        {/* Top Nova Blue Wing */}
        <path
          d="M12 36 C12 20, 26 11, 56 8 C47 21, 34 26, 20 31 C16 32.5, 13.5 34.5, 12 36 Z"
          fill="url(#fernovaBlue)"
        />
        {/* Bottom Soft Orange Wing */}
        <path
          d="M10 56 C10 38, 22 29, 46 26 C38 37, 26 42, 16 49 C13 51, 11 53.5, 10 56 Z"
          fill="url(#fernovaOrange)"
        />
        {/* 4-Pointed Nova Star */}
        <path
          d="M36 39 L38.6 45.4 L45 48 L38.6 50.6 L36 57 L33.4 50.6 L27 48 L33.4 45.4 Z"
          fill="#3B82F6"
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <div
          className="flex items-center font-sans font-bold tracking-[0.22em] text-white"
          style={{ fontSize: compact ? '11px' : '13px' }}
        >
          <span>FERNOV</span>
          <span className="relative inline-block">
            <span className="inline-block">Λ</span>
            <span
              className="absolute left-1/2 top-[58%] h-1 w-1 -translate-x-1/2 rounded-full bg-[#FF8A3D]"
              aria-hidden="true"
            />
          </span>
        </div>
        {showTagline && (
          <span className="mt-1 font-sans text-[8px] font-medium tracking-[0.26em] text-[#E5E7EB]/85">
            IDEAS <span className="text-[#FF8A3D]">•</span> CRAFT <span className="text-[#3B82F6]">•</span> EVOLVE
          </span>
        )}
      </div>
    </div>
  );
}
