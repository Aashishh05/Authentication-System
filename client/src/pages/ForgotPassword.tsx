import { useState, type MouseEvent, useRef } from "react";
import { Link } from "react-router-dom";
import { isAxiosError } from "axios";
import { forgotPasswordRequest } from "../api/auth.api";

type Field = "email";

const APP_NAME = "Brand";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

const inputBase =
  "peer w-full rounded-xl border bg-white/[0.03] px-4 pt-6 pb-2 text-[15px] text-white placeholder-transparent outline-none transition-all duration-200 focus:bg-white/[0.05] focus:ring-4 disabled:opacity-60";
const inputOk = "border-white/10 focus:border-[#1FD1A5]/60 focus:ring-[#1FD1A5]/10";
const inputBad = "border-[#EF4444]/60 focus:border-[#EF4444] focus:ring-[#EF4444]/10";
const labelBase =
  "pointer-events-none absolute left-4 top-2 text-[11px] font-medium tracking-wide text-[#8FA39D] transition-all duration-200 peer-placeholder-shown:top-[17px] peer-placeholder-shown:text-[15px] peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-[#1FD1A5]";

const ForgotPassword = () => {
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

  const handleSubmit = async (e: React.FormEvent) => {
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
              Lost access?
              <br />
              <span className="bg-gradient-to-r from-[#1FD1A5] via-[#7CF2D4] to-white/80 bg-clip-text text-transparent">
                We'll get you back in.
              </span>
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#8FA39D]">
              Enter your email and we'll send a secure link to reset your password.
            </p>
            <div className="mt-8 flex items-center gap-3 text-xs text-[#8FA39D]">
              <span className="relative flex h-2 w-2">
                <span className="lg-anim absolute inset-0 rounded-full bg-[#1FD1A5]" style={{ animation: "lg-pulse 2.4s ease-in-out infinite" }} />
                <span className="relative h-2 w-2 rounded-full bg-[#1FD1A5]" />
              </span>
              Secure reset link
            </div>
          </div>
        </aside>

        {/* Right: form */}
        <main className="flex items-center justify-center px-5 py-12 sm:px-10">
          <div className="w-full max-w-[400px]">
            <div className="lg-rise mb-10 flex items-center gap-3 lg:hidden" style={{ animationDelay: "0ms" }}>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#1FD1A5]/30 bg-[#1FD1A5]/10">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#1FD1A5] shadow-[0_0_18px_#1FD1A5]" />
              </span>
              <span className="text-[15px] font-semibold tracking-tight">{APP_NAME}</span>
            </div>

            <div className="lg-rise" style={{ animationDelay: "100ms" }}>
              <h1 className="text-[34px] font-semibold leading-tight tracking-[-0.03em]">Forgot password?</h1>
              <p className="mt-2 text-[15px] text-[#8FA39D]">Enter your email and we'll send you a reset link.</p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-4">
              {error && (
                <div
                  role="alert"
                  className="lg-rise flex items-start gap-3 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 px-4 py-3 text-sm text-[#FCA5A5]"
                >
                  <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
                  <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  {message}
                </div>
              )}

              <div className="lg-rise" style={{ animationDelay: "200ms" }}>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    placeholder=" "
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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

              <div className="lg-rise pt-2" style={{ animationDelay: "280ms" }}>
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#1FD1A5] text-[15px] font-semibold text-[#050A09] shadow-[0_0_0_1px_rgba(255,255,255,.15)_inset,0_10px_40px_-10px_rgba(31,209,165,.7)] transition-all duration-300 hover:bg-[#4FE8C2] hover:shadow-[0_0_0_1px_rgba(255,255,255,.25)_inset,0_14px_50px_-10px_rgba(31,209,165,.9)] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]" />
                  {loading ? (
                    <>
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" style={{ animation: "lg-spin .8s linear infinite" }}>
                        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
                        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send reset link
                      <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>

            <p className="lg-rise mt-8 text-center text-sm text-[#8FA39D]" style={{ animationDelay: "360ms" }}>
              Remember your password?{" "}
              <Link to="/login" className="font-medium text-[#1FD1A5] transition-colors hover:text-[#4FE8C2]">
                Sign in
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ForgotPassword;