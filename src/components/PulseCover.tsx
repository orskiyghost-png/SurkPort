/** Illustrated cover for the PULSE case: live city radar with pulsing markers. */
export function PulseCover() {
  return (
    <svg
      className="cover-pulse"
      viewBox="0 0 800 560"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Иллюстрация PULSE: тёмная карта города с пульсирующими сигналами и метками"
    >
      <defs>
        <pattern id="pulse-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        </pattern>
        <radialGradient id="pulse-glow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#2b5f8a" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#13202e" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#0c0f14" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pulse-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a8d8ff" />
          <stop offset="100%" stopColor="#2f7fff" stopOpacity="0.25" />
        </radialGradient>
      </defs>

      <rect width="800" height="560" fill="#0d1016" />
      <rect width="800" height="560" fill="url(#pulse-grid)" />
      <rect width="800" height="560" fill="url(#pulse-glow)" />

      {/* stylised river / road curves */}
      <path d="M-20 430 C 130 360, 220 470, 360 420 S 610 300, 840 360" fill="none" stroke="rgba(168,216,255,0.16)" strokeWidth="26" strokeLinecap="round" />
      <path d="M-20 430 C 130 360, 220 470, 360 420 S 610 300, 840 360" fill="none" stroke="rgba(168,216,255,0.34)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 10" />
      <path d="M170 -20 C 230 120, 120 230, 260 330 S 480 420, 560 580" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="14" strokeLinecap="round" />

      {/* signal rings */}
      <g transform="translate(400 268)">
        <circle className="cover-pulse__ring" r="46" fill="none" stroke="#a8d8ff" strokeWidth="2" />
        <circle className="cover-pulse__ring cover-pulse__ring--b" r="46" fill="none" stroke="#a8d8ff" strokeWidth="2" />
        <circle className="cover-pulse__ring cover-pulse__ring--c" r="46" fill="none" stroke="#ff8a61" strokeWidth="2" />
        <circle r="24" fill="url(#pulse-core)" />
        <circle r="9" fill="#0d1016" stroke="#f4f1ea" strokeWidth="3" />
        <circle r="3.5" fill="#a8d8ff" />
      </g>

      {/* markers */}
      <g>
        <circle cx="236" cy="182" r="16" fill="#c6f26b" />
        <circle cx="236" cy="182" r="6" fill="#0d1016" />
        <circle cx="566" cy="184" r="16" fill="#ff5a1f" />
        <path d="M560 184h12M566 178v12" stroke="#0d1016" strokeWidth="3" strokeLinecap="round" />
        <circle cx="598" cy="342" r="16" fill="#a8d8ff" />
        <circle cx="598" cy="342" r="6" fill="#0d1016" />
        <circle cx="294" cy="378" r="16" fill="#f4f1ea" />
        <circle cx="294" cy="378" r="6" fill="#0d1016" />
        <circle cx="152" cy="300" r="9" fill="#ff5a1f" />
        <circle cx="676" cy="258" r="9" fill="#c6f26b" />
        <circle cx="470" cy="120" r="9" fill="#f4f1ea" />
      </g>

      {/* UI chips */}
      <g>
        <rect x="36" y="32" width="196" height="44" rx="12" fill="rgba(13,16,22,0.72)" stroke="rgba(255,255,255,0.16)" />
        <circle cx="62" cy="54" r="6" fill="#c6f26b" />
        <rect x="78" y="47" width="94" height="5" rx="2.5" fill="rgba(244,241,234,0.72)" />
        <rect x="78" y="58" width="58" height="4" rx="2" fill="rgba(244,241,234,0.32)" />

        <rect x="540" y="474" width="224" height="52" rx="14" fill="rgba(13,16,22,0.78)" stroke="rgba(255,255,255,0.16)" />
        <rect x="560" y="490" width="84" height="5" rx="2.5" fill="rgba(168,216,255,0.85)" />
        <rect x="560" y="503" width="142" height="4" rx="2" fill="rgba(244,241,234,0.34)" />
        <circle cx="734" cy="500" r="11" fill="#ff5a1f" />
        <path d="M729 500h10m-5-5v10" stroke="#131416" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}
