export const LineChart = ({ label = 'Illustrative' }: { label?: string }) => (
  <div className="card" style={{ padding: 24, minHeight: 320 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', marginBottom: 18 }}>
      <div>
        <div className="card-label" style={{ marginBottom: 6 }}>Workflow output</div>
        <div style={{ color: 'var(--text)', fontFamily: 'Inter Tight, Inter, sans-serif', fontSize: 20, letterSpacing: '-0.01em' }}>Manual vs agent-assisted</div>
      </div>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text-3)', border: '1px solid var(--line)', padding: '6px 8px', borderRadius: 2 }}>{label}</div>
    </div>
    <svg viewBox="0 0 640 280" width="100%" role="img" aria-label="Illustrative line chart comparing manual work and agent-assisted work over six months.">
      <defs>
        <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,74,43,.35)" />
          <stop offset="100%" stopColor="rgba(255,74,43,0)" />
        </linearGradient>
      </defs>
      {[0,1,2,3,4].map((i) => <line key={i} x1="50" y1={30 + i*50} x2="610" y2={30 + i*50} stroke="rgba(255,255,255,.07)" />)}
      {['Jan','Feb','Mar','Apr','May','Jun'].map((m,i) => <text key={m} x={70 + i*104} y="265" fill="rgba(245,243,240,.42)" fontSize="11" fontFamily="JetBrains Mono, monospace">{m}</text>)}
      <path d="M70 210 L174 200 L278 188 L382 176 L486 162 L590 150" stroke="rgba(245,243,240,.35)" strokeWidth="1.5" strokeDasharray="5 5" fill="none" />
      <path d="M70 220 L174 190 L278 150 L382 118 L486 82 L590 52 L590 230 L70 230 Z" fill="url(#area)" />
      <path d="M70 220 L174 190 L278 150 L382 118 L486 82 L590 52" stroke="#FF4A2B" strokeWidth="2" fill="none" />
      {[[70,220],[174,190],[278,150],[382,118],[486,82],[590,52]].map(([x,y],i)=>(
        <g key={i}><circle cx={x} cy={y} r="4" fill="#0A0A0B" stroke="#FF8A5C" strokeWidth="1.5"/>{i===5 && <circle cx={x} cy={y} r="9" stroke="rgba(255,138,92,.28)" />}</g>
      ))}
      <circle cx="430" cy="18" r="4" fill="#FF4A2B" /><text x="442" y="22" fill="rgba(245,243,240,.62)" fontSize="11" fontFamily="Inter, sans-serif">Agent-assisted</text>
      <line x1="540" y1="18" x2="560" y2="18" stroke="rgba(245,243,240,.35)" strokeDasharray="4 4" /><text x="566" y="22" fill="rgba(245,243,240,.45)" fontSize="11" fontFamily="Inter, sans-serif">Manual</text>
    </svg>
  </div>
);
