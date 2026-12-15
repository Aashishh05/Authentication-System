import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';
import '@/styles/site.css';

const RevealManager = () => {
  const location = useLocation();
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (reduce) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const groups = new Map<HTMLElement, HTMLElement[]>();
    els.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const parent = (el.parentElement as HTMLElement) || document.body;
      const arr = groups.get(parent) || [];
      arr.push(el);
      groups.set(parent, arr);
    });
    groups.forEach((items) => {
      items.forEach((el, idx) => el.style.setProperty('--reveal-delay', `${Math.min(idx, 6) * 60}ms`));
    });
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => { if (!el.classList.contains('is-visible')) obs.observe(el); });
    return () => obs.disconnect();
  }, [location.pathname]);
  return null;
};

const PageSkeleton = () => (
  <div className="skeleton-page site-bg-grid">
    <div className="container-shell">
      <div className="skeleton-line" style={{ width: 160 }} />
      <div className="skeleton-line lg" />
      <div className="skeleton-line md" />
      <div className="skeleton-line md" style={{ maxWidth: 380 }} />
    </div>
  </div>
);

export const MarketingLayout = () => {
  return (
    <div className="site-root">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <ScrollToTop />
      <RevealManager />
      <main id="main">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};
