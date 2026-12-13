import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  className?: string;
  row?: boolean;
}

export function SocialLinks({ className, row = false }: SocialLinksProps) {
  return (
    <ul
      className={cn(
        "flex",
        row ? "flex-wrap justify-center gap-x-6" : "flex-col",
        className,
      )}
    >
      {site.socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm text-ink-2 transition-colors duration-150 hover:text-ink"
          >
            {social.label}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
