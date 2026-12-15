import { useEffect, useRef, useState } from 'react';

export const StatCounter = ({ value, suffix, label }: { value: number; suffix?: string; label: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      // Respect reduced motion: show final value without animation.
      const id = window.setTimeout(() => { setDisplay(value); setDone(true); }, 0);
      return () => window.clearTimeout(id);
    }
    let raf = 0;
    let started = false;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting && !started) {
        started = true;
        obs.disconnect();
        const start = performance.now();
        const duration = 1200;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(Math.round(eased * value));
          if (t < 1) raf = requestAnimationFrame(tick);
          else { setDisplay(value); setDone(true); }
        };
        raf = requestAnimationFrame(tick);
      }
    }, { threshold: 0.35 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);

  return (
    <div className="stat" ref={ref} data-reveal>
      <div className="stat-value" aria-label={`${value}${suffix || ''}`}>
        <span>{done ? value : display}</span>{suffix || ''}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
};
