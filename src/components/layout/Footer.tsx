import Link from "next/link";
import { Monogram } from "@/components/ui/Monogram";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-4 pb-28 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-container">
        <div className="glass grid gap-8 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex min-h-[44px] items-center gap-3">
              <Monogram className="h-10 w-10 shrink-0" />
              <span className="font-sans text-lg font-extrabold tracking-tight">
                {site.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-2">
              {site.description}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="label text-ink-3">Pages</h2>
            <ul className="mt-2">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold text-ink-2 transition-colors duration-150 hover:text-ink"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products-pricing"
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold text-ink-2 transition-colors duration-150 hover:text-ink"
                >
                  Products &amp; Pricing
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="label text-ink-3">Contact</h2>
            <ul className="mt-2">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold text-ink-2 transition-colors duration-150 hover:text-ink [overflow-wrap:anywhere]"
                >
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold text-ink-2 transition-colors duration-150 hover:text-ink"
                >
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold text-ink-2 transition-colors duration-150 hover:text-ink"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="label text-ink-3">Follow</h2>
            <SocialLinks className="mt-3" />
          </div>
        </div>

        <p
          aria-hidden="true"
          className="display mt-8 text-center text-[clamp(2.4rem,11.2vw,10.2rem)] leading-[0.85]"
        >
          Uttam Bhartiya
        </p>

        <div className="label mt-4 flex flex-col gap-2 text-center text-ink-3 sm:flex-row sm:items-center sm:justify-between">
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
