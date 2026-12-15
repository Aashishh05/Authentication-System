import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { site } from '@/content/site';
import { ArrowButton } from './ArrowButton';

export const Navbar = () => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(() => (typeof window !== 'undefined' ? window.scrollY > 8 : false));
  const [open, setOpen] = useState(false);
  const [prevPath, setPrevPath] = useState(location.pathname);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 8;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusables = panelRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
    focusables?.[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); buttonRef.current?.focus(); return; }
      if (e.key === 'Tab' && focusables && focusables.length > 0) {
        const list = Array.from(focusables);
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); };
  }, [open]);

  const dashboardHref = user?.role === 'admin' ? '/admin' : '/dashboard';

  return (
    <>
      <header className={`site-nav-wrap ${scrolled ? 'scrolled' : ''}`}>
        <div className="container-shell site-nav">
          <Link className="brand-link" to="/" aria-label="AgentForge home">
            <span className="brand-mark" aria-hidden="true"><span className="brand-mark-inner" /></span>
            <span className="brand-wordmark">AgentForge</span>
          </Link>

          <nav className="nav-pill" aria-label="Primary">
            {site.nav.map((item) => (
              <NavLink key={item.href} to={item.href} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions desktop">
            {isAuthenticated ? (
              <ArrowButton href={dashboardHref}>Dashboard</ArrowButton>
            ) : (
              <>
                <Link className="btn btn-secondary" to="/login">Log in</Link>
                <ArrowButton href="/register">Get started</ArrowButton>
              </>
            )}
          </div>

          <button ref={buttonRef} className="hamburger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/> : <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>}
            </svg>
          </button>
        </div>
      </header>

      <div id="mobile-nav" className={`mobile-nav ${open ? 'open' : ''}`} aria-hidden={!open} ref={panelRef}>
        <div className="mobile-nav-inner">
          <div className="mobile-nav-top">
            <Link className="brand-link" to="/" aria-label="AgentForge home">
              <span className="brand-mark" aria-hidden="true"><span className="brand-mark-inner" /></span>
              <span className="brand-wordmark">AgentForge</span>
            </Link>
            <button className="hamburger" style={{ display: 'inline-flex' }} aria-label="Close menu" onClick={() => { setOpen(false); buttonRef.current?.focus(); }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </button>
          </div>
          <nav className="mobile-nav-links" aria-label="Mobile primary">
            {site.nav.map((item) => (
              <NavLink key={item.href} to={item.href} className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/contact" className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`} onClick={() => setOpen(false)}>Contact</NavLink>
          </nav>
          <div className="mobile-nav-actions">
            {isAuthenticated ? (
              <ArrowButton href={dashboardHref} onClick={() => setOpen(false)}>Dashboard</ArrowButton>
            ) : (
              <>
                <Link className="btn btn-secondary" to="/login" onClick={() => setOpen(false)}>Log in</Link>
                <ArrowButton href="/register" onClick={() => setOpen(false)}>Get started</ArrowButton>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
