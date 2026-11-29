import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";

/* ============================================================
   LANDING PAGE — Dark Mint "Spotlight" (self-contained, Tailwind 3)
   ============================================================ */

const APP_NAME = "MERN Auth";

const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

// ---------- hooks ----------
function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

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
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.12);
  return (
    <div
      ref={ref}
      data-in={inView}
      className={`lg-reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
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

function BentoCard({
  title,
  description,
  className = "",
  children,
}: {
  title: string;
  description: string;
  className?: string;
  children?: ReactNode;
}) {
  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <article
      onMouseMove={handleMove}
      className={`group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-7 transition-colors duration-300 hover:border-[#1FD1A5]/30 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgba(31,209,165,.10), transparent 60%)" }}
      />
      <div className="relative flex h-full flex-col">
        <h3 className="text-xl font-semibold tracking-[-0.02em]">{title}</h3>
        <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[#8FA39D]">{description}</p>
        {children && <div className="mt-6 flex-1">{children}</div>}
      </div>
    </article>
  );
}

// ---------- hero diagram ----------
type Tone = "primary" | "accent" | "muted" | "warn";

const toneStyles: Record<Tone, { fill: string; stroke: string; text: string }> = {
  primary: { fill: "#1FD1A5", stroke: "#1FD1A5", text: "#050A09" },
  accent: { fill: "rgba(31,209,165,.10)", stroke: "rgba(31,209,165,.40)", text: "#1FD1A5" },
  muted: { fill: "rgba(255,255,255,.04)", stroke: "rgba(255,255,255,.14)", text: "#B6C7C1" },
  warn: { fill: "rgba(245,158,11,.10)", stroke: "rgba(245,158,11,.40)", text: "#F59E0B" },
};

const diagramNodes: { cx: number; cy: number; lines: string[]; tone: Tone }[] = [
  { cx: 210, cy: 40, lines: ["Client"], tone: "primary" },
  { cx: 210, cy: 125, lines: ["Auth middleware"], tone: "muted" },
  { cx: 100, cy: 225, lines: ["Access token", "15 min"], tone: "accent" },
  { cx: 320, cy: 225, lines: ["Refresh token", "7 days · httpOnly"], tone: "accent" },
  { cx: 210, cy: 325, lines: ["MongoDB"], tone: "muted" },
  { cx: 100, cy: 420, lines: ["SHA-256", "hashed at rest"], tone: "accent" },
  { cx: 320, cy: 420, lines: ["Reuse detected", "family revoked"], tone: "warn" },
];

const diagramPaths = [
  "M210 62 V103",
  "M210 147 C210 185 100 180 100 201",
  "M210 147 C210 185 320 180 320 201",
  "M100 249 C100 290 210 285 210 303",
  "M320 249 C320 290 210 285 210 303",
  "M210 347 C210 385 100 380 100 396",
  "M210 347 C210 385 320 380 320 396",
];

function HeroDiagram({ reduced }: { reduced: boolean }) {
  return (
    <svg viewBox="0 0 420 470" className="h-auto w-full max-w-[460px]" role="img" aria-label="Token flow: client, auth middleware, access and refresh tokens, database, hashing and rotation detection">
      <defs>
        <linearGradient id="lg-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1FD1A5" stopOpacity=".9" />
          <stop offset="1" stopColor="#0E7A62" stopOpacity=".5" />
        </linearGradient>
      </defs>
      {diagramPaths.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="1.5" />
          <path
            d={d}
            fill="none"
            stroke="url(#lg-edge)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="4 8"
            style={reduced ? undefined : { animation: `lg-dash 1.6s linear infinite`, animationDelay: `${i * 120}ms` }}
          />
          {!reduced && i < 3 && (
            <circle r="3" fill="#7CF2D4">
              <animateMotion dur={`${3 + i * 0.6}s`} repeatCount="indefinite" path={d} />
            </circle>
          )}
        </g>
      ))}
      {diagramNodes.map((n, i) => {
        const t = toneStyles[n.tone];
        const w = n.lines.length > 1 ? 136 : 128;
        const h = n.lines.length > 1 ? 50 : 40;
        return (
          <g key={n.lines[0]} className="lg-pop" style={{ animationDelay: `${200 + i * 90}ms`, transformOrigin: `${n.cx}px ${n.cy}px` }}>
            <rect
              x={n.cx - w / 2}
              y={n.cy - h / 2}
              width={w}
              height={h}
              rx="12"
              fill={t.fill}
              stroke={t.stroke}
              style={n.tone === "primary" ? { filter: "drop-shadow(0 0 14px rgba(31,209,165,.55))" } : undefined}
            />
            {n.lines.map((line, li) => (
              <text
                key={line}
                x={n.cx}
                y={n.cy + (n.lines.length > 1 ? (li === 0 ? -3 : 13) : 4)}
                textAnchor="middle"
                fontSize={li === 0 ? 12 : 10}
                fontWeight={li === 0 ? 600 : 400}
                fill={t.text}
                opacity={li === 0 ? 1 : 0.75}
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

// ---------- stats ----------
function Stat({ value, unit, label, delay }: { value: number; unit?: string; label: string; delay: number }) {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const count = useCountUp(value, inView, reduced);
  return (
    <div ref={ref} className="px-6 py-8 text-center lg-reveal" data-in={inView} style={{ transitionDelay: `${delay}ms` }}>
      <div className="text-5xl font-semibold tracking-[-0.04em] tabular-nums sm:text-6xl">
        <span className="bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">{count}</span>
        {unit && <span className="ml-1 text-2xl text-[#1FD1A5]">{unit}</span>}
      </div>
      <div className="mt-2 text-sm text-[#8FA39D]">{label}</div>
    </div>
  );
}

// ---------- data ----------
const marqueeItems = [
  "TypeScript strict",
  "JWT + rotation",
  "Google OAuth 2.0 · PKCE",
  "Route-level RBAC",
  "Rate limiting",
  "Helmet + CORS",
  "Zod validation",
  "HttpOnly cookies",
  "CSRF protection",
];

const roles = ["user", "moderator", "admin"];

const securityChips = [
  "HttpOnly cookies",
  "CSRF protection",
  "Rate limiting",
  "Zod validation",
  "Helmet headers",
  "No email enumeration",
];

// ---------- page ----------
export default function LandingPage() {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    rootRef.current?.style.setProperty("--x", `${e.clientX}px`);
    rootRef.current?.style.setProperty("--y", `${e.clientY}px`);
  };

  const primaryBtn =
    "group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#1FD1A5] px-6 text-[15px] font-semibold text-[#050A09] shadow-[0_0_0_1px_rgba(255,255,255,.15)_inset,0_10px_40px_-10px_rgba(31,209,165,.7)] transition-all duration-300 hover:bg-[#4FE8C2] hover:shadow-[0_0_0_1px_rgba(255,255,255,.25)_inset,0_14px_50px_-10px_rgba(31,209,165,.9)] active:scale-[0.985]";
  const ghostBtn =
    "inline-flex h-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-6 text-[15px] font-medium text-white transition-all duration-200 hover:border-white/20 hover:bg-white/[0.07] active:scale-[0.985]";

  const Shimmer = () => (
    <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]" />
  );
  const Arrow = () => (
    <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );

  return (
    <div
      ref={rootRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-x-clip bg-[#050A09] text-white"
      style={{ "--x": "50%", "--y": "20%" } as CSSProperties}
    >
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes lg-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes lg-drift { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(40px,-30px,0) scale(1.15); } }
        @keyframes lg-dash { to { stroke-dashoffset: -24; } }
        @keyframes lg-pop { from { opacity: 0; transform: scale(.85); } to { opacity: 1; transform: scale(1); } }
        @keyframes lg-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes lg-pulse { 0%,100% { opacity: .5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.7); } }
        .lg-rise { opacity: 0; animation: lg-rise .9s cubic-bezier(.2,.7,.2,1) forwards; }
        .lg-pop { opacity: 0; animation: lg-pop .5s cubic-bezier(.2,.7,.2,1) forwards; }
        .lg-reveal { opacity: 0; transform: translateY(22px); transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1); }
        .lg-reveal[data-in="true"] { opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .lg-rise, .lg-pop { animation: none; opacity: 1; }
          .lg-reveal { opacity: 1; transform: none; transition: none; }
          .lg-anim { animation: none !important; }
        }
      `}</style>

      {/* Ambient layers */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="lg-anim absolute -top-48 left-1/4 h-[560px] w-[560px] rounded-full bg-[#1FD1A5]/20 blur-[130px]" style={{ animation: "lg-drift 18s ease-in-out infinite" }} />
        <div className="lg-anim absolute -bottom-56 right-0 h-[520px] w-[520px] rounded-full bg-[#0E7A62]/25 blur-[130px]" style={{ animation: "lg-drift 22s ease-in-out infinite reverse" }} />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,.08) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "radial-gradient(ellipse at 50% 25%, black 5%, transparent 65%)",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 25%, black 5%, transparent 65%)",
          }}
        />
        <div className="absolute inset-0" style={{ background: "radial-gradient(650px circle at var(--x) var(--y), rgba(31,209,165,.08), transparent 45%)" }} />
        <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#1FD1A5] focus:px-4 focus:py-2 focus:text-[#050A09]"
      >
        Skip to main content
      </a>

      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
        <nav
          aria-label="Main navigation"
          className={`flex w-full max-w-5xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? "border-white/10 bg-[#0A100E]/70 shadow-2xl shadow-black/40 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <Link to="/" className="flex items-center gap-3" aria-label={`${APP_NAME} home`}>
            <Logo size={32} />
            <span className="text-[15px] font-semibold tracking-tight">{APP_NAME}</span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            {[
              ["Features", "#features"],
              ["Specs", "#stats"],
              ["Get started", "#cta"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-[#8FA39D] transition-colors hover:text-white">
                {label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Link to="/login" className="rounded-lg px-3 py-2 text-sm text-[#B6C7C1] transition-colors hover:text-white">
              Sign in
            </Link>
            <Link
              to="/register"
              className="rounded-lg bg-[#1FD1A5] px-4 py-2 text-sm font-semibold text-[#050A09] transition-colors hover:bg-[#4FE8C2]"
            >
              Create account
            </Link>
          </div>
        </nav>
      </header>

      <main id="main-content" className="relative z-10">
        {/* Hero */}
        <section id="hero" className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <div className="lg-rise" style={{ animationDelay: "0ms" }}>
              <SectionTag>Production ready · TypeScript · Security first</SectionTag>
            </div>
            <h1 className="lg-rise mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl xl:text-7xl" style={{ animationDelay: "100ms" }}>
              Authentication
              <br />
              that{" "}
              <span className="bg-gradient-to-r from-[#1FD1A5] via-[#7CF2D4] to-white/80 bg-clip-text text-transparent">just works.</span>
            </h1>
            <p className="lg-rise mt-6 max-w-xl text-[17px] leading-relaxed text-[#8FA39D]" style={{ animationDelay: "200ms" }}>
              JWT access tokens (15 min), rotating refresh tokens (7 days, httpOnly cookie), Google OAuth with PKCE, and
              role-based access control, with strict TypeScript and secure defaults throughout.
            </p>
            <div className="lg-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "300ms" }}>
              <Link to="/register" className={primaryBtn}>
                <Shimmer />
                Create account
                <Arrow />
              </Link>
              <Link to="/login" className={ghostBtn}>
                Sign in to dashboard
              </Link>
            </div>
            <div className="lg-rise mt-10 flex items-center gap-3 text-xs text-[#8FA39D]" style={{ animationDelay: "400ms" }}>
              <span className="relative flex h-2 w-2">
                <span className="lg-anim absolute inset-0 rounded-full bg-[#1FD1A5]" style={{ animation: "lg-pulse 2.4s ease-in-out infinite" }} />
                <span className="relative h-2 w-2 rounded-full bg-[#1FD1A5]" />
              </span>
              Tokens hashed with SHA-256 · never exposed to the client
            </div>
          </div>

          <div className="lg-rise relative flex justify-center" style={{ animationDelay: "250ms" }}>
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#1FD1A5]/10 blur-[90px]" />
            <div className="w-full rounded-3xl border border-white/[0.08] bg-[#0A100E]/60 p-6 backdrop-blur-sm">
              <HeroDiagram reduced={reduced} />
            </div>
          </div>
        </section>

        {/* Marquee */}
        <div
          className="relative border-y border-white/[0.06] bg-white/[0.015] py-5"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
          }}
          aria-label="Technical capabilities"
        >
          <div className="lg-anim flex w-max gap-12 whitespace-nowrap" style={{ animation: "lg-marquee 40s linear infinite" }}>
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={`${item}-${i}`} className="flex items-center gap-12 text-sm text-[#8FA39D]">
                {item}
                <span className="h-1 w-1 rounded-full bg-[#1FD1A5]/60" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <section id="stats" aria-label="Specifications" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <div className="grid grid-cols-2 divide-white/[0.06] overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] md:grid-cols-4 md:divide-x">
            <Stat value={15} unit="min" label="Access token lifetime" delay={0} />
            <Stat value={7} unit="days" label="Refresh token lifetime" delay={100} />
            <Stat value={3} label="Roles with route-level guards" delay={200} />
            <Stat value={256} unit="bit" label="SHA-256 token hashing" delay={300} />
          </div>
        </section>

        {/* Features — bento */}
        <section id="features" aria-labelledby="features-title" className="mx-auto max-w-6xl px-5 pb-28 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <SectionTag>Core capabilities</SectionTag>
            <h2 id="features-title" className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
              Everything you need for{" "}
              <span className="bg-gradient-to-r from-[#1FD1A5] to-[#7CF2D4] bg-clip-text text-transparent">modern auth</span>
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#8FA39D]">
              Security best practices built in, so you can focus on your product instead of authentication edge cases.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-4 lg:grid-cols-6">
            <Reveal className="lg:col-span-4">
              <BentoCard
                className="h-full"
                title="JWT + refresh rotation"
                description="Short-lived access tokens with secure refresh rotation. Tokens are hashed with SHA-256 in the database and never exposed to the client."
              >
                <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#050A09]/80 font-mono text-[12.5px] leading-relaxed">
                  <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="ml-3 text-[11px] text-[#8FA39D]">POST /auth/refresh</span>
                  </div>
                  <pre className="overflow-x-auto px-4 py-4 text-[#B6C7C1]">
{`cookie   refresh_token=`}<span className="text-[#8FA39D]">••••••••</span>{`  (httpOnly)
verify   sha256(token) `}<span className="text-[#1FD1A5]">matches</span>{` stored hash
rotate   issue new pair, `}<span className="text-[#1FD1A5]">revoke previous</span>{`
reuse    `}<span className="text-[#F59E0B]">detected → revoke token family</span>{`
return   access_token `}<span className="text-[#8FA39D]">exp 15m</span>
                  </pre>
                </div>
              </BentoCard>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-2">
              <BentoCard
                className="h-full"
                title="Google OAuth 2.0"
                description="One-click sign-in with PKCE, a secure state parameter, and automatic account linking for existing emails."
              >
                <div className="flex h-full items-center justify-center py-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_0_60px_-10px_rgba(31,209,165,.5)]">
                    <svg className="h-9 w-9" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#4285F4" d="M23.5 12.27c0-.82-.07-1.6-.21-2.36H12v4.47h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.27-2.09 3.57-5.17 3.57-8.73z" />
                      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.87-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z" />
                      <path fill="#FBBC05" d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4-3.1z" />
                      <path fill="#EA4335" d="M12 4.75c1.76 0 3.35.61 4.6 1.8l3.43-3.43C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.27 6.62l4 3.1C6.22 6.86 8.87 4.75 12 4.75z" />
                    </svg>
                  </div>
                </div>
              </BentoCard>
            </Reveal>

            <Reveal delay={0} className="lg:col-span-2">
              <BentoCard
                className="h-full"
                title="Role-based access"
                description="Route-level protection. Role changes take effect on the next token refresh (15 min at most)."
              >
                <div className="flex flex-wrap gap-2">
                  {roles.map((r, i) => (
                    <span
                      key={r}
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${
                        i === 2 ? "border-[#1FD1A5]/40 bg-[#1FD1A5]/10 text-[#1FD1A5]" : "border-white/10 bg-white/[0.04] text-[#B6C7C1]"
                      }`}
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </BentoCard>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-2">
              <BentoCard
                className="h-full"
                title="Email verification & reset"
                description="Secure verification flow, time-limited reset tokens (15 min), and a dev email preview so you need no SMTP locally."
              />
            </Reveal>

            <Reveal delay={160} className="lg:col-span-2">
              <BentoCard
                className="h-full"
                title="TypeScript strict mode"
                description="Strict mode across client and server, with shared types between frontend and backend."
              >
                <code className="inline-block rounded-lg border border-white/10 bg-[#050A09]/80 px-3 py-1.5 font-mono text-xs text-[#1FD1A5]">
                  "strict": true
                </code>
              </BentoCard>
            </Reveal>

            <Reveal className="lg:col-span-6">
              <BentoCard
                className="h-full"
                title="Security-first architecture"
                description="Defaults that close the common holes before you write a line of product code."
              >
                <div className="flex flex-wrap gap-2">
                  {securityChips.map((c) => (
                    <span key={c} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-[#B6C7C1]">
                      {c}
                    </span>
                  ))}
                </div>
              </BentoCard>
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section id="cta" aria-labelledby="cta-title" className="mx-auto max-w-5xl px-5 pb-28 sm:px-8">
          <Reveal>
            <div className="rounded-[28px] bg-gradient-to-br from-[#1FD1A5]/60 via-white/10 to-[#0E7A62]/40 p-px">
              <div className="relative overflow-hidden rounded-[27px] bg-[#070D0B] px-6 py-16 text-center sm:px-12">
                <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[34rem] -translate-x-1/2 rounded-full bg-[#1FD1A5]/20 blur-[100px]" />
                <h2 id="cta-title" className="relative text-4xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
                  Ready to secure
                  <br />
                  <span className="bg-gradient-to-r from-[#1FD1A5] via-[#7CF2D4] to-white/80 bg-clip-text text-transparent">your application?</span>
                </h2>
                <p className="relative mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-[#8FA39D]">
                  Access tokens, rotating refresh tokens, Google OAuth, and role-based access, ready to drop in.
                </p>
                <div className="relative mt-9 flex flex-wrap justify-center gap-3">
                  <Link to="/register" className={primaryBtn}>
                    <Shimmer />
                    Get started
                    <Arrow />
                  </Link>
                  <Link to="/login" className={ghostBtn}>
                    Sign in
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.06]" role="contentinfo">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row">
          <div className="flex items-center gap-3">
            <Logo size={28} />
            <span className="text-sm font-semibold tracking-tight">{APP_NAME}</span>
          </div>
          <nav className="flex items-center gap-6" aria-label="Footer navigation">
            <Link to="/login" className="text-sm text-[#8FA39D] transition-colors hover:text-white">Sign in</Link>
            <Link to="/register" className="text-sm text-[#8FA39D] transition-colors hover:text-white">Register</Link>
            <a href="#features" className="text-sm text-[#8FA39D] transition-colors hover:text-white">Features</a>
          </nav>
          <p className="text-center text-xs text-[#8FA39D] md:text-right">
            React · TypeScript · Node.js · Express · MongoDB
          </p>
        </div>
      </footer>
    </div>
  );
}