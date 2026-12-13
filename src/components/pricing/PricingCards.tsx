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
    <ul className="mt-6 space-y-2.5 text-sm leading-snug text-text-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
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
        className="hud-panel hud-panel-accent flex scroll-mt-24 flex-col p-6 lg:min-h-[42rem]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
          <span className="hud-label">PLAN-01</span>
          <span className="hud-label text-accent">
            Save {formatINR(savingsOnWebsite)}
          </span>
        </div>
        <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight">
          {products.website.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-text-3">
          {products.website.summary}
        </p>
        <div className="mt-6 border-y border-line py-5">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="plan-price">
              {formatINR(products.website.price)}
            </span>
            <span className="hud-label">one-time</span>
          </p>
          <p className="hud-label mt-2">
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
        className="hud-panel flex scroll-mt-24 flex-col p-6 lg:min-h-[42rem]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
          <span className="hud-label">PLAN-02</span>
          <span className="hud-label text-accent">{term.note}</span>
        </div>
        <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight">
          {products.catalogue.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-text-3">
          {products.catalogue.summary}
        </p>

        <div
          role="group"
          aria-label="Choose a billing term"
          className="mt-6 grid grid-cols-3 border border-line"
        >
          {products.catalogue.terms.map((item, index) => {
            const selected = item.id === term.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setTermId(item.id)}
                className={cn(
                  "flex min-h-[56px] flex-col items-center justify-center gap-1 px-2 py-2 text-center transition-colors duration-150",
                  index > 0 && "border-l border-line",
                  selected
                    ? "bg-accent text-accent-ink"
                    : "text-text-2 hover:text-text",
                )}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.08em]">
                  {item.label}
                </span>
                <span className="font-display text-sm font-bold tabular-nums">
                  {formatINR(item.price)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 border-b border-line pb-5">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="plan-price">{formatINR(term.price)}</span>
            <span className="hud-label">per month</span>
          </p>
          <p className="hud-label mt-2">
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
        className="hud-panel flex scroll-mt-24 flex-col p-6 lg:min-h-[42rem]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
          <span className="hud-label">PLAN-03</span>
          <span className="hud-label text-accent">30 min</span>
        </div>
        <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight">
          {products.consultation.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-text-3">
          {products.consultation.summary}
        </p>
        <div className="mt-6 border-y border-line py-5">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="plan-price">
              {formatINR(products.consultation.price)}
            </span>
            <span className="hud-label">per session</span>
          </p>
          <p className="hud-label mt-2">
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
