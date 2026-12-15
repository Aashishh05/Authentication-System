import { useState } from 'react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { site, CONTACT_EMAIL } from '@/content/site';
import { PageHero } from '@/components/site/PageHero';
import { SectionHeading } from '@/components/site/SectionHeading';
import { Card } from '@/components/site/Card';
import { Accordion } from '@/components/site/Accordion';
import { CtaBand } from '@/components/site/CtaBand';

type FormState = { name: string; email: string; company: string; topic: string; message: string };
type Errors = Partial<Record<keyof FormState, string>>;
const initial: FormState = { name: '', email: '', company: '', topic: 'General question', message: '' };

export const Contact = () => {
  const c = site.contact;
  usePageMeta(c.meta.title, c.meta.description);
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values: FormState): Errors => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = 'Full name is required.';
    if (!values.email.trim()) e.email = 'Work email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = 'Enter a valid email address.';
    if (!values.message.trim()) e.message = 'Message is required.';
    else if (values.message.trim().length < 10) e.message = 'Please add a bit more detail (at least 10 characters).';
    return e;
  };

  const setField = (key: keyof FormState, value: string) => {
    const next = { ...form, [key]: value };
    setForm(next);
    if (touched[key] || submitted) {
      const v = validate(next);
      setErrors((prev) => ({ ...prev, [key]: v[key] }));
    }
  };

  const onBlur = (key: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const v = validate(form);
    setErrors((prev) => ({ ...prev, [key]: v[key] }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    setTouched({ name: true, email: true, company: true, topic: true, message: true });
    if (Object.keys(v).length > 0) {
      const first = (['name', 'email', 'message'] as const).find((k) => v[k]);
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    // TODO(backend): replace mailto fallback with a real contact API endpoint when available.
    const subject = encodeURIComponent(`[AgentForge] ${form.topic}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || '-'}\nTopic: ${form.topic}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} accent={c.hero.accent} lead={c.hero.lead} primary={c.hero.primary} secondary={c.hero.secondary}
        art={<svg viewBox="0 0 420 320" width="100%" style={{ maxWidth: 420 }} fill="none" aria-hidden="true">
          <path d="M70 90h280v160H70z" stroke="rgba(255,255,255,.18)" fill="rgba(255,255,255,.02)" />
          <path d="M70 90l140 95 140-95" stroke="#FF4A2B" strokeWidth="1.2" />
          <path d="M70 250l105-78M350 250l-105-78" stroke="rgba(255,138,92,.35)" />
        </svg>}
      />

      <section className="section-pad">
        <div className="container-shell" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,.9fr)', gap: 24, alignItems: 'start' }}>
          <Card ticks label="Contact form">
            <h2 className="card-title" style={{ fontSize: 32, marginBottom: 8 }}>{c.form.title}</h2>
            <p className="card-desc" style={{ marginBottom: 24 }}>{c.form.note}</p>

            {submitted ? (
              <div role="status" aria-live="polite" style={{ border: '1px solid rgba(61,220,151,.25)', background: 'rgba(61,220,151,.06)', padding: 20, borderRadius: 4 }}>
                <p className="card-label" style={{ color: 'var(--success)', marginBottom: 8 }}>Message ready</p>
                <p className="body-text" style={{ margin: 0, color: 'var(--text)' }}>Your email app should open with the message details. If it didnâ€™t, you can email us directly at <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="form-grid">
                  <div className="field">
                    <label className="label" htmlFor="contact-name">{c.form.fields.name}</label>
                    <input id="contact-name" className="input" name="name" autoComplete="name" value={form.name} onChange={(e) => setField('name', e.target.value)} onBlur={() => onBlur('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'contact-name-error' : undefined} required />
                    <div className="field-error" id="contact-name-error" role="status" aria-live="polite">{errors.name || ''}</div>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="contact-email">{c.form.fields.email}</label>
                    <input id="contact-email" className="input" name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => setField('email', e.target.value)} onBlur={() => onBlur('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'contact-email-error' : undefined} required />
                    <div className="field-error" id="contact-email-error" role="status" aria-live="polite">{errors.email || ''}</div>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="contact-company">{c.form.fields.company}</label>
                    <input id="contact-company" className="input" name="company" autoComplete="organization" value={form.company} onChange={(e) => setField('company', e.target.value)} />
                    <div className="field-hint">Optional</div>
                  </div>
                  <div className="field">
                    <label className="label" htmlFor="contact-topic">{c.form.fields.topic}</label>
                    <select id="contact-topic" className="select" name="topic" value={form.topic} onChange={(e) => setField('topic', e.target.value)}>
                      {c.form.topics.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <div className="field-hint">Choose the closest topic.</div>
                  </div>
                  <div className="field full">
                    <label className="label" htmlFor="contact-message">{c.form.fields.message}</label>
                    <textarea id="contact-message" className="textarea" name="message" value={form.message} onChange={(e) => setField('message', e.target.value)} onBlur={() => onBlur('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'contact-message-error' : undefined} required placeholder="Tell us about your workflow or question..." />
                    <div className="field-error" id="contact-message-error" role="status" aria-live="polite">{errors.message || ''}</div>
                  </div>
                </div>
                <div style={{ marginTop: 8, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-primary">
                    <span>{c.form.submit}</span>
                    <span className="btn-arrow" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
                  </button>
                  <span className="field-hint" style={{ margin: 0 }}>Opens your email app.</span>
                </div>
              </form>
            )}
          </Card>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {c.info.map((item) => (
              <Card key={item.title}>
                <p className="card-label">{item.title}</p>
                <h3 className="card-title" style={{ fontSize: 22 }}>{item.title === 'Email' ? <a className="text-link" href={item.href} style={{ marginTop: 0, fontSize: 22, fontFamily: 'Inter Tight, Inter, sans-serif', borderBottom: 'none' }}>{item.body}</a> : item.body}</h3>
                {item.href && item.linkLabel && <a className="text-link" href={item.href}>{item.linkLabel} <span aria-hidden="true">â†’</span></a>}
                {item.href && !item.linkLabel && item.title !== 'Email' && <a className="text-link" href={item.href}>Open <span aria-hidden="true">â†’</span></a>}
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell" className='container-shell split-2' style={{ gridTemplateColumns: 'minmax(0,.8fr) minmax(0,1.2fr)' }}>
          <SectionHeading eyebrow={c.faq.eyebrow} title={c.faq.title} accent={c.faq.accent} />
          <Accordion items={c.faq.items} idPrefix="contact-faq" />
        </div>
      </section>

      <CtaBand eyebrow="04 / Get started" title={['Prefer to just', 'try it?']} accent={[3, 4]} lead="Create an account and explore AgentForge at your own pace." primary={{ label: 'Create account', href: '/register' }} secondary={{ label: 'See pricing', href: '/pricing' }} />
    </>
  );
};

export default Contact;
