import { cn } from "@/lib/utils";

export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="overflow-x-clip py-6">
      <div
        className="marquee -rotate-[1.2deg] scale-[1.03] overflow-hidden border-y-[3px] border-ink bg-yellow py-5"
        aria-label="Technologies I work with"
      >
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              className={cn(
                "marquee-list flex shrink-0 items-center",
                copy === 1 && "marquee-duplicate",
              )}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {items.map((item, index) => (
                <li key={item} className="flex items-center">
                  <span
                    className={cn(
                      "display px-6 text-[clamp(2.5rem,6vw,5.5rem)]",
                      index % 2 === 1 && "outline-type",
                    )}
                  >
                    {item}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 rotate-45 border-[3px] border-ink bg-red sm:h-5 sm:w-5"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
