import { useState, type FormEvent, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { isAxiosError } from "axios";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { register } = useAuth();

  const handleGoogle = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`;
  };

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const getFieldError = (field: string) => {
    if (!touched[field]) return undefined;
    const value = form[field as keyof typeof form];
    if (field === "name" && value && value.trim().length < 2) {
      return "Name must be at least 2 characters";
    }
    if (field === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "Enter a valid email address";
    }
    if (field === "password" && value && value.length < 8) {
      return "Password must be at least 8 characters";
    }
    return undefined;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      setMessage(await register(form));
    } catch (err) {
      setError(isAxiosError(err) ? err.response?.data?.message ?? "Registration failed" : "Registration failed");
    } finally {
      setLoading(false);
    }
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
              <h1 className="auth-title">Create your account</h1>
              <p className="auth-subtitle">Enter your details to get started with our platform</p>
            </div>

            <div className="auth-body">
              {error && (
                <div className="alert alert-error" role="alert" style={{ animationDelay: "60ms" }}>
                  <span className="alert-icon">!</span>
                  <p>{error}</p>
                </div>
              )}

              {message && (
                <div className="alert alert-success" role="status" style={{ animationDelay: "100ms" }}>
                  <span className="alert-icon">✓</span>
                  <p>{message}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group mb-4" style={{ animationDelay: "60ms" }}>
                  <label htmlFor="name" className="form-label">
                    Full name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    className={`form-input ${getFieldError("name") ? "error" : ""} ${touched.name && !getFieldError("name") && form.name.trim() ? "valid" : ""}`}
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={() => handleBlur("name")}
                    required
                    disabled={loading}
                    aria-describedby={getFieldError("name") ? "name-error" : "name-hint"}
                    aria-invalid={!!getFieldError("name")}
                  />
                  {getFieldError("name") ? (
                    <span id="name-error" className="form-error" role="alert">{getFieldError("name")}</span>
                  ) : (
                    <span id="name-hint" className="form-hint">Your full name as it appears on your ID</span>
                  )}
                </div>

                <div className="form-group mb-4" style={{ animationDelay: "100ms" }}>
                  <label htmlFor="email" className="form-label">
                    Work email address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    className={`form-input ${getFieldError("email") ? "error" : ""} ${touched.email && !getFieldError("email") && form.email ? "valid" : ""}`}
                    placeholder="you@company.com"
                    value={form.email}
                    onChange={handleChange}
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

                <div className="form-group mb-4" style={{ animationDelay: "140ms" }}>
                  <label htmlFor="password" className="form-label">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    autoComplete="new-password"
                    className={`form-input ${getFieldError("password") ? "error" : ""} ${touched.password && !getFieldError("password") && form.password ? "valid" : ""}`}
                    placeholder="Create a strong password"
                    value={form.password}
                    onChange={handleChange}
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

                <button
                  type="submit"
                  className="btn btn-primary btn-lg btn-full"
                  disabled={loading}
                  style={{ animationDelay: "180ms" }}
                >
                  {loading ? (
                    <>
                      <span className="spinner" aria-hidden="true" />
                      Creating account...
                    </>
                  ) : (
                    "Create account"
                  )}
                </button>
              </form>

              <div className="auth-divider auth-divider-lines" style={{ animationDelay: "220ms" }}>
                <span>or sign up with</span>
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
                  Already have an account?{" "}
                  <Link to="/login" className="link link-primary">Sign in</Link>
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Register;