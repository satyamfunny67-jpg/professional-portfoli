import type { Metadata } from "next";
import {
  ArrowUUpLeft,
  Check,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { PricingCards } from "@/components/pricing/PricingCards";
import { CompareTable } from "@/components/pricing/CompareTable";
import { ConsultationSteps } from "@/components/pricing/ConsultationSteps";
import { PricingFaq } from "@/components/pricing/PricingFaq";
import { StartProject } from "@/components/contact/StartProject";
import { Section } from "@/components/ui/Section";
import { cssVars } from "@/lib/css-vars";

const description =
  "Custom website build at ₹20,000 one-time, catalogue websites from ₹1,000 per month and 1-on-1 consultations at ₹2,999 per session.";

export const metadata: Metadata = {
  title: "Products & Pricing",
  description,
  alternates: { canonical: "/products-pricing/" },
  openGraph: {
    title: "Products & Pricing | Uttam Bhartiya",
    description,
    url: "/products-pricing/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Uttam Bhartiya — products and pricing",
      },
    ],
  },
  twitter: {
    title: "Products & Pricing | Uttam Bhartiya",
    description,
    images: ["/og.png"],
  },
};

const highlights = [
  { icon: Check, label: "All prices in INR" },
  { icon: ShieldCheck, label: "Secure Razorpay payment" },
  { icon: ArrowUUpLeft, label: "Consultation fee credited toward your project" },
];

export default function ProductsPricingPage() {
  return (
    <>
      <section className="pt-10 sm:pt-16 lg:pt-20">
        <div className="mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8">
          <p
            className="hero-enter font-mono text-xs uppercase tracking-[0.12em] text-ink-subtle"
            style={cssVars({ "--enter-delay": "0ms" })}
          >
            Products &amp; pricing
          </p>
          <h1
            className="hero-enter mt-4 max-w-4xl text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.035em]"
            style={cssVars({ "--enter-delay": "80ms" })}
          >
            Three ways to work together.
          </h1>
          <p
            className="hero-enter mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl"
            style={cssVars({ "--enter-delay": "160ms" })}
          >
            Straightforward prices, listed up front. Pick what fits your
            business — or book a consultation if you want to talk through an
            idea first.
          </p>
          <ul
            className="hero-enter mt-8 flex flex-wrap gap-2"
            style={cssVars({ "--enter-delay": "240ms" })}
          >
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-line px-3.5 font-mono text-xs uppercase tracking-[0.08em] text-ink-muted"
                >
                  <Icon
                    className="h-4 w-4 text-accent-text"
                    aria-hidden="true"
                  />
                  {item.label}
                </li>
              );
            })}
          </ul>

          <div
            className="hero-enter mt-12"
            style={cssVars({ "--enter-delay": "320ms" })}
          >
            <PricingCards />
          </div>
        </div>
      </section>

      <Section
        id="compare"
        index="01"
        eyebrow="Compare"
        title="Which one fits you?"
        lead="A quick side-by-side of the three options."
      >
        <CompareTable />
      </Section>

      <Section
        id="how-it-works"
        index="02"
        eyebrow="Consultation"
        title="How the 1-on-1 session works"
        lead="Thirty focused minutes with the engineer who would build your project."
      >
        <ConsultationSteps />
      </Section>

      <PricingFaq />

      <StartProject index="04" />
    </>
  );
}
