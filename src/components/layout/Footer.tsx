import Link from "next/link";
import { Monogram } from "@/components/ui/Monogram";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface pb-20">
      <div className="mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex min-h-[44px] items-center gap-3">
              <Monogram className="h-9 w-9 shrink-0" />
              <span className="font-display text-lg font-bold tracking-tight">
                {site.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              {site.description}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
              Pages
            </h2>
            <ul className="mt-3">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] items-center text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products-pricing"
                  className="inline-flex min-h-[44px] items-center text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  Products &amp; Pricing
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
              Contact
            </h2>
            <ul className="mt-3">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-flex min-h-[44px] items-center text-sm text-ink-muted transition-colors duration-150 hover:text-ink [overflow-wrap:anywhere]"
                >
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="inline-flex min-h-[44px] items-center text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
              Follow
            </h2>
            <SocialLinks className="mt-3" />
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-6 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Uttam Bhartiya</p>
          <p>
            {site.location.city}, {site.location.region} {site.location.postalCode},{" "}
            {site.location.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
