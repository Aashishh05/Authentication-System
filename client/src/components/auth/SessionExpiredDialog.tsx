import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const SessionExpiredDialog = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const primaryRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    primaryRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>('button, [href], input, [tabindex]:not([tabindex="-1"])');
        const list = Array.from(focusables).filter((el) => !el.hasAttribute('disabled'));
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const goLogin = () => {
    const from = location.pathname + location.search;
    onClose();
    navigate('/login', { state: { from, reason: 'session-expired' }, replace: true });
  };

  return (
    <div className="session-overlay" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="session-dialog" role="dialog" aria-modal="true" aria-labelledby="session-expired-title" ref={dialogRef}>
        <p className="auth-eyebrow" style={{ marginBottom: 12 }}>Session</p>
        <h2 id="session-expired-title">Your session expired</h2>
        <p>For your security, you were signed out. Log in again to continue where you left off.</p>
        <div className="session-actions">
          <button type="button" className="auth-btn auth-btn-secondary" onClick={onClose} style={{ width: 'auto' }}>
            Dismiss
          </button>
          <button type="button" className="auth-btn auth-btn-primary" onClick={goLogin} ref={primaryRef} style={{ width: 'auto' }}>
            <span className="auth-btn-inner">Log in again</span>
          </button>
        </div>
      </div>
    </div>
  );
};
