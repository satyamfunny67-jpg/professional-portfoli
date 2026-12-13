import type { Project } from "@/data/site";

export function ProjectArt({
  art,
  className,
}: {
  art: Project["art"];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {art === "impact" ? (
        <>
          <rect width="400" height="300" fill="#FF5A4F" />
          <circle
            cx="200"
            cy="150"
            r="128"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.35"
            strokeWidth="14"
          />
          <circle
            cx="200"
            cy="150"
            r="90"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.6"
            strokeWidth="14"
          />
          <path
            d="M200 200c-44-32-58-66-40-84 14-14 34-6 40 12 6-18 26-26 40-12 18 18 4 52-40 84z"
            fill="#FFFFFF"
          />
          <circle cx="70" cy="70" r="16" fill="#FFD23F" />
          <circle cx="334" cy="236" r="16" fill="#FFD23F" />
          <circle cx="322" cy="64" r="10" fill="#111111" />
          <circle cx="78" cy="238" r="10" fill="#111111" />
        </>
      ) : null}

      {art === "school" ? (
        <>
          <rect width="400" height="300" fill="#34D399" />
          <circle cx="200" cy="68" r="34" fill="#FFD23F" />
          <path d="M96 120l104 24v104L96 224z" fill="#FFFFFF" />
          <path d="M304 120l-104 24v104l104-24z" fill="#FFFFFF" />
          <path
            d="M116 156l64 15M116 182l64 15M116 208l64 15M284 156l-64 15M284 182l-64 15M284 208l-64 15"
            stroke="#111111"
            strokeOpacity="0.3"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="62" cy="84" r="12" fill="#111111" />
          <circle cx="340" cy="232" r="12" fill="#111111" />
        </>
      ) : null}

      {art === "coaching" ? (
        <>
          <rect width="400" height="300" fill="#FFD23F" />
          <rect x="84" y="206" width="76" height="54" rx="10" fill="#111111" />
          <rect x="162" y="160" width="76" height="100" rx="10" fill="#111111" />
          <rect x="240" y="114" width="76" height="146" rx="10" fill="#111111" />
          <rect x="274" y="44" width="8" height="74" rx="4" fill="#111111" />
          <path d="M282 44l52 18-52 18z" fill="#FF5A4F" />
          <circle cx="96" cy="96" r="30" fill="#3B82F6" />
          <circle cx="96" cy="96" r="12" fill="#FFFFFF" />
        </>
      ) : null}
    </svg>
  );
}
