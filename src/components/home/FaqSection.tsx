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
      tone="green"
    >
      <div className="mt-8 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-[1.25rem] bg-white p-6">
            <h3 className="display-sm">Still have a question?</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">
              Send it across — a quick message on WhatsApp or email is the
              fastest way to get a straight answer.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row lg:flex-col">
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
        <div className="lg:col-span-8">
          <Accordion items={homeFaqs} />
        </div>
      </div>
    </Section>
  );
}
