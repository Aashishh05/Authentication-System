import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../utils";

const buttonBaseClasses = `
  inline-flex items-center justify-center gap-2
  font-medium transition-all duration-200
  relative overflow-hidden
  rounded-md
  disabled:opacity-50 disabled:cursor-not-allowed
  active:scale-[0.97]
`;

const buttonVariants = {
  primary: `
    bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]
    text-[#0F0F1A]
    shadow-md hover:shadow-lg
    hover:brightness-105
  `,
  secondary: `
    bg-[#0F0F1A]
    text-[#F8FAFC]
    border border-[#374151]
    shadow-sm hover:shadow-md
    hover:bg-[#1F2937] hover:border-[#4B5563]
  `,
  ghost: `
    bg-transparent
    text-[#6366F1]/70
    hover:bg-[#1F2937] hover:text-[#6366F1]
  `,
  danger: `
    bg-[#EF4444]
    text-[#F2F7F5]
    shadow-md hover:shadow-lg
    hover:bg-[#F87171]
  `,
  glass: `
    bg-[#0F0F1A]/60
    text-[#CBD5E1]
    border border-[#374151]
    shadow-md hover:shadow-lg hover:bg-[#1F2937]/60
    backdrop-blur-sm
  `,
};

const buttonSizes = {
  sm: "px-3 py-1.5 text-xs h-8",
  md: "px-4 py-2 text-sm h-10",
  lg: "px-6 py-3 text-base h-12",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "glass";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, disabled, children, ...props }, ref) => {
    const disabledOrLoading = disabled || loading;

    return (
      <button
        ref={ref}
        className={cn(
          buttonBaseClasses,
          buttonVariants[variant],
          buttonSizes[size],
          disabledOrLoading && "cursor-not-allowed opacity-50",
          className
        )}
        disabled={disabledOrLoading}
        {...props}
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : null}
        <span className="flex items-center gap-2">{children}</span>
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };