import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShaderGround, ParticleField, GlassCard, useReducedMotion } from '../components/webgl';

const APP_NAME = 'MERN Auth';

function Shimmer() {
  return (
    <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]" />
  );
}

function Arrow() {
  return (
    <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

// ---------- hooks ----------
function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

function useCountUp(target: number, active: boolean, reduced: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setCount(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1400, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 4)) * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, reduced]);
  return count;
}

// ---------- primitives ----------
function Reveal({ children, delay = 0, className = '', ...props }: { children: ReactNode; delay?: number; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  const revealRef = useInView<HTMLDivElement>(0.12);
  const [ref, inView] = revealRef;
  return (
    <div
      ref={ref}
      data-in={inView}
      className={`lg-reveal ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...props.style }}
      {...props}
    >
      {children}
    </div>
  );
}

function Logo({ size = 36 }: { size?: number }) {
  return (
    <span
      className="relative flex items-center justify-center rounded-xl border border-[#1FD1A5]/30 bg-[#1FD1A5]/10"
      style={{ width: size, height: size }}
    >
      <span className="h-2.5 w-2.5 rounded-sm bg-[#1FD1A5] shadow-[0_0_18px_#1FD1A5]" />
    </span>
  );
}

function SectionTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium tracking-wide text-[#8FA39D]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#1FD1A5] shadow-[0_0_10px_#1FD1A5]" />
      {children}
    </span>
  );
}

function MetricCard({ label, value, unit, delay = 0, trend }: { label: string; value: number; unit?: string; delay?: number; trend?: string }) {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const count = useCountUp(value, inView, reduced);

  return (
    <GlassCard variant="elevated" blur="lg" className="p-6 group">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <div className="text-4xl font-semibold tracking-[-0.04em] tabular-nums sm:text-5xl text-white">
            <span>{count}</span>
            {unit && <span className="ml-1 text-2xl text-[#1FD1A5]">{unit}</span>}
          </div>
          <div className="mt-1 text-sm text-[#8FA39D] tracking-wide uppercase">{label}</div>
          {trend && (
            <div className="mt-2 flex items-center gap-1 text-xs text-[#1FD1A5]">
              <span className="h-1 w-1 rounded-full bg-[#1FD1A5]" />
              {trend}
            </div>
          )}
        </div>
      </div>
    </GlassCard>
  );
}

// ---------- data ----------
const features = [
  {
    title: 'JWT + Refresh Rotation',
    description: '15-min access tokens in memory; 7-day httpOnly refresh cookies with SHA-256 storage and automatic rotation on every request.',
  },
  {
    title: 'Google OAuth 2.0 · PKCE',
    description: 'Industry-standard authorization code flow with Proof Key for Code Exchange — no client secrets in the browser.',
  },
  {
    title: 'Route-Level RBAC',
    description: 'Server-side authorize(["admin", "moderator"]) guards; role changes take effect on next token refresh (≤15 min).',
  },
  {
    title: 'Rate Limiting & Helmet',
    description: 'Per-IP and per-user limiters on auth endpoints; Helmet CSP, HSTS, and secure headers on every response.',
  },
  {
    title: 'Zod Validation',
    description: 'Runtime schema validation on every request body and query; generic error messages prevent email enumeration.',
  },
  {
    title: 'CSRF Protection',
    description: 'Double-submit cookie pattern with SameSite=Lax refresh tokens; origin validation on state-changing routes.',
  },
];

const metrics = [
  { label: 'Active Sessions', value: 12847, unit: '+', trend: 'Live sync' },
  { label: 'Tokens Rotated / min', value: 3421, unit: '/m', trend: 'Rolling avg' },
  { label: 'OAuth Success Rate', value: 99.7, unit: '%', trend: '30-day window' },
  { label: 'Revoked Families', value: 23, unit: '', trend: 'Auto-detected' },
];

const trustBadges = [
  'TypeScript strict',
  'JWT + rotation',
  'Google OAuth · PKCE',
  'Route-level RBAC',
  'Rate limiting',
  'Helmet + CORS',
  'Zod validation',
  'HttpOnly cookies',
  'CSRF protection',
];

// ---------- page ----------
export default function LandingPage() {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const primaryBtn =
    'group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#1FD1A5] px-6 text-[15px] font-semibold text-[#050A09] shadow-[0_0_0_1px_rgba(255,255,255,.15)_inset,0_10px_40px_-10px_rgba(31,209,165,.7)] transition-all duration-300 hover:bg-[#4FE8C2] hover:shadow-[0_0_0_1px_rgba(255,255,255,.25)_inset,0_14px_50px_-10px_rgba(31,209,165,.9)] active:scale-[0.985]';
  const ghostBtn =
    'inline-flex h-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-6 text-[15px] font-medium text-white transition-all duration-200 hover:border-white/20 hover:bg-white/[0.07] active:scale-[0.985]';

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#050A09] text-white font-sans antialiased overflow-x-hidden">
      {/* WebGL Background - Shader Ground */}
      <ShaderGround intensity={1.0} speed={1.0} colorA="#050A09" colorB="#0A1F16" reduced={reduced} />

      {/* WebGL Particle Field Overlay */}
      <ParticleField count={1500} speed={0.8} size={1.2} reduced={reduced} />

      {/* Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-[#050A09]/80 backdrop-blur-lg border-b border-white/5' : 'bg-transparent'}`}>
        <nav className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between" aria-label="Main navigation">
          <Link to="/" className="flex items-center gap-3" aria-label={`${APP_NAME} home`}>
            <Logo size={32} />
            <span className="font-semibold tracking-[-0.02em] text-lg hidden sm:block">{APP_NAME}</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/features" className="text-sm text-[#8FA39D] hover:text-white transition-colors">Features</Link>
            <Link to="/docs" className="text-sm text-[#8FA39D] hover:text-white transition-colors">Docs</Link>
            <Link to="/pricing" className="text-sm text-[#8FA39D] hover:text-white transition-colors">Pricing</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className={ghostBtn}>
              Sign in
            </Link>
            <Link to="/register" className={primaryBtn}>
              Get Started
              <Arrow />
              <Shimmer />
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* Top margin telemetry */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6 items-start" aria-label="Live metrics">
            {metrics.slice(0, 2).map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                className="text-right"
              >
                <div className="font-mono text-3xl font-semibold tabular-nums text-[#1FD1A5]">{m.value}<span className="text-xl">{m.unit}</span></div>
                <div className="text-xs text-[#8FA39D] tracking-widest uppercase mt-0.5">{m.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Copy */}
            <div className="relative z-20">
              <Reveal delay={0}>
                <SectionTag>Authentication Infrastructure</SectionTag>
              </Reveal>
              <Reveal delay={150}>
                <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] leading-[1.05]">
                  Auth that <span className="text-[#1FD1A5]">breathes</span> with your stack
                </h1>
              </Reveal>
              <Reveal delay={300}>
                <p className="mt-6 text-lg sm:text-xl text-[#8FA39D] leading-relaxed max-w-xl">
                  JWT rotation, Google OAuth, and role-based access — delivered as a living particle field.
                  Every token refresh, every session, every verification: a subtle disturbance across the dark topology.
                </p>
              </Reveal>
              <Reveal delay={450}>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Link to="/register" className={primaryBtn}>
                    Start Building
                    <Arrow />
                    <Shimmer />
                  </Link>
                  <Link to="/docs" className={ghostBtn}>
                    Read Docs
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={600}>
                <div className="mt-10 flex flex-wrap items-center gap-3" role="list" aria-label="Tech stack badges">
                  {trustBadges.map((badge) => (
                    <span key={badge} className="text-xs px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-[#8FA39D] tracking-wide">
                      {badge}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Right: Live Metrics Dashboard */}
            <div className="relative z-20">
              <Reveal delay={200}>
                <GlassCard variant="elevated" blur="xl" className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    {metrics.map((m) => (
                      <MetricCard key={m.label} {...m} />
                    ))}
                  </div>
                </GlassCard>
              </Reveal>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="relative z-10 py-24 lg:py-32" aria-labelledby="features-heading">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto">
            <Reveal delay={0}>
              <SectionTag>Core Capabilities</SectionTag>
            </Reveal>
            <Reveal delay={150}>
              <h2 id="features-heading" className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.02em]">
                Built for <span className="text-[#1FD1A5]">production</span> from day one
              </h2>
            </Reveal>
            <Reveal delay={300}>
              <p className="mt-4 text-lg text-[#8FA39D] leading-relaxed">
                Every feature is production-hardened: strict TypeScript, generic error responses, token reuse detection with
                full family revocation, and server-side RBAC that never trusts the client.
              </p>
            </Reveal>
          </div>

          <Reveal delay={450}>
            <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, i) => (
                <motion.article
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-7 transition-colors duration-300 hover:border-[#1FD1A5]/30"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: 'radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgba(31,209,165,.10), transparent 60%)' }}
                  />
                  <div className="relative flex h-full flex-col" onMouseMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
                  }}>
                    <h3 className="text-xl font-semibold tracking-[-0.02em]">{feature.title}</h3>
                    <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[#8FA39D]">{feature.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Live Data Visualization Section */}
      <section className="relative z-10 py-24 lg:py-32" aria-labelledby="viz-heading">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto">
            <Reveal delay={0}>
              <SectionTag>Live Topology</SectionTag>
            </Reveal>
            <Reveal delay={150}>
              <h2 id="viz-heading" className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.02em]">
                Authentication as a <span className="text-[#1FD1A5]">living field</span>
              </h2>
            </Reveal>
            <Reveal delay={300}>
              <p className="mt-4 text-lg text-[#8FA39D] leading-relaxed">
                The dashboard visualizes every auth event in real-time: token rotations pulse as particle waves,
                OAuth flows trace connection paths, and reuse attempts trigger immediate revocation cascades.
              </p>
            </Reveal>
          </div>

          <Reveal delay={450}>
            <GlassCard variant="bordered" blur="lg" className="aspect-video min-h-[480px] relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="font-mono text-6xl font-semibold text-[#1FD1A5] mb-4">0.00ms</div>
                  <div className="text-[#8FA39D] tracking-wide uppercase text-sm">Last token rotation</div>
                  <div className="mt-8 flex items-center justify-center gap-4 text-xs text-[#8FA39D]">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1FD1A5] animate-pulse" />
                      Live
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFB300]" />
                      3 active rotations
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                      1 revocation pending
                    </span>
                  </div>
                </div>
              </div>
              {/* Subtle animated grid overlay */}
              <svg className="absolute inset-0 opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#1FD1A5" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#grid)" />
              </svg>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24 lg:py-32" aria-labelledby="cta-heading">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal delay={0}>
            <GlassCard variant="elevated" blur="xl" className="p-8 md:p-12 text-center">
              <div className="max-w-2xl mx-auto">
                <SectionTag>Ready to integrate</SectionTag>
                <h2 id="cta-heading" className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.02em]">
                  Add authentication in <span className="text-[#1FD1A5]">minutes</span>, not days
                </h2>
                <p className="mt-4 text-lg text-[#8FA39D] leading-relaxed">
                  Drop in the SDK, configure your OAuth credentials, and deploy. The particle field handles the rest.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/register" className={primaryBtn}>
                    Create Free Account
                    <Arrow />
                    <Shimmer />
                  </Link>
                  <Link to="/docs" className={ghostBtn}>
                    View Documentation
                  </Link>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-[#050A09]/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <Link to="/" className="flex items-center gap-3 mb-6" aria-label={`${APP_NAME} home`}>
                <Logo size={32} />
                <span className="font-semibold tracking-[-0.02em] text-lg">{APP_NAME}</span>
              </Link>
              <p className="text-[#8FA39D] text-sm leading-relaxed max-w-xs">
                Production-ready authentication infrastructure. JWT rotation, Google OAuth, and RBAC — delivered as a living data field.
              </p>
            </div>
            <nav aria-label="Product links">
              <h4 className="font-medium tracking-wide uppercase text-xs text-[#8FA39D] mb-4">Product</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/features" className="text-[#8FA39D] hover:text-white transition-colors">Features</Link></li>
                <li><Link to="/pricing" className="text-[#8FA39D] hover:text-white transition-colors">Pricing</Link></li>
                <li><Link to="/docs" className="text-[#8FA39D] hover:text-white transition-colors">Documentation</Link></li>
                <li><Link to="/changelog" className="text-[#8FA39D] hover:text-white transition-colors">Changelog</Link></li>
              </ul>
            </nav>
            <nav aria-label="Company links">
              <h4 className="font-medium tracking-wide uppercase text-xs text-[#8FA39D] mb-4">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/about" className="text-[#8FA39D] hover:text-white transition-colors">About</Link></li>
                <li><Link to="/blog" className="text-[#8FA39D] hover:text-white transition-colors">Blog</Link></li>
                <li><Link to="/careers" className="text-[#8FA39D] hover:text-white transition-colors">Careers</Link></li>
                <li><Link to="/contact" className="text-[#8FA39D] hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </nav>
            <nav aria-label="Legal links">
              <h4 className="font-medium tracking-wide uppercase text-xs text-[#8FA39D] mb-4">Legal</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/privacy" className="text-[#8FA39D] hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="text-[#8FA39D] hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link to="/security" className="text-[#8FA39D] hover:text-white transition-colors">Security</Link></li>
                <li><Link to="/cookies" className="text-[#8FA39D] hover:text-white transition-colors">Cookie Policy</Link></li>
              </ul>
            </nav>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#8FA39D]">© 2024 MERN Auth. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-[#8FA39D] hover:text-white transition-colors" aria-label="GitHub">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-[#8FA39D] hover:text-white transition-colors" aria-label="Twitter">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 9.729h-3.304l-7.177-8.114-7.166 8.114h-3.308l7.228-8.26-8.501-9.729h3.308l7.178 8.114 7.167-8.114z"/></svg>
              </a>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="text-[#8FA39D] hover:text-white transition-colors" aria-label="Discord">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.675 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.083.083 0 0 0 .031.057 19.9 19.9 0 0 0 5.992 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-.076.076.076 0 0 0 .041-.106 10.11 10.11 0 0 0 .497-.51.074.074 0 0 0-.037-.11 14.77 14.77 0 0 0-1.176-2.167.076.076 0 0 1-.006-.128 11.2 11.2 0 0 1 .375-.985.077.077 0 0 1 .089-.025h.006c.97.31 1.955.595 2.951.853a.077.077 0 0 1 .082.087 12.28 12.28 0 0 1-.529 2.627.078.078 0 0 0 .023.105 19.798 19.798 0 0 0 5.999-3.145.077.077 0 0 0 .029-.097c.385-4.162-.337-8.473-1.505-12.332a.061.061 0 0 0-.028-.032zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333 1.007-2.419 2.157-2.419 1.168 0 2.144 1.09 2.157 2.42 0 1.333-.99 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333 1.007-2.419 2.157-2.419 1.152 0 2.144 1.09 2.157 2.42 0 1.333-.99 2.418-2.157 2.418z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}