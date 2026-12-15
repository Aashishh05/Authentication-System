export const Marquee = ({ items }: { items: string[] }) => {
  const row = items.map((item, i) => (
    <span className="marquee-item" key={`${item}-${i}`}>
      <span>{item}</span>
      <span className="marquee-dot" aria-hidden="true" />
    </span>
  ));
  return (
    <div className="marquee" aria-label="Built with technologies">
      <div className="marquee-track">
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>{row}</div>
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }} aria-hidden="true">{row}</div>
      </div>
    </div>
  );
};
