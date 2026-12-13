import type { Metadata } from "next";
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
  "All prices in INR",
  "Secure Razorpay payment",
  "Consultation fee credited toward your project",
];

export default function ProductsPricingPage() {
  return (
    <>
      <section className="px-5 pb-14 pt-10 text-center sm:px-8 sm:pb-20 sm:pt-14 lg:px-12 lg:pb-24 lg:pt-20">
        <div className="mx-auto w-full max-w-container">
          <p
            className="hero-enter label text-ink-2"
            style={cssVars({ "--enter-delay": "0ms" })}
          >
            Products &amp; pricing
          </p>

          <h1
            className="hero-enter display-xl mx-auto mt-6 max-w-[14ch] sm:mt-8"
            style={cssVars({ "--enter-delay": "80ms" })}
          >
            Three ways to{" "}
            <em className="italic font-normal">work together.</em>
          </h1>

          <p
            className="hero-enter lead mx-auto mt-6 max-w-2xl text-ink-2"
            style={cssVars({ "--enter-delay": "160ms" })}
          >
            Straightforward prices, listed up front. Pick what fits your
            business — or book a consultation if you want to talk through an
            idea first.
          </p>

          <ul
            className="hero-enter mt-6 flex flex-wrap justify-center gap-2"
            style={cssVars({ "--enter-delay": "240ms" })}
          >
            {highlights.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="products"
        aria-label="Products"
        className="border-t border-hairline px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20"
      >
        <div className="mx-auto w-full max-w-container">
          <PricingCards />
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
        title="How the session works"
        lead="Thirty focused minutes with the engineer who would build your project."
      >
        <ConsultationSteps />
      </Section>

      <PricingFaq />

      <StartProject index="04" />
    </>
  );
}
