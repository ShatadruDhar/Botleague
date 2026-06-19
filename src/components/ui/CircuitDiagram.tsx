export function CircuitDiagram() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="h-full w-full max-w-[400px] opacity-70"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="circuitGlow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FF3B00" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      {/* Outer frame */}
      <rect x="40" y="40" width="320" height="320" rx="8" fill="none" stroke="#2A2A2A" strokeWidth="1" />
      <rect x="60" y="60" width="280" height="280" rx="4" fill="none" stroke="#FFD700" strokeWidth="0.5" opacity="0.4" />

      {/* Central hub */}
      <circle cx="200" cy="200" r="40" fill="none" stroke="url(#circuitGlow)" strokeWidth="2" />
      <circle cx="200" cy="200" r="20" fill="#1C1C1C" stroke="#FFD700" strokeWidth="1" />
      <path d="M190 200h20M200 190v20" stroke="#FFD700" strokeWidth="1.5" />

      {/* Connection nodes */}
      {[
        [200, 80],
        [320, 200],
        [200, 320],
        [80, 200],
        [120, 120],
        [280, 120],
        [280, 280],
        [120, 280],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <line x1="200" y1="200" x2={cx} y2={cy} stroke="#2A2A2A" strokeWidth="1" />
          <circle cx={cx} cy={cy} r="12" fill="#1C1C1C" stroke="#AAAAAA" strokeWidth="1" />
          <circle cx={cx} cy={cy} r="4" fill="#FFD700" opacity="0.8" />
        </g>
      ))}

      {/* Circuit traces */}
      <path
        d="M80 200 H120 M280 200 H320 M200 80 V120 M200 280 V320"
        stroke="#FF3B00"
        strokeWidth="1"
        opacity="0.5"
        fill="none"
      />
      <path
        d="M120 120 L160 160 M280 120 L240 160 M280 280 L240 240 M120 280 L160 240"
        stroke="#FFD700"
        strokeWidth="0.8"
        opacity="0.4"
        fill="none"
      />

      {/* Small component boxes */}
      <rect x="155" y="95" width="30" height="16" rx="2" fill="#1C1C1C" stroke="#2A2A2A" />
      <rect x="215" y="95" width="30" height="16" rx="2" fill="#1C1C1C" stroke="#2A2A2A" />
      <rect x="95" y="185" width="16" height="30" rx="2" fill="#1C1C1C" stroke="#2A2A2A" />
      <rect x="289" y="185" width="16" height="30" rx="2" fill="#1C1C1C" stroke="#2A2A2A" />
    </svg>
  );
}
