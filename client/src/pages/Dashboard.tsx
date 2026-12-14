import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ShaderGround, ParticleField, GlassCard, GlassCardHeader, GlassCardContent, useReducedMotion } from "../components/webgl";

export default function Dashboard() {
  const reduced = useReducedMotion();
  const { user, logout, hasRole } = useAuth();
  const navigate = useNavigate();

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050A09] text-white font-sans antialiased">
      {/* WebGL Background - Shader Ground */}
      <ShaderGround intensity={0.6} speed={0.8} colorA="#050A09" colorB="#0A1F16" reduced={reduced} />

      {/* WebGL Particle Field Overlay */}
      <ParticleField count={800} speed={0.5} size={1.0} reduced={reduced} />

      {/* Mouse-following radial glow (CSS fallback for reduced motion) */}
      {!reduced && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(600px circle at var(--x) var(--y), rgba(31,209,165,.04), transparent 45%)",
          }}
        />
      )}

      {/* Film grain overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
      }} />

      <style>{`
        @keyframes lg-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes lg-spin { to { transform: rotate(360deg); } }
        .lg-rise { opacity: 0; animation: lg-rise .6s cubic-bezier(.2,.7,.2,1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .lg-rise { animation: none; opacity: 1; }
        }
      `}</style>

      <div className="relative z-10 min-h-screen flex" onMouseMove={(e) => {
        document.documentElement.style.setProperty("--x", `${e.clientX}px`);
        document.documentElement.style.setProperty("--y", `${e.clientY}px`);
      }}>
        {/* Sidebar */}
        <aside className="lg-rise w-64 lg:w-72 border-r border-white/5 bg-[#050A09]/60 backdrop-blur-lg flex flex-col min-h-screen" style={{ animationDelay: "0ms" }}>
          <div className="p-6 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#1FD1A5]/30 bg-[#1FD1A5]/10">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#1FD1A5] shadow-[0_0_18px_#1FD1A5]" />
              </div>
              <span className="font-semibold tracking-tight text-lg">Auth System</span>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1" aria-label="Dashboard navigation">
            <Link
              to="/dashboard"
              className="lg-rise flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#8FA39D] transition-colors hover:text-white hover:bg-white/[0.03] hover:border hover:border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
              style={{ animationDelay: "100ms" }}
            >
              <svg className="h-5 w-5 shrink-0 text-[#1FD1A5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Dashboard
            </Link>

            {hasRole("admin") && (
              <Link
                to="/admin"
                className="lg-rise flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#8FA39D] transition-colors hover:text-white hover:bg-white/[0.03] hover:border hover:border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
                style={{ animationDelay: "140ms" }}
              >
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="6" x2="12" y2="18" />
                  <line x1="6" y1="12" x2="18" y2="12" />
                </svg>
                Admin Panel
              </Link>
            )}

            {hasRole("admin", "moderator") && (
              <Link
                to="/moderation"
                className="lg-rise flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#8FA39D] transition-colors hover:text-white hover:bg-white/[0.03] hover:border hover:border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
                style={{ animationDelay: "180ms" }}
              >
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                Moderation
              </Link>
            )}

            <Link
              to="/mfa-setup"
              className="lg-rise flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#8FA39D] transition-colors hover:text-white hover:bg-white/[0.03] hover:border hover:border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
              style={{ animationDelay: "200ms" }}
            >
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2a1 1 0 0 0-1 1v7.268c4.524.889 8 5.24 8 10.732V20a1 1 0 0 1-1 1h-5v-4H8v4H3a1 1 0 0 1-1-1v-8.268C3 14.24 6.476 9.889 11 9V4a1 1 0 0 0-1-1z" />
              </svg>
              Security
            </Link>

            <Link
              to="/sessions"
              className="lg-rise flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#8FA39D] transition-colors hover:text-white hover:bg-white/[0.03] hover:border hover:border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
              style={{ animationDelay: "220ms" }}
            >
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8M12 17v4" />
              </svg>
              Sessions
            </Link>
          </nav>

          <div className="p-4 border-t border-white/5">
            <button
              onClick={handleLogout}
              className="lg-rise w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#8FA39D] transition-colors hover:text-white hover:bg-white/[0.03] hover:border hover:border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
              style={{ animationDelay: "220ms" }}
            >
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen flex flex-col overflow-auto">
          {/* Header */}
          <header className="lg-rise sticky top-0 z-20 border-b border-white/5 bg-[#050A09]/60 backdrop-blur-lg" style={{ animationDelay: "100ms" }}>
            <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
              <div>
                <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.03em] text-white">Dashboard</h1>
                <p className="mt-1 text-sm text-[#8FA39D]">Welcome back, {user?.name}</p>
              </div>

              <div className="flex items-center gap-3">
                <GlassCard variant="subtle" blur="md" className="flex items-center gap-3 px-4 py-2">
                  <div className="flex-1 text-right hidden sm:block">
                    <p className="text-sm font-medium text-white">{user?.name}</p>
                    <p className="text-xs text-[#8FA39D] capitalize">{user?.role}</p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#1FD1A5]/30 bg-[#1FD1A5]/10 shrink-0">
                    <span className="text-sm font-semibold text-[#1FD1A5]">{initials}</span>
                  </div>
                </GlassCard>
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="flex-1 mx-auto max-w-7xl px-6 py-8 w-full">
            {/* Account Overview */}
            <GlassCard variant="elevated" blur="lg" className="lg-rise" style={{ animationDelay: "150ms" }}>
              <GlassCardHeader className="px-6 py-4 border-b border-white/5">
                <h2 className="text-xl font-semibold tracking-tight text-white">Account Overview</h2>
              </GlassCardHeader>
              <GlassCardContent className="px-6 py-4 space-y-4">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                    <p className="text-xs font-medium tracking-wider uppercase text-[#8FA39D]">Email</p>
                    <p className="mt-1 text-sm text-white break-all">{user?.email}</p>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                    <p className="text-xs font-medium tracking-wider uppercase text-[#8FA39D]">Role</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        user?.role === "admin"
                          ? "bg-[#1FD1A5]/20 text-[#1FD1A5]"
                          : user?.role === "moderator"
                          ? "bg-[#FFB300]/20 text-[#FFB300]"
                          : "bg-white/10 text-[#8FA39D]"
                      }`}>
                        {user?.role}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02]">
                    <p className="text-xs font-medium tracking-wider uppercase text-[#8FA39D]">Email Verified</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className={`text-sm ${user?.isVerified ? "text-[#7CF2D4]" : "text-[#F87171]"}`}>
                        {user?.isVerified ? "Yes, verified" : "Not verified"}
                      </span>
                      {!user?.isVerified && (
                        <Link
                          to="/verify-email"
                          className="text-xs font-medium text-[#1FD1A5] hover:text-[#4FE8C2] transition-colors"
                        >
                          Verify
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCardContent>
            </GlassCard>

            {/* Quick Actions */}
            <GlassCard variant="elevated" blur="lg" className="lg-rise mt-6" style={{ animationDelay: "200ms" }}>
              <GlassCardHeader className="px-6 py-4 border-b border-white/5">
                <h2 className="text-xl font-semibold tracking-tight text-white">Quick Actions</h2>
              </GlassCardHeader>
              <GlassCardContent className="px-6 py-4">
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/dashboard"
                    className="group relative inline-flex h-10 items-center justify-center gap-2 overflow-hidden rounded-xl bg-white/[0.03] px-4 text-sm font-medium text-white transition-all duration-200 hover:bg-white/[0.05] hover:border hover:border-white/10 active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    Profile
                  </Link>
                  <Link
                    to="/settings"
                    className="group relative inline-flex h-10 items-center justify-center gap-2 overflow-hidden rounded-xl bg-white/[0.03] px-4 text-sm font-medium text-white transition-all duration-200 hover:bg-white/[0.05] hover:border hover:border-white/10 active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                    Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="group relative inline-flex h-10 items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] px-4 text-sm font-medium text-white transition-all duration-200 hover:bg-white/[0.05] hover:border-white/20 active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Logout
                  </button>
                </div>
              </GlassCardContent>
            </GlassCard>

            {/* Metrics Row (placeholder for live data) */}
            <div className="lg-rise mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" style={{ animationDelay: "250ms" }}>
              <GlassCard variant="bordered" blur="md" className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-wider uppercase text-[#8FA39D]">Active Sessions</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums text-white">—</p>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-[#1FD1A5] animate-pulse" aria-hidden="true" />
                </div>
              </GlassCard>
              <GlassCard variant="bordered" blur="md" className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-wider uppercase text-[#8FA39D]">Tokens Rotated / min</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums text-white">—</p>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-[#1FD1A5] animate-pulse" aria-hidden="true" />
                </div>
              </GlassCard>
              <GlassCard variant="bordered" blur="md" className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-wider uppercase text-[#8FA39D]">OAuth Success Rate</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums text-white">—</p>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-[#1FD1A5] animate-pulse" aria-hidden="true" />
                </div>
              </GlassCard>
              <GlassCard variant="bordered" blur="md" className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-wider uppercase text-[#8FA39D]">Revoked Families</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums text-white">—</p>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-[#FFB300] animate-pulse" aria-hidden="true" />
                </div>
              </GlassCard>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}