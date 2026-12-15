import { useRef, useState } from 'react';
import type { ReactNode } from 'react';

export type TabItem = { id: string; label: string; content: ReactNode };

export const Tabs = ({ items, ariaLabel }: { items: TabItem[]; ariaLabel: string }) => {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    let next = active;
    if (e.key === 'ArrowRight') next = (active + 1) % items.length;
    else if (e.key === 'ArrowLeft') next = (active - 1 + items.length) % items.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };
  return (
    <div className="tabs" data-reveal>
      <div className="tab-list" role="tablist" aria-label={ariaLabel} onKeyDown={onKeyDown}>
        {items.map((t, i) => (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} role="tab" id={`tab-${t.id}`} aria-selected={active === i} aria-controls={`panel-${t.id}`} tabIndex={active === i ? 0 : -1} className="tab-btn" onClick={() => setActive(i)}>
            {t.label}
          </button>
        ))}
      </div>
      {items.map((t, i) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={active !== i}>
          {active === i && t.content}
        </div>
      ))}
    </div>
  );
};
