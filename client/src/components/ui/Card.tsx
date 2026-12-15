import { type ComponentProps } from "react";
import { cn } from "../utils";

const cardBaseClasses = `
  bg-[#11091C]
  border border-[#24243E]
  rounded-xl
  shadow-xl
  overflow-hidden
`;

export interface CardProps extends ComponentProps<"div"> {
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

const Card = ({ className, children, ...props }: CardProps) => {
  return (
    <div
      className={cn(cardBaseClasses, className)}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ className, children, ...props }: ComponentProps<"div">) => (
  <div
    className={cn("px-6 py-5 border-b border-[#24243E]", className)}
    {...props}
  >
    {children}
  </div>
);

const CardBody = ({ className, children, ...props }: ComponentProps<"div">) => (
  <div
    className={cn("p-6", className)}
    {...props}
  >
    {children}
  </div>
);

const CardFooter = ({ className, children, ...props }: ComponentProps<"div">) => (
  <div
    className={cn("px-6 py-5 border-t border-[#24243E] flex gap-3 justify-end", className)}
    {...props}
  >
    {children}
  </div>
);

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

Card.displayName = "Card";

export { Card };