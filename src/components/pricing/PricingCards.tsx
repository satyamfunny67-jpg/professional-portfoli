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
    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-ink-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check
            className="mt-1 h-3.5 w-3.5 shrink-0"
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
    <div className="grid gap-4 lg:grid-cols-3">
      <article
        id={products.website.id}
        className="flex scroll-mt-24 flex-col overflow-hidden rounded-[1.25rem] bg-white lg:min-h-[36rem]"
      >
        <div className="bg-blue p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="label">{products.website.label}</p>
            <span className="rounded-full bg-ink px-3 py-1 font-display text-xs font-bold text-white">
              Save {formatINR(savingsOnWebsite)}
            </span>
          </div>
          <h2 className="display-sm mt-3">{products.website.name}</h2>
          <p className="mt-1 text-sm leading-relaxed">
            {products.website.summary}
          </p>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="flex flex-wrap items-baseline gap-2">
            <span className="display-md">
              {formatINR(products.website.price)}
            </span>
            <span className="label text-ink-3">one-time</span>
          </p>
          <p className="label mt-1 text-ink-3">
            <span className="line-through">
              {formatINR(products.website.originalPrice)}
            </span>
            <span className="sr-only"> original price</span> · no monthly fee
          </p>
          <Features items={products.website.features} />
          <div className="mt-6 pt-2 lg:mt-auto">
            <ActionLink href={websiteHref} className="w-full">
              {products.website.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          </div>
        </div>
      </article>

      <article
        id={products.catalogue.id}
        className="flex scroll-mt-24 flex-col overflow-hidden rounded-[1.25rem] bg-white lg:min-h-[36rem]"
      >
        <div className="bg-yellow p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="label">{products.catalogue.label}</p>
            <span className="rounded-full bg-ink px-3 py-1 font-display text-xs font-bold text-white">
              {term.note}
            </span>
          </div>
          <h2 className="display-sm mt-3">{products.catalogue.name}</h2>
          <p className="mt-1 text-sm leading-relaxed">
            {products.catalogue.summary}
          </p>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div
            role="group"
            aria-label="Choose a billing term"
            className="grid grid-cols-3 gap-2"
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
                    "flex min-h-[56px] flex-col items-center justify-center rounded-xl px-2 py-2 text-center font-display text-xs font-bold transition-colors duration-200",
                    selected
                      ? "bg-ink text-white"
                      : "bg-tint text-ink hover:bg-ink/10",
                  )}
                >
                  <span>{item.label}</span>
                  <span className="mt-0.5 tabular-nums">
                    {formatINR(item.price)}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-5 flex flex-wrap items-baseline gap-2">
            <span className="display-md">{formatINR(term.price)}</span>
            <span className="label text-ink-3">per month</span>
          </p>
          <p className="label mt-1 text-ink-3">
            {term.months === 1
              ? "Billed monthly · standard rate"
              : `${formatINR(total)} for ${term.months} months${
                  term.months === 3 ? " (minimum)" : ""
                } · save ${formatINR(savings)}`}
          </p>

          <Features items={products.catalogue.features} />
          <div className="mt-6 pt-2 lg:mt-auto">
            <ActionLink href={catalogueHref(term)} className="w-full">
              {products.catalogue.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          </div>
        </div>
      </article>

      <article
        id={products.consultation.id}
        className="flex scroll-mt-24 flex-col overflow-hidden rounded-[1.25rem] bg-white lg:min-h-[36rem]"
      >
        <div className="bg-red p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="label">{products.consultation.label}</p>
            <span className="rounded-full bg-ink px-3 py-1 font-display text-xs font-bold text-white">
              30 min
            </span>
          </div>
          <h2 className="display-sm mt-3">{products.consultation.name}</h2>
          <p className="mt-1 text-sm leading-relaxed">
            {products.consultation.summary}
          </p>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="flex flex-wrap items-baseline gap-2">
            <span className="display-md">
              {formatINR(products.consultation.price)}
            </span>
            <span className="label text-ink-3">per session</span>
          </p>
          <p className="label mt-1 text-ink-3">
            Credited toward your project if you hire me within 30 days
          </p>
          <Features items={products.consultation.features} />
          <div className="mt-6 pt-2 lg:mt-auto">
            <ActionLink href={consultationHref} className="w-full">
              {products.consultation.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionLink>
          </div>
        </div>
      </article>
    </div>
  );
}
