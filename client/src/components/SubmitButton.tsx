export interface SubmitButtonProps {
  children: React.ReactNode;
  type?: 'submit' | 'button' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  fullWidth?: boolean;
  variant?: 'primary' | 'secondary';
}

export const SubmitButton = ({
  children,
  type = 'submit',
  disabled,
  loading,
  onClick,
  fullWidth = false,
  variant = 'primary',
}: SubmitButtonProps) => {
  const baseClasses = `
    inline-flex items-center justify-center gap-2 font-medium rounded-lg
    transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2
  `;

  const variantClasses = variant === 'primary'
    ? 'bg-orange-500 text-gray-950 hover:bg-orange-600 focus:ring-orange-500/50'
    : 'bg-gray-800/50 text-white hover:bg-gray-700/50 focus:ring-gray-500/50 border border-gray-600/50';

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${widthClass} px-4 py-2`}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin -ml-1 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>Loading...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
};