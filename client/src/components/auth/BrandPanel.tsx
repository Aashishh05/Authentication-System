const Cube = () => (
  <div className="cube-scene" aria-hidden="true">
    <div className="cube-orbit" />
    <svg className="cube-svg" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cubeStroke" x1="80" y1="70" x2="250" y2="250" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF8A5C" />
          <stop offset="1" stopColor="#FF4A2B" />
        </linearGradient>
        <linearGradient id="cubeFill" x1="120" y1="100" x2="220" y2="240" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(255,74,43,0.18)" />
          <stop offset="1" stopColor="rgba(255,74,43,0.02)" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g className="cube-float">
        <g className="cube-rotator">
          {/* outer cube */}
          <path d="M160 62 L244 108 L244 198 L160 244 L76 198 L76 108 Z" fill="url(#cubeFill)" stroke="url(#cubeStroke)" strokeWidth="1.2" />
          <path d="M160 62 L160 152 L76 108" stroke="rgba(255,138,92,0.7)" strokeWidth="1" />
          <path d="M160 152 L244 108" stroke="rgba(255,138,92,0.7)" strokeWidth="1" />
          <path d="M160 152 L160 244" stroke="rgba(255,138,92,0.45)" strokeWidth="1" />
          {/* inner cube */}
          <path d="M160 102 L210 129 L210 183 L160 210 L110 183 L110 129 Z" fill="rgba(255,74,43,0.05)" stroke="rgba(245,243,240,0.35)" strokeWidth="0.9" />
          <path d="M160 102 L160 156 L110 129" stroke="rgba(245,243,240,0.28)" strokeWidth="0.8" />
          <path d="M160 156 L210 129" stroke="rgba(245,243,240,0.28)" strokeWidth="0.8" />
          <path d="M160 156 L160 210" stroke="rgba(245,243,240,0.2)" strokeWidth="0.8" />
          {/* connectors */}
          <path d="M160 62 L160 102 M244 108 L210 129 M244 198 L210 183 M160 244 L160 210 M76 198 L110 183 M76 108 L110 129" stroke="rgba(255,74,43,0.35)" strokeWidth="0.8" strokeDasharray="3 3" />
          {/* core */}
          <g className="cube-pulse" filter="url(#glow)">
            <circle cx="160" cy="150" r="5" fill="#FF4A2B" />
            <circle cx="160" cy="150" r="10" stroke="#FF8A5C" strokeWidth="0.8" />
            <path d="M150 150 H170 M160 140 V160" stroke="#FF8A5C" strokeWidth="0.8" />
          </g>
          {/* nodes */}
          {[[160,62],[244,108],[244,198],[160,244],[76,198],[76,108],[160,152]].map(([x,y],i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="2.5" fill="#0A0A0B" stroke="#FF8A5C" strokeWidth="1" />
            </g>
          ))}
        </g>
      </g>
      {/* base platform lines */}
      <path d="M70 252 L160 298 L250 252" stroke="rgba(255,74,43,0.35)" strokeWidth="0.8" />
      <path d="M92 252 L160 286 L228 252" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
    </svg>
  </div>
);

export const BrandPanel = () => {
  return (
    <aside className="auth-brand-side" aria-label="AgentForge platform">
      <div className="auth-brand-glow" aria-hidden="true" />
      <div className="auth-brand-inner">
        <div className="auth-brand-top">
          <div className="auth-brand-tag">
            <span className="dot" aria-hidden="true" />
            <span>AgentForge Platform</span>
          </div>
          <div className="auth-brand-tag">
            <span style={{ color: 'rgba(245,243,240,.28)' }}>v1.0</span>
          </div>
        </div>

        <div className="auth-brand-visual">
          <Cube />
        </div>

        <div className="auth-brand-copy">
          <p className="auth-brand-kicker">Build / Run / Automate</p>
          <h2 className="auth-brand-title">
            Build, run and automate <span>AI agents.</span>
          </h2>
          <p className="auth-brand-desc">
            A precise workspace for teams shipping agent workflows, tool integrations, and reliable automations.
          </p>
          <div className="auth-chips" aria-label="Platform capabilities">
            <span className="auth-chip">No-code agent builder</span>
            <span className="auth-chip">MCP tool integrations</span>
            <span className="auth-chip">Workflow automation</span>
          </div>
          <div className="auth-status" aria-hidden="true">
            <span>System ready</span>
            <span className="auth-status-line" />
            <span>Secure channel</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
