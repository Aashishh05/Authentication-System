import { useRef } from 'react';

export interface OTPInputProps {
  code: string;
  onChange: (code: string) => void;
  autoFocus?: boolean;
  disabled?: boolean;
  onComplete?: (code: string) => void;
}

export const OTPInput = ({ code, onChange, autoFocus = true, disabled, onComplete }: OTPInputProps) => {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    // Move to next input on input
    if (event.key === 'ArrowRight' || event.key === ' ') {
      event.preventDefault();
      const nextInput = event.currentTarget.nextElementSibling as HTMLInputElement | null;
      if (nextInput && !disabled) {
        nextInput.focus();
      }
    }
    // Move to previous input on Backspace
    if (event.key === 'Backspace') {
      event.preventDefault();
      if (!event.currentTarget.value && index > 0) {
        const prevInput = event.currentTarget.previousElementSibling as HTMLInputElement | null;
        if (prevInput) {
          prevInput.focus();
          prevInput.select();
        }
      }
    }
    // Submit on last digit entered
    if (event.key === 'Enter' && index === 5 && code.length === 6) {
      event.preventDefault();
      onComplete?.(code);
    }
  };

  const handleChange = (value: string, index: number) => {
    const newCode = value.padEnd(6, '');
    onChange(newCode);

    if (value && index === 5 && onComplete) {
      onComplete(newCode);
    }
  };

  return (
    <div className="flex gap-2 justify-center mb-4">
      {[...code].map((digit, index) => (
        <input
          key={index}
          ref={(el) => { inputsRef.current[index] = el; }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, '');
            if (value) {
              const newCode = [...code.slice(0, index), value, ...'0'.repeat(5 - index)].join('');
              handleChange(newCode, index);
              // Auto-focus next input
              if (index < 5) {
                inputsRef.current[index + 1]?.focus();
              }
            }
          }}
          onKeyDown={(e) => handleKeyDown(e, index)}
          readOnly={!disabled}
          className={`
            w-12 h-12 text-center text-xl font-bold rounded-lg
            bg-gray-800/50 border border-gray-600/50 text-white
            focus:outline-none focus:ring-2 focus:ring-orange-500/50
            transition-all duration-200
          `}
          autoFocus={index === 0 && autoFocus}
          aria-label={`Digit ${index + 1} of 6`}
        />
      ))}
    </div>
  );
};