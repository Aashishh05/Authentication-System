import { useMemo } from 'react';

export interface StrengthMeterProps {
  value: string;
}

export const StrengthMeter = ({ value }: StrengthMeterProps) => {
  const strength = useMemo(() => {
    if (!value) {
      return 'Very Weak' as const;
    }

    const hasNumber = /\d/.test(value);
    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value);
    const length = value.length;

    if (length >= 12 && hasNumber && hasUpperCase && hasLowerCase && hasSpecial) {
      return 'Very Strong' as const;
    } else if (length >= 8 && hasNumber && hasUpperCase && hasLowerCase) {
      return 'Strong' as const;
    } else if (length >= 6 && hasNumber && hasUpperCase) {
      return 'Fair' as const;
    } else if (length >= 4 && hasNumber) {
      return 'Weak' as const;
    } else {
      return 'Very Weak' as const;
    }
  }, [value]);

  const colorMap: Record<string, string> = {
    'Very Weak': '#ff5f57',
    'Weak': '#ffa366',
    'Fair': '#ffd67f',
    'Strong': '#78ff6e',
    'Very Strong': '#26de81',
  };

  const strengthValues = {
    'Very Weak': 20,
    'Weak': 33,
    'Fair': 50,
    'Strong': 75,
    'Very Strong': 100,
  };

  return (
    <div className="mt-2">
      <p className="text-xs text-gray-400 mb-1">Password Strength</p>
      <div className="h-2 bg-gray-800/50 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${strengthValues[strength]}%`,
            backgroundColor: colorMap[strength]
          }}
        />
      </div>
      <span className="text-xs text-gray-400 mt-1 block">{strength}</span>
    </div>
  );
};