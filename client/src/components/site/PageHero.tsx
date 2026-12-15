import type { ReactNode } from 'react';
import { ArrowButton } from './ArrowButton';

type Props = {
  eyebrow: string;
  title: string[];
  accent?: number[];
  lead: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  art: ReactNode;
};

export const PageHero = ({ eyebrow, title, accent = [], lead, primary, secondary, art }: Props) => {
  // Accent words land last: give non-accent words earlier delays, accent words later.
  const accentOrder = title.map((_, i) => i).filter((i) => accent.includes(i));
  const normalOrder = title.map((_, i) => i).filter((i) => !accent.includes(i));
  const sequence = [...normalOrder, ...accentOrder];
  const delayByIndex = new Map<number, number>();
  sequence.forEach((idx, pos) => delayByIndex.set(idx, 120 + pos * 110));

  return (
    <section className="page-hero glow-bottom site-bg-grid">
      <div className="container-shell page-hero-grid" style={{ position: 'relative', zIndex: 1 }}>
        <div className="hero-copy">
          <p className="eyebrow hero-animate" style={{ animationDelay: '0ms' }}>{eyebrow}</p>
          <h1 className="h1" aria-label={title.join(' ')}>
            {title.map((word, i) => (
              <span key={`${word}-${i}`} className="hero-word-wrap" style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', marginRight: i < title.length - 1 ? '0.22em' : 0 }}>
                <span className={`hero-word ${accent.includes(i) ? 'accent-word' : ''}`} style={{ animationDelay: `${delayByIndex.get(i) ?? 120}ms` }}>{word}</span>
              </span>
            ))}
          </h1>
          <p className="hero-sub hero-animate" style={{ animationDelay: `${220 + title.length * 90}ms` }}>{lead}</p>
          <div className="hero-actions hero-animate" style={{ animationDelay: `${300 + title.length * 90}ms` }}>
            <ArrowButton href={primary.href}>{primary.label}</ArrowButton>
            <ArrowButton href={secondary.href} variant="secondary">{secondary.label}</ArrowButton>
          </div>
        </div>
        <div className="hero-art hero-animate" style={{ animationDelay: '220ms' }}>
          {art}
        </div>
      </div>
    </section>
  );
};
