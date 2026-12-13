"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  Copy,
  EnvelopeSimple,
  House,
  MagnifyingGlass,
  Moon,
  PaperPlaneTilt,
  Phone,
  Question,
  Steps,
  Tag,
  WhatsappLogo,
  Wrench,
} from "@phosphor-icons/react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords: string;
  icon: typeof House;
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);

  const close = () => dialogRef.current?.close();

  const items = useMemo<PaletteItem[]>(() => {
    const go = (href: string) => () => {
      close();
      router.push(href);
    };
    const openExternal = (href: string) => () => {
      close();
      window.open(href, "_blank", "noopener,noreferrer");
    };

    return [
      {
        id: "home",
        group: "Navigate",
        label: "Home",
        keywords: "home index start",
        icon: House,
        run: go("/"),
      },
      {
        id: "pricing",
        group: "Navigate",
        label: "Products & Pricing",
        keywords: "products pricing plans cost website catalogue consultation",
        icon: Tag,
        run: go("/products-pricing"),
      },
      {
        id: "work",
        group: "Jump to",
        label: "Selected work",
        keywords: "projects portfolio clients work",
        icon: Briefcase,
        run: go("/#work"),
      },
      {
        id: "capabilities",
        group: "Jump to",
        label: "What I build",
        keywords: "services capabilities web android ai databases",
        icon: Wrench,
        run: go("/#capabilities"),
      },
      {
        id: "process",
        group: "Jump to",
        label: "How a project runs",
        keywords: "process steps timeline",
        icon: Steps,
        run: go("/#process"),
      },
      {
        id: "faq",
        group: "Jump to",
        label: "Questions",
        keywords: "faq questions answers help",
        icon: Question,
        run: go("/#faq"),
      },
      {
        id: "contact",
        group: "Jump to",
        label: "Start a project",
        keywords: "contact hire enquiry brief message",
        icon: PaperPlaneTilt,
        run: go("/#contact"),
      },
      {
        id: "whatsapp",
        group: "Contact",
        label: "Chat on WhatsApp",
        hint: "New tab",
        keywords: "whatsapp chat message phone",
        icon: WhatsappLogo,
        run: openExternal(site.contact.whatsapp),
      },
      {
        id: "email",
        group: "Contact",
        label: "Send an email",
        keywords: "email mail message",
        icon: EnvelopeSimple,
        run: () => {
          close();
          window.location.href = `mailto:${site.contact.email}`;
        },
      },
      {
        id: "call",
        group: "Contact",
        label: `Call ${site.contact.phoneDisplay}`,
        keywords: "call phone number",
        icon: Phone,
        run: () => {
          close();
          window.location.href = site.contact.phoneHref;
        },
      },
      {
        id: "copy",
        group: "Contact",
        label: copied ? "Email address copied" : "Copy email address",
        keywords: "copy email address clipboard",
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(site.contact.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        },
      },
      {
        id: "theme",
        group: "Preferences",
        label: "Toggle colour theme",
        keywords: "theme dark light mode colour",
        icon: Moon,
        run: () => {
          window.dispatchEvent(new Event("ub:toggle-theme"));
        },
      },
    ];
  }, [router, copied]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) =>
      `${item.label} ${item.keywords} ${item.group}`
        .toLowerCase()
        .includes(needle),
    );
  }, [items, query]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    const node = listRef.current?.querySelector<HTMLElement>(
      `[data-index="${active}"]`,
    );
    node?.scrollIntoView({ block: "nearest" });
  }, [active]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const open = () => {
      if (dialog.open) return;
      setQuery("");
      setActive(0);
      dialog.showModal();
      inputRef.current?.focus();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.open) dialog.close();
        else open();
      }
    };

    const onClose = () => {
      setQuery("");
      setActive(0);
    };

    dialog.addEventListener("close", onClose);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("ub:open-palette", open);

    return () => {
      dialog.removeEventListener("close", onClose);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("ub:open-palette", open);
    };
  }, []);

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => (results.length ? (index + 1) % results.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) =>
        results.length ? (index - 1 + results.length) % results.length : 0,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      results[active]?.run();
    }
  };

  let lastGroup = "";

  return (
    <dialog
      ref={dialogRef}
      aria-label="Quick actions"
      onClick={(event) => {
        if (event.target === dialogRef.current) close();
      }}
      className="m-auto w-[min(92vw,38rem)] max-w-none border border-line-strong bg-surface p-0 text-ink backdrop:bg-black/70"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <MagnifyingGlass
          className="h-4 w-4 shrink-0 text-ink-subtle"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={onInputKeyDown}
          placeholder="Search pages and actions"
          aria-label="Search pages and actions"
          autoComplete="off"
          className="h-14 w-full bg-transparent text-base outline-none placeholder:text-ink-subtle focus-visible:outline-none"
        />
        <button
          type="button"
          onClick={close}
          className="border border-line px-2 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle transition-colors duration-150 hover:text-ink"
        >
          Esc
        </button>
      </div>

      <div
        id="palette-results"
        ref={listRef}
        className="max-h-[min(60vh,26rem)] overflow-y-auto p-2"
      >
        <p className="sr-only" aria-live="polite">
          {results.length} results
        </p>
        {results.length === 0 ? (
          <p className="px-3 py-6 text-sm text-ink-muted">
            No matches. Try “pricing”, “whatsapp” or “email”.
          </p>
        ) : (
          <ul>
            {results.map((item, index) => {
              const showGroup = item.group !== lastGroup;
              lastGroup = item.group;
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  {showGroup ? (
                    <p
                      aria-hidden="true"
                      className="px-3 pb-1 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle"
                    >
                      {item.group}
                    </p>
                  ) : null}
                  <button
                    type="button"
                    data-index={index}
                    onMouseEnter={() => setActive(index)}
                    onClick={item.run}
                    className={cn(
                      "flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm",
                      index === active
                        ? "bg-surface-3 text-ink"
                        : "text-ink-muted",
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="flex-1">{item.label}</span>
                    {item.hint ? (
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-ink-subtle"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle">
        <span>↑↓ move · Enter open</span>
        <span>Esc close</span>
      </div>
    </dialog>
  );
}
