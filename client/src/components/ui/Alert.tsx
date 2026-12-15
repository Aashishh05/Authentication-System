import { type ComponentProps } from "react";
import { cn } from "../utils";

const alertBaseClasses = `
  flex items-start gap-3
  p-4 rounded-lg
  text-sm
`;

const alertVariants = {
  info: `
    bg-[#EDE7F6]
    border border-[#6366F1]
    text-[#EDE7F6]
  `,
  success: `
    bg-[#FDEFFF]
    border border-[#EC4899]
    text-[#FCE7F5]
  `,
  warning: `
    bg-[#FEF3C7]
    border border-[#F59E0B]
    text-[#92400E]
  `,
  error: `
    bg-[#FEE2E2]
    border border-[#EF4444]
    text-[#7F1D1D]
  `,
};

export interface AlertProps extends ComponentProps<"div"> {
  variant?: "info" | "success" | "warning" | "error";
  dismissible?: boolean;
}

const Alert = ({ className, variant = "info", children, ...props }: AlertProps) => {
  return (
    <div
      className={cn(alertBaseClasses, alertVariants[variant], className)}
      role={variant === "error" ? "alert" : "status"}
      {...props}
    >
      <span className="flex-shrink-0 font-bold">{variant === "error" ? "✗" : "✓"}</span>
      <div>{children}</div>
    </div>
  );
};

Alert.displayName = "Alert";

export { Alert };