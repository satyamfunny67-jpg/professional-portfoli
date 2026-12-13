"use client";

import { useId, useState } from "react";
import { Check, EnvelopeSimple, WhatsappLogo } from "@phosphor-icons/react";
import { actionClasses } from "@/components/ui/ActionLink";
import { cn, mailtoHref, whatsappHref } from "@/lib/utils";

const services = [
  "Custom website",
  "Catalogue website",
  "1-on-1 consultation",
  "Web app",
  "Android app",
  "AI automation",
];

interface Errors {
  name?: string;
  services?: string;
}

export function BriefComposer() {
  const id = useId();
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [selected, setSelected] = useState<string[]>(["Custom website"]);
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  const toggle = (service: string) => {
    setSelected((current) =>
      current.includes(service)
        ? current.filter((item) => item !== service)
        : [...current, service],
    );
  };

  const compose = () => {
    const lines = [
      `Hi Uttam, I'm ${name.trim()}${
        business.trim() ? ` from ${business.trim()}` : ""
      }.`,
      `I'm interested in: ${selected.join(", ")}.`,
    ];
    if (note.trim()) lines.push("", note.trim());
    return lines.join("\n");
  };

  const send = (channel: "whatsapp" | "email") => {
    const next: Errors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (selected.length === 0) next.services = "Choose at least one service.";
    setErrors(next);

    if (Object.keys(next).length > 0) {
      setStatus("");
      return;
    }

    const message = compose();
    if (channel === "whatsapp") {
      window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
      setStatus("WhatsApp is open with your message — press send there.");
    } else {
      window.location.href = mailtoHref(
        `Project enquiry — ${name.trim()}`,
        message,
      );
      setStatus("Your email app is open with the message — press send there.");
    }
  };

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        send("whatsapp");
      }}
      className="border border-line bg-surface p-6 sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${id}-name`}
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted"
          >
            Your name <span className="text-accent-text">*</span>
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-required="true"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            placeholder="Aarav Sharma"
            className={cn(
              "mt-2 h-12 w-full border bg-bg px-3 text-base text-ink transition-colors duration-150 placeholder:text-ink-subtle",
              errors.name ? "border-danger" : "border-line focus:border-accent",
            )}
          />
          {errors.name ? (
            <p
              id={`${id}-name-error`}
              role="alert"
              className="mt-2 text-sm text-danger"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${id}-business`}
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted"
          >
            Business or organisation{" "}
            <span className="text-ink-subtle">(optional)</span>
          </label>
          <input
            id={`${id}-business`}
            name="organization"
            type="text"
            autoComplete="organization"
            value={business}
            onChange={(event) => setBusiness(event.target.value)}
            placeholder="Sharma Foods Pvt Ltd"
            className="mt-2 h-12 w-full border border-line bg-bg px-3 text-base text-ink transition-colors duration-150 placeholder:text-ink-subtle focus:border-accent"
          />
        </div>
      </div>

      <fieldset
        className="mt-6"
        aria-describedby={errors.services ? `${id}-services-error` : undefined}
      >
        <legend className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
          What do you need? <span className="text-accent-text">*</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {services.map((service) => {
            const active = selected.includes(service);
            return (
              <button
                key={service}
                type="button"
                aria-pressed={active}
                onClick={() => toggle(service)}
                className={cn(
                  "inline-flex min-h-[44px] items-center gap-2 border px-3.5 font-mono text-xs uppercase tracking-[0.08em] transition-colors duration-150",
                  active
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-line text-ink-muted hover:border-line-strong hover:text-ink",
                )}
              >
                {active ? (
                  <Check className="h-3.5 w-3.5" weight="bold" aria-hidden="true" />
                ) : null}
                {service}
              </button>
            );
          })}
        </div>
        {errors.services ? (
          <p
            id={`${id}-services-error`}
            role="alert"
            className="mt-2 text-sm text-danger"
          >
            {errors.services}
          </p>
        ) : null}
      </fieldset>

      <div className="mt-6">
        <label
          htmlFor={`${id}-note`}
          className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted"
        >
          Short note <span className="text-ink-subtle">(optional)</span>
        </label>
        <textarea
          id={`${id}-note`}
          name="note"
          rows={4}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          aria-describedby={`${id}-note-hint`}
          placeholder="A sentence or two about your project, timeline or budget."
          className="mt-2 w-full border border-line bg-bg p-3 text-base leading-relaxed text-ink transition-colors duration-150 placeholder:text-ink-subtle focus:border-accent"
        />
        <p id={`${id}-note-hint`} className="mt-2 text-xs text-ink-subtle">
          Your message opens in WhatsApp or your email app — nothing is stored
          on this site.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className={actionClasses("primary", "md")}>
          <WhatsappLogo className="h-4 w-4" aria-hidden="true" />
          Send on WhatsApp
        </button>
        <button
          type="button"
          onClick={() => send("email")}
          className={actionClasses("secondary", "md")}
        >
          <EnvelopeSimple className="h-4 w-4" aria-hidden="true" />
          Send by email
        </button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="mt-4 min-h-[1.5rem] text-sm text-ink-muted"
      >
        {status}
      </p>
    </form>
  );
}
