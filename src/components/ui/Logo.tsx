import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("text-accent", className)}
      aria-hidden="true"
      focusable="false"
    >
      <polygon
        points="14,0 64,0 64,50 50,64 0,64 0,14"
        className="fill-current"
      />
      <g
        className="stroke-accent-ink"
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
