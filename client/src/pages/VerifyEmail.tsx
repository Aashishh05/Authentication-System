import { useEffect, useState, useRef, type MouseEvent } from "react";
import { useParams, Link } from "react-router-dom";
import { verifyEmailRequest, resendVerificationRequest } from "../api/auth.api";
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

export default function VerifyEmail() {
  const reduced = useReducedMotion();
  const { token } = useParams<{ token: string }>();
  const [status, setStatus] = useState<"loading" | "success" | "error">(token ? "loading" : "error");
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState("");
  const [resendError, setResendError] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    rootRef.current?.style.setProperty("--x", `${e.clientX}px`);
    rootRef.current?.style.setProperty("--y", `${e.clientY}px`);
  };

  useEffect(() => {
    if (!token) return;
    verifyEmailRequest(token)
      .then(() => setStatus("success"))
      .catch((_err) => setStatus("error"));
  }, [token]);

  const handleResend = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setResendError("");
    setResendMessage("");
    setResendLoading(true);
    try {
      const data = await resendVerificationRequest();
      setResendMessage(data.message);
    } catch {
      setResendError("Failed to resend. Please try again.");
    } finally {
      setResendLoading(false);
    }
  };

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
                {status === "loading" && "Verifying email..."}
                {status === "success" && "Email verified"}
                {status === "error" && "Verification failed"}
              </h1>
              <p className="mt-1.5 text-[15px] text-[#A78BFA] text-center">
                {status === "loading" && "Please wait while we verify your email address"}
                {status === "success" && "Your email has been successfully verified. You can now sign in to your account."}
                {status === "error" && "This link is invalid or has expired. Please request a new verification link."}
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
                    <p className="font-semibold">Verification complete</p>
                    <p className="text-xs opacity-80">Your account is now active and ready to use</p>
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
                    <p className="font-semibold">Invalid or expired link</p>
                    <p className="text-xs opacity-80">This verification link is no longer valid</p>
                  </div>
                </div>
              )}
            </GlassCardContent>

            <GlassCardFooter className="px-6 py-4">
              <div className="lg-rise" style={{ animationDelay: "180ms" }}>
                {status === "success" && (
                  <Link to="/login">
                    <button
                      type="button"
                      className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#1FD1A5] text-[15px] font-semibold text-[#A78BFA] shadow-[0_0_0_1px_rgba(255,255,255,.15)_inset,0_10px_40px_-10px_rgba(31,209,165,.7)] transition-all duration-300 hover:bg-[#4FE8C2] hover:shadow-[0_0_0_1px_rgba(255,255,255,.25)_inset,0_14px_50px_-10px_rgba(31,209,165,.9)] active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D061A]"
                    >
                      <Shimmer />
                      Sign in to your account
                      <Arrow />
                    </button>
                  </Link>
                )}

                {status === "error" && (
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={resendLoading}
                    className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#1FD1A5] text-[15px] font-semibold text-[#A78BFA] shadow-[0_0_0_1px_rgba(255,255,255,.15)_inset,0_10px_40px_-10px_rgba(31,209,165,.7)] transition-all duration-300 hover:bg-[#4FE8C2] hover:shadow-[0_0_0_1px_rgba(255,255,255,.25)_inset,0_14px_50px_-10px_rgba(31,209,165,.9)] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D061A]"
                  >
                    <Shimmer />
                    {resendLoading ? (
                      <>
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" style={{ animation: "lg-spin .8s linear infinite" }} aria-hidden="true">
                          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
                          <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Resend verification email
                        <Arrow />
                      </>
                    )}
                  </button>
                )}
              </div>

              {(status === "success" || status === "error") && (
                <p className="lg-rise mt-6 text-center text-sm text-[#A78BFA]" style={{ animationDelay: "260ms" }}>
                  <Link
                    to="/login"
                    className="font-medium text-[#1FD1A5] transition-colors hover:text-[#4FE8C2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D061A] rounded"
                  >
                    Back to sign in
                  </Link>
                </p>
              )}

              {resendMessage && status === "error" && (
                <div className="lg-rise mt-4 flex items-start gap-3 rounded-xl border border-[#1FD1A5]/30 bg-[#1FD1A5]/10 px-4 py-3 text-sm text-[#7CF2D4]" role="status" style={{ animationDelay: "340ms" }}>
                  <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  {resendMessage}
                </div>
              )}

              {resendError && (
                <div className="lg-rise mt-4 flex items-start gap-3 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-3 text-sm text-[#FCA5A5]" role="alert" style={{ animationDelay: "340ms" }}>
                  <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4M12 16h.01" />
                  </svg>
                  {resendError}
                </div>
              )}
            </GlassCardFooter>
          </GlassCard>
        </div>
      </main>
    </div>
  );
}