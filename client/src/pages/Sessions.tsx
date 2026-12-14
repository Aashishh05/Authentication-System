import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getSessions, revokeSession, revokeAllOtherSessions } from '../api/auth.api';
import { ShaderGround, ParticleField, GlassCard, GlassCardHeader, GlassCardContent, GlassCardFooter, useReducedMotion } from '../components/webgl';
import type { SessionInfo } from '../types/auth';

export default function Sessions() {
  const reduced = useReducedMotion();
  const { user, logout, hasRole } = useAuth();
  const navigate = useNavigate();
  const [sessions, setSessions] = useState<SessionInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [revokingId, setRevokingId] = useState<string | null>(null);
  const [revokingAll, setRevokingAll] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const loadSessions = useCallback(async () => {
    try {
      setError('');
      const data = await getSessions();
      setSessions(data);
    } catch {
      setError('Failed to load sessions. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  const handleRevokeSession = async (sessionId: string) => {
    if (!window.confirm('Are you sure you want to revoke this session?')) return;
    setRevokingId(sessionId);
    try {
      await revokeSession(sessionId);
      setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    } catch {
      setError('Failed to revoke session. Please try again.');
    } finally {
      setRevokingId(null);
    }
  };

  const handleRevokeAllOtherSessions = async () => {
    if (!window.confirm('Revoke all other sessions? You will stay logged in on this device.')) return;
    setRevokingAll(true);
    try {
      await revokeAllOtherSessions();
      await loadSessions();
    } catch {
      setError('Failed to revoke sessions. Please try again.');
    } finally {
      setRevokingAll(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getDeviceName = (userAgent: string) => {
    const ua = userAgent.toLowerCase();
    if (ua.includes('mobile') || ua.includes('android') || ua.includes('iphone')) return 'Mobile';
    if (ua.includes('tablet') || ua.includes('ipad')) return 'Tablet';
    if (ua.includes('mac')) return 'Mac';
    if (ua.includes('windows')) return 'Windows';
    if (ua.includes('linux')) return 'Linux';
    return 'Desktop';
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
            background: 'radial-gradient(600px circle at var(--x) var(--y), rgba(31,209,165,.04), transparent 45%)',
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
        document.documentElement.style.setProperty('--x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--y', `${e.clientY}px`);
      }}>
        {/* Sidebar */}
        <aside className="lg-rise w-64 lg:w-72 border-r border-white/5 bg-[#050A09]/60 backdrop-blur-lg flex flex-col min-h-screen" style={{ animationDelay: '0ms' }}>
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
              style={{ animationDelay: '100ms' }}
            >
              <svg className="h-5 w-5 shrink-0 text-[#1FD1A5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Dashboard
            </Link>

            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className="lg-rise flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#8FA39D] transition-colors hover:text-white hover:bg-white/[0.03] hover:border hover:border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
                style={{ animationDelay: '140ms' }}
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
                style={{ animationDelay: '180ms' }}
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
              style={{ animationDelay: '200ms' }}
            >
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2a1 1 0 0 0-1 1v7.268c4.524.889 8 5.24 8 10.732V20a1 1 0 0 1-1 1h-5v-4H8v4H3a1 1 0 0 1-1-1v-8.268C3 14.24 6.476 9.889 11 9V4a1 1 0 0 0-1-1z" />
              </svg>
              Security
            </Link>

            <Link
              to="/sessions"
              className="lg-rise flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white bg-white/[0.05] border border-white/10 transition-colors hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
              style={{ animationDelay: '220ms' }}
            >
              <svg className="h-5 w-5 shrink-0 text-[#1FD1A5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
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
              style={{ animationDelay: '240ms' }}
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
          <header className="lg-rise sticky top-0 z-20 border-b border-white/5 bg-[#050A09]/60 backdrop-blur-lg" style={{ animationDelay: '100ms' }}>
            <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
              <div>
                <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.03em] text-white">Active Sessions</h1>
                <p className="mt-1 text-sm text-[#8FA39D]">Manage your logged-in devices</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#1FD1A5]/30 bg-[#1FD1A5]/10 shrink-0">
                  <span className="text-sm font-semibold text-[#1FD1A5]">{user?.name?.charAt(0).toUpperCase()}</span>
                </div>
              </div>
            </div>
          </header>

          {/* Content */}
          <div className="flex-1 mx-auto max-w-7xl px-6 py-8 w-full">
            {/* Sessions Table */}
            <GlassCard variant="elevated" blur="lg" className="lg-rise" style={{ animationDelay: '150ms' }}>
              <GlassCardHeader className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
                <h2 className="text-xl font-semibold tracking-tight text-white">Your Sessions</h2>
                <button
                  onClick={handleRevokeAllOtherSessions}
                  disabled={revokingAll || sessions.length <= 1}
                  className="text-sm font-medium text-[#8FA39D] transition-colors hover:text-[#F87171] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {revokingAll ? 'Revoking...' : 'Revoke All Other Sessions'}
                </button>
              </GlassCardHeader>

              <GlassCardContent className="px-6 py-4">
                {error && (
                  <div
                    role="alert"
                    className="mb-4 lg-rise flex items-start gap-3 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-3 text-sm text-[#FCA5A5]"
                  >
                    <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 8v4M12 16h.01" />
                    </svg>
                    {error}
                  </div>
                )}

                {loading ? (
                  <div className="flex items-center justify-center py-12">
                    <svg className="h-8 w-8 text-[#1FD1A5]" viewBox="0 0 24 24" fill="none" style={{ animation: 'lg-spin .8s linear infinite' }} aria-hidden="true">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
                      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </div>
                ) : sessions.length === 0 ? (
                  <div className="text-center py-12 text-[#8FA39D]">
                    <svg className="mx-auto h-12 w-12 text-white/10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <path d="M8 21h8M12 17v4" />
                    </svg>
                    <p className="mt-4 text-sm">No active sessions found</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm" role="table">
                      <thead>
                        <tr className="border-b border-white/5">
                          <th className="text-left px-4 py-3 font-medium text-[#8FA39D] uppercase tracking-wider text-xs">Device</th>
                          <th className="text-left px-4 py-3 font-medium text-[#8FA39D] uppercase tracking-wider text-xs">IP Address</th>
                          <th className="text-left px-4 py-3 font-medium text-[#8FA39D] uppercase tracking-wider text-xs">Last Active</th>
                          <th className="text-left px-4 py-3 font-medium text-[#8FA39D] uppercase tracking-wider text-xs">Status</th>
                          <th className="text-right px-4 py-3 font-medium text-[#8FA39D] uppercase tracking-wider text-xs">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {sessions.map((session) => (
                          <tr key={session.id} className="border-b border-white/5 last:border-0 transition-colors hover:bg-white/[0.02]">
                            <td className="px-4 py-4">
                              <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] shrink-0">
                                  <svg className="h-5 w-5 text-[#8FA39D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                    <rect x="2" y="3" width="20" height="14" rx="2" />
                                    <path d="M8 21h8M12 17v4" />
                                  </svg>
                                </div>
                                <div>
                                  <p className="font-medium text-white">{getDeviceName(session.userAgent)}</p>
                                  <p className="text-xs text-[#8FA39D] truncate max-w-[200px]">{session.userAgent}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <p className="font-mono text-sm text-white">{session.ip}</p>
                            </td>
                            <td className="px-4 py-4">
                              <p className="text-white">{formatDate(session.lastUsed)}</p>
                            </td>
                            <td className="px-4 py-4">
                              {session.current ? (
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#1FD1A5]/20 text-[#1FD1A5]">
                                  <span className="relative flex h-1.5 w-1.5 mr-1.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1FD1A5] opacity-75" />
                                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#1FD1A5]" />
                                  </span>
                                  Current Session
                                </span>
                              ) : (
                                <span className="text-xs text-[#8FA39D]">Previous Session</span>
                              )}
                            </td>
                            <td className="px-4 py-4 text-right">
                              {!session.current && (
                                <button
                                  onClick={() => handleRevokeSession(session.id)}
                                  disabled={revokingId === session.id}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#F87171] transition-colors hover:bg-[#EF4444]/10 hover:text-[#FCA5A5] disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  {revokingId === session.id ? (
                                    <>
                                      <svg className="h-3 w-3 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
                                        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                      </svg>
                                      Revoking...
                                    </>
                                  ) : (
                                    <>
                                      <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                      </svg>
                                      Revoke
                                    </>
                                  )}
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </GlassCardContent>

              <GlassCardFooter className="px-6 py-4 border-t border-white/5">
                <p className="text-sm text-[#8FA39D]">
                  {sessions.length} session{sessions.length !== 1 ? 's' : ''} total •{' '}
                  <span className="text-white font-medium">{sessions.filter(s => s.current).length}</span> current
                </p>
              </GlassCardFooter>
            </GlassCard>
          </div>
        </main>
      </div>
    </div>
  );
}