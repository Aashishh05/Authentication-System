import { useState, useRef, type FormEvent, type MouseEvent, type ChangeEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import { useAuth } from "../context/AuthContext";
import { ShaderGround, ParticleField, GlassCard, GlassCardHeader, GlassCardContent, GlassCardFooter, useReducedMotion } from "../components/webgl";

type Field = "name" | "email" | "password";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputBase =
  "peer w-full rounded-xl border bg-white/[0.03] px-4 pt-6 pb-2 text-[15px] text-white placeholder-transparent outline-none transition-all duration-200 focus:bg-white/[0.05] focus:ring-4 disabled:opacity-60";
const inputOk = "border-[#A78BFA]/60 focus:border-[#A78BFA]/10";
const inputBad = "border-[#EF4444]/60 focus:border-[#EF4444] focus:ring-[#EF4444]/10";
const labelBase =
  "pointer-events-none absolute left-4 top-2 text-[11px] font-medium tracking-wide text-[#A78BFA]/70 transition-all duration-200 peer-placeholder-shown:top-[17px] peer-placeholder-shown:text-[15px] peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-[#A78BFA]";

const Shimmer = () => (
  <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]" />
);

const Arrow = () => (
  <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Register() {
  const reduced = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    rootRef.current?.style.setProperty("--x", `${e.clientX}px`);
    rootRef.current?.style.setProperty("--y", `${e.clientY}px`);
  };

  const handleBlur = (field: Field) => setTouched((prev) => ({ ...prev, [field]: true }));

  const validate = (field: Field) => {
    if (field === "name") {
      if (!name.trim()) return "Name is required";
      if (name.trim().length < 2) return "Name must be at least 2 characters";
    }
    if (field === "email") {
      if (!email) return "Email is required";
      if (!EMAIL_REGEX.test(email)) return "Enter a valid email address";
    }
    if (field === "password") {
      if (!password) return "Password is required";
      if (password.length < 8) return "Password must be at least 8 characters";
    }
    return undefined;
  };

  const getFieldError = (field: Field) => (touched[field] ? validate(field) : undefined);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setTouched({ name: true, email: true, password: true });
    if (validate("name") || validate("email") || validate("password")) return;

    setLoading(true);
    try {
      const msg = await register({ name, email, password });
      setMessage(msg);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(isAxiosError(err) ? err.response?.data?.message ?? "Registration failed" : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`;
  };

  const nameError = getFieldError("name");
  const emailError = getFieldError("email");
  const passwordError = getFieldError("password");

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
            background: "radial-gradient(600px circle at var(--x) var(--y), rgba(99,102,255,.08), transparent 45%)",
          }}
        />
      )}

      {/* Film grain overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay" style={{
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitchTiles'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
      }} />

      <style>{`
        @keyframes lg-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes lg-spin { to { transform: rotate(360deg); } }
        @keyframes lg-shimmer { 0% { transform: translateX(-200%); } 100% { transform: translateX(200%); } }
        .lg-rise { opacity: 0; animation: lg-rise .8s cubic-bezier(.2,.7,.2,1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .lg-rise { animation: none; opacity: 1; }
        }
      `}</style>

      <main className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* LEFT PANEL: Hero Card - "Your brand. Your style." */}
          <div className="lg:w-1/3 order-1">
            <GlassCard variant="elevated" blur="lg" className="lg-rise">
              <GlassCardHeader className="px-6 py-5 border-b border-white/5">
                <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.02em] text-white">
                  Your brand. Your style.
                </h1>
                <p className="mt-2 text-[15px] text-[#A78BFA]/70">Enter your details to get started.</p>
              </GlassCardHeader>
              <GlassCardContent className="px-6 py-5">
                <p className="text-[15px] text-[#A78BFA]/70 mb-6 leading-relaxed">
                  Seamless authentication designed for modern brands. Secure, elegant, and frictionless.
                </p>
              </GlassCardContent>
            </GlassCard>
          </div>

          {/* CENTER PANEL: Registration Form */}
          <div className="lg:w-1/3 order-2 lg:order-2">
            <GlassCard variant="elevated" blur="lg" className="lg-rise">
              <GlassCardHeader className="px-6 py-5 border-b border-white/5">
                <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.03em] text-white">
                  Create account
                </h1>
                <p className="mt-1.5 text-[15px] text-[#A78BFA]">Enter your details to get started.</p>
              </GlassCardHeader>

              <GlassCardContent className="px-6 py-5">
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
                    className="lg-rise flex items-start gap-3 rounded-xl border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-4 py-3 text-sm text-[#A78BFA]"
                  >
                    <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {message}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="lg-rise" style={{ animationDelay: "100ms" }}>
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      placeholder=" "
                      value={name}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                      onBlur={() => handleBlur("name")}
                      disabled={loading}
                      aria-invalid={!!nameError}
                      aria-describedby={nameError ? "name-error" : undefined}
                      className={`${inputBase} ${nameError ? inputBad : inputOk}`}
                    />
                    <label htmlFor="name" className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium tracking-wide text-[#A78BFA]/70 transition-all duration-200 peer-placeholder-shown:top-[17px] peer-placeholder-shown:text-[15px] peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-[#A78BFA]">
                      Full name
                    </label>
                  </div>
                  {nameError && (
                    <p id="name-error" className="mt-1.5 pl-1 text-[13px] text-[#F87171]">
                      {nameError}
                    </p>
                  )}
                </div>

                <div className="lg-rise" style={{ animationDelay: "180ms" }}>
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

                <div className="lg-rise" style={{ animationDelay: "260ms" }}>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      autoComplete="new-password"
                      placeholder=" "
                      value={password}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                      onBlur={() => handleBlur("password")}
                      disabled={loading}
                      aria-invalid={!!passwordError}
                      aria-describedby={passwordError ? "password-error" : undefined}
                      className={`${inputBase} pr-12 ${passwordError ? inputBad : inputOk}`}
                    />
                    <label htmlFor="password" className={labelBase}>
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loading}
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 flex items-center justify-center text-[#A78BFA]/70 hover:text-[#A78BFA] transition-colors disabled:opacity-60"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a10.44 10.44 0 0 1 1.94-6.94" />
                          <path d="M3.27 3.27l17.46 17.46" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                  {passwordError && (
                    <p id="password-error" className="mt-1.5 pl-1 text-[13px] text-[#F87171]">
                      {passwordError}
                    </p>
                  )}
                </div>

                <div className="lg-rise pt-2" style={{ animationDelay: "340ms" }}>
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#A78BFA] to-[#8B5CF6] text-[15px] font-semibold text-white shadow-[0_0_0_1px_rgba(255,255,255,.15)_inset,0_10px_40px_-10px_rgba(139,92,246,.5)] transition-all duration-300 hover:from-[#8B5CF6] hover:to-[#A78BFA] hover:shadow-[0_0_0_1px_rgba(255,255,255,.25)_inset,0_14px_50px_-10px_rgba(139,92,246,.7)] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D061A]"
                  >
                    <Shimmer />
                    {loading ? (
                      <>
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" style={{ animation: "lg-spin .8s linear infinite" }} aria-hidden="true">
                          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
                          <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                        Creating account...
                      </>
                    ) : (
                      <>
                        Create account
                        <Arrow />
                      </>
                    )}
                  </button>
                </div>

                <div className="lg-rise pt-1" style={{ animationDelay: "420ms" }}>
                  <button
                    type="button"
                    onClick={handleGoogle}
                    disabled={loading}
                    className="lg-rise flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] text-[15px] font-medium text-white transition-all duration-200 hover:border-white/20 hover:bg-white/[0.07] active:scale-[0.985] disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D061A]"
                    style={{ animationDelay: "500ms" }}
                  >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#A78BFA" d="M23.5 12.27c0-.82-.07-1.6-.21-2.36H12v4.47h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.27-2.09 3.57-5.17 3.57-8.73z" />
                      <path fill="#8B5CF6" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.87-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z" />
                      <path fill="#EC4899" d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4-3.1z" />
                      <path fill="#FBBF24" d="M12 4.75c1.76 0 3.35.61 4.6 1.8l3.43-3.43C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.27 6.62l4 3.1C6.22 6.86 8.87 4.75 12 4.75z" />
                    </svg>
                    Continue with Google
                  </button>
                </div>

                <div className="lg-rise mt-6 text-center text-sm text-[#A78BFA]" style={{ animationDelay: "580ms" }}>
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-medium text-[#A78BFA] transition-colors hover:text-[#8B5CF6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D061A] rounded"
                  >
                    Sign in
                  </Link>
                </div>
              </form>
              </GlassCardContent>

              <GlassCardFooter className="px-6 py-4">
                <div className="lg-rise flex items-center justify-center gap-4 text-xs text-[#A78BFA]" style={{ animationDelay: "340ms" }}>
                <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-white/10" />
                <span className="uppercase tracking-[0.18em] shrink-0">or</span>
                <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-white/10" />
              </div>

              <button
                type="button"
                onClick={handleGoogle}
                disabled={loading}
                className="lg-rise mt-3 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] text-[15px] font-medium text-white transition-all duration-200 hover:border-white/20 hover:bg-white/[0.07] active:scale-[0.985] disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D061A]"
                style={{ animationDelay: "420ms" }}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#A78BFA" d="M23.5 12.27c0-.82-.07-1.6-.21-2.36H12v4.47h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.27-2.09 3.57-5.17 3.57-8.73z" />
                  <path fill="#8B5CF6" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.87-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z" />
                  <path fill="#EC4899" d="M5.27 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.28v-3.1H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4-3.1z" />
                  <path fill="#FBBF24" d="M12 4.75c1.76 0 3.35.61 4.6 1.8l3.43-3.43C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.27 6.62l4 3.1C6.22 6.86 8.87 4.75 12 4.75z" />
                </svg>
                Continue with Google
              </button>

              <div className="lg-rise mt-6 text-center text-sm text-[#A78BFA]" style={{ animationDelay: "500ms" }}>
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-medium text-[#A78BFA] transition-colors hover:text-[#8B5CF6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D061A] rounded"
                >
                  Sign in
                </Link>
              </div>
            </GlassCardFooter>
          </GlassCard>
        </div>

          {/* RIGHT PANEL: Security & Quick Access Cards */}
          <div className="lg:w-1/3 order-3 lg:order-4">
            <GlassCard variant="elevated" blur="lg" className="lg-rise mt-4">
              <GlassCardHeader className="px-6 py-5 border-b border-white/5">
                <h2 className="text-[20px] font-medium leading-tight text-white">Security & Privacy</h2>
              </GlassCardHeader>
              <GlassCardContent className="px-6 py-5">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gradient-to-br from-[#A78BFA] to-[#EC4899] flex items-center justify-center">
                      <svg className="h-3 w-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2L2 7l10 5 10-5-10-5z" />
                        <path d="M2 7l10 5 10-5" />
                        <path d="M2 12l10 5 10-5" />
                        <path d="M2 17l10 5 10-5" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[14px] font-medium text-white">End-to-end encrypted</p>
                      <p className="text-[12px] text-[#A78BFA]/70">Your data is protected with enterprise-grade encryption.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#A78BFA] flex items-center justify-center">
                      <svg className="h-3 w-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 8v4M12 16h.01" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[14px] font-medium text-white">Secure JWT tokens</p>
                      <p className="text-[12px] text-[#A78BFA]/70">15-minute access tokens, 7-day refresh rotation.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gradient-to-br from-[#EC4899] to-[#F472B6] flex items-center justify-center">
                      <svg className="h-3 w-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 12 18 12 15 15 9 9 6 12 2 12" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[14px] font-medium text-white">MFA & TOTP</p>
                      <p className="text-[12px] text-[#A78BFA]/70">Two-factor authentication with speakeasy integration.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gradient-to-br from-[#A78BFA] to-[#8B5CF6] flex items-center justify-center">
                      <svg className="h-3 w-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11h" />
                        <path d="M11 11h" />
                        <path d="M15 11h" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[14px] font-medium text-white">Session management</p>
                      <p className="text-[12px] text-[#A78BFA]/70">Revoke sessions by device ID, full control.</p>
                    </div>
                  </div>
                </div>
              </GlassCardContent>
            </GlassCard>

            <GlassCard variant="elevated" blur="lg" className="lg-rise mt-4">
              <GlassCardHeader className="px-6 py-5 border-b border-white/5">
                <h2 className="text-[20px] font-medium leading-tight text-white">Quick Access</h2>
              </GlassCardHeader>
              <GlassCardContent className="px-6 py-5">
                <div className="space-y-3">
                  <div>
                    <p className="text-[14px] text-[#A78BFA]/70 cursor-pointer hover:text-[#A78BFA] transition-colors">Forgot password</p>
                  </div>
                  <div>
                    <p className="text-[14px] text-[#A78BFA]/70 cursor-pointer hover:text-[#A78BFA] transition-colors">Contact support</p>
                  </div>
                  <div>
                    <p className="text-[14px] text-[#A78BFA]/70 cursor-pointer hover:text-[#A78BFA] transition-colors">API documentation</p>
                  </div>
                </div>
              </GlassCardContent>
            </GlassCard>
          </div>
        </div>
      </main>
    </div>
  );
}