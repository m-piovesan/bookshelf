export function LibraryLamp() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex flex-col items-center select-none"
    >
      {/* Soft warm overhead glow */}
      <div className="absolute -bottom-10 h-28 w-44 rounded-full bg-lamp-amber/20 blur-2xl" />

      <svg
        viewBox="0 0 120 110"
        className="relative h-20 w-24 drop-shadow-[0_8px_10px_rgba(0,0,0,0.55)] sm:h-24 sm:w-28"
        fill="none"
      >
        {/* Warm light cone */}
        <polygon
          points="32,44 88,44 110,108 10,108"
          fill="url(#lampGlow)"
        />

        {/* Brass shade */}
        <path
          d="M36 44 C36 24 84 24 84 44 Z"
          fill="url(#brassShade)"
          stroke="#4E3317"
          strokeWidth="1.5"
        />
        
        {/* Finial */}
        <circle cx="60" cy="23" r="3.5" fill="#D8A04E" />
        
        {/* Warm glowing bulb edge */}
        <ellipse cx="60" cy="44" rx="22" ry="3.5" fill="#FBE1A6" opacity="0.9" />
        
        {/* Curved brass stem */}
        <path
          d="M60 44 L60 94"
          stroke="url(#brassStem)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Stepped brass base */}
        
        <rect x="44" y="92" width="32" height="6" rx="2" fill="#9A6C2E" />
        <rect x="38" y="98" width="44" height="7" rx="3" fill="#6F4B1E" />
        
        <defs>
          <linearGradient id="lampGlow" x1="60" y1="44" x2="60" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E3A857" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E3A857" stopOpacity="0" />
          </linearGradient>
        
          <linearGradient id="brassShade" x1="36" y1="34" x2="84" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C5320" />
            <stop offset="45%" stopColor="#E3A857" />
            <stop offset="100%" stopColor="#6D471B" />
          </linearGradient>
        
          <linearGradient id="brassStem" x1="58" y1="44" x2="62" y2="94" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E3A857" />
            <stop offset="100%" stopColor="#7D5421" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function PottedPlant() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex flex-col items-center select-none"
    >
      <svg
        viewBox="0 0 100 105"
        className="h-20 w-20 drop-shadow-[0_6px_8px_rgba(0,0,0,0.5)] sm:h-24 sm:w-24"
        fill="none"
      >
        {/* Foliage */}
        <path
          d="M50 60 C44 40 28 32 22 40 C26 52 38 58 50 60 Z"
          fill="#2E5E45"
        />
        
        <path
          d="M50 60 C56 38 74 30 80 39 C75 51 62 58 50 60 Z"
          fill="#244B37"
        />
        
        <path
          d="M50 58 C48 34 38 18 46 14 C56 18 54 38 50 58 Z"
          fill="#3A7254"
        />
        
        <path
          d="M52 58 C60 36 68 20 60 16 C52 22 50 40 52 58 Z"
          fill="#2A573F"
        />
        
        {/* Trailing vine leaf */}
        <path
          d="M66 64 C76 66 84 76 80 86 C72 82 68 74 66 64 Z"
          fill="#35684C"
        />
        
        {/* Terracotta pot rim */}
        <rect x="27" y="58" width="46" height="9" rx="3" fill="#A65A38" />
        
        {/* Terracotta pot body */}
        <path d="M31 67 L69 67 L64 98 C64 100 62 101 60 101 L40 101 C38 101 36 100 36 98 Z" fill="url(#potShade)" />
        <defs>
          <linearGradient id="potShade" x1="31" y1="82" x2="69" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3F24" />
            <stop offset="40%" stopColor="#B4643F" />
            <stop offset="100%" stopColor="#6D361E" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function Bookend({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none hidden shrink-0 self-end select-none sm:flex ${
        side === "left" ? "flex-row" : "flex-row-reverse"
      }`}
    >
      {/* Heavy walnut & brass L-bookend */}
      <div className="h-28 w-4 rounded-t-sm border border-lamp-amber/25 bg-linear-to-b from-[#5E3B25] via-[#3F2618] to-[#26150D] shadow-[0_6px_12px_rgba(0,0,0,0.55)]" />
      <div className="h-2.5 w-3 self-end bg-linear-to-r from-[#8A5A34] to-[#5B391F]" />
    </div>
  );
}
