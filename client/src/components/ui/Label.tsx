import { type ComponentProps } from "react";
import { cn } from "../utils";

export interface LabelProps extends ComponentProps<"label"> {
  required?: boolean;
}

const Label = ({ className, required, children, ...props }: LabelProps) => (
  <label
    className={cn(
      "text-sm font-medium text-[#F2F7F5] block mb-1",
      required && "after:content-['*'] after:ml-0.5 after:text-[#EF4444]",
      className
    )}
    {...props}
  >
    {children}
  </label>
);

Label.displayName = "Label";

export { Label };