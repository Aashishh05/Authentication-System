import { usePageMeta } from '@/hooks/usePageMeta';
import { site } from '@/content/site';
import { PageHero } from '@/components/site/PageHero';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Card } from '@/components/site/Card';
import { CtaBand } from '@/components/site/CtaBand';
import { NodeGraph } from '@/components/site/art/NodeGraph';

export const Agents = () => {
  const c = site.agents;
  usePageMeta(c.meta.title, c.meta.description);
  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} accent={c.hero.accent} lead={c.hero.lead} primary={c.hero.primary} secondary={c.hero.secondary}
        art={<svg viewBox="0 0 420 320" width="100%" style={{ maxWidth: 420 }} fill="none" aria-hidden="true">
          <rect x="60" y="60" width="300" height="200" rx="4" fill="rgba(255,255,255,.02)" stroke="rgba(255,255,255,.14)" />
          <rect x="84" y="92" width="120" height="44" rx="4" fill="rgba(255,74,43,.08)" stroke="#FF4A2B" />
          <text x="144" y="119" textAnchor="middle" fill="#F5F3F0" fontSize="14" fontFamily="Inter, sans-serif">Agent goal</text>
          <rect x="220" y="92" width="116" height="44" rx="4" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.16)" />
          <text x="278" y="119" textAnchor="middle" fill="rgba(245,243,240,.7)" fontSize="13" fontFamily="Inter, sans-serif">MCP tools</text>
          <path d="M144 136v40M278 136v40M144 176h134" stroke="rgba(255,138,92,.45)" />
          <rect x="140" y="176" width="140" height="52" rx="4" fill="rgba(255,74,43,.06)" stroke="rgba(255,138,92,.5)" />
          <text x="210" y="207" textAnchor="middle" fill="#FF8A5C" fontSize="13" fontFamily="JetBrains Mono, monospace">WORKFLOW</text>
          <circle cx="144" cy="176" r="3" fill="#0A0A0B" stroke="#FF8A5C" /><circle cx="278" cy="176" r="3" fill="#0A0A0B" stroke="#FF8A5C" />
        </svg>}
      />

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow={c.steps.eyebrow} title={c.steps.title} accent={c.steps.accent} />
          <div className="grid-2">
            {c.steps.items.map((step) => (
              <Card key={step.num} ticks label={step.num}>
                <h3 className="card-title">{step.title}</h3>
                <p className="card-desc">{step.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad site-bg-grid">
        <div className="container-shell">
          <SectionHeading eyebrow={c.builder.eyebrow} title={c.builder.title} accent={c.builder.accent} lead={c.builder.lead} />
          <div className="diagram-box" data-reveal>
            <NodeGraph />
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow={c.examples.eyebrow} title={c.examples.title} accent={c.examples.accent} lead={c.examples.lead} />
          <div className="grid-3">
            {c.examples.items.map((item) => (
              <Card key={item.title}>
                <p className="card-label">Example agent</p>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-desc">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CtaBand eyebrow="05 / Start building" title={['Build an agent', 'with a clear job']} accent={[3, 4, 5]} lead="Start with one workflow, connect the tools you need, and put an agent to work." primary={{ label: 'Create account', href: '/register' }} secondary={{ label: 'See the platform', href: '/platform' }} />
    </>
  );
};

export default Agents;
