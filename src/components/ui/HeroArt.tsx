export function HeroArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 420"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="412" cy="84" r="72" fill="#FFD23F" />
      <path
        d="M24 96c18-22 36 22 54 0s36 22 54 0"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <rect x="64" y="72" width="392" height="284" rx="20" fill="#FFFFFF" />
      <path
        d="M64 92a20 20 0 0 1 20-20h352a20 20 0 0 1 20 20v24H64z"
        fill="#111111"
      />
      <circle cx="92" cy="104" r="7" fill="#FF5A4F" />
      <circle cx="114" cy="104" r="7" fill="#FFD23F" />
      <circle cx="136" cy="104" r="7" fill="#34D399" />
      <rect x="92" y="148" width="196" height="24" rx="8" fill="#111111" />
      <rect x="92" y="182" width="140" height="24" rx="8" fill="#111111" />
      <rect
        x="92"
        y="226"
        width="180"
        height="10"
        rx="5"
        fill="#111111"
        opacity="0.2"
      />
      <rect
        x="92"
        y="246"
        width="150"
        height="10"
        rx="5"
        fill="#111111"
        opacity="0.2"
      />
      <rect x="92" y="284" width="120" height="40" rx="20" fill="#FF5A4F" />
      <rect x="316" y="148" width="112" height="176" rx="16" fill="#34D399" />
      <circle cx="392" cy="188" r="18" fill="#FFD23F" />
      <path d="M316 300l44-62 30 36 16-18 22 44z" fill="#FFFFFF" />
      <path d="M36 372l46-70 46 70z" fill="#FF5A4F" />
      <rect x="448" y="330" width="14" height="46" rx="7" fill="#FFFFFF" />
      <rect x="432" y="346" width="46" height="14" rx="7" fill="#FFFFFF" />
      <circle cx="472" cy="212" r="8" fill="#FFFFFF" />
      <circle cx="30" cy="232" r="8" fill="#FFD23F" />
    </svg>
  );
}
