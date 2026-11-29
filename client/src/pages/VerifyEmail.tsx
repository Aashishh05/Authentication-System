import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { verifyEmailRequest } from "../api/auth.api";

const VerifyEmail = () => {
  const { token } = useParams<{ token: string }>();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    if (!token) return;
    verifyEmailRequest(token)
      .then(() => setStatus("success"))
      .catch(() => setStatus("error"));
  }, [token]);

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
              <h1 className="auth-title">
                {status === "loading" && "Verifying your email"}
                {status === "success" && "Email verified"}
                {status === "error" && "Verification failed"}
              </h1>
              <p className="auth-subtitle">
                {status === "loading" && "Please wait while we verify your email address"}
                {status === "success" && "Your email has been successfully verified. You can now sign in to your account."}
                {status === "error" && "This link is invalid or has expired. Please request a new verification link."}
              </p>
            </div>

            <div className="auth-body">
              {status === "loading" && (
                <div className="flex justify-center" style={{ animationDelay: "60ms" }}>
                  <span className="spinner" style={{ width: "40px", height: "40px", borderWidth: "3px" }} aria-hidden="true"></span>
                </div>
              )}

              {status === "success" && (
                <div className="alert alert-success" role="status" style={{ animationDelay: "100ms" }}>
                  <span className="alert-icon">✓</span>
                  <p>Thank you! Your email has been verified successfully.</p>
                </div>
              )}

              {status === "error" && (
                <div className="alert alert-error" role="alert" style={{ animationDelay: "100ms" }}>
                  <span className="alert-icon">!</span>
                  <p>Invalid or expired verification link. Please request a new one.</p>
                </div>
              )}

              <div className="auth-footer" style={{ animationDelay: "140ms" }}>
                {status === "success" && (
                  <p>
                    <Link to="/login" className="btn btn-primary btn-full">Sign in</Link>
                  </p>
                )}
                {status === "error" && (
                  <p>
                    <Link to="/register" className="btn btn-primary btn-full">Register again</Link>
                  </p>
                )}
                <p className="mt-4">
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

export default VerifyEmail;