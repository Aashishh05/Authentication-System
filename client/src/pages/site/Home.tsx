import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { site } from '@/content/site';
import { PageHero } from '@/components/site/PageHero';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Card } from '@/components/site/Card';
import { Marquee } from '@/components/site/Marquee';
import { CtaBand } from '@/components/site/CtaBand';
import { StatCounter } from '@/components/site/StatCounter';
import { Tabs } from '@/components/site/Tabs';
import { Accordion } from '@/components/site/Accordion';
import { ArrowButton } from '@/components/site/ArrowButton';
import { Cube } from '@/components/site/art/Cube';
import { Orbit } from '@/components/site/art/Orbit';
import { LineChart } from '@/components/site/art/LineChart';
import { iconMap } from '@/components/site/art/iconMap';

export const Home = () => {
  const c = site.home;
  usePageMeta(c.meta.title, c.meta.description);

  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} accent={c.hero.accent} lead={c.hero.lead} primary={c.hero.primary} secondary={c.hero.secondary} art={<Cube />} />
      <Marquee items={c.marquee} />

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow={c.builtFor.eyebrow} title={c.builtFor.title} accent={c.builtFor.accent} lead={c.builtFor.lead} />
          <div className="grid-3">
            {c.builtFor.cards.map((card) => {
              const Icon = iconMap[card.icon as keyof typeof iconMap];
              return (
                <Card key={card.title}>
                  <div style={{ color: 'var(--accent)', marginBottom: 18 }}><Icon size={28} /></div>
                  <h3 className="card-title">{card.title}</h3>
                  <p className="card-desc">{card.desc}</p>
                  <Link className="text-link" to={card.href}>Learn more <span aria-hidden="true">→</span></Link>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad site-bg-grid">
        <div className="container-shell split-2 equal" style={{ gap: 32 }}>
          <div data-reveal style={{ minHeight: 320, display: 'flex', justifyContent: 'center' }}>
            <Orbit />
          </div>
          <div>
            <SectionHeading eyebrow={c.expertise.eyebrow} title={c.expertise.title} accent={c.expertise.accent} lead={c.expertise.lead} />
            <div data-reveal><ArrowButton href={c.expertise.cta.href}>{c.expertise.cta.label}</ArrowButton></div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow={c.services.eyebrow} title={c.services.title} accent={c.services.accent} />
          <div data-reveal>
            {c.services.rows.map((row) => (
              <Link key={row.num} to={row.href} className="service-row">
                <span className="service-num">{row.num}</span>
                <span className="service-name">{row.name}</span>
                <p className="service-desc">{row.desc}</p>
                <span className="service-link">Learn more <span aria-hidden="true">↗</span></span>
              </Link>
            ))}
          </div>
          <div className="stats-grid" style={{ marginTop: 40 }}>
            {c.stats.map((s) => <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />)}
          </div>
          <p className="mono" style={{ marginTop: 16, fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--text-3)' }}>{c.statsNote}</p>
        </div>
      </section>

      <CtaBand variant="orange" eyebrow={c.orangeBand.eyebrow} title={c.orangeBand.title} accent={c.orangeBand.accent} lead={c.orangeBand.lead} primary={c.orangeBand.primary} secondary={c.orangeBand.secondary} />

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow={c.teams.eyebrow} title={c.teams.title} accent={c.teams.accent} />
          <div data-reveal>
            {c.teams.items.map((team) => (
              <Link key={team} to="/solutions" className="team-row">
                <span className="team-name">{team}</span>
                <span className="team-arrow" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad site-bg-grid">
        <div className="container-shell">
          <SectionHeading eyebrow={c.framework.eyebrow} title={c.framework.title} accent={c.framework.accent} lead={c.framework.lead} />
          <Tabs ariaLabel="AI adoption framework" items={c.framework.tabs.map((tab) => ({
            id: tab.id,
            label: tab.label,
            content: (
              <div className="tab-panel">
                <div>
                  <p className="card-label">{tab.label}</p>
                  <h3 className="h2" style={{ fontSize: 'clamp(28px,3.5vw,44px)', marginBottom: 16 }}>{tab.title}</h3>
                  <p className="body-text" style={{ marginBottom: 20 }}>{tab.desc}</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {tab.points.map((p) => (
                      <li key={p} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', color: 'var(--text-2)', fontSize: 14 }}>
                        <span style={{ width: 16, height: 1, background: 'var(--accent)', flex: '0 0 auto', marginTop: 10 }} aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="diagram-box" style={{ minHeight: 360 }}>
                  <FrameworkArt variant={tab.id} />
                </div>
              </div>
            ),
          }))} />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell split-2">
          <div data-reveal>
            <p className="eyebrow">{c.betterWay.eyebrow}</p>
            <h2 className="h2" style={{ marginBottom: 16 }}>{c.betterWay.title.map((w, i) => <span key={i} className={c.betterWay.accent.includes(i) ? 'accent-word' : undefined}>{w}{i < c.betterWay.title.length - 1 ? ' ' : ''}</span>)}</h2>
            <p className="lead" style={{ marginBottom: 16 }}>{c.betterWay.lead}</p>
            <p className="body-text">{c.betterWay.body}</p>
          </div>
          <div data-reveal>
            <LineChart label={c.betterWay.chartLabel} />
          </div>
        </div>
      </section>

      <section className="section-pad site-bg-grid">
        <div className="container-shell">
          <div data-reveal style={{ maxWidth: 980 }}>
            <p className="eyebrow">{c.statement.eyebrow}</p>
            <p style={{ fontFamily: 'Inter Tight, Inter, sans-serif', fontSize: 'clamp(28px,4vw,52px)', lineHeight: 1.2, letterSpacing: '-0.02em', color: 'var(--text)', margin: 0 }}>
              {c.statement.text}
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading eyebrow={c.examples.eyebrow} title={c.examples.title} accent={c.examples.accent} />
          <div className="grid-3">
            {c.examples.cards.map((card) => (
              <div key={card.title} className="card" data-reveal style={card.featured ? { background: 'var(--accent)', borderColor: 'var(--accent)', color: '#0A0A0B' } : undefined}>
                <div className="card-label" style={card.featured ? { color: 'rgba(10,10,11,.62)' } : undefined}>{card.tag}</div>
                <h3 className="card-title" style={card.featured ? { color: '#0A0A0B' } : undefined}>{card.title}</h3>
                <p className="card-desc" style={card.featured ? { color: 'rgba(10,10,11,.76)' } : undefined}>{card.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell split-2" style={{ gridTemplateColumns: 'minmax(0,.8fr) minmax(0,1.2fr)' }}>
          <SectionHeading eyebrow={c.faq.eyebrow} title={c.faq.title} accent={c.faq.accent} />
          <Accordion items={c.faq.items} idPrefix="home-faq" />
        </div>
      </section>

      <CtaBand eyebrow="12 / Start now" title={c.cta.title} accent={c.cta.accent} lead={c.cta.lead} primary={c.cta.primary} secondary={c.cta.secondary} />
    </>
  );
};

const FrameworkArt = ({ variant }: { variant: string }) => {
  const accent = '#FF4A2B';
  const dim = 'rgba(245,243,240,.28)';
  return (
    <svg viewBox="0 0 420 320" width="100%" style={{ maxWidth: 420 }} fill="none" aria-hidden="true">
      <path d="M210 40 L340 110 L340 220 L210 290 L80 220 L80 110 Z" stroke={accent} strokeWidth="1.2" fill="rgba(255,74,43,.04)" />
      <path d="M210 40 L210 150 L80 110 M210 150 L340 110 M210 150 L210 290" stroke="rgba(255,138,92,.55)" />
      <path d="M210 90 L290 132 L290 198 L210 240 L130 198 L130 132 Z" stroke={dim} />
      <path d="M210 90 L210 165 L130 132 M210 165 L290 132 M210 165 L210 240" stroke="rgba(245,243,240,.18)" />
      {variant === 'discover' && <><circle cx="210" cy="165" r="34" stroke={accent} /><circle cx="210" cy="165" r="6" fill={accent} /><path d="M244 199l30 30" stroke={accent} strokeWidth="1.5" strokeLinecap="round"/></>}
      {variant === 'build' && <><path d="M150 185h120M150 205h90M150 225h70" stroke={accent} strokeWidth="1.2" strokeLinecap="round"/><circle cx="300" cy="120" r="18" stroke={accent} /><path d="M292 120h16M300 112v16" stroke={accent} /></>}
      {variant === 'scale' && <><path d="M130 250 L170 210 L210 230 L250 170 L290 120" stroke={accent} strokeWidth="1.5" /><circle cx="290" cy="120" r="5" fill={accent} /><circle cx="170" cy="210" r="3" fill="#0A0A0B" stroke={accent} /><circle cx="250" cy="170" r="3" fill="#0A0A0B" stroke={accent} /></>}
    </svg>
  );
};

export default Home;
