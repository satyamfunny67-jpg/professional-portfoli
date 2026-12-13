import { cn } from "@/lib/utils";

export function RobotArm({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="Technical drawing of a robot arm"
    >
      <defs>
        <pattern
          id="floor-hatch"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="8"
            className="stroke-line-strong"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      <rect x="40" y="470" width="320" height="12" fill="url(#floor-hatch)" />
      <line
        x1="40"
        y1="470"
        x2="360"
        y2="470"
        className="stroke-line-strong"
        strokeWidth="1"
      />

      <path
        d="M 140 186 A 64 64 0 0 1 204 250"
        className="fill-none stroke-accent"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <path
        d="M 128 388 A 72 72 0 0 1 200 316"
        className="fill-none stroke-accent"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeDasharray="3 5"
      />

      <polygon
        points="150,470 250,470 236,438 164,438"
        className="fill-panel stroke-accent"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect
        x="172"
        y="404"
        width="56"
        height="34"
        className="fill-panel stroke-accent"
        strokeWidth="1.5"
      />

      <line
        x1="200"
        y1="388"
        x2="140"
        y2="250"
        className="stroke-accent"
        strokeWidth="31"
        strokeLinecap="round"
      />
      <line
        x1="200"
        y1="388"
        x2="140"
        y2="250"
        className="stroke-panel"
        strokeWidth="28"
        strokeLinecap="round"
      />
      <line
        x1="196"
        y1="360"
        x2="152"
        y2="266"
        className="stroke-line-strong"
        strokeWidth="1"
      />

      <g className="arm-forearm">
        <line
          x1="140"
          y1="250"
          x2="270"
          y2="170"
          className="stroke-accent"
          strokeWidth="23"
          strokeLinecap="round"
        />
        <line
          x1="140"
          y1="250"
          x2="270"
          y2="170"
          className="stroke-panel"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <line
          x1="160"
          y1="238"
          x2="252"
          y2="181"
          className="stroke-line-strong"
          strokeWidth="1"
        />

        <line
          x1="270"
          y1="170"
          x2="318"
          y2="150"
          className="stroke-accent"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <line
          x1="270"
          y1="170"
          x2="318"
          y2="150"
          className="stroke-panel-2"
          strokeWidth="8"
          strokeLinecap="round"
        />

        <path
          d="M 318 150 L 344 132 L 352 138"
          className="fill-none stroke-accent"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 318 150 L 346 166 L 352 158"
          className="fill-none stroke-accent"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="348"
          y="136"
          width="24"
          height="20"
          transform="rotate(-12 360 146)"
          className="fill-accent/20 stroke-accent"
          strokeWidth="1.5"
        />

        <circle
          cx="270"
          cy="170"
          r="12"
          className="fill-bg stroke-accent"
          strokeWidth="1.5"
        />
        <circle cx="270" cy="170" r="3" className="fill-accent" />

        <path
          d="M 270 158 V 112 H 296"
          className="fill-none stroke-text-3"
          strokeWidth="1"
        />
        <path
          d="M 340 176 V 214 H 318"
          className="fill-none stroke-text-3"
          strokeWidth="1"
        />
        <text
          x="302"
          y="115"
          className="fill-text-3 font-mono text-[9px] uppercase tracking-[0.1em]"
        >
          J4 Wrist
        </text>
        <text
          x="312"
          y="217"
          textAnchor="end"
          className="fill-text-3 font-mono text-[9px] uppercase tracking-[0.1em]"
        >
          Tool // Build
        </text>
      </g>

      <circle
        cx="140"
        cy="250"
        r="16"
        className="fill-bg stroke-accent"
        strokeWidth="1.5"
      />
      <circle cx="140" cy="250" r="4" className="fill-accent" />
      <circle
        cx="200"
        cy="388"
        r="20"
        className="fill-bg stroke-accent"
        strokeWidth="1.5"
      />
      <circle cx="200" cy="388" r="5" className="fill-accent" />

      <path
        d="M 220 388 H 300"
        className="fill-none stroke-text-3"
        strokeWidth="1"
      />
      <path
        d="M 124 250 H 72"
        className="fill-none stroke-text-3"
        strokeWidth="1"
      />
      <text
        x="306"
        y="391"
        className="fill-text-3 font-mono text-[9px] uppercase tracking-[0.1em]"
      >
        J2 Shoulder
      </text>
      <text
        x="16"
        y="253"
        className="fill-text-3 font-mono text-[9px] uppercase tracking-[0.1em]"
      >
        J3 Elbow
      </text>
      <text
        x="262"
        y="462"
        className="fill-text-3 font-mono text-[9px] uppercase tracking-[0.1em]"
      >
        J1 Base
      </text>
    </svg>
  );
}
