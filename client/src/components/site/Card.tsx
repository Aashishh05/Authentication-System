import type { ReactNode } from 'react';

export const Card = ({ children, className, ticks, label }: { children: ReactNode; className?: string; ticks?: boolean; label?: string }) => (
  <div className={['card', className].filter(Boolean).join(' ')} data-reveal>
    {ticks && (<><span className="corner tl" aria-hidden="true" /><span className="corner tr" aria-hidden="true" /><span className="corner bl" aria-hidden="true" /><span className="corner br" aria-hidden="true" /></>)}
    {label && <div className="card-label">{label}</div>}
    {children}
  </div>
);
