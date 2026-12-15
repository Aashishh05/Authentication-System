import { useState, useRef, type FormEvent, type MouseEvent, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { isAxiosError } from "axios";
import { forgotPasswordRequest } from "../api/auth.api";
import { ShaderGround, ParticleField, GlassCard, GlassCardHeader, GlassCardContent, GlassCardFooter, useReducedMotion } from "../components/webgl";

type Field = "email";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBase =
  "peer w-full rounded-xl border bg-white/[0.03] px-4 pt-6 pb-2 text-[15px] text-white placeholder-transparent outline-none transition-all duration-200 focus:bg-white/[0.05] focus:ring-4 disabled:opacity-60";
const inputOk = "border-white/10 focus:border-[#1FD1A5]/60 focus:ring-[#1FD1A5]/10";
const inputBad = "border-[#EF4444]/60 focus:border-[#EF4444] focus:ring-[#EF4444]/10";
const labelBase =
  "pointer-events-none absolute left-4 top-2 text-[11px] font-medium tracking-wide text-[#A78BFA] transition-all duration-200 peer-placeholder-shown:top-[17px] peer-placeholder-shown:text-[15px] peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-[#1FD1A5]";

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

export default function ForgotPassword() {
  const reduced = useReducedMotion();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const rootRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    rootRef.current?.style.setProperty("--x", `${e.clientX}px`);
    rootRef.current?.style.setProperty("--y", `${e.clientY}px`);
  };

  const handleBlur = (field: Field) => setTouched((prev) => ({ ...prev, [field]: true }));

  const validate = (field: Field) => {
    if (field === "email") {
      if (!email) return "Email is required";
      if (!EMAIL_REGEX.test(email)) return "Enter a valid email address";
    }
    return undefined;
  };

  const getFieldError = (field: Field) => (touched[field] ? validate(field) : undefined);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setTouched({ email: true });
    if (validate("email")) return;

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

  const emailError = getFieldError("email");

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
              <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.03em] text-white">
                Forgot password?
              </h1>
              <p className="mt-1.5 text-[15px] text-[#A78BFA]">Enter your email and we'll send you a reset link.</p>
            </GlassCardHeader>

            <GlassCardContent className="px-6 py-5">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="lg-rise flex items-start gap-3 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-3 text-sm text-[#FCA5A5]"
                  >
                    <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 8v4M12 16h.01" />
                    </svg>
                    {error}
                  </div>
                )}

                {message && (
                  <div
                    role="status"
                    className="lg-rise flex items-start gap-3 rounded-xl border border-[#1FD1A5]/30 bg-[#1FD1A5]/10 px-4 py-3 text-sm text-[#7CF2D4]"
                  >
                    <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {message}
                  </div>
                )}

                <div className="lg-rise" style={{ animationDelay: "100ms" }}>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      autoFocus
                      placeholder=" "
                      value={email}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                      onBlur={() => handleBlur("email")}
                      disabled={loading}
                      aria-invalid={!!emailError}
                      aria-describedby={emailError ? "email-error" : undefined}
                      className={`${inputBase} ${emailError ? inputBad : inputOk}`}
                    />
                    <label htmlFor="email" className={labelBase}>
                      Email address
                    </label>
                  </div>
                  {emailError && (
                    <p id="email-error" className="mt-1.5 pl-1 text-[13px] text-[#F87171]">
                      {emailError}
                    </p>
                  )}
                </div>

                <div className="lg-rise pt-2" style={{ animationDelay: "180ms" }}>
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#1FD1A5] text-[15px] font-semibold text-[#A78BFA] shadow-[0_0_0_1px_rgba(255,255,255,.15)_inset,0_10px_40px_-10px_rgba(31,209,165,.7)] transition-all duration-300 hover:bg-[#4FE8C2] hover:shadow-[0_0_0_1px_rgba(255,255,255,.25)_inset,0_14px_50px_-10px_rgba(31,209,165,.9)] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D061A]"
                  >
                    <Shimmer />
                    {loading ? (
                      <>
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" style={{ animation: "lg-spin .8s linear infinite" }} aria-hidden="true">
                          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
                          <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send reset link
                        <Arrow />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </GlassCardContent>

            <GlassCardFooter className="px-6 py-4">
              <p className="lg-rise text-center text-sm text-[#A78BFA]" style={{ animationDelay: "260ms" }}>
                Remember your password?{" "}
                <Link
                  to="/login"
                  className="font-medium text-[#1FD1A5] transition-colors hover:text-[#4FE8C2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1FD1A5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D061A] rounded"
                >
                  Sign in
                </Link>
              </p>
            </GlassCardFooter>
          </GlassCard>
        </div>
      </main>
    </div>
  );
}