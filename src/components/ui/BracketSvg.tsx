export function BracketSvg() {
  return (
    <svg viewBox="0 0 280 220" className="w-full max-w-[280px]" aria-label="Tournament bracket">
      <rect x="10" y="20" width="70" height="24" rx="2" fill="#2A2A2A" />
      <text x="45" y="36" textAnchor="middle" fill="#AAAAAA" fontSize="9">
        Team A
      </text>
      <rect x="10" y="50" width="70" height="24" rx="2" fill="#2A2A2A" />
      <text x="45" y="66" textAnchor="middle" fill="#AAAAAA" fontSize="9">
        Team B
      </text>
      <rect x="10" y="130" width="70" height="24" rx="2" fill="#2A2A2A" />
      <text x="45" y="146" textAnchor="middle" fill="#AAAAAA" fontSize="9">
        Team C
      </text>
      <rect x="10" y="160" width="70" height="24" rx="2" fill="#2A2A2A" />
      <text x="45" y="176" textAnchor="middle" fill="#AAAAAA" fontSize="9">
        Team D
      </text>
      <rect x="110" y="35" width="70" height="24" rx="2" fill="#2A2A2A" />
      <text x="145" y="51" textAnchor="middle" fill="#AAAAAA" fontSize="9">
        Winner 1
      </text>
      <rect x="110" y="145" width="70" height="24" rx="2" fill="#2A2A2A" />
      <text x="145" y="161" textAnchor="middle" fill="#AAAAAA" fontSize="9">
        Winner 2
      </text>
      <rect x="210" y="90" width="60" height="28" rx="2" fill="#FF3B00" opacity="0.3" stroke="#FF3B00" />
      <text x="240" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="9">
        Final
      </text>
      <line x1="80" y1="32" x2="110" y2="47" stroke="#555" strokeWidth="1" />
      <line x1="80" y1="62" x2="110" y2="47" stroke="#555" strokeWidth="1" />
      <line x1="80" y1="142" x2="110" y2="157" stroke="#555" strokeWidth="1" />
      <line x1="80" y1="172" x2="110" y2="157" stroke="#555" strokeWidth="1" />
      <line x1="180" y1="47" x2="210" y2="104" stroke="#555" strokeWidth="1" />
      <line x1="180" y1="157" x2="210" y2="104" stroke="#555" strokeWidth="1" />
    </svg>
  );
}
