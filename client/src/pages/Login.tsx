import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? "/dashboard";

  const handleBlur = (field: string) => setTouched(prev => ({ ...prev, [field]: true }));

  const getFieldError = (field: string) => {
    if (!touched[field]) return undefined;
    if (field === "email" && email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "Enter a valid email address";
    }
    if (field === "password" && password && password.length < 8) {
      return "Password must be at least 8 characters";
    }
    return undefined;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch (err) {
      setError(isAxiosError(err) ? err.response?.data?.message ?? "Login failed" : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`;
  };

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only">Skip to main content</a>

      <div className="auth-bg-layer" aria-hidden="true">
        <div className="auth-bg-mesh" />
        <div className="auth-bg-noise" />
      </div>

      <div className="auth-layout">
        <main id="main-content" className="w-full">
          <div className="auth-card card animate-scale-in" style={{ animationDelay: "0ms" }}>
            <div className="auth-header">
              <h1 className="auth-title">Welcome back</h1>
              <p className="auth-subtitle">Enter your credentials to access your account</p>
            </div>

            <div className="auth-body">
              {error && (
                <div className="alert alert-error" role="alert" style={{ animationDelay: "60ms" }}>
                  <span className="alert-icon">!</span>
                  <p>{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group mb-4" style={{ animationDelay: "60ms" }}>
                  <label htmlFor="email" className="form-label">
                    Email address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    className={`form-input ${getFieldError("email") ? "error" : ""} ${touched.email && !getFieldError("email") && email ? "valid" : ""}`}
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => handleBlur("email")}
                    required
                    disabled={loading}
                    aria-describedby={getFieldError("email") ? "email-error" : "email-hint"}
                    aria-invalid={!!getFieldError("email")}
                  />
                  {getFieldError("email") ? (
                    <span id="email-error" className="form-error" role="alert">{getFieldError("email")}</span>
                  ) : (
                    <span id="email-hint" className="form-hint">We'll never share your email</span>
                  )}
                </div>

                <div className="form-group mb-4" style={{ animationDelay: "100ms" }}>
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    autoComplete="current-password"
                    className={`form-input ${getFieldError("password") ? "error" : ""} ${touched.password && !getFieldError("password") && password ? "valid" : ""}`}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => handleBlur("password")}
                    required
                    disabled={loading}
                    minLength={8}
                    aria-describedby={getFieldError("password") ? "password-error" : "password-hint"}
                    aria-invalid={!!getFieldError("password")}
                  />
                  {getFieldError("password") ? (
                    <span id="password-error" className="form-error" role="alert">{getFieldError("password")}</span>
                  ) : (
                    <span id="password-hint" className="form-hint">Must be at least 8 characters</span>
                  )}
                </div>

                <div className="form-group mb-6" style={{ animationDelay: "140ms" }}>
                  <Link to="/forgot-password" className="text-sm link link-secondary">
                    Forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg btn-full"
                  disabled={loading}
                  style={{ animationDelay: "180ms" }}
                >
                  {loading ? (
                    <>
                      <span className="spinner" aria-hidden="true" />
                      Signing in...
                    </>
                  ) : (
                    "Sign in"
                  )}
                </button>
              </form>

              <div className="auth-divider auth-divider-lines" style={{ animationDelay: "220ms" }}>
                <span>or continue with</span>
              </div>

              <button
                type="button"
                onClick={handleGoogle}
                className="btn btn-secondary btn-full"
                disabled={loading}
                style={{ animationDelay: "260ms" }}
              >
                <span className="icon-google">G</span>
                Continue with Google
              </button>

              <div className="auth-footer" style={{ animationDelay: "300ms" }}>
                <p className="text-sm">
                  Don't have an account?{" "}
                  <Link to="/register" className="link link-primary">Create one</Link>
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Login;