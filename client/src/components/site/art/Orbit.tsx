export const Orbit = () => (
  <svg viewBox="0 0 520 520" width="100%" height="100%" style={{ maxWidth: 520, overflow: 'visible' }} fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="rgba(255,74,43,.35)" />
        <stop offset="100%" stopColor="rgba(255,74,43,0)" />
      </radialGradient>
    </defs>
    <circle cx="260" cy="260" r="180" fill="url(#orbGlow)" />
    <circle cx="260" cy="260" r="220" stroke="rgba(255,255,255,.1)" />
    <circle cx="260" cy="260" r="160" stroke="rgba(255,255,255,.08)" />
    <circle cx="260" cy="260" r="100" stroke="rgba(255,74,43,.22)" />
    <ellipse cx="260" cy="260" rx="220" ry="86" stroke="rgba(255,138,92,.35)" />
    <ellipse cx="260" cy="260" rx="220" ry="86" stroke="rgba(255,138,92,.12)" transform="rotate(60 260 260)" />
    <ellipse cx="260" cy="260" rx="220" ry="86" stroke="rgba(255,138,92,.12)" transform="rotate(120 260 260)" />
    <circle cx="260" cy="260" r="34" stroke="#FF8A5C" />
    <circle cx="260" cy="260" r="8" fill="#FF4A2B" />
    <path d="M252 260h16M260 252v16" stroke="#FF8A5C" strokeWidth="1" />
    {[[480,260],[150,182],[370,338],[260,40],[92,340]].map(([x,y],i) => (
      <g key={i}><circle cx={x} cy={y} r="4" fill="#0A0A0B" stroke={i===0 ? '#FF8A5C' : 'rgba(245,243,240,.55)'} /><circle cx={x} cy={y} r="10" stroke={i===0 ? 'rgba(255,138,92,.35)' : 'rgba(245,243,240,.12)'} /></g>
    ))}
    <path d="M260 260L480 260M260 260L150 182M260 260L370 338" stroke="rgba(255,74,43,.25)" strokeDasharray="4 4" />
  </svg>
);
