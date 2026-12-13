import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ActionLink } from "@/components/ui/ActionLink";
import { products } from "@/data/site";
import { formatINR } from "@/lib/utils";

const preview = [
  {
    id: products.website.id,
    label: products.website.label,
    name: products.website.name,
    price: formatINR(products.website.price),
    suffix: "one-time",
    note: `was ${formatINR(products.website.originalPrice)}`,
    points: [
      "Up to 6 pages",
      "Fully responsive design",
      "SEO-ready structure",
    ],
  },
  {
    id: products.catalogue.id,
    label: products.catalogue.label,
    name: products.catalogue.name,
    price: `From ${formatINR(1000)}`,
    suffix: "per month",
    note: "on a 1-year term",
    points: [
      "Up to 100 products",
      "Product pages with images and price",
      "Mobile-friendly catalogue and search",
    ],
  },
  {
    id: products.consultation.id,
    label: products.consultation.label,
    name: products.consultation.name,
    price: formatINR(products.consultation.price),
    suffix: "per session",
    note: "30-minute Google Meet",
    points: [
      "Website, app and architecture advice",
      "Review of your idea or existing project",
      "Clear action plan after the call",
    ],
  },
];

export function ProductsPreview() {
  return (
    <Section
      id="products"
      index="04"
      eyebrow="Products & pricing"
      title="Three ways to work together"
      lead="Straightforward prices, listed up front. The pricing page has the full breakdown."
    >
      <div className="mt-10 grid border-l border-t border-line lg:grid-cols-3">
        {preview.map((item, index) => (
          <Reveal
            key={item.id}
            delay={index * 60}
            className="relative flex h-full flex-col border-b border-r border-line bg-bg p-6 transition-colors duration-200 hover:bg-surface sm:p-8"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
              {item.label}
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">
              <Link
                href={`/products-pricing/#${item.id}`}
                className="after:absolute after:inset-0 focus-visible:outline-none"
              >
                {item.name}
              </Link>
            </h3>
            <p className="mt-6 flex items-baseline gap-2 border-y border-line py-5">
              <span className="font-display text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl">
                {item.price}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                {item.suffix}
              </span>
            </p>
            <p className="mt-2 text-xs text-ink-subtle">{item.note}</p>
            <ul className="mb-8 mt-6 space-y-2.5 text-sm text-ink-muted">
              {item.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <span
              aria-hidden="true"
              className="mt-auto inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-accent-text"
            >
              View details
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Reveal>
        ))}
      </div>

      <div className="mt-8">
        <ActionLink href="/products-pricing" variant="secondary">
          Compare all products
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ActionLink>
      </div>
    </Section>
  );
}
