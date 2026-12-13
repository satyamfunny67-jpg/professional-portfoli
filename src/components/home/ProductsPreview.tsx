import Link from "next/link";
import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ActionLink } from "@/components/ui/ActionLink";
import { products } from "@/data/site";
import { cn, formatINR } from "@/lib/utils";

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
      <div className="mx-auto mt-10 grid max-w-5xl gap-4 lg:grid-cols-3">
        {preview.map((item, index) => (
          <Reveal
            key={item.id}
            delay={index * 60}
            className={cn(
              "hud-panel relative flex min-h-[26rem] flex-col p-6",
              index === 0 && "hud-panel-accent",
            )}
          >
            <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
              <span className="hud-label">PLAN-0{index + 1}</span>
              <span className="hud-label text-accent">{item.label}</span>
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
              <Link
                href={`/products-pricing/#${item.id}`}
                className="after:absolute after:inset-0 focus-visible:outline-none"
              >
                {item.name}
              </Link>
            </h3>
            <p className="mt-4 flex flex-wrap items-baseline gap-2">
              <span className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {item.price}
              </span>
              <span className="hud-label">{item.suffix}</span>
            </p>
            <p className="hud-label mt-2">{item.note}</p>
            <ul className="mb-6 mt-5 space-y-2.5 text-sm text-text-2">
              {item.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check
                    className="mt-1 h-3.5 w-3.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <span
              aria-hidden="true"
              className="hud-label mt-auto inline-flex items-center gap-2 text-accent"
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
