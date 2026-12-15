import { usePageMeta } from '@/hooks/usePageMeta';
import { site } from '@/content/site';
import { PageHero } from '@/components/site/PageHero';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Card } from '@/components/site/Card';
import { CtaBand } from '@/components/site/CtaBand';
import { Cube } from '@/components/site/art/Cube';

export const About = () => {
  const c = site.about;
  usePageMeta(c.meta.title, c.meta.description);
  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} accent={c.hero.accent} lead={c.hero.lead} primary={c.hero.primary} secondary={c.hero.secondary} art={<Cube size={360} />} />

      <section className="section-pad">
        <div className="container-shell split-2" style={{ gridTemplateColumns: 'minmax(0,.85fr) minmax(0,1.15fr)', gap: 32 }}>
          <SectionHeading eyebrow={c.mission.eyebrow} title={c.mission.title} accent={c.mission.accent} />
          <div data-reveal>
            <p style={{ fontFamily: 'Inter Tight, Inter, sans-serif', fontSize: 'clamp(24px,3vw,38px)', lineHeight: 1.25, letterSpacing: '-0.02em', color: 'var(--text)', margin: 0 }}>
              {c.mission.body}
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad site-bg-grid">
        <div className="container-shell">
          <SectionHeading eyebrow={c.values.eyebrow} title={c.values.title} accent={c.values.accent} />
          <div className="grid-2">
            {c.values.items.map((item, i) => (
              <Card key={item.title} ticks label={`0${i + 1}`}>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-desc">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow={c.how.eyebrow} title={c.how.title} accent={c.how.accent} />
          <div className="grid-3">
            {c.how.items.map((item) => (
              <Card key={item.num} label={item.num}>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-desc">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad site-bg-grid">
        <div className="container-shell">
          <SectionHeading eyebrow={c.builtWith.eyebrow} title={c.builtWith.title} accent={c.builtWith.accent} />
          <div data-reveal style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {c.builtWith.items.map((item) => (
              <span key={item} style={{ padding: '14px 18px', border: '1px solid var(--line)', background: 'rgba(255,255,255,.02)', fontFamily: 'JetBrains Mono, ui-monospace, monospace', fontSize: 12, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--text-2)' }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBand eyebrow="06 / Work with us" title={['Build something', 'useful']} accent={[2]} lead="See how AgentForge can help your team turn real workflows into working agents." primary={{ label: 'Explore platform', href: '/platform' }} secondary={{ label: 'Contact us', href: '/contact' }} />
    </>
  );
};

export default About;
