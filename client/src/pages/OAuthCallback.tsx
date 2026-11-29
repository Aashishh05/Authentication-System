import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { loginWithGoogle } from "../api/auth.api";
import { useRef, type MouseEvent } from "react";

const APP_NAME = "Brand";

const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

const OAuthCallback = () => {
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const rootRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    rootRef.current?.style.setProperty("--x", `${e.clientX}px`);
    rootRef.current?.style.setProperty("--y", `${e.clientY}px`);
  };

  const code = searchParams.get("code");
  const error = searchParams.get("error");

  useEffect(() => {
    if (error) {
      setErrorMessage("Google sign-in was cancelled or failed");
      setStatus("error");
      return;
    }

    if (!code) {
      setErrorMessage("Invalid callback");
      setStatus("error");
      return;
    }

    let cancelled = false;
    loginWithGoogle(code)
      .then(() => {
        if (!cancelled) setStatus("success");
      })
      .catch(() => {
        if (!cancelled) {
          setErrorMessage("Google sign-in failed");
          setStatus("error");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [code, error]);

  return (
    <div
      ref={rootRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden bg-[#050A09] text-white"
      style={{ "--x": "50%", "--y": "30%" } as React.CSSProperties}
    >
      <style>{`
        @keyframes lg-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes lg-spin { to { transform: rotate(360deg); } }
        @keyframes lg-spin-rev { to { transform: rotate(-360deg); } }
        @keyframes lg-drift { 0%,100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(40px,-30px,0) scale(1.15); } }
        @keyframes lg-pulse { 0%,100% { opacity: .5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.6); } }
        .lg-rise { opacity: 0; animation: lg-rise .8s cubic-bezier(.2,.7,.2,1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .lg-rise { animation: none; opacity: 1; }
          .lg-anim { animation: none !important; }
        }
      `}</style>

      {/* Ambient layers */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="lg-anim absolute -top-48 left-1/4 h-[520px] w-[520px] rounded-full bg-[#1FD1A5]/20 blur-[120px]"
          style={{ animation: "lg-drift 18s ease-in-out infinite" }}
        />
        <div
          className="lg-anim absolute -bottom-56 right-0 h-[480px] w-[480px] rounded-full bg-[#0E7A62]/25 blur-[120px]"
          style={{ animation: "lg-drift 22s ease-in-out infinite reverse" }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,.08) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage: "radial-gradient(ellipse at 40% 40%, black 10%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 40% 40%, black 10%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(600px circle at var(--x) var(--y), rgba(31,209,165,.09), transparent 45%)" }}
        />
        <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
      </div>

      <div className="relative grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
        {/* Left: editorial panel */}
        <aside className="relative hidden flex-col justify-between border-r border-white/[0.06] p-12 lg:flex xl:p-16">
          <div className="lg-rise flex items-center gap-3" style={{ animationDelay: "0ms" }}>
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#1FD1A5]/30 bg-[#1FD1A5]/10">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#1FD1A5] shadow-[0_0_18px_#1FD1A5]" />
            </span>
            <span className="text-[15px] font-semibold tracking-tight">{APP_NAME}</span>
          </div>

          {/* Orbit */}
          <div className="lg-rise pointer-events-none relative mx-auto my-10 h-72 w-72 xl:h-80 xl:w-80" style={{ animationDelay: "150ms" }}>
            <div className="absolute inset-0 rounded-full border border-white/10" />
            <div className="absolute inset-8 rounded-full border border-dashed border-[#1FD1A5]/25 lg-anim" style={{ animation: "lg-spin 40s linear infinite" }} />
            <div className="absolute inset-16 rounded-full border border-white/10 lg-anim" style={{ animation: "lg-spin-rev 28s linear infinite" }}>
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#1FD1A5] shadow-[0_0_14px_#1FD1A5]" />
            </div>
            <div className="absolute inset-[6.5rem] rounded-full bg-gradient-to-br from-[#1FD1A5] to-[#0E7A62] opacity-90 blur-[2px] shadow-[0_0_80px_rgba(31,209,165,.55)]" />
            <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle, rgba(31,209,165,.12), transparent 65%)" }} />
          </div>

          <div className="lg-rise max-w-lg" style={{ animationDelay: "300ms" }}>
            <h2 className="text-5xl font-semibold leading-[1.05] tracking-[-0.03em] xl:text-6xl">
              Signing in with
              <br />
              <span className="bg-gradient-to-r from-[#4285F4] via-[#34A853] to-[#EA4335] bg-clip-text text-transparent">
                Google.
              </span>
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#8FA39D]">
              Securely authenticating you with your Google account. One moment please.
            </p>
            <div className="mt-8 flex items-center gap-3 text-xs text-[#8FA39D]">
              <span className="relative flex h-2 w-2">
                <span className="lg-anim absolute inset-0 rounded-full bg-[#1FD1A5]" style={{ animation: "lg-pulse 2.4s ease-in-out infinite" }} />
                <span className="relative h-2 w-2 rounded-full bg-[#1FD1A5]" />
              </span>
              OAuth 2.0 with PKCE
            </div>
          </div>
        </aside>

        {/* Right: status panel */}
        <main className="flex items-center justify-center px-5 py-12 sm:px-10">
          <div className="w-full max-w-[400px]">
            <div className="lg-rise mb-10 flex items-center gap-3 lg:hidden" style={{ animationDelay: "0ms" }}>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#1FD1A5]/30 bg-[#1FD1A5]/10">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#1FD1A5] shadow-[0_0_18px_#1FD1A5]" />
              </span>
              <span className="text-[15px] font-semibold tracking-tight">{APP_NAME}</span>
            </div>

            <div className="lg-rise text-center" style={{ animationDelay: "100ms" }}>
              <h1 className="text-[34px] font-semibold leading-tight tracking-[-0.03em]">
                {status === "loading" && "Completing sign in..."}
                {status === "success" && "Welcome back"}
                {status === "error" && "Sign in failed"}
              </h1>
              <p className="mt-2 text-[15px] text-[#8FA39D]">
                {status === "loading" && "Finalizing your Google authentication"}
                {status === "success" && "You have been successfully signed in. Redirecting..."}
                {status === "error" && errorMessage}
              </p>
            </div>

            <div className="lg-rise mt-10 text-center" style={{ animationDelay: "200ms" }}>
              {status === "loading" && (
                <div className="flex justify-center">
                  <div className="relative h-10 w-10">
                    <svg className="absolute inset-0 lg-anim" style={{ animation: "lg-spin 1s linear infinite" }} viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="9" stroke="#1FD1A5" strokeOpacity=".25" strokeWidth="3" />
                      <path d="M21 12a9 9 0 0 0-9-9" stroke="#1FD1A5" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              )}

              {status === "success" && (
                <div className="lg-rise flex items-center gap-3 rounded-xl border border-[#1FD1A5]/30 bg-[#1FD1A5]/10 px-4 py-3 text-sm text-[#7CF2D4]">
                  <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <div>
                    <p className="font-semibold">Signed in successfully</p>
                    <p className="text-xs opacity-80">Redirecting to dashboard...</p>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="lg-rise flex items-center gap-3 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-3 text-sm text-[#FCA5A5]">
                  <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4M12 16h.01" />
                  </svg>
                  <div>
                    <p className="font-semibold">Authentication failed</p>
                    <p className="text-xs opacity-80">Unable to complete Google sign-in</p>
                  </div>
                </div>
              )}
            </div>

            <div className="lg-rise mt-8" style={{ animationDelay: "280ms" }}>
              {status === "error" && (
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#1FD1A5] text-[15px] font-semibold text-[#050A09] shadow-[0_0_0_1px_rgba(255,255,255,.15)_inset,0_10px_40px_-10px_rgba(31,209,165,.7)] transition-all duration-300 hover:bg-[#4FE8C2] hover:shadow-[0_0_0_1px_rgba(255,255,255,.25)_inset,0_14px_50px_-10px_rgba(31,209,165,.9)] active:scale-[0.985]"
                >
                  <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]" />
                  <span>Return to sign in</span>
                  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              )}
            </div>

            {(status === "success" || status === "error") && (
              <p className="lg-rise mt-8 text-center text-sm text-[#8FA39D]" style={{ animationDelay: "360ms" }}>
                <button onClick={() => navigate("/login")} className="font-medium text-[#1FD1A5] transition-colors hover:text-[#4FE8C2]">
                  Back to sign in
                </button>
              </p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default OAuthCallback;