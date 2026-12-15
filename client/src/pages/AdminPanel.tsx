import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../api/axios";
import { ShaderGround, ParticleField, GlassCard, GlassCardHeader, GlassCardContent, useReducedMotion } from "../components/webgl";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  isVerified: boolean;
}

export default function AdminPanel() {
  const reduced = useReducedMotion();
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/admin/users")
      .then((res) => setUsers(res.data.users))
      .catch(() => setError("Failed to load users"))
      .finally(() => setLoading(false));
  }, []);

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin": return "bg-[#6366F1]/20 text-[#6366F1] border-[#6366F1]/30";
      case "moderator": return "bg-[#FFB300]/20 text-[#FFB300] border-[#FFB300]/30";
      default: return "bg-white/10 text-[#8FA39D] border-white/10";
    }
  };

  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      await api.patch(`/admin/users/${userId}/role`, { role: newRole });
      setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
    } catch {
      // Error handled by toast/notification in production
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm("Delete this user? This action cannot be undone.")) return;
    try {
      await api.delete(`/admin/users/${userId}`);
      setUsers(users.filter(u => u.id !== userId));
    } catch {
      // Error handled by toast/notification in production
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050A09] text-white font-sans antialiased">
      {/* WebGL Background - Shader Ground */}
      <ShaderGround intensity={0.5} speed={0.7} colorA="#050A09" colorB="#0A1F16" reduced={reduced} />

      {/* WebGL Particle Field Overlay */}
      <ParticleField count={600} speed={0.4} size={0.9} reduced={reduced} />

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
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#6366F1]/30 bg-[#6366F1]/10">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#6366F1] shadow-[0_0_18px_#6366F1]" />
              </div>
              <span className="font-semibold tracking-tight text-lg">Auth System</span>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1" aria-label="Admin navigation">
            <Link
              to="/dashboard"
              className="lg-rise flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#8FA39D] transition-colors hover:text-white hover:bg-white/[0.03] hover:border hover:border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
              style={{ animationDelay: "100ms" }}
            >
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Dashboard
            </Link>

            <Link
              to="/admin"
              className="lg-rise flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#6366F1] bg-white/[0.03] border border-white/10 transition-colors hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
              style={{ animationDelay: "140ms" }}
            >
              <svg className="h-5 w-5 shrink-0 text-[#6366F1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="6" x2="12" y2="18" />
                <line x1="6" y1="12" x2="18" y2="12" />
              </svg>
              Admin Panel
            </Link>
          </nav>

          <div className="p-4 border-t border-white/5">
            <Link
              to="/login"
              className="lg-rise w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[#8FA39D] transition-colors hover:text-white hover:bg-white/[0.03] hover:border hover:border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
              style={{ animationDelay: "180ms" }}
            >
              <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Sign out
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-h-screen flex flex-col overflow-auto">
          {/* Header */}
          <header className="lg-rise sticky top-0 z-20 border-b border-white/5 bg-[#050A09]/60 backdrop-blur-lg" style={{ animationDelay: "100ms" }}>
            <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
              <div>
                <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.03em] text-white">Admin Panel</h1>
                <p className="mt-1 text-sm text-[#8FA39D]">Manage users and system settings</p>
              </div>

              <GlassCard variant="subtle" blur="md" className="flex items-center gap-3 px-4 py-2">
                <div className="flex-1 text-right hidden sm:block">
                  <p className="text-sm font-medium text-white">{user?.name}</p>
                  <p className="text-xs text-[#FFB300]">Admin</p>
                </div>
              </GlassCard>
            </div>
          </header>

          {/* Content */}
          <div className="flex-1 mx-auto max-w-7xl px-6 py-8 w-full">
            {/* Users Table */}
            <GlassCard variant="elevated" blur="lg" className="lg-rise" style={{ animationDelay: "150ms" }}>
              <GlassCardHeader className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
                <h2 className="text-xl font-semibold tracking-tight text-white">Users ({users.length})</h2>
              </GlassCardHeader>
              <GlassCardContent className="p-0">
                {error && (
                  <div className="m-4 p-4 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 text-sm text-[#FCA5A5]" role="alert">
                    {error}
                  </div>
                )}

                {loading ? (
                  <div className="flex justify-center py-12">
                    <div className="flex items-center gap-3">
                      <svg className="h-8 w-8 text-[#6366F1] animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
                        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                      <span className="text-muted">Loading users...</span>
                    </div>
                  </div>
                ) : users.length === 0 ? (
                  <div className="text-center py-12 text-[#8FA39D]">
                    <p className="text-lg">No users found</p>
                    <p className="text-sm mt-1">There are no users in the system yet.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full" role="table">
                      <thead>
                        <tr className="border-b border-white/5 bg-white/[0.02]">
                          <th className="table-th p-4 text-left text-xs font-medium tracking-wider uppercase text-[#8FA39D]">Name</th>
                          <th className="table-th p-4 text-left text-xs font-medium tracking-wider uppercase text-[#8FA39D]">Email</th>
                          <th className="table-th p-4 text-left text-xs font-medium tracking-wider uppercase text-[#8FA39D]">Role</th>
                          <th className="table-th p-4 text-left text-xs font-medium tracking-wider uppercase text-[#8FA39D]">Verified</th>
                          <th className="table-th p-4 text-right text-xs font-medium tracking-wider uppercase text-[#8FA39D]">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u) => (
                          <tr key={u.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                            <td className="p-4">
                              <div className="font-medium text-white">{u.name}</div>
                              <div className="text-xs text-[#8FA39D] font-mono">#{u.id.slice(0, 8)}</div>
                            </td>
                            <td className="p-4 text-white">{u.email}</td>
                            <td className="p-4">
                              <select
                                value={u.role}
                                onChange={(e) => handleRoleChange(u.id, e.target.value)}
                                className={`inline-flex items-center px-2.5 py-1.5 rounded-full text-xs font-medium border ${getRoleColor(u.role)} cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]`}
                              >
                                <option value="user">User</option>
                                <option value="moderator">Moderator</option>
                                <option value="admin">Admin</option>
                              </select>
                            </td>
                            <td className="p-4">
                              <span className={`inline-flex items-center gap-1.5 text-sm ${u.isVerified ? "text-[#A5B4FC]" : "text-[#F87171]"}`}>
                                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: u.isVerified ? "#6366F1" : "#F87171" }} />
                                {u.isVerified ? "Verified" : "Not verified"}
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => handleDeleteUser(u.id)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-[#F87171] bg-[#EF4444]/10 border border-[#EF4444]/20 hover:bg-[#EF4444]/20 hover:border-[#EF4444]/30 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A09]"
                              >
                                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                  <polyline points="3 6 5 6 21 6" />
                                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                </svg>
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </GlassCardContent>
            </GlassCard>
          </div>
        </main>
      </div>
    </div>
  );
}