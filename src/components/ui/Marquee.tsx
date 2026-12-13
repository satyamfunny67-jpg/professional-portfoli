import { cn } from "@/lib/utils";

export function Marquee({ items }: { items: string[] }) {
  return (
    <div
      className="ticker overflow-hidden border-y border-line bg-surface/70 py-3"
      aria-label="Technologies I work with"
    >
      <div className="ticker-track flex w-max">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className={cn(
              "ticker-list flex shrink-0 items-center",
              copy === 1 && "ticker-duplicate",
            )}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {items.map((item) => (
              <li key={item} className="flex items-center">
                <span className="px-5 font-mono text-xs uppercase tracking-[0.14em] text-text-2">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-accent"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
