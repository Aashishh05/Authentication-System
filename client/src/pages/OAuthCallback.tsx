import { useEffect, useState, useRef, type MouseEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { loginWithGoogle } from "../api/auth.api";
import { ShaderGround, ParticleField, GlassCard, GlassCardHeader, GlassCardContent, GlassCardFooter, useReducedMotion } from "../components/webgl";

function Shimmer() {
  return (
    <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]" />
  );
}

function Arrow() {
  return (
    <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function OAuthCallback() {
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const rootRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    rootRef.current?.style.setProperty("--x", `${e.clientX}px`);
    rootRef.current?.style.setProperty("--y", `${e.clientY}px`);
  };

  const code = searchParams.get("code");
  const error = searchParams.get("error");

  // Use initializer functions to derive initial state from URL params
  const [status, setStatus] = useState<"loading" | "success" | "error">(() => {
    if (error) return "error";
    if (!code) return "error";
    return "loading";
  });
  const [errorMessage, setErrorMessage] = useState<string>(() => {
    if (error) return "Google sign-in was cancelled or failed";
    if (!code) return "Invalid callback";
    return "";
  });

  useEffect(() => {
    // OAuth callback URL params are static once navigated to
    // Initial state derived from params above, this handles login flow
    if (status !== "loading") return;

    // Error cases already handled by state initializer
    if (error || !code) return;

    let cancelled = false;
    loginWithGoogle(code!)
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, error, status]);

  return (
    <div
      ref={rootRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden bg-[#0D061A] text-white font-sans antialiased"
      style={{ "--x": "50%", "--y": "50%" } as React.CSSProperties}
    >
      {/* WebGL Background - Shader Ground */}
      <ShaderGround intensity={1.0} speed={1.0} colorA="#0D061A" colorB="#1A0D2E" reduced={reduced} />

      {/* WebGL Particle Field Overlay */}
      <ParticleField count={1500} speed={0.8} size={1.2} reduced={reduced} />

      {/* Mouse-following radial glow (CSS fallback for reduced motion) */}
      {!reduced && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(600px circle at var(--x) var(--y), rgba(31,209,165,.08), transparent 45%)",
          }}
        />
      )}

      {/* Film grain overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay" style={{
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
      }} />

      <style>{`
        @keyframes lg-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes lg-spin { to { transform: rotate(360deg); } }
        .lg-rise { opacity: 0; animation: lg-rise .8s cubic-bezier(.2,.7,.2,1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .lg-rise { animation: none; opacity: 1; }
        }
      `}</style>

      <main className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <GlassCard variant="default" blur="md" className="lg-rise">
            <GlassCardHeader className="px-6 py-5 border-b border-white/5">
              <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.03em] text-white text-center">
                {status === "loading" && "Completing sign in..."}
                {status === "success" && "Welcome back"}
                {status === "error" && "Sign in failed"}
              </h1>
              <p className="mt-1.5 text-[15px] text-[#A78BFA] text-center">
                {status === "loading" && "Finalizing your Google authentication"}
                {status === "success" && "You have been successfully signed in. Redirecting..."}
                {status === "error" && errorMessage}
              </p>
            </GlassCardHeader>

            <GlassCardContent className="px-6 py-5 text-center">
              {status === "loading" && (
                <div className="lg-rise flex justify-center" style={{ animationDelay: "100ms" }}>
                  <div className="relative h-10 w-10">
                    <svg className="absolute inset-0" style={{ animation: "lg-spin 1s linear infinite" }} viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="9" stroke="#1FD1A5" strokeOpacity=".25" strokeWidth="3" />
                      <path d="M21 12a9 9 0 0 0-9-9" stroke="#1FD1A5" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>
              )}

              {status === "success" && (
                <div className="lg-rise flex items-center gap-3 rounded-xl border border-[#1FD1A5]/30 bg-[#1FD1A5]/10 px-4 py-3 text-sm text-[#7CF2D4]" style={{ animationDelay: "100ms" }}>
                  <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <div>
                    <p className="font-semibold">Signed in successfully</p>
                    <p className="text-xs opacity-80">Redirecting to dashboard...</p>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="lg-rise flex items-center gap-3 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-3 text-sm text-[#FCA5A5]" style={{ animationDelay: "100ms" }}>
                  <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4M12 16h.01" />
                  </svg>
                  <div>
                    <p className="font-semibold">Authentication failed</p>
                    <p className="text-xs opacity-80">Unable to complete Google sign-in</p>
                  </div>
                </div>
              )}
            </GlassCardContent>

            <GlassCardFooter className="px-6 py-4">
              <div className="lg-rise" style={{ animationDelay: "180ms" }}>
                {status === "error" && (
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#1FD1A5] text-[15px] font-semibold text-[#A78BFA] shadow-[0_0_0_1px_rgba(255,255,255,.15)_inset,0_10px_40px_-10px_rgba(31,209,165,.7)] transition-all duration-300 hover:bg-[#4FE8C2] hover:shadow-[0_0_0_1px_rgba(255,255,255,.25)_inset,0_14px_50px_-10px_rgba(31,209,165,.9)] active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D061A]"
                  >
                    <Shimmer />
                    <span>Return to sign in</span>
                    <Arrow />
                  </button>
                )}
              </div>

              {(status === "success" || status === "error") && (
                <p className="lg-rise mt-6 text-center text-sm text-[#A78BFA]" style={{ animationDelay: "260ms" }}>
                  <button
                    onClick={() => navigate("/login")}
                    className="font-medium text-[#1FD1A5] transition-colors hover:text-[#4FE8C2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D061A] rounded"
                  >
                    Back to sign in
                  </button>
                </p>
              )}
            </GlassCardFooter>
          </GlassCard>
        </div>
      </main>
    </div>
  );
}