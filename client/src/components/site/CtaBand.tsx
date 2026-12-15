import { ArrowButton } from './ArrowButton';
import { SectionHeading } from './SectionHeading';

type Props = {
  eyebrow: string;
  title: string[];
  accent?: number[];
  lead: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  variant?: 'dark' | 'orange';
};

export const CtaBand = ({ eyebrow, title, accent = [], lead, primary, secondary, variant = 'dark' }: Props) => {
  if (variant === 'orange') {
    return (
      <section className="orange-band">
        <div className="container-shell orange-inner">
          <div style={{ maxWidth: 860 }} data-reveal>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="h2" style={{ marginBottom: 18 }}>
              {title.map((word, i) => (
                <span key={`${word}-${i}`} style={accent.includes(i) ? { color: '#0A0A0B', textDecoration: 'underline', textDecorationColor: 'rgba(10,10,11,.35)', textUnderlineOffset: '0.12em' } : undefined}>
                  {word}{i < title.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h2>
            <p className="lead" style={{ maxWidth: 620, marginBottom: 28 }}>{lead}</p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <ArrowButton href={primary.href} variant="invert-dark">{primary.label}</ArrowButton>
              <ArrowButton href={secondary.href} variant="invert-light">{secondary.label}</ArrowButton>
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="section-pad glow-bottom site-bg-grid">
      <div className="container-shell" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <SectionHeading eyebrow={eyebrow} title={title} accent={accent} lead={lead} center />
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }} data-reveal>
          <ArrowButton href={primary.href}>{primary.label}</ArrowButton>
          <ArrowButton href={secondary.href} variant="secondary">{secondary.label}</ArrowButton>
        </div>
      </div>
    </section>
  );
};
