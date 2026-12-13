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
    <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ink-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="neu mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
            <Check
              className="h-3.5 w-3.5 text-ink"
              weight="bold"
              aria-hidden="true"
            />
          </span>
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
    <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
      <article
        id={products.website.id}
        className="glass relative flex scroll-mt-28 flex-col p-6 sm:p-8"
      >
        <span className="sticker absolute -right-3 -top-4 rotate-3 bg-red">
          Save {formatINR(savingsOnWebsite)}
        </span>
        <p className="label text-ink-3">{products.website.label}</p>
        <h2 className="mt-3 font-sans text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          {products.website.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">
          {products.website.summary}
        </p>
        <div className="mt-6 border-y-2 border-ink py-5">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="display text-5xl sm:text-6xl">
              {formatINR(products.website.price)}
            </span>
            <span className="label text-ink-3">one-time</span>
          </p>
          <p className="mt-2 text-xs font-semibold text-ink-3">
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
        className="glass flex scroll-mt-28 flex-col p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="label text-ink-3">{products.catalogue.label}</p>
          <span className="sticker bg-yellow">{term.note}</span>
        </div>
        <h2 className="mt-3 font-sans text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          {products.catalogue.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">
          {products.catalogue.summary}
        </p>

        <div
          role="group"
          aria-label="Choose a billing term"
          className="mt-6 grid grid-cols-3 gap-2.5"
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
                  "neu flex min-h-[64px] flex-col items-center justify-center rounded-2xl px-2 py-2 text-center text-ink",
                  selected && "is-pressed",
                )}
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em]">
                  {item.label}
                </span>
                <span className="mt-0.5 font-sans text-sm font-extrabold tabular-nums">
                  {formatINR(item.price)}
                </span>
              </button>
            );
          })}
        </div>

        <div key={term.id} className="price-in mt-5 border-y-2 border-ink py-5">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="display text-5xl sm:text-6xl">
              {formatINR(term.price)}
            </span>
            <span className="label text-ink-3">per month</span>
          </p>
          <p className="mt-2 text-xs font-semibold text-ink-3">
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
        className="glass flex scroll-mt-28 flex-col p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="label text-ink-3">{products.consultation.label}</p>
          <span className="sticker bg-white">30 min</span>
        </div>
        <h2 className="mt-3 font-sans text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
          {products.consultation.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">
          {products.consultation.summary}
        </p>
        <div className="mt-6 border-y-2 border-ink py-5">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="display text-5xl sm:text-6xl">
              {formatINR(products.consultation.price)}
            </span>
            <span className="label text-ink-3">per session</span>
          </p>
          <p className="mt-2 text-xs font-semibold text-ink-3">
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
