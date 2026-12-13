import { cn } from "@/lib/utils";

export function Marquee({ items }: { items: string[] }) {
  return (
    <div
      className="marquee overflow-hidden border-y border-line bg-surface py-4"
      aria-label="Technologies I work with"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className={cn(
              "marquee-list flex shrink-0 items-center",
              copy === 1 && "marquee-duplicate",
            )}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {items.map((item) => (
              <li key={item} className="flex items-center">
                <span className="px-6 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
