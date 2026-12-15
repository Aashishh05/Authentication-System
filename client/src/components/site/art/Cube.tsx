import { useEffect, useRef } from 'react';

export const Cube = ({ size = 420, className }: { size?: number; className?: string }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Subtle entrance via Web Animations API (respects reduced motion).
    if (!reduce) {
      inner.animate(
        [
          { opacity: 0, transform: 'translate3d(0, 16px, 0) scale(0.985)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        ],
        { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' },
      );
    }

    const fine = window.matchMedia('(pointer: fine)').matches;
    if (reduce || !fine) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      tx = Math.max(-1, Math.min(1, x)) * 8;
      ty = Math.max(-1, Math.min(1, y)) * -8;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(tick); };
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      inner.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    return () => { wrap.removeEventListener('pointermove', onMove); wrap.removeEventListener('pointerleave', onLeave); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={wrapRef} className={className} style={{ width: '100%', maxWidth: size, aspectRatio: '1 / 1', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }} aria-hidden="true">
      <div style={{ position: 'absolute', inset: '10%', border: '1px solid rgba(255,255,255,.06)', borderRadius: '50%', transform: 'scaleX(1.25) scaleY(.42) translateY(28%)' }} />
      <div ref={innerRef} style={{ width: '100%', height: '100%', willChange: 'transform' }}>
        <svg className="cube-svg" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          <defs>
            <linearGradient id="mCubeStroke" x1="80" y1="70" x2="250" y2="250" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF8A5C" /><stop offset="1" stopColor="#FF4A2B" />
            </linearGradient>
            <linearGradient id="mCubeFill" x1="120" y1="100" x2="220" y2="240" gradientUnits="userSpaceOnUse">
              <stop stopColor="rgba(255,74,43,0.18)" /><stop offset="1" stopColor="rgba(255,74,43,0.02)" />
            </linearGradient>
            <filter id="mGlow"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          <g className="cube-float">
            <g className="cube-rotator" style={{ transformOrigin: '160px 160px', animation: 'cube-rotate 40s linear infinite' }}>
              <path d="M160 62 L244 108 L244 198 L160 244 L76 198 L76 108 Z" fill="url(#mCubeFill)" stroke="url(#mCubeStroke)" strokeWidth="1.2" />
              <path d="M160 62 L160 152 L76 108" stroke="rgba(255,138,92,0.7)" strokeWidth="1" />
              <path d="M160 152 L244 108" stroke="rgba(255,138,92,0.7)" strokeWidth="1" />
              <path d="M160 152 L160 244" stroke="rgba(255,138,92,0.45)" strokeWidth="1" />
              <path d="M160 102 L210 129 L210 183 L160 210 L110 183 L110 129 Z" fill="rgba(255,74,43,0.05)" stroke="rgba(245,243,240,0.35)" strokeWidth="0.9" />
              <path d="M160 102 L160 156 L110 129" stroke="rgba(245,243,240,0.28)" strokeWidth="0.8" />
              <path d="M160 156 L210 129" stroke="rgba(245,243,240,0.28)" strokeWidth="0.8" />
              <path d="M160 156 L160 210" stroke="rgba(245,243,240,0.2)" strokeWidth="0.8" />
              <path d="M160 62 L160 102 M244 108 L210 129 M244 198 L210 183 M160 244 L160 210 M76 198 L110 183 M76 108 L110 129" stroke="rgba(255,74,43,0.35)" strokeWidth="0.8" strokeDasharray="3 3" />
              <g className="cube-pulse" filter="url(#mGlow)">
                <circle cx="160" cy="150" r="5" fill="#FF4A2B" />
                <circle cx="160" cy="150" r="10" stroke="#FF8A5C" strokeWidth="0.8" />
                <path d="M150 150 H170 M160 140 V160" stroke="#FF8A5C" strokeWidth="0.8" />
              </g>
              {[[160,62],[244,108],[244,198],[160,244],[76,198],[76,108],[160,152]].map(([x,y],i) => (
                <circle key={i} cx={x} cy={y} r="2.5" fill="#0A0A0B" stroke="#FF8A5C" strokeWidth="1" />
              ))}
            </g>
          </g>
          <path d="M70 252 L160 298 L250 252" stroke="rgba(255,74,43,0.35)" strokeWidth="0.8" />
          <path d="M92 252 L160 286 L228 252" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
        </svg>
      </div>
    </div>
  );
};
