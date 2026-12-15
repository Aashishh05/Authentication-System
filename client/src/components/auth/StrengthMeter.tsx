import { passwordChecks, passwordScore } from '@/utils/validators';

const labels = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'];

export const StrengthMeter = ({ password }: { password: string }) => {
  const checks = passwordChecks(password);
  const score = password ? passwordScore(password) : 0;
  const items = [
    { ok: checks.length, label: '8+ characters' },
    { ok: checks.upper && checks.lower, label: 'Upper & lower case' },
    { ok: checks.number, label: 'A number' },
    { ok: checks.symbol, label: 'A symbol' },
  ];

  return (
    <div className="strength-wrap" aria-label="Password strength">
      <div className="strength-segments" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => {
          const on = score > i;
          const color = score <= 1 ? 'var(--danger)' : score === 2 ? 'var(--warn)' : score === 3 ? '#7fdca8' : 'var(--success)';
          return (
            <div className="strength-seg" key={i}>
              <div className="strength-seg-fill" style={{ transform: on ? 'scaleX(1)' : 'scaleX(0)', background: on ? color : undefined }} />
            </div>
          );
        })}
      </div>
      <div className="strength-label">
        <span>Password strength</span>
        <span style={{ color: score >= 4 ? 'var(--success)' : score >= 2 ? 'var(--text-2)' : 'var(--text-3)' }}>
          {password ? labels[score] : 'Enter a password'}
        </span>
      </div>
      <div className="strength-checklist" aria-label="Password requirements">
        {items.map((item) => (
          <div className={`strength-item ${item.ok ? 'ok' : ''}`} key={item.label}>
            <span className="strength-icon" aria-hidden="true">
              {item.ok ? (
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4 10-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              ) : null}
            </span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
