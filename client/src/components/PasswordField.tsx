import { useState } from 'react';
import { StrengthMeter } from './StrengthMeter';

export interface PasswordFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  togglePassword?: boolean;
  showStrength?: boolean;
  disabled?: boolean;
  error?: string;
  autoComplete?: string;
}

export const PasswordField = ({
  value,
  onChange,
  showStrength = true,
  disabled,
  error,
  autoComplete = 'current-password',
}: PasswordFieldProps) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);

  return (
    <div className="space-y-2">
      <div className="relative">
        <input
          id="password"
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          disabled={disabled}
          autoComplete={autoComplete}
          className={`
            w-full bg-gray-800/50 border border-gray-600/50 rounded-lg px-3 py-2
            text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50
            pr-12 transition-all duration-200
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-gray-500/50'}
          `}
          aria-label="Password"
          aria-describedby="password-strength"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
          aria-pressed={showPassword}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? '🙈' : '👁️'}
        </button>
      </div>
      {showStrength && <StrengthMeter value={value} />}
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
};