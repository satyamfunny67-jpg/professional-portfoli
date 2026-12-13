"use client";

import { useId, useState } from "react";
import { Plus } from "@phosphor-icons/react";
import type { Faq } from "@/data/site";
import { cn } from "@/lib/utils";

export function Accordion({ items }: { items: Faq[] }) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-ink">
      {items.map((item, index) => {
        const isOpen = open === index;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question} className="border-b border-hairline">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span className="display-sm">{item.question}</span>
                <Plus
                  className={cn("mt-1 h-5 w-5 shrink-0", isOpen && "rotate-45")}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid",
                isOpen ? "grid-rows-[1fr] visible" : "grid-rows-[0fr] invisible",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-[42rem] pb-6 leading-relaxed text-ink-2">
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
