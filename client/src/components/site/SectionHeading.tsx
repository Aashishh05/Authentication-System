type Props = {
  eyebrow: string;
  title: string[];
  accent?: number[];
  lead?: string;
  center?: boolean;
  as?: 'h1' | 'h2';
};

export const SectionHeading = ({ eyebrow, title, accent = [], lead, center, as = 'h2' }: Props) => {
  const Tag = as;
  return (
    <div className={`section-head ${center ? 'center' : ''}`} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <Tag className={as === 'h1' ? 'h1' : 'h2'}>
        {title.map((word, i) => (
          <span key={`${word}-${i}`} className={accent.includes(i) ? 'accent-word' : undefined}>
            {word}{i < title.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
      {lead && <p className="lead" style={{ marginTop: 18, maxWidth: center ? 680 : 640, marginInline: center ? 'auto' : undefined }}>{lead}</p>}
    </div>
  );
};
