import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { isAxiosError } from "axios";
import { forgotPasswordRequest } from "../api/auth.api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await forgotPasswordRequest(email);
      setMessage(data.message);
    } catch (err) {
      setError(isAxiosError(err) ? err.response?.data?.message ?? "Failed to send reset link" : "Failed to send reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only">Skip to main content</a>
      <div className="auth-bg-layer">
        <div className="auth-bg-mesh"></div>
        <div className="auth-bg-noise"></div>
      </div>
      <div className="auth-layout animate-fade-in">
        <main id="main-content" className="w-full">
          <div className="auth-card animate-slide-up">
            <div className="auth-header">
              <h1 className="auth-title">Forgot password?</h1>
              <p className="auth-subtitle">Enter your email and we'll send you a reset link</p>
            </div>

            <div className="auth-body">
              {error && (
                <div className="alert alert-error" role="alert">
                  <span className="alert-icon">!</span>
                  <p>{error}</p>
                </div>
              )}

              {message && (
                <div className="alert alert-success" role="status">
                  <span className="alert-icon">✓</span>
                  <p>{message}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group mb-6">
                  <label htmlFor="email" className="form-label">
                    Email address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-full btn-lg"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner" aria-hidden="true"></span>
                      Sending...
                    </>
                  ) : (
                    "Send reset link"
                  )}
                </button>
              </form>

              <div className="auth-footer">
                <p>
                  <Link to="/login" className="link link-secondary">Back to sign in</Link>
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default ForgotPassword;