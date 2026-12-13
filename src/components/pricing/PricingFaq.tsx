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
      tone="white"
    >
      <div className="mt-8 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-[1.25rem] bg-tint p-6">
            <h3 className="display-sm">Not sure which one fits?</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">
              Tell me what your business needs and I will point you to the right
              option — no obligation.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row lg:flex-col">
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
        <div className="lg:col-span-8">
          <Accordion items={pricingFaqs} />
        </div>
      </div>
    </Section>
  );
}
