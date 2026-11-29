import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../api/axios";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  isVerified: boolean;
}

const AdminPanel = () => {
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

  const getRoleBadge = (role: string) => {
    const styles: Record<string, string> = {
      admin: "badge-primary",
      moderator: "badge-warning",
      user: "badge-neutral",
    };
    return styles[role] || "badge-neutral";
  };

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar" aria-label="Main navigation">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center">
            Admin
          </div>
          <span className="font-semibold text-lg sr-only">Auth System</span>
          <span className="hidden sm:inline font-semibold text-lg">Auth System</span>
        </div>

        <nav className="nav" aria-label="Dashboard">
          <Link to="/dashboard" className="nav-item nav-item-hover">
            <span className="nav-icon">Home</span>
            Dashboard
          </Link>
          <Link to="/admin" className="nav-item nav-item-hover nav-item-active">
            <span className="nav-icon">Admin</span>
            Admin Panel
          </Link>
        </nav>
      </aside>

      <main className="dashboard-main" role="main">
        <header className="dashboard-header">
          <div>
            <h1 className="dashboard-title animate-scale-in" style={{ animationDelay: "0ms" }}>Admin Panel</h1>
            <p className="text-muted mt-1" style={{ animationDelay: "60ms" }}>Manage users and system settings</p>
          </div>

          <div className="user-menu rounded-xl px-4 py-2 border border-border bg-bg-elevated" style={{ animationDelay: "100ms" }}>
            <div className="user-info">
              <span className="user-name">{user?.name}</span>
              <span className="user-role">Admin</span>
            </div>
          </div>
        </header>

        <div className="card mb-6 animate-scale-in" style={{ animationDelay: "140ms" }}>
          <div className="card-header">
            <h2 className="text-xl font-semibold">Users ({users.length})</h2>
          </div>
          <div className="card-body p-0">
            {error && (
              <div className="alert alert-error m-4" role="alert">
                <span className="alert-icon">!</span>
                <p>{error}</p>
              </div>
            )}

            {loading ? (
              <div className="flex justify-center py-12">
                <div className="flex items-center gap-3">
                  <span className="spinner" style={{ width: "32px", height: "32px", borderWidth: "3px" }} aria-hidden="true"></span>
                  <span className="sr-only">Loading users...</span>
                  <span className="text-muted">Loading users...</span>
                </div>
              </div>
            ) : users.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">
                  Users
                </div>
                <p className="empty-state-title">No users found</p>
                <p className="text-muted">There are no users in the system yet.</p>
              </div>
            ) : (
              <div className="table-container">
                <table className="table" role="table">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="table-th">Name</th>
                      <th className="table-th">Email</th>
                      <th className="table-th">Role</th>
                      <th className="table-th">Verified</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="table-tr">
                        <td className="table-td">
                          <div className="font-medium">{u.name}</div>
                          <div className="text-sm text-muted">#{u.id.slice(0, 8)}</div>
                        </td>
                        <td className="table-td">{u.email}</td>
                        <td className="table-td">
                          <span className={`badge ${getRoleBadge(u.role)}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="table-td">
                          <span className={`inline-flex items-center gap-1 text-sm ${u.isVerified ? "text-success" : "text-warning"}`}>
                            <span className="icon">{u.isVerified ? "✓" : "✗"}</span>
                            {u.isVerified ? "Verified" : "Not verified"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;