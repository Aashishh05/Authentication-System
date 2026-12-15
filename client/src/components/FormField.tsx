import { useId } from 'react';

export interface FormFieldProps {
  label: string;
  type: 'text' | 'email' | 'password' | 'number';
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  error?: string;
  autoComplete?: string;
  required?: boolean;
  name?: string;
}

export const FormField = ({
  label,
  type,
  placeholder,
  value,
  onChange,
  disabled,
  error,
  autoComplete = 'text',
  required,
  name
}: FormFieldProps) => {
  const generatedId = useId();
  const inputId = name || `field-${generatedId}`;

  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="block text-sm font-medium text-gray-200">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      <input
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        autoComplete={autoComplete}
        required={required}
        className={`
          w-full bg-gray-800/50 border border-gray-600/50 rounded-lg px-3 py-2
          text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50
          transition-all duration-200
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-gray-500/50'}
        `}
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
};