import { usePageMeta } from '@/hooks/usePageMeta';
import { ArrowButton } from '@/components/site/ArrowButton';

export const NotFound = () => {
  usePageMeta('Page not found — AgentForge', 'The page you requested could not be found.');
  return (
    <section className="page-hero glow-bottom site-bg-grid" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
      <div className="container-shell" style={{ position: 'relative', zIndex: 1 }}>
        <p className="eyebrow">404 / Not found</p>
        <h1 className="h1" style={{ marginBottom: 20 }}>This page <span className="accent-word">doesn’t exist.</span></h1>
        <p className="lead" style={{ maxWidth: 560, marginBottom: 28 }}>The link may be broken, or the page may have been moved.</p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <ArrowButton href="/">Go home</ArrowButton>
          <ArrowButton href="/contact" variant="secondary">Contact us</ArrowButton>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
