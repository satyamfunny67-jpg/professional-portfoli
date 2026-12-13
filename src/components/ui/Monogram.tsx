import { cn } from "@/lib/utils";

export function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("text-red", className)}
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="15"
        className="fill-current stroke-ink"
        strokeWidth="3"
      />
      <g
        className="stroke-ink"
        fill="none"
        strokeWidth="6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        transform="translate(0 1.5)"
      >
        <path d="M12 17v16a8 8 0 0 0 16 0V17" />
        <path d="M37 17h7a6.5 6.5 0 0 1 0 13h-7M37 30h8a7 7 0 0 1 0 14h-8M37 17v27" />
      </g>
    </svg>
  );
}
