import { useState } from 'react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { site } from '@/content/site';
import { PageHero } from '@/components/site/PageHero';
import { SectionHeading } from '@/components/site/SectionHeading';
import { CtaBand } from '@/components/site/CtaBand';
import { Accordion } from '@/components/site/Accordion';
import { ArrowButton } from '@/components/site/ArrowButton';

export const Pricing = () => {
  const c = site.pricing;
  usePageMeta(c.meta.title, c.meta.description);
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} accent={c.hero.accent} lead={c.hero.lead} primary={c.hero.primary} secondary={c.hero.secondary}
        art={<svg viewBox="0 0 420 320" width="100%" style={{ maxWidth: 420 }} fill="none" aria-hidden="true">
          {[0,1,2].map((i) => (
            <g key={i}>
              <rect x={60 + i*105} y={80 - (i===1?16:0)} width="90" height={160 + (i===1?32:0)} rx="4" fill={i===1 ? 'rgba(255,74,43,.08)' : 'rgba(255,255,255,.02)'} stroke={i===1 ? '#FF4A2B' : 'rgba(255,255,255,.16)'} />
              <line x1={78 + i*105} y1={120 - (i===1?16:0)} x2={132 + i*105} y2={120 - (i===1?16:0)} stroke={i===1 ? '#FF8A5C' : 'rgba(245,243,240,.2)'} />
              <line x1={78 + i*105} y1={140 - (i===1?16:0)} x2={122 + i*105} y2={140 - (i===1?16:0)} stroke="rgba(245,243,240,.12)" />
              <line x1={78 + i*105} y1={156 - (i===1?16:0)} x2={126 + i*105} y2={156 - (i===1?16:0)} stroke="rgba(245,243,240,.12)" />
            </g>
          ))}
        </svg>}
      />

      <section className="section-pad">
        <div className="container-shell">
          <div data-reveal style={{ display: 'flex', justifyContent: 'space-between', gap: 24, alignItems: 'end', flexWrap: 'wrap', marginBottom: 8 }}>
            <div>
              <p className="eyebrow">02 / Plans</p>
              <h2 className="h2">Choose a <span className="accent-word">plan</span></h2>
            </div>
            <div className="switch-row" style={{ marginBottom: 0 }}>
              <span className={`switch-label ${!yearly ? 'active' : ''}`}>Monthly</span>
              <button type="button" role="switch" aria-checked={yearly} aria-label="Switch to yearly billing" className="switch" onClick={() => setYearly((v) => !v)} />
              <span className={`switch-label ${yearly ? 'active' : ''}`}>Yearly</span>
              <span className="mono" style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: '.08em' }}>Prices are illustrative{/* TODO(content): replace with real pricing note */}</span>
            </div>
          </div>

          <div className="pricing-grid" style={{ marginTop: 28 }}>
            {c.plans.map((plan) => {
              const price = yearly ? plan.yearly : plan.monthly;
              return (
                <article key={plan.name} className={`price-card ${plan.featured ? 'featured' : ''}`} data-reveal>
                  {plan.tag && <span className="price-tag">{plan.tag}</span>}
                  <p className="card-label" style={{ marginBottom: 10 }}>Plan</p>
                  <h3 className="price-name">{plan.name}</h3>
                  <p className="price-desc">{plan.desc}</p>
                  <div className="price-value">{c.currency}{price.toLocaleString('en-IN')}</div> {/* TODO(content): confirm currency/format */}
                  <div className="price-period">{price === 0 ? 'Free to start' : yearly ? 'per month, billed yearly' : 'per month'}</div>
                  <ul className="feature-list">
                    {plan.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  <ArrowButton href={plan.cta.href} variant={plan.featured ? 'primary' : 'secondary'}>{plan.cta.label}</ArrowButton>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad site-bg-grid">
        <div className="container-shell">
          <SectionHeading eyebrow={c.comparison.eyebrow} title={c.comparison.title} accent={c.comparison.accent} />
          <div className="table-wrap" data-reveal tabIndex={0} aria-label="Plan comparison table, scroll horizontally on small screens">
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  {c.comparison.columns.map((col) => <th scope="col" key={col}>{col}</th>)}
                </tr>
              </thead>
              <tbody>
                {c.comparison.rows.map((row) => (
                  <tr key={row.feature}>
                    <td>{row.feature}</td>
                    {row.values.map((v, i) => <td key={`${row.feature}-${i}`}>{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell" className='container-shell split-2' style={{ gridTemplateColumns: 'minmax(0,.8fr) minmax(0,1.2fr)' }}>
          <SectionHeading eyebrow={c.faq.eyebrow} title={c.faq.title} accent={c.faq.accent} />
          <Accordion items={c.faq.items} idPrefix="pricing-faq" />
        </div>
      </section>

      <CtaBand eyebrow="05 / Ready?" title={['Build your first', 'agent today']} accent={[3, 4]} lead="Start with a simple workflow and scale when your team is ready." primary={{ label: 'Create account', href: '/register' }} secondary={{ label: 'Talk to us', href: '/contact' }} />
    </>
  );
};

export default Pricing;
