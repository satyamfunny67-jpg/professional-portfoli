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
      <div className="mx-auto mt-10 max-w-3xl">
        <Accordion items={homeFaqs} />
        <div className="mt-10 text-center">
          <p className="text-ink-2">
            Still have a question? Send it across — a quick message on WhatsApp
            or email is the fastest way to get a straight answer.
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ActionLink
              href={site.contact.whatsapp}
              variant="outline"
              size="sm"
            >
              Ask on WhatsApp
            </ActionLink>
            <ActionLink
              href={mailtoHref("Question about your services")}
              variant="outline"
              size="sm"
            >
              Send an email
            </ActionLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
