import { usePageMeta } from '@/hooks/usePageMeta';
import { site } from '@/content/site';
import { PageHero } from '@/components/site/PageHero';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Card } from '@/components/site/Card';
import { Tabs } from '@/components/site/Tabs';
import { CtaBand } from '@/components/site/CtaBand';
import { Cube } from '@/components/site/art/Cube';
import { iconMap } from '@/components/site/art/iconMap';

export const Platform = () => {
  const c = site.platform;
  const home = site.home;
  usePageMeta(c.meta.title, c.meta.description);

  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} accent={c.hero.accent} lead={c.hero.lead} primary={c.hero.primary} secondary={c.hero.secondary} art={<Cube size={380} />} />

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow={c.features.eyebrow} title={c.features.title} accent={c.features.accent} />
          <div className="grid-3">
            {c.features.items.map((item) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];
              return (
                <Card key={item.title}>
                  <div style={{ color: 'var(--accent)', marginBottom: 18 }}><Icon size={28} /></div>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-desc">{item.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad site-bg-grid">
        <div className="container-shell">
          <SectionHeading eyebrow={c.diagram.eyebrow} title={c.diagram.title} accent={c.diagram.accent} />
          <div className="diagram-box" data-reveal>
            <svg viewBox="0 0 980 220" width="100%" role="img" aria-label="Diagram showing flow from You to Chat to Agent to MCP tools to Result">
              <defs>
                <marker id="pa" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="rgba(255,138,92,.7)" /></marker>
              </defs>
              {[
                { x: 40, label: 'You', sub: 'Goal' },
                { x: 240, label: 'Chat', sub: 'Interface' },
                { x: 440, label: 'Agent', sub: 'Instructions' },
                { x: 640, label: 'MCP tools', sub: 'Connected systems' },
                { x: 840, label: 'Result', sub: 'Useful output' },
              ].map((box, i) => (
                <g key={box.label}>
                  <rect x={box.x} y="70" width="120" height="80" rx="4" fill={i === 2 ? 'rgba(255,74,43,.08)' : 'rgba(255,255,255,.03)'} stroke={i === 2 ? '#FF4A2B' : 'rgba(255,255,255,.18)'} />
                  <text x={box.x + 60} y="104" textAnchor="middle" fill="#F5F3F0" fontSize="16" fontFamily="Inter Tight, sans-serif" fontWeight="600">{box.label}</text>
                  <text x={box.x + 60} y="126" textAnchor="middle" fill="rgba(245,243,240,.46)" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">{box.sub.toUpperCase()}</text>
                  {i < 4 && <path d={`M${box.x + 120} 110 H${box.x + 200}`} stroke="rgba(255,138,92,.5)" strokeWidth="1" markerEnd="url(#pa)" />}
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow={home.framework.eyebrow} title={home.framework.title} accent={home.framework.accent} lead={home.framework.lead} />
          <Tabs ariaLabel="Framework tabs" items={home.framework.tabs.map((tab) => ({
            id: `platform-${tab.id}`,
            label: tab.label,
            content: (
              <div className="tab-panel">
                <div>
                  <p className="card-label">{tab.label}</p>
                  <h3 className="h2" style={{ fontSize: 'clamp(28px,3.5vw,44px)', marginBottom: 16 }}>{tab.title}</h3>
                  <p className="body-text" style={{ marginBottom: 20 }}>{tab.desc}</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {tab.points.map((p) => <li key={p} style={{ display: 'flex', gap: 12, color: 'var(--text-2)', fontSize: 14 }}><span style={{ width: 16, height: 1, background: 'var(--accent)', marginTop: 10, flex: '0 0 auto' }} aria-hidden="true" />{p}</li>)}
                  </ul>
                </div>
                <div className="diagram-box" style={{ minHeight: 320 }}>
                  <SimpleCubeArt />
                </div>
              </div>
            ),
          }))} />
        </div>
      </section>

      <section className="section-pad" id="security">
        <div className="container-shell">
          <SectionHeading eyebrow={c.security.eyebrow} title={c.security.title} accent={c.security.accent} lead={c.security.lead} />
          <div className="grid-3">
            {c.security.items.map((item) => (
              <Card key={item} ticks>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: '0 0 auto', marginTop: 2, color: 'var(--success)' }}><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.4"/><path d="m9 12 2 2 4-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <p className="card-desc" style={{ color: 'var(--text-2)' }}>{item}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CtaBand eyebrow="06 / Get started" title={['Ready to build', 'on AgentForge?']} accent={[3, 4]} lead="Create an account and start building agents with the security and control your team needs." primary={{ label: 'Start building', href: '/register' }} secondary={{ label: 'Talk to us', href: '/contact' }} />
    </>
  );
};

const SimpleCubeArt = () => (
  <svg viewBox="0 0 320 320" width="100%" style={{ maxWidth: 320 }} fill="none" aria-hidden="true">
    <path d="M160 62 L244 108 L244 198 L160 244 L76 198 L76 108 Z" fill="rgba(255,74,43,.05)" stroke="#FF4A2B" strokeWidth="1.2" />
    <path d="M160 62 L160 152 L76 108 M160 152 L244 108 M160 152 L160 244" stroke="rgba(255,138,92,.55)" />
    <path d="M160 102 L210 129 L210 183 L160 210 L110 183 L110 129 Z" stroke="rgba(245,243,240,.3)" />
    <circle cx="160" cy="150" r="5" fill="#FF4A2B" />
  </svg>
);

export default Platform;
