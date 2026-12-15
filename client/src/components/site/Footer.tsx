import { Link } from 'react-router-dom';
import { site } from '@/content/site';

const YEAR = new Date().getFullYear();

export const Footer = () => {
  const year = YEAR;
  return (
    <footer className="site-footer site-bg-grid">
      <div className="footer-glow" aria-hidden="true" />
      <div className="container-shell">
        <div className="footer-top">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <span className="brand-mark" aria-hidden="true"><span className="brand-mark-inner" /></span>
              <span className="brand-wordmark">AgentForge</span>
            </div>
            <p className="h2" style={{ fontSize: 'clamp(24px,3vw,40px)', maxWidth: 620, marginBottom: 0 }}>
              Build agents that <span className="accent-word">do the work.</span>
            </p>
          </div>
        </div>

        <div style={{ position: 'relative', margin: '10px 0 0' }} aria-hidden="true">
          <p className="footer-giant">Agent<span>Forge</span></p>
        </div>

        <div className="footer-cols">
          <div>
            <h3 className="footer-col-title">Product</h3>
            <ul className="footer-links">
              {site.footer.product.map((l) => <li key={l.href}><Link className="footer-link" to={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="footer-col-title">Company</h3>
            <ul className="footer-links">
              {site.footer.company.map((l) => <li key={l.href}><Link className="footer-link" to={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="footer-col-title">Account</h3>
            <ul className="footer-links">
              {site.footer.account.map((l) => <li key={l.href}><Link className="footer-link" to={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} AgentForge. All rights reserved.</span>
          <button type="button" className="footer-link" style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', font: 'inherit', color: 'var(--text-2)' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
};
