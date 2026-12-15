import { useState } from 'react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { site } from '@/content/site';
import { PageHero } from '@/components/site/PageHero';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Card } from '@/components/site/Card';
import { CtaBand } from '@/components/site/CtaBand';

export const Solutions = () => {
  const c = site.solutions;
  usePageMeta(c.meta.title, c.meta.description);
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} accent={c.hero.accent} lead={c.hero.lead} primary={c.hero.primary} secondary={c.hero.secondary}
        art={<svg viewBox="0 0 420 320" width="100%" style={{ maxWidth: 420 }} fill="none" aria-hidden="true">
          <rect x="70" y="50" width="280" height="220" rx="4" stroke="rgba(255,255,255,.14)" fill="rgba(255,255,255,.02)" />
          {['Sales','Marketing','Ops','Support'].map((t, i) => (
            <g key={t}>
              <rect x="96" y={82 + i * 42} width="228" height="30" rx="2" fill={i === 1 ? 'rgba(255,74,43,.08)' : 'transparent'} stroke={i === 1 ? 'rgba(255,74,43,.35)' : 'rgba(255,255,255,.08)'} />
              <text x="114" y={102 + i * 42} fill={i === 1 ? '#FF8A5C' : 'rgba(245,243,240,.55)'} fontSize="12" fontFamily="Inter, sans-serif">{t}</text>
              <path d={`M290 ${97 + i * 42}h12`} stroke={i === 1 ? '#FF8A5C' : 'rgba(245,243,240,.2)'} strokeLinecap="round" />
            </g>
          ))}
        </svg>}
      />

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow={c.teams.eyebrow} title={c.teams.title} accent={c.teams.accent} />
          <div data-reveal>
            {c.teams.items.map((team, i) => {
              const isOpen = open === i;
              const contentId = `solution-panel-${i}`;
              const buttonId = `solution-trigger-${i}`;
              return (
                <div key={team.name} className="accordion-item" style={{ borderTop: i === 0 ? '1px solid var(--line)' : undefined }}>
                  <button id={buttonId} className="team-row" aria-expanded={isOpen} aria-controls={contentId} onClick={() => setOpen(isOpen ? null : i)} style={{ borderTop: 0, borderBottom: 0 }}>
                    <span className="team-name">{team.name}</span>
                    <span className="team-arrow" aria-hidden="true" style={{ transform: isOpen ? 'rotate(45deg)' : undefined, color: isOpen ? 'var(--accent)' : undefined }}>
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    </span>
                  </button>
                  <div id={contentId} role="region" aria-labelledby={buttonId} className={`accordion-content ${isOpen ? 'open' : ''}`}>
                    <div className="accordion-content-inner">
                      <div className="split-2" style={{ padding: '0 0 28px' }}>
                        <div>
                          <p className="card-label">The problem</p>
                          <p className="body-text" style={{ margin: 0 }}>{team.problem}</p>
                          <p className="card-label" style={{ marginTop: 20 }}>Tools it usually connects</p>
                          <p className="body-text" style={{ margin: 0 }}>{team.tools}</p>
                        </div>
                        <div>
                          <p className="card-label">Example agent workflows</p>
                          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {team.workflows.map((w) => (
                              <li key={w} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', color: 'var(--text-2)', fontSize: 14, lineHeight: 1.7 }}>
                                <span style={{ width: 16, height: 1, background: 'var(--accent)', flex: '0 0 auto', marginTop: 10 }} aria-hidden="true" />
                                <span>{w}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div style={{ borderTop: '1px solid var(--line)' }} />
          </div>
        </div>
      </section>

      <section className="section-pad site-bg-grid">
        <div className="container-shell">
          <SectionHeading eyebrow={c.start.eyebrow} title={c.start.title} accent={c.start.accent} />
          <div className="grid-3">
            {c.start.items.map((item) => (
              <Card key={item.num} ticks label={item.num}>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-desc">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CtaBand eyebrow="04 / Next step" title={['Start with one', 'useful workflow']} accent={[3, 4]} lead="Pick a real task, build the first agent, and expand from there." primary={{ label: 'Create account', href: '/register' }} secondary={{ label: 'See pricing', href: '/pricing' }} />
    </>
  );
};

export default Solutions;
