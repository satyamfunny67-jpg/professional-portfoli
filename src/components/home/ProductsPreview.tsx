import Link from "next/link";
import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";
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
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {preview.map((item, index) => (
          <Reveal
            key={item.id}
            delay={index * 60}
            className="glass relative flex h-full flex-col p-6 transition-transform duration-150 ease-out hover:-translate-y-1 sm:p-7"
          >
            {index === 0 ? (
              <span className="sticker absolute -right-3 -top-4 rotate-3 bg-red">
                Save ₹10,000
              </span>
            ) : null}
            <p className="label text-ink-3">{item.label}</p>
            <h3 className="mt-3 font-sans text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              <Link
                href={`/products-pricing/#${item.id}`}
                className="after:absolute after:inset-0 focus-visible:outline-none"
              >
                {item.name}
              </Link>
            </h3>
            <p className="mt-5 flex flex-wrap items-baseline gap-2 border-y-2 border-ink py-4">
              <span className="display text-4xl sm:text-5xl">{item.price}</span>
              <span className="label text-ink-3">{item.suffix}</span>
            </p>
            <p className="mt-2 text-xs font-semibold text-ink-3">{item.note}</p>
            <ul className="mb-6 mt-5 space-y-3 text-sm text-ink-2">
              {item.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="neu mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                    <Check
                      className="h-3.5 w-3.5 text-ink"
                      weight="bold"
                      aria-hidden="true"
                    />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <span
              aria-hidden="true"
              className="mt-auto inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink"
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
