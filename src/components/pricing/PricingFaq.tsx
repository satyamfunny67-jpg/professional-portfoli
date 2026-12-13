import { Section } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { ActionLink } from "@/components/ui/ActionLink";
import { pricingFaqs, site } from "@/data/site";

export function PricingFaq() {
  return (
    <Section
      id="faq"
      index="03"
      eyebrow="FAQ"
      title="Pricing questions"
      lead="What is included, how the terms work, and how the consultation fee is handled."
    >
      <div className="mx-auto mt-10 max-w-3xl lg:mt-14">
        <Accordion items={pricingFaqs} />
        <div className="mt-10 text-center">
          <p className="text-ink-2">
            Not sure which one fits? Tell me what your business needs and I
            will point you to the right option — no obligation.
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ActionLink
              href={site.contact.whatsapp}
              variant="outline"
              size="sm"
            >
              Ask on WhatsApp
            </ActionLink>
            <ActionLink href="/#contact" variant="outline" size="sm">
              Send a project brief
            </ActionLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
