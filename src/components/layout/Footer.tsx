import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/data/site";

const linkClass =
  "inline-flex min-h-[44px] items-center gap-2 text-sm text-text-2 transition-colors duration-150 hover:text-accent";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="mx-auto w-full max-w-container px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex min-h-[44px] items-center gap-3">
              <Logo className="h-9 w-9 shrink-0" />
              <span className="font-display text-base font-bold uppercase tracking-[0.06em]">
                {site.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-3">
              {site.description}
            </p>
            <p className="hud-label mt-5 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
              All systems nominal
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="hud-label">Pages</h2>
            <ul className="mt-2">
              <li>
                <Link href="/" className={linkClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products-pricing" className={linkClass}>
                  Products &amp; Pricing
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="hud-label">Contact</h2>
            <ul className="mt-2">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className={`${linkClass} [overflow-wrap:anywhere]`}
                >
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a href={site.contact.phoneHref} className={linkClass}>
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="hud-label">Follow</h2>
            <ul className="mt-2">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hud-label mt-10 flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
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
