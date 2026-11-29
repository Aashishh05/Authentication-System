import { type ComponentProps } from "react";
import { cn } from "../utils";

export interface SpinnerProps extends ComponentProps<"div"> {
  size?: "sm" | "md" | "lg";
}

const Spinner = ({ className, size = "md", ...props }: SpinnerProps) => {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-5 h-5 border-2",
    lg: "w-6 h-6 border-3",
  };

  return (
    <div
      className={cn(
        "animate-spin rounded-full border-transparent border-t-[#1FD1A5]",
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
};

Spinner.displayName = "Spinner";

export { Spinner };