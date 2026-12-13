import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto w-full max-w-container px-4 pb-6 sm:px-6">
      <div className="tone-ink block bg-ink text-white">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex min-h-[44px] items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow font-display text-sm font-extrabold text-ink">
                UB
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">
                {site.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/85">
              {site.description}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="label text-white/70">Pages</h2>
            <ul className="mt-2">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] items-center text-sm text-white/85 transition-colors duration-200 hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products-pricing"
                  className="inline-flex min-h-[44px] items-center text-sm text-white/85 transition-colors duration-200 hover:text-white"
                >
                  Products &amp; Pricing
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="label text-white/70">Contact</h2>
            <ul className="mt-2">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-flex min-h-[44px] items-center text-sm text-white/85 transition-colors duration-200 hover:text-white [overflow-wrap:anywhere]"
                >
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="inline-flex min-h-[44px] items-center text-sm text-white/85 transition-colors duration-200 hover:text-white"
                >
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm text-white/85 transition-colors duration-200 hover:text-white"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="label text-white/70">Follow</h2>
            <SocialLinks className="mt-2" />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/20 pt-6 text-sm text-white/80 sm:flex-row sm:items-center sm:justify-between">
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
