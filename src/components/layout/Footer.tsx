import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="tone-invert bg-paper text-ink">
      <div className="mx-auto w-full max-w-container px-5 py-14 text-center sm:px-8 sm:py-16 lg:px-12">
        <p className="label text-ink-3">{site.roles.join(" · ")}</p>

        <p aria-hidden="true" className="display-lg mt-6">
          Uttam Bhartiya
        </p>

        <nav
          aria-label="Footer"
          className="mt-8 flex flex-wrap justify-center gap-x-8"
        >
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center text-sm text-ink-2 transition-colors duration-150 hover:text-ink"
          >
            Home
          </Link>
          <Link
            href="/products-pricing"
            className="inline-flex min-h-[44px] items-center text-sm text-ink-2 transition-colors duration-150 hover:text-ink"
          >
            Products &amp; Pricing
          </Link>
        </nav>

        <ul className="flex flex-wrap justify-center gap-x-8">
          <li>
            <a
              href={`mailto:${site.contact.email}`}
              className="inline-flex min-h-[44px] items-center text-sm text-ink-2 transition-colors duration-150 hover:text-ink [overflow-wrap:anywhere]"
            >
              {site.contact.email}
            </a>
          </li>
          <li>
            <a
              href={site.contact.phoneHref}
              className="inline-flex min-h-[44px] items-center text-sm text-ink-2 transition-colors duration-150 hover:text-ink"
            >
              {site.contact.phoneDisplay}
            </a>
          </li>
          <li>
            <a
              href={site.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm text-ink-2 transition-colors duration-150 hover:text-ink"
            >
              WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>

        <ul className="flex flex-wrap justify-center gap-x-8">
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

        <p className="label mt-10 border-t border-hairline pt-6 text-ink-3">
          © {year} Uttam Bhartiya · {site.location.city}, {site.location.region}{" "}
          {site.location.postalCode}, {site.location.country}
        </p>
      </div>
    </footer>
  );
}
