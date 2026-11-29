import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout, hasRole } = useAuth();

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar glass-bg-strong" aria-label="Main navigation">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center">
            Shield
          </div>
          <span className="font-semibold text-lg">Auth System</span>
        </div>

        <nav className="nav" aria-label="Dashboard">
          <a href="/dashboard" className="nav-item nav-item-hover nav-item-active active">
            <span className="nav-icon">Home</span>
            Dashboard
          </a>
          {hasRole("admin") && (
            <a href="/admin" className="nav-item nav-item-hover">
              <span className="nav-icon">Admin</span>
              Admin Panel
            </a>
          )}
          {hasRole("admin", "moderator") && (
            <a href="#" className="nav-item nav-item-hover">
              <span className="nav-icon">Mod</span>
              Moderation
            </a>
          )}
        </nav>
      </aside>

      <main className="dashboard-main" role="main">
        <header className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Dashboard</h1>
            <p className="text-muted mt-1">Welcome back, {user?.name}</p>
          </div>

          <div className="user-menu glass-bg-strong rounded-xl px-4 py-2">
            <div className="user-info">
              <span className="user-name">{user?.name}</span>
              <span className="user-role">{user?.role}</span>
            </div>
            <div className="user-avatar glass-bg" aria-hidden="true">
              {initials}
            </div>
          </div>
        </header>

        <div className="glass-card mb-6 p-6">
            <h2 className="text-xl font-semibold mb-4">Account Overview</h2>

            <div className="flex flex-col gap-4">
              <div className="glass-bg p-4">
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-sm text-muted">{user?.email}</p>
                </div>
              </div>

              <div className="glass-bg p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">Role</p>
                  <p className="text-sm text-muted text-capitalize">{user?.role}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  user?.role === "admin"
                    ? "bg-primary-light text-primary"
                    : user?.role === "moderator"
                    ? "bg-warning-light text-warning"
                    : "bg-secondary-light text-secondary"
                }`}>
                  {user?.role}
                </span>
              </div>

              <div className="glass-bg p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">Email Verified</p>
                  <p className="text-sm text-muted">
                    {user?.isVerified ? "Yes, verified" : "Not verified"}
                  </p>
                </div>
                {!user?.isVerified && (
                  <Link to="/verify-email" className="btn btn-secondary btn-sm">
                    Verify Email
                  </Link>
                )}
              </div>
            </div>
        </div>

        <div className="glass-card p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>

            <div className="flex flex-wrap gap-3">
              <Link to="/dashboard" className="btn btn-secondary">
                Profile
              </Link>
              <Link to="/dashboard" className="btn btn-secondary">
                Settings
              </Link>
              <button
                onClick={logout}
                className="btn btn-ghost"
              >
                Logout
              </button>
            </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;