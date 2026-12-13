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
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Accordion items={pricingFaqs} />
        </div>
        <aside className="lg:col-span-4">
          <div className="border border-line bg-surface p-6">
            <h3 className="font-display text-lg font-bold tracking-tight">
              Not sure which one fits?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Tell me what your business needs and I will point you to the right
              option — no obligation.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <ActionLink
                href={site.contact.whatsapp}
                variant="secondary"
                size="sm"
              >
                Ask on WhatsApp
              </ActionLink>
              <ActionLink href="/#contact" variant="ghost" size="sm" className="border-line">
                Send a project brief
              </ActionLink>
            </div>
          </div>
        </aside>
      </div>
    </Section>
  );
}
