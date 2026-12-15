import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../utils";

const inputBaseClasses = `
  w-full
  px-4 py-3
  text-base
  font-medium
  rounded-lg
  border
  transition-all duration-200
  placeholder:text-[#94A3B8]
  focus:outline-none
  disabled:cursor-not-allowed disabled:opacity-50
  bg-[#0F0F1A]
`;

const inputVariants = {
  default: `
    border-[#374151]
    text-[#F8FAFC]
    hover:bg-[#1F2937]
    focus:border-[#6366F1] focus:ring-[#6366F1]/20
  `,
  error: `
    border-[#EF4444]
    text-[#F8FAFC]
    focus:border-[#EF4444] focus:ring-[#EF4444]/20
  `,
  success: `
    border-[#6366F1]
    text-[#F8FAFC]
    focus:border-[#6366F1] focus:ring-[#6366F1]/20
  `,
};

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  variant?: "default" | "error" | "success";
  size?: "sm" | "md" | "lg";
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    const sizeClasses = {
      sm: "px-3 py-2 text-sm",
      md: "px-4 py-3 text-base",
      lg: "px-5 py-4 text-lg",
    };

    return (
      <input
        ref={ref}
        className={cn(
          inputBaseClasses,
          inputVariants[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };