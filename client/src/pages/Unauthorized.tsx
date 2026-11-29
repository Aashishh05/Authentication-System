import { Link } from "react-router-dom";

const Unauthorized = () => {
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
            <div className="auth-body text-center py-12">
              <div className="flex justify-center mb-6" style={{ animationDelay: "60ms" }}>
                <div className="w-16 h-16 rounded-full bg-error-light flex items-center justify-center">
                  Access Denied
                </div>
              </div>
              <h1 className="auth-title animate-scale-in" style={{ animationDelay: "100ms" }}>Access Denied</h1>
              <p className="auth-subtitle mb-8" style={{ animationDelay: "140ms" }}>You don't have permission to access this page.</p>
              <hr className="my-8 border-t border-border opacity-50" />
              <Link to="/dashboard" className="btn btn-primary animate-scale-in" style={{ animationDelay: "180ms" }}>
                Go back to dashboard
              </Link>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Unauthorized;