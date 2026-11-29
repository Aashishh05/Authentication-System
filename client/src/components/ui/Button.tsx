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
    bg-gradient-to-r from-[#1FD1A5] to-[#0E8F73]
    text-[#050A09]
    shadow-md hover:shadow-lg
    hover:brightness-105
  `,
  secondary: `
    bg-[#0E1614]
    text-[#F2F7F5]
    border border-[#1C3A32]
    shadow-sm hover:shadow-md
    hover:bg-[#0F2A24] hover:border-[#C8D8D2]
  `,
  ghost: `
    bg-transparent
    text-[#8FA39D]
    hover:bg-[#0F2A24] hover:text-[#F2F7F5]
  `,
  danger: `
    bg-[#EF4444]
    text-[#F2F7F5]
    shadow-md hover:shadow-lg
    hover:bg-[#F87171]
  `,
  glass: `
    bg-[#0E221C]
    text-[#C8D8D2]
    border border-[#1C3A32]
    shadow-md hover:shadow-lg hover:bg-[#0F2A24]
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