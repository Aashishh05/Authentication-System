import { useState, useEffect, useRef, useCallback, type ChangeEvent, type KeyboardEvent } from "react";
import { useAuth } from "../context/AuthContext";
import { setupMFA, getMFAStatus, verifyMFA, disableMFA, regenerateBackupCodes } from "../api/auth.api";
import { GlassCard, GlassCardHeader, GlassCardContent, ShaderGround, ParticleField, useReducedMotion } from "../components/webgl";
import { QRCodeSVG } from "qrcode.react";

type Step = "status" | "setup" | "verify" | "success" | "disable";
type Field = "totp" | "password" | "disableCode";

const TOTP_LENGTH = 6;

export default function MFASetup() {
  const reduced = useReducedMotion();
  const { user } = useAuth();

  const [status, setStatus] = useState<{ mfaEnabled: boolean; backupCodesRemaining?: number } | null>(null);
  const [setupData, setSetupData] = useState<{ otpauthUrl: string; secret: string; backupCodes: string[] } | null>(null);
  const [step, setStep] = useState<Step>("status");
  const [totp, setTotp] = useState("");
  const [password, setPassword] = useState("");
  const [disableCode, setDisableCode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showBackupCodes, setShowBackupCodes] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [keyboardNavigation, setKeyboardNavigation] = useState(false);

  const totpRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const disableCodeRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // Load MFA status - hoisted for reuse in multiple handlers
  const loadStatus = useCallback(async () => {
    try {
      const data = await getMFAStatus();
      setStatus(data);
      if (data.mfaEnabled) setStep("status");
    } catch {
      setError("Failed to load MFA status");
    } finally {
      setLoading(false);
    }
  }, []);

    useEffect(() => {
    const handleKeyDown = (e: Event) => {
      if ((e as any).key === "Tab") setKeyboardNavigation(true);
    };
    const handleMouseDown = () => setKeyboardNavigation(false);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handleMouseDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handleMouseDown);
    };
  }, []);

  // Mouse position for radial glow
  const [mousePos, setMousePos] = useState({ x: "50%", y: "50%" });
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    setMousePos({ x: `${e.clientX}px`, y: `${e.clientY}px` });
  }, []);

  // Load MFA status on mount
  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  const handleBlur = (field: Field) => setTouched((prev) => ({ ...prev, [field]: true }));

  const validateTotp = (value: string) => {
    if (!value) return "Enter the 6-digit code from your authenticator app";
    if (value.length !== TOTP_LENGTH) return "Code must be 6 digits";
    if (!/^\d{6}$/.test(value)) return "Code must be numeric";
    return undefined;
  };

  const validatePassword = (value: string) => {
    if (!value) return "Password is required";
    return undefined;
  };

  const validateDisableCode = (value: string) => {
    if (value && value.length !== TOTP_LENGTH) return "Code must be 6 digits";
    if (value && !/^\d{6}$/.test(value)) return "Code must be numeric";
    return undefined;
  };

  const getFieldError = (field: Field, value: string) => (touched[field] ? validate(field, value) : undefined);

  const validate = (field: Field, value: string) => {
    switch (field) {
      case "totp":
        return validateTotp(value);
      case "password":
        return validatePassword(value);
      case "disableCode":
        return validateDisableCode(value);
    }
  };

  const handleSetup = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await setupMFA();
      setSetupData(data);
      setStep("verify");
      // Auto-focus TOTP input on next render
      setTimeout(() => totpRef.current?.focus(), 100);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to setup MFA");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    const err = validateTotp(totp);
    if (err) {
      setError(err);
      setTouched((prev) => ({ ...prev, totp: true }));
      return;
    }
    setError("");
    setLoading(true);
    try {
      await verifyMFA(totp);
      setSuccess("MFA enabled successfully!");
      setTotp("");
      setSetupData(null);
      setStep("success");
      loadStatus();
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid code");
    } finally {
      setLoading(false);
    }
  };

  const handleDisable = async () => {
    const pwdErr = validatePassword(password);
    const codeErr = validateDisableCode(disableCode);
    if (pwdErr || codeErr) {
      setError(pwdErr || codeErr || "");
      setTouched((prev) => ({ ...prev, password: true, disableCode: true }));
      return;
    }
    setError("");
    setLoading(true);
    try {
      await disableMFA(password, disableCode || undefined);
      setSuccess("MFA disabled successfully");
      setPassword("");
      setDisableCode("");
      setStep("status");
      loadStatus();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to disable MFA");
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = async () => {
    const pwdErr = validatePassword(password);
    const codeErr = validateDisableCode(disableCode);
    if (pwdErr || codeErr) {
      setError(pwdErr || codeErr || "");
      setTouched((prev) => ({ ...prev, password: true, disableCode: true }));
      return;
    }
    setError("");
    setLoading(true);
    try {
      const { backupCodes } = await regenerateBackupCodes(password, disableCode || undefined);
      setSetupData((prev) => (prev ? { ...prev, backupCodes } : null));
      setSuccess("New backup codes generated");
      setPassword("");
      setDisableCode("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to regenerate codes");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, label: string = "Copied!") => {
    navigator.clipboard.writeText(text);
    setSuccess(label);
    setTimeout(() => setSuccess(""), 2000);
  };

  const downloadBackupCodes = () => {
    if (!setupData) return;
    const content = `MFA Backup Codes for ${user?.email}\nGenerated: ${new Date().toISOString()}\n\n${setupData.backupCodes.join("\n")}\n\nEach code can be used once. Store these securely.`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mfa-backup-codes-${user?.email}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setSuccess("Backup codes downloaded");
    setTimeout(() => setSuccess(""), 2000);
  };

  // Auto-submit TOTP when 6 digits entered
  const handleTotpChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, TOTP_LENGTH);
    setTotp(value);
    if (value.length === TOTP_LENGTH && !touched.totp) {
      handleVerify();
    }
  };

  // Keyboard navigation for TOTP input (arrow keys, backspace)
  const handleTotpKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !totp && touched.totp) {
      // Allow backspace to clear
    }
  };

  if (!status) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-[#0D061A] text-white font-sans antialiased">
        <ShaderGround intensity={0.4} speed={1.0} colorA="#0D061A" colorB="#1A0D2E" reduced={reduced} />
        <ParticleField count={400} speed={0.8} size={1.2} reduced={reduced} />
        {!reduced && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(600px circle at ${mousePos.x} ${mousePos.y}, rgba(139,92,246,.08), transparent 45%)`,
            }}
          />
        )}
        <div className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay" style={{
          backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
        }} />
        <main className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
          <div className="lg-rise animate-fade-in flex items-center justify-center gap-3 text-[#A78BFA]">
            <span className="spinner text-[#6366F1]" style={{ width: "24px", height: "24px" }} />
            <span>Loading MFA status...</span>
          </div>
        </main>
      </div>
    );
  }

  const totpError = getFieldError("totp", totp);
  const passwordError = getFieldError("password", password);
  const disableCodeError = getFieldError("disableCode", disableCode);

  return (
    <div
      ref={rootRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden bg-[#0D061A] text-white font-sans antialiased"
      style={{ "--x": mousePos.x, "--y": mousePos.y } as React.CSSProperties}
      data-keyboard-nav={keyboardNavigation ? "true" : "false"}
    >
      {/* WebGL Background - Shader Ground */}
      <ShaderGround intensity={0.4} speed={1.0} colorA="#0D061A" colorB="#1A0D2E" reduced={reduced} />

      {/* WebGL Particle Field Overlay */}
      <ParticleField count={400} speed={0.8} size={1.2} reduced={reduced} />

      {/* Mouse-following radial glow (CSS fallback for reduced motion) */}
      {!reduced && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(600px circle at var(--x) var(--y), rgba(139,92,246,.08), transparent 45%)",
          }}
        />
      )}

      {/* Film grain overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay" style={{
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
      }} />

      {/* Shared animations */}
      <style>{`
        @keyframes lg-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes lg-pop { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1); } }
        @keyframes lg-spin { to { transform: rotate(360deg); } }
        @keyframes counter-tick { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-1.2em); opacity: 0; } }
        .lg-rise { opacity: 0; animation: lg-rise .9s cubic-bezier(.2,.7,.2,1) forwards; }
        .lg-pop { opacity: 0; animation: lg-pop .5s cubic-bezier(.2,.7,.2,1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .lg-rise, .lg-pop { animation: none; opacity: 1; }
          *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
        }
        /* Focus-visible polyfill for keyboard navigation */
        [data-keyboard-nav="true"] *:focus { outline: 2px solid #6366F1; outline-offset: 2px; }
        [data-keyboard-nav="true"] *:focus:not(:focus-visible) { outline: none; }
      `}</style>

      <main className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-xl">
          {/* Header */}
          <div className="lg-rise mb-10 text-center">
            <h1 className="text-[30px] font-semibold leading-tight tracking-[-0.03em] text-white">Two-Factor Authentication</h1>
            <p className="mt-2 text-[15px] text-[#A78BFA]">Add an extra layer of security to your account</p>
          </div>

          {/* Alert messages */}
          {(error || success) && (
            <div
              role="alert"
              className={`lg-rise mb-6 p-4 rounded-xl border ${
                error
                  ? "border-[#EF4444]/30 bg-[#EF4444]/10 text-[#FCA5A5]"
                  : "border-[#6366F1]/30 bg-[#6366F1]/10 text-[#E0E7FF]"
              }`}
            >
              {error || success}
            </div>
          )}

          {/* Step: MFA Disabled - Initial Status */}
          {!status.mfaEnabled && step === "status" && (
            <GlassCard variant="elevated" blur="lg" className="lg-rise">
              <GlassCardHeader className="px-6 py-5 border-b border-white/5">
                <div className="w-16 h-16 mx-auto mb-4 bg-[#6366F1]/10 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#6366F1]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h2 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-white text-center">Enable 2FA</h2>
                <p className="mt-2 text-[15px] text-[#A78BFA] text-center max-w-md mx-auto">
                  Protect your account with two-factor authentication. You&apos;ll need your authenticator app (Google Authenticator, Authy, 1Password, etc.) to generate codes when signing in.
                </p>
              </GlassCardHeader>
              <GlassCardContent className="px-6 py-5">
                <button
                  onClick={handleSetup}
                  disabled={loading}
                  className="w-full btn btn-primary btn-lg lg-rise stagger-1"
                  style={{ "--transition-normal": "180ms cubic-bezier(0.23, 1, 0.32, 1)" } as React.CSSProperties}
                >
                  {loading ? (
                    <>
                      <span className="spinner" style={{ width: "1em", height: "1em" }} />
                      Setting up...
                    </>
                  ) : (
                    "Set Up 2FA"
                  )}
                </button>
              </GlassCardContent>
            </GlassCard>
          )}

          {/* Step: Setup - Show QR Code, Secret, Backup Codes */}
          {step === "setup" && setupData && (
            <GlassCard variant="elevated" blur="lg" className="lg-rise">
              <GlassCardHeader className="px-6 py-5 border-b border-white/5">
                <h2 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-white text-center">Scan QR Code</h2>
                <p className="mt-2 text-[15px] text-[#A78BFA] text-center">
                  Open your authenticator app and scan this QR code, or enter the secret manually
                </p>
              </GlassCardHeader>
              <GlassCardContent className="px-6 py-5 space-y-6">
                {/* QR Code */}
                <div className="flex flex-col items-center gap-4 lg-rise stagger-1">
                  <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                    <QRCodeSVG
                      value={setupData.otpauthUrl}
                      size={200}
                      level="M"
                      marginSize={2}
                      bgColor="#0D061A"
                      fgColor="#8B5CF6"
                    />
                  </div>
                </div>

                {/* Secret Key */}
                <div className="lg-rise stagger-2">
                  <label className="block text-sm font-medium text-[#A78BFA] mb-2">Secret Key (manual entry)</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={setupData.secret}
                      readOnly
                      className="flex-1 form-input form-input-placeholder text-sm font-mono bg-white/5 border-white/10 text-white placeholder-[#A78BFA] focus:border-[#6366F1]/60 focus:ring-[#6366F1]/10"
                      aria-label="TOTP secret key"
                    />
                    <button
                      type="button"
                      onClick={() => copyToClipboard(setupData.secret, "Secret copied!")}
                      className="btn btn-secondary whitespace-nowrap"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                {/* Backup Codes */}
                <div className="border-t border-white/5 pt-6 lg-rise stagger-3">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-white">Backup Codes</h3>
                    <span className="badge badge-primary" style={{ background: "rgba(139, 92, 246, 0.15)", color: "#E0E7FF", border: "1px solid rgba(139, 92, 246, 0.3)" }}>
                      {setupData.backupCodes.length} codes
                    </span>
                  </div>
                  <p className="text-[15px] text-[#A78BFA] mb-4">
                    Save these codes in a safe place. Each code can be used once if you lose access to your authenticator app.
                  </p>
                  <div className="grid grid-cols-2 gap-2 max-w-md" role="list" aria-label="Backup codes">
                    {setupData.backupCodes.map((backupCode, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 group"
                        role="listitem"
                      >
                        <code className="font-mono text-sm text-white select-all">{backupCode}</code>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(backupCode, `Code ${index + 1} copied!`)}
                          className="text-sm text-[#6366F1] hover:text-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity font-medium"
                          aria-label={`Copy backup code ${index + 1}`}
                        >
                          Copy
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verify Button */}
                <div className="lg-rise stagger-4 pt-2">
                  <button
                    onClick={handleVerify}
                    disabled={loading || !totp || totp.length !== TOTP_LENGTH}
                    className="w-full btn btn-primary btn-lg"
                  >
                    {loading ? (
                      <>
                        <span className="spinner" style={{ width: "1em", height: "1em" }} />
                        Verifying...
                      </>
                    ) : (
                      "Verify & Enable 2FA"
                    )}
                  </button>
                </div>
              </GlassCardContent>
            </GlassCard>
          )}

          {/* Step: Verify TOTP */}
          {step === "verify" && setupData && (
            <GlassCard variant="elevated" blur="lg" className="lg-rise">
              <GlassCardHeader className="px-6 py-5 border-b border-white/5">
                <h2 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-white text-center">Enter Verification Code</h2>
                <p className="mt-2 text-[15px] text-[#A78BFA] text-center">
                  Enter the 6-digit code from your authenticator app
                </p>
              </GlassCardHeader>
              <GlassCardContent className="px-6 py-5 space-y-4">
                {/* TOTP Input with floating label */}
                <div className="relative lg-rise stagger-1">
                  <input
                    ref={totpRef}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={totp}
                    onChange={handleTotpChange}
                    onBlur={() => handleBlur("totp")}
                    onKeyDown={handleTotpKeyDown}
                    maxLength={TOTP_LENGTH}
                    autoComplete="one-time-code"
                    className={`peer w-full rounded-xl border bg-white/5 px-4 pt-6 pb-2 text-[15px] font-mono tracking-widest text-center text-white placeholder-transparent outline-none transition-all duration-200 focus:bg-white/8 focus:ring-4 disabled:opacity-60 ${
                      totpError
                        ? "border-[#EF4444]/60 focus:border-[#EF4444] focus:ring-[#EF4444]/10"
                        : totp
                        ? "border-[#6366F1]/60 focus:border-[#6366F1]/60 focus:ring-[#6366F1]/10"
                        : "border-white/10 focus:border-[#1FD1A5]/60 focus:ring-[#1FD1A5]/10"
                    }`}
                    placeholder=" "
                    aria-label="6-digit authentication code"
                    aria-invalid={totpError ? "true" : "false"}
                    aria-describedby={totpError ? "totp-error" : undefined}
                    disabled={loading}
                  />
                  <label className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium tracking-wide text-[#A78BFA] transition-all duration-200 peer-placeholder-shown:top-[17px] peer-placeholder-shown:text-[15px] peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-[#6366F1] peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-[11px] peer-[&:not(:placeholder-shown)]:font-medium peer-[&:not(:placeholder-shown)]:text-[#6366F1]">
                    Verification Code
                  </label>
                  {totpError && (
                    <p id="totp-error" className="mt-1.5 text-xs text-[#FCA5A5] flex items-center gap-1" role="alert">
                      <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                      {totpError}
                    </p>
                  )}
                </div>

                {/* Secret reminder */}
                <div className="lg-rise stagger-2 p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-sm text-[#A78BFA]">
                    Need the secret key? <span className="text-[#6366F1] font-medium cursor-pointer hover:text-[#8B5CF6] transition-colors" onClick={() => copyToClipboard(setupData.secret, "Secret copied!")}>Copy it here</span>
                  </p>
                </div>

                {/* Verify Button */}
                <div className="lg-rise stagger-3 pt-2">
                  <button
                    onClick={handleVerify}
                    disabled={loading || !totp || totp.length !== TOTP_LENGTH}
                    className="w-full btn btn-primary btn-lg"
                  >
                    {loading ? (
                      <>
                        <span className="spinner" style={{ width: "1em", height: "1em" }} />
                        Verifying...
                      </>
                    ) : (
                      "Verify & Enable 2FA"
                    )}
                  </button>
                </div>
              </GlassCardContent>
            </GlassCard>
          )}

          {/* Step: Success */}
          {step === "success" && (
            <GlassCard variant="elevated" blur="lg" className="lg-rise">
              <GlassCardHeader className="px-6 py-5 border-b border-white/5">
                <div className="w-16 h-16 mx-auto mb-4 bg-[#6366F1]/10 rounded-2xl flex items-center justify-center lg-pop">
                  <svg className="w-8 h-8 text-[#6366F1]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-white text-center">2FA Enabled</h2>
                <p className="mt-2 text-[15px] text-[#A78BFA] text-center">
                  Your account is now protected with two-factor authentication
                </p>
              </GlassCardHeader>
              <GlassCardContent className="px-6 py-5 space-y-4">
                <div className="lg-rise stagger-1 p-4 rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/30">
                  <p className="text-sm text-[#E0E7FF] text-center">MFA has been successfully enabled. Your backup codes are shown below.</p>
                </div>

                {/* Backup codes download */}
                {setupData && (
                  <div className="lg-rise stagger-2 space-y-4">
                    <h3 className="text-lg font-medium text-white">Backup Codes</h3>
                    <p className="text-[15px] text-[#A78BFA]">
                      Save these codes in a safe place. Each code can be used once if you lose access to your authenticator app.
                    </p>
                    <div className="grid grid-cols-2 gap-2" role="list" aria-label="Backup codes">
                      {setupData.backupCodes.map((backupCode, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 group lg-pop"
                          style={{ animationDelay: `${index * 30}ms` }}
                          role="listitem"
                        >
                          <code className="font-mono text-sm text-white select-all">{backupCode}</code>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(backupCode, `Code ${index + 1} copied!`)}
                            className="text-sm text-[#6366F1] hover:text-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity font-medium"
                            aria-label={`Copy backup code ${index + 1}`}
                          >
                            Copy
                          </button>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={downloadBackupCodes}
                      className="w-full btn btn-secondary lg-pop"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download Backup Codes
                    </button>
                  </div>
                )}

                <div className="lg-rise stagger-3 pt-2">
                  <button
                    onClick={() => setStep("status")}
                    className="w-full btn btn-primary btn-lg"
                  >
                    Continue to Security Settings
                  </button>
                </div>
              </GlassCardContent>
            </GlassCard>
          )}

          {/* Step: MFA Enabled - Status View */}
          {status.mfaEnabled && step === "status" && (
            <GlassCard variant="elevated" blur="lg" className="lg-rise">
              <GlassCardHeader className="px-6 py-5 border-b border-white/5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#6366F1]/10 rounded-2xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#6366F1]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-white">2FA Enabled</h2>
                    <p className="text-[15px] text-[#A78BFA]">
                      {status.backupCodesRemaining} backup code{status.backupCodesRemaining !== 1 ? "s" : ""} remaining
                    </p>
                  </div>
                </div>
              </GlassCardHeader>
              <GlassCardContent className="px-6 py-5 space-y-3">
                <button
                  onClick={() => setShowBackupCodes(true)}
                  className="w-full btn btn-secondary justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  View Backup Codes
                </button>

                <button
                  onClick={handleRegenerate}
                  disabled={loading}
                  className="w-full btn btn-secondary justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Regenerate Backup Codes
                </button>

                <button
                  onClick={() => setStep("disable")}
                  className="w-full btn btn-danger justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Disable 2FA
                </button>
              </GlassCardContent>
            </GlassCard>
          )}

          {/* Step: Disable MFA */}
          {step === "disable" && (
            <GlassCard variant="elevated" blur="lg" className="lg-rise">
              <GlassCardHeader className="px-6 py-5 border-b border-white/5">
                <h2 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-white text-center">Disable 2FA</h2>
                <p className="mt-2 text-[15px] text-[#A78BFA] text-center">
                  Enter your password and optionally a 2FA code to disable two-factor authentication
                </p>
              </GlassCardHeader>
              <GlassCardContent className="px-6 py-5 space-y-4">
                {/* Password */}
                <div className="relative lg-rise stagger-1">
                  <input
                    ref={passwordRef}
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => handleBlur("password")}
                    className={`peer w-full rounded-xl border bg-white/5 px-4 pt-6 pb-2 text-[15px] text-white placeholder-transparent outline-none transition-all duration-200 focus:bg-white/8 focus:ring-4 disabled:opacity-60 ${
                      passwordError
                        ? "border-[#EF4444]/60 focus:border-[#EF4444] focus:ring-[#EF4444]/10"
                        : "border-white/10 focus:border-[#6366F1]/60 focus:ring-[#6366F1]/10"
                    }`}
                    placeholder=" "
                    aria-label="Password"
                    aria-invalid={passwordError ? "true" : "false"}
                    aria-describedby={passwordError ? "password-error" : undefined}
                    disabled={loading}
                  />
                  <label className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium tracking-wide text-[#A78BFA] transition-all duration-200 peer-placeholder-shown:top-[17px] peer-placeholder-shown:text-[15px] peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-[#6366F1] peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-[11px] peer-[&:not(:placeholder-shown)]:font-medium peer-[&:not(:placeholder-shown)]:text-[#6366F1]">
                    Password
                  </label>
                  {passwordError && (
                    <p id="password-error" className="mt-1.5 text-xs text-[#FCA5A5] flex items-center gap-1" role="alert">
                      <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                      {passwordError}
                    </p>
                  )}
                </div>

                {/* Optional 2FA Code */}
                <div className="relative lg-rise stagger-2">
                  <input
                    ref={disableCodeRef}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={disableCode}
                    onChange={(e) => setDisableCode(e.target.value.replace(/\D/g, "").slice(0, TOTP_LENGTH))}
                    onBlur={() => handleBlur("disableCode")}
                    maxLength={TOTP_LENGTH}
                    className={`peer w-full rounded-xl border bg-white/5 px-4 pt-6 pb-2 text-[15px] font-mono tracking-widest text-center text-white placeholder-transparent outline-none transition-all duration-200 focus:bg-white/8 focus:ring-4 disabled:opacity-60 ${
                      disableCodeError
                        ? "border-[#EF4444]/60 focus:border-[#EF4444] focus:ring-[#EF4444]/10"
                        : disableCode
                        ? "border-[#6366F1]/60 focus:border-[#6366F1]/60 focus:ring-[#6366F1]/10"
                        : "border-white/10 focus:border-[#6366F1]/60 focus:ring-[#6366F1]/10"
                    }`}
                    placeholder=" "
                    aria-label="2FA code (optional)"
                    aria-invalid={disableCodeError ? "true" : "false"}
                    aria-describedby={disableCodeError ? "disable-code-error" : undefined}
                    disabled={loading}
                  />
                  <label className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium tracking-wide text-[#A78BFA] transition-all duration-200 peer-placeholder-shown:top-[17px] peer-placeholder-shown:text-[15px] peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-[#6366F1] peer-[&:not(:placeholder-shown)]:top-2 peer-[&:not(:placeholder-shown)]:text-[11px] peer-[&:not(:placeholder-shown)]:font-medium peer-[&:not(:placeholder-shown)]:text-[#6366F1]">
                    2FA Code (optional)
                  </label>
                  {disableCodeError && (
                    <p id="disable-code-error" className="mt-1.5 text-xs text-[#FCA5A5] flex items-center gap-1" role="alert">
                      <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                      {disableCodeError}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="lg-rise stagger-3 flex gap-3 pt-2">
                  <button
                    onClick={() => setStep("status")}
                    disabled={loading}
                    className="flex-1 btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDisable}
                    disabled={loading || !password}
                    className="flex-1 btn btn-danger"
                  >
                    {loading ? "Disabling..." : "Disable 2FA"}
                  </button>
                </div>
              </GlassCardContent>
            </GlassCard>
          )}

          {/* Backup Codes Modal */}
          {showBackupCodes && setupData && (
            <div
              className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 lg-pop"
              onClick={() => setShowBackupCodes(false)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="backup-codes-title"
            >
              <GlassCard variant="elevated" blur="xl" className="w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-4">
                  <h2 id="backup-codes-title" className="text-xl font-semibold text-white">Backup Codes</h2>
                  <button
                    onClick={() => setShowBackupCodes(false)}
                    className="text-[#A78BFA] hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5"
                    aria-label="Close backup codes"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-[#A78BFA] mb-4 text-sm">Each code can be used once. Store these securely.</p>
                <div className="grid grid-cols-2 gap-2 mb-4 max-h-60 overflow-y-auto" role="list" aria-label="Backup codes">
                  {setupData.backupCodes.map((backupCode, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 group lg-pop"
                      style={{ animationDelay: `${index * 20}ms` }}
                      role="listitem"
                    >
                      <code className="font-mono text-sm text-white select-all">{backupCode}</code>
                      <button
                        onClick={() => copyToClipboard(backupCode, `Code ${index + 1} copied!`)}
                        className="text-sm text-[#6366F1] hover:text-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-opacity font-medium"
                        aria-label={`Copy backup code ${index + 1}`}
                      >
                        Copy
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={downloadBackupCodes}
                    className="flex-1 btn btn-secondary"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download
                  </button>
                  <button
                    onClick={() => setShowBackupCodes(false)}
                    className="flex-1 btn btn-primary"
                  >
                    Done
                  </button>
                </div>
              </GlassCard>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}