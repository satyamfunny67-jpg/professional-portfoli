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
    <ul className="mt-5 space-y-2.5 text-sm leading-snug text-ink-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
      <article
        id={products.website.id}
        className="card tone-invert mx-auto flex w-full max-w-[21rem] scroll-mt-24 flex-col p-6 sm:p-7 lg:max-w-none"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="label text-ink-3">{products.website.label}</p>
          <span className="label rounded-full border border-ink px-3 py-1">
            Save {formatINR(savingsOnWebsite)}
          </span>
        </div>
        <h2 className="display-sm mt-5">{products.website.name}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">
          {products.website.summary}
        </p>
        <div className="mt-5 border-y border-hairline py-4">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="display-md">
              {formatINR(products.website.price)}
            </span>
            <span className="label text-ink-3">one-time</span>
          </p>
          <p className="label mt-2 text-ink-3">
            <span className="line-through">
              {formatINR(products.website.originalPrice)}
            </span>
            <span className="sr-only"> original price</span> · no monthly fee
          </p>
        </div>
        <Features items={products.website.features} />
        <div className="mt-6 pt-2 lg:mt-auto">
          <ActionLink href={websiteHref} className="w-full">
            {products.website.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        </div>
      </article>

      <article
        id={products.catalogue.id}
        className="card mx-auto flex w-full max-w-[21rem] scroll-mt-24 flex-col p-6 sm:p-7 lg:max-w-none"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="label text-ink-3">{products.catalogue.label}</p>
          <span className="label rounded-full border border-ink px-3 py-1">
            {term.note}
          </span>
        </div>
        <h2 className="display-sm mt-5">{products.catalogue.name}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">
          {products.catalogue.summary}
        </p>

        <div
          role="group"
          aria-label="Choose a billing term"
          className="mt-5 border-t border-hairline"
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
                  "flex min-h-[44px] w-full items-center justify-between gap-4 border-b border-hairline px-3 text-left font-mono text-xs font-medium uppercase tracking-[0.1em]",
                  selected ? "bg-ink text-paper" : "text-ink hover:bg-muted",
                )}
              >
                <span>{item.label}</span>
                <span className="tabular-nums">{formatINR(item.price)}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="display-md">{formatINR(term.price)}</span>
            <span className="label text-ink-3">per month</span>
          </p>
          <p className="label mt-2 text-ink-3">
            {term.months === 1
              ? "Billed monthly · standard rate"
              : `${formatINR(total)} for ${term.months} months${
                  term.months === 3 ? " (minimum)" : ""
                } · save ${formatINR(savings)}`}
          </p>
        </div>

        <Features items={products.catalogue.features} />
        <div className="mt-6 pt-2 lg:mt-auto">
          <ActionLink href={catalogueHref(term)} className="w-full">
            {products.catalogue.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        </div>
      </article>

      <article
        id={products.consultation.id}
        className="card mx-auto flex w-full max-w-[21rem] scroll-mt-24 flex-col p-6 sm:p-7 lg:max-w-none"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="label text-ink-3">{products.consultation.label}</p>
          <span className="label rounded-full border border-ink px-3 py-1">
            30 min
          </span>
        </div>
        <h2 className="display-sm mt-5">{products.consultation.name}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">
          {products.consultation.summary}
        </p>
        <div className="mt-5 border-y border-hairline py-4">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="display-md">
              {formatINR(products.consultation.price)}
            </span>
            <span className="label text-ink-3">per session</span>
          </p>
          <p className="label mt-2 text-ink-3">
            Credited toward your project if you hire me within 30 days
          </p>
        </div>
        <Features items={products.consultation.features} />
        <div className="mt-6 pt-2 lg:mt-auto">
          <ActionLink href={consultationHref} className="w-full">
            {products.consultation.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
        </div>
      </article>
    </div>
  );
}
