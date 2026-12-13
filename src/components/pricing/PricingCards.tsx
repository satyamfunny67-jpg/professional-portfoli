"use client";

import { useState } from "react";
import { ArrowRight, Check } from "@phosphor-icons/react";
import { ActionLink } from "@/components/ui/ActionLink";
import { products, type CatalogueTerm } from "@/data/site";
import { catalogueHref, consultationHref, websiteHref } from "@/lib/links";
import { cn, formatINR } from "@/lib/utils";

const standardRate = products.catalogue.terms[0].price;

function Features({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3 text-sm leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check
            className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
            weight="bold"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function PricingCards() {
  const [termId, setTermId] = useState<CatalogueTerm["id"]>("yearly");
  const term =
    products.catalogue.terms.find((item) => item.id === termId) ??
    products.catalogue.terms[0];
  const total = term.price * term.months;
  const savings = (standardRate - term.price) * term.months;
  const savingsOnWebsite =
    products.website.originalPrice - products.website.price;

  return (
    <div className="grid border-l border-t border-line lg:grid-cols-3">
      <article
        id={products.website.id}
        className="relative flex scroll-mt-24 flex-col border-b border-r border-line bg-bg p-6 sm:p-8"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-accent"
        />
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
            {products.website.label}
          </p>
          <span className="bg-accent px-2 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent-ink">
            Save {formatINR(savingsOnWebsite)}
          </span>
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold tracking-tight">
          {products.website.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {products.website.summary}
        </p>
        <div className="mt-6 border-y border-line py-5">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-display text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">
              {formatINR(products.website.price)}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
              one-time
            </span>
          </p>
          <p className="mt-2 text-xs text-ink-subtle">
            <span className="line-through">
              {formatINR(products.website.originalPrice)}
            </span>
            <span className="sr-only"> original price</span> · no monthly fee
          </p>
        </div>
        <Features items={products.website.features} />
        <div className="mt-8 pt-2 lg:mt-auto">
          <ActionLink href={websiteHref} className="w-full">
            {products.website.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        </div>
      </article>

      <article
        id={products.catalogue.id}
        className="flex scroll-mt-24 flex-col border-b border-r border-line bg-bg p-6 sm:p-8"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
            {products.catalogue.label}
          </p>
          <span className="border border-line px-2 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            {term.note}
          </span>
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold tracking-tight">
          {products.catalogue.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {products.catalogue.summary}
        </p>

        <div
          role="group"
          aria-label="Choose a billing term"
          className="mt-6 grid grid-cols-3 border-l border-t border-line"
        >
          {products.catalogue.terms.map((item) => {
            const selected = item.id === term.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setTermId(item.id)}
                className={cn(
                  "flex min-h-[56px] flex-col items-center justify-center border-b border-r border-line px-2 py-2 text-center transition-colors duration-150",
                  selected
                    ? "bg-accent text-accent-ink"
                    : "bg-bg text-ink-muted hover:bg-surface-2 hover:text-ink",
                )}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.08em]">
                  {item.label}
                </span>
                <span className="mt-0.5 font-display text-sm font-bold tabular-nums">
                  {formatINR(item.price)}
                </span>
              </button>
            );
          })}
        </div>

        <div key={term.id} className="price-in mt-4 border-y border-line py-5">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-display text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">
              {formatINR(term.price)}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
              per month
            </span>
          </p>
          <p className="mt-2 text-xs text-ink-subtle">
            {term.months === 1
              ? "Billed monthly · standard rate"
              : `${formatINR(total)} for ${term.months} months${
                  term.months === 3 ? " (minimum)" : ""
                } · save ${formatINR(savings)}`}
          </p>
        </div>

        <Features items={products.catalogue.features} />
        <div className="mt-8 pt-2 lg:mt-auto">
          <ActionLink href={catalogueHref(term)} className="w-full">
            {products.catalogue.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        </div>
      </article>

      <article
        id={products.consultation.id}
        className="flex scroll-mt-24 flex-col border-b border-r border-line bg-bg p-6 sm:p-8"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
            {products.consultation.label}
          </p>
          <span className="border border-line px-2 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            30 min
          </span>
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold tracking-tight">
          {products.consultation.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {products.consultation.summary}
        </p>
        <div className="mt-6 border-y border-line py-5">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-display text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">
              {formatINR(products.consultation.price)}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
              per session
            </span>
          </p>
          <p className="mt-2 text-xs text-ink-subtle">
            Credited toward your project if you hire me within 30 days
          </p>
        </div>
        <Features items={products.consultation.features} />
        <div className="mt-8 pt-2 lg:mt-auto">
          <ActionLink href={consultationHref} className="w-full">
            {products.consultation.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        </div>
      </article>
    </div>
  );
}
