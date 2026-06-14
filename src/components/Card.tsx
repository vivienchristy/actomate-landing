import type { HTMLAttributes } from "react";
import { cardClass, cn } from "@/lib/styles";

type CardProps = HTMLAttributes<HTMLDivElement>;

export default function Card({ className, children, ...props }: CardProps) {
  return (
    <div className={cn(cardClass, className)} {...props}>
      {children}
    </div>
  );
}
