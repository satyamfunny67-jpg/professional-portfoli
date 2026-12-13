"use client";

import { useId, useState } from "react";
import { Plus } from "@phosphor-icons/react";
import type { Faq } from "@/data/site";
import { cn } from "@/lib/utils";

export function Accordion({ items }: { items: Faq[] }) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = open === index;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question} className="brutal overflow-hidden">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
              >
                <span className="font-sans text-lg font-extrabold leading-snug tracking-tight sm:text-xl">
                  {item.question}
                </span>
                <span
                  className={cn(
                    "neu flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
                    isOpen && "is-pressed",
                  )}
                  aria-hidden="true"
                >
                  <Plus
                    className={cn(
                      "h-5 w-5 transition-transform duration-200 ease-out",
                      isOpen && "rotate-45",
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-[grid-template-rows,visibility] duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] visible" : "grid-rows-[0fr] invisible",
              )}
            >
              <div className="overflow-hidden">
                <p className="border-t-[3px] border-ink px-5 py-5 text-base leading-relaxed text-ink-2 sm:px-6">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
