export const NodeGraph = () => (
  <svg viewBox="0 0 760 420" width="100%" style={{ maxWidth: 920, display: 'block' }} fill="none" role="img" aria-label="Diagram showing an agent connected to instructions, MCP tools, and output.">
    <defs>
      <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="rgba(255,138,92,.7)" /></marker>
    </defs>
    {/* connections */}
    <path d="M175 210H300" stroke="rgba(255,138,92,.45)" strokeWidth="1" markerEnd="url(#arrow)" />
    <path d="M460 210H565" stroke="rgba(255,138,92,.45)" strokeWidth="1" markerEnd="url(#arrow)" />
    <path d="M380 150V92" stroke="rgba(245,243,240,.2)" strokeWidth="1" markerEnd="url(#arrow)" />
    <path d="M380 270V328" stroke="rgba(245,243,240,.2)" strokeWidth="1" markerEnd="url(#arrow)" />
    <path d="M565 108L445 170" stroke="rgba(245,243,240,.14)" strokeDasharray="4 4" />
    <path d="M565 312L445 250" stroke="rgba(245,243,240,.14)" strokeDasharray="4 4" />
    {/* input */}
    <g>
      <rect x="40" y="170" width="135" height="80" rx="4" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.18)" />
      <text x="107" y="202" textAnchor="middle" fill="rgba(245,243,240,.42)" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">INPUT</text>
      <text x="107" y="226" textAnchor="middle" fill="#F5F3F0" fontSize="15" fontFamily="Inter, sans-serif">User goal</text>
    </g>
    {/* agent core */}
    <g>
      <rect x="300" y="150" width="160" height="120" rx="4" fill="rgba(255,74,43,.06)" stroke="#FF4A2B" />
      <rect x="308" y="158" width="144" height="104" rx="2" stroke="rgba(255,138,92,.25)" />
      <text x="380" y="196" textAnchor="middle" fill="#FF8A5C" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">AGENT</text>
      <text x="380" y="222" textAnchor="middle" fill="#F5F3F0" fontSize="18" fontFamily="Inter Tight, sans-serif" fontWeight="600">AgentForge</text>
      <text x="380" y="244" textAnchor="middle" fill="rgba(245,243,240,.55)" fontSize="12" fontFamily="Inter, sans-serif">instructions + tools</text>
    </g>
    {/* output */}
    <g>
      <rect x="565" y="170" width="150" height="80" rx="4" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.18)" />
      <text x="640" y="202" textAnchor="middle" fill="rgba(245,243,240,.42)" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="2">OUTPUT</text>
      <text x="640" y="226" textAnchor="middle" fill="#F5F3F0" fontSize="15" fontFamily="Inter, sans-serif">Useful result</text>
    </g>
    {/* tools */}
    <g>
      <rect x="320" y="34" width="120" height="58" rx="4" fill="rgba(255,255,255,.02)" stroke="rgba(255,255,255,.14)" />
      <text x="380" y="68" textAnchor="middle" fill="rgba(245,243,240,.72)" fontSize="13" fontFamily="Inter, sans-serif">Instructions</text>
    </g>
    <g>
      <rect x="320" y="328" width="120" height="58" rx="4" fill="rgba(255,255,255,.02)" stroke="rgba(255,255,255,.14)" />
      <text x="380" y="362" textAnchor="middle" fill="rgba(245,243,240,.72)" fontSize="13" fontFamily="Inter, sans-serif">MCP tools</text>
    </g>
    {/* side nodes */}
    <g>
      <rect x="565" y="68" width="120" height="56" rx="4" fill="rgba(255,255,255,.02)" stroke="rgba(255,74,43,.22)" />
      <text x="625" y="101" textAnchor="middle" fill="rgba(245,243,240,.72)" fontSize="12" fontFamily="Inter, sans-serif">Tool call</text>
    </g>
    <g>
      <rect x="565" y="296" width="120" height="56" rx="4" fill="rgba(255,255,255,.02)" stroke="rgba(255,74,43,.22)" />
      <text x="625" y="329" textAnchor="middle" fill="rgba(245,243,240,.72)" fontSize="12" fontFamily="Inter, sans-serif">Context</text>
    </g>
    {/* dots */}
    {[[175,210],[300,210],[460,210],[565,210],[380,150],[380,92],[380,270],[380,328]].map(([x,y],i)=>(
      <circle key={i} cx={x} cy={y} r="3" fill="#0A0A0B" stroke="#FF8A5C" strokeWidth="1" />
    ))}
  </svg>
);
