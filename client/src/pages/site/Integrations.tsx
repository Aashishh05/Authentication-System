import { usePageMeta } from '@/hooks/usePageMeta';
import { site } from '@/content/site';
import { PageHero } from '@/components/site/PageHero';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Card } from '@/components/site/Card';
import { CtaBand } from '@/components/site/CtaBand';
import { Accordion } from '@/components/site/Accordion';

export const Integrations = () => {
  const c = site.integrations;
  usePageMeta(c.meta.title, c.meta.description);
  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} accent={c.hero.accent} lead={c.hero.lead} primary={c.hero.primary} secondary={c.hero.secondary}
        art={<svg viewBox="0 0 420 320" width="100%" style={{ maxWidth: 420 }} fill="none" aria-hidden="true">
          <circle cx="210" cy="160" r="52" fill="rgba(255,74,43,.06)" stroke="#FF4A2B" />
          <text x="210" y="165" textAnchor="middle" fill="#F5F3F0" fontSize="14" fontFamily="Inter Tight, sans-serif">Agent</text>
          {[[90,80,'Data'],[330,80,'Mail'],[90,250,'Docs'],[330,250,'CRM'],[210,40,'Dev'],[210,290,'Chat']].map(([x,y,label],i)=>(
            <g key={i}>
              <line x1={210 + (Number(x)-210)*0.28} y1={160 + (Number(y)-160)*0.28} x2={Number(x) + (210-Number(x))*0.18} y2={Number(y) + (160-Number(y))*0.18} stroke="rgba(255,138,92,.35)" strokeDasharray="4 4" />
              <circle cx={Number(x)} cy={Number(y)} r="28" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.18)" />
              <text x={Number(x)} y={Number(y)+4} textAnchor="middle" fill="rgba(245,243,240,.72)" fontSize="11" fontFamily="Inter, sans-serif">{String(label)}</text>
            </g>
          ))}
        </svg>}
      />

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow={c.what.eyebrow} title={c.what.title} accent={c.what.accent} lead={c.what.lead} />
          <div className="grid-3">
            {c.what.steps.map((step, i) => (
              <Card key={step.title} ticks label={`0${i + 1}`}>
                <h3 className="card-title">{step.title}</h3>
                <p className="card-desc">{step.desc}</p>
              </Card>
            ))}
          </div>
          <div className="diagram-box" style={{ marginTop: 20 }} data-reveal>
            <svg viewBox="0 0 860 160" width="100%" role="img" aria-label="Agent connects to MCP server which connects to your tool">
              <defs><marker id="ia" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="rgba(255,138,92,.7)" /></marker></defs>
              {[{x:90,t:'Agent',s:'Request'},{x:360,t:'MCP server',s:'Structured access'},{x:630,t:'Your tool',s:'Data / action'}].map((b,i)=>(
                <g key={b.t}>
                  <rect x={b.x} y="45" width="160" height="70" rx="4" fill={i===1?'rgba(255,74,43,.08)':'rgba(255,255,255,.03)'} stroke={i===1?'#FF4A2B':'rgba(255,255,255,.18)'} />
                  <text x={b.x+80} y="75" textAnchor="middle" fill="#F5F3F0" fontSize="16" fontFamily="Inter Tight, sans-serif" fontWeight="600">{b.t}</text>
                  <text x={b.x+80} y="96" textAnchor="middle" fill="rgba(245,243,240,.45)" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">{sUpper(b.s)}</text>
                  {i<2 && <><path d={`M${b.x+160} 72 H${b.x+270}`} stroke="rgba(255,138,92,.5)" markerEnd="url(#ia)" /><path d={`M${b.x+270} 92 H${b.x+160}`} stroke="rgba(245,243,240,.2)" markerEnd="url(#ia)" /></>}
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      <section className="section-pad site-bg-grid">
        <div className="container-shell">
          <SectionHeading eyebrow={c.categories.eyebrow} title={c.categories.title} accent={c.categories.accent} />
          <div className="grid-3">
            {c.categories.items.map((item) => (
              <Card key={item.title}>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-desc" style={{ marginBottom: 14 }}>{item.desc}</p>
                <p className="mono" style={{ fontSize: 11, lineHeight: 1.7, color: 'var(--text-3)', margin: 0 }}>{item.examples}</p>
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
              <Card key={item.num} ticks label={item.num}>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-desc">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell" className='container-shell split-2' style={{ gridTemplateColumns: 'minmax(0,.8fr) minmax(0,1.2fr)' }}>
          <SectionHeading eyebrow={c.faq.eyebrow} title={c.faq.title} accent={c.faq.accent} />
          <Accordion items={c.faq.items} idPrefix="integrations-faq" />
        </div>
      </section>

      <CtaBand eyebrow="06 / Connect" title={['Put your tools', 'to work']} accent={[3, 4, 5]} lead="Connect MCP tools and give your agents the context they need to do useful work." primary={{ label: 'Start building', href: '/register' }} secondary={{ label: 'Talk to us', href: '/contact' }} />
    </>
  );
};

function sUpper(s: string) { return s.toUpperCase(); }
export default Integrations;
