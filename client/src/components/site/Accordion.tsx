import { useState } from 'react';

export type AccordionItem = { q: string; a: string };

export const Accordion = ({ items, idPrefix }: { items: AccordionItem[]; idPrefix: string }) => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="accordion" data-reveal>
      {items.map((item, i) => {
        const isOpen = open === i;
        const contentId = `${idPrefix}-content-${i}`;
        const buttonId = `${idPrefix}-trigger-${i}`;
        return (
          <div className="accordion-item" key={item.q}>
            <h3 style={{ margin: 0 }}>
              <button id={buttonId} className="accordion-trigger" aria-expanded={isOpen} aria-controls={contentId} onClick={() => setOpen(isOpen ? null : i)}>
                <span className="accordion-title">{item.q}</span>
                <svg className="accordion-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </h3>
            <div id={contentId} role="region" aria-labelledby={buttonId} className={`accordion-content ${isOpen ? 'open' : ''}`}>
              <div className="accordion-content-inner">
                <div className="accordion-body">{item.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
