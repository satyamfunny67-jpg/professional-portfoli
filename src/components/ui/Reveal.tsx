import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealStyle = CSSProperties & { "--reveal-delay"?: string };

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const style: RevealStyle | undefined = delay
    ? { "--reveal-delay": `${delay}ms` }
    : undefined;

  return (
    <div data-reveal="" className={cn(className)} style={style}>
      {children}
    </div>
  );
}
