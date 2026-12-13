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
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="label block text-ink-2">
            Your name <span className="text-red-ink">*</span>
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
              "neu-inset mt-2 h-12 w-full rounded-xl px-3.5 text-base font-medium text-ink placeholder:text-ink-3",
              errors.name && "border-danger",
            )}
          />
          {errors.name ? (
            <p
              id={`${id}-name-error`}
              role="alert"
              className="mt-2 text-sm font-semibold text-danger"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${id}-business`} className="label block text-ink-2">
            Business or organisation{" "}
            <span className="text-ink-3">(optional)</span>
          </label>
          <input
            id={`${id}-business`}
            name="organization"
            type="text"
            autoComplete="organization"
            value={business}
            onChange={(event) => setBusiness(event.target.value)}
            placeholder="Sharma Foods Pvt Ltd"
            className="neu-inset mt-2 h-12 w-full rounded-xl px-3.5 text-base font-medium text-ink placeholder:text-ink-3"
          />
        </div>
      </div>

      <fieldset
        className="mt-6"
        aria-describedby={errors.services ? `${id}-services-error` : undefined}
      >
        <legend className="label text-ink-2">
          What do you need? <span className="text-red-ink">*</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {services.map((service) => {
            const active = selected.includes(service);
            return (
              <button
                key={service}
                type="button"
                aria-pressed={active}
                onClick={() => toggle(service)}
                className="neu flex min-h-[44px] items-center gap-2 rounded-full px-4 font-mono text-xs font-bold uppercase tracking-[0.08em] text-ink"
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
            className="mt-2 text-sm font-semibold text-danger"
          >
            {errors.services}
          </p>
        ) : null}
      </fieldset>

      <div className="mt-6">
        <label htmlFor={`${id}-note`} className="label block text-ink-2">
          Short note <span className="text-ink-3">(optional)</span>
        </label>
        <textarea
          id={`${id}-note`}
          name="note"
          rows={4}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          aria-describedby={`${id}-note-hint`}
          placeholder="A sentence or two about your project, timeline or budget."
          className="neu-inset mt-2 w-full rounded-xl p-3.5 text-base font-medium leading-relaxed text-ink placeholder:text-ink-3"
        />
        <p id={`${id}-note-hint`} className="mt-2 text-xs font-medium text-ink-3">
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
        className="mt-4 min-h-[1.5rem] text-sm font-medium text-ink-2"
      >
        {status}
      </p>
    </form>
  );
}
