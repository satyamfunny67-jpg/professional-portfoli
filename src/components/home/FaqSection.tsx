import { Section } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { ActionLink } from "@/components/ui/ActionLink";
import { homeFaqs, site } from "@/data/site";
import { mailtoHref } from "@/lib/utils";

export function FaqSection() {
  return (
    <Section
      id="faq"
      index="05"
      eyebrow="FAQ"
      title="Questions"
      lead="Short answers to what clients usually ask before getting started."
    >
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Accordion items={homeFaqs} />
        </div>
        <aside className="lg:col-span-4">
          <div className="border border-line bg-surface p-6">
            <h3 className="font-display text-lg font-bold tracking-tight">
              Still have a question?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Send it across — a quick message on WhatsApp or email is the
              fastest way to get a straight answer.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <ActionLink
                href={site.contact.whatsapp}
                variant="secondary"
                size="sm"
              >
                Ask on WhatsApp
              </ActionLink>
              <ActionLink
                href={mailtoHref("Question about your services")}
                variant="ghost"
                size="sm"
                className="border-line"
              >
                {site.contact.email}
              </ActionLink>
            </div>
          </div>
        </aside>
      </div>
    </Section>
  );
}
