import {
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
  YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const icons = {
  YouTube: YoutubeLogo,
  Instagram: InstagramLogo,
  Facebook: FacebookLogo,
  LinkedIn: LinkedinLogo,
} as const;

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {site.socials.map((social) => {
        const Icon = icons[social.label as keyof typeof icons];
        return (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} (opens in a new tab)`}
              className="flex h-11 w-11 items-center justify-center border border-line text-ink-muted transition-colors duration-150 hover:border-accent hover:text-accent-text"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
