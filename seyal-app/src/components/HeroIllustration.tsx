export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-lg select-none">
      <svg
        viewBox="0 0 520 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full drop-shadow-sm"
        aria-label="Animated illustration of a client and freelancer collaborating"
      >
        {/* Soft background blob */}
        <path
          d="M65 180C40 110 95 45 190 40C285 35 340 75 415 95C485 115 495 215 430 250C365 285 110 275 65 180Z"
          fill="#FEF3C7"
          fillOpacity="0.55"
        />

        {/* Animated Speech Bubble 1 (Client) */}
        <g className="animate-bounce" style={{ animationDuration: "3.2s" }}>
          <rect x="115" y="28" width="128" height="42" rx="14" fill="#4F46E5" />
          <path d="M150 70L162 82L168 70H150Z" fill="#4F46E5" />
          <circle cx="155" cy="49" r="3.5" fill="#FFFFFF" />
          <circle cx="179" cy="49" r="3.5" fill="#FFFFFF" />
          <circle cx="203" cy="49" r="3.5" fill="#FFFFFF" />
        </g>

        {/* Animated Speech Bubble 2 (Freelancer) */}
        <g className="animate-bounce" style={{ animationDuration: "3.8s", animationDelay: "0.6s" }}>
          <rect x="295" y="42" width="118" height="38" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <path d="M335 80L325 92L345 80H335Z" fill="#FFFFFF" />
          <rect x="313" y="57" width="52" height="5" rx="2.5" fill="#F59E0B" />
          <rect x="372" y="57" width="24" height="5" rx="2.5" fill="#CBD5E1" />
        </g>

        {/* Left Character: Client */}
        <g>
          {/* Chair */}
          <rect x="92" y="168" width="96" height="68" rx="18" fill="#E0E7FF" />
          {/* Body */}
          <path d="M118 152C118 134 134 124 152 124C170 124 184 136 184 154V195H118V152Z" fill="#4F46E5" />
          {/* Head */}
          <circle cx="150" cy="102" r="20" fill="#FDBA74" />
          <path d="M130 100C130 86 142 78 154 80C166 82 172 92 170 102C160 94 140 94 130 100Z" fill="#1E293B" />
          {/* Laptop */}
          <rect x="165" y="170" width="48" height="30" rx="4" fill="#1E293B" />
          <rect x="158" y="198" width="60" height="6" rx="3" fill="#475569" />
        </g>

        {/* Right Character: Freelancer */}
        <g>
          {/* Chair */}
          <rect x="328" y="168" width="96" height="68" rx="18" fill="#FEF3C7" />
          {/* Body */}
          <path d="M336 154C336 136 350 124 368 124C386 124 402 134 402 152V195H336V154Z" fill="#0F172A" />
          {/* Head */}
          <circle cx="370" cy="102" r="20" fill="#FDBA74" />
          <path d="M350 98C352 84 368 78 380 82C388 85 392 94 390 102C380 94 362 94 350 98Z" fill="#0F172A" />
          {/* Laptop */}
          <rect x="306" y="170" width="48" height="30" rx="4" fill="#F59E0B" />
          <rect x="300" y="198" width="60" height="6" rx="3" fill="#D97706" />
        </g>

        {/* Center Connecting Line */}
        <line
          x1="226"
          y1="185"
          x2="292"
          y2="185"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
      </svg>
    </div>
  );
}
