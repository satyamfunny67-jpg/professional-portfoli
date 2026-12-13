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
  { icon: Check, label: "All prices in INR", color: "bg-white" },
  { icon: ShieldCheck, label: "Secure Razorpay payment", color: "bg-yellow" },
  {
    icon: ArrowUUpLeft,
    label: "Consultation fee credited toward your project",
    color: "bg-pink",
  },
];

export default function ProductsPricingPage() {
  return (
    <>
      <section className="px-4 pb-4 pt-8 sm:px-6 sm:pt-12 lg:px-8 lg:pt-16">
        <div className="mx-auto w-full max-w-container">
          <div
            className="hero-enter flex flex-wrap items-center gap-3"
            style={cssVars({ "--enter-delay": "0ms" })}
          >
            <span className="sticker bg-yellow">Products &amp; pricing</span>
            <span className="label text-ink-3">Transparent · Up front</span>
          </div>

          <h1
            className="hero-enter display mt-6 text-[clamp(2.5rem,9vw,8rem)]"
            style={cssVars({ "--enter-delay": "80ms" })}
          >
            <span className="block">Three ways to</span>
            <span className="serif-accent block text-[0.86em] text-red-ink">
              work together.
            </span>
          </h1>

          <p
            className="hero-enter glass-soft mt-6 max-w-2xl p-5 text-lg leading-relaxed text-ink-2 sm:p-6 sm:text-xl"
            style={cssVars({ "--enter-delay": "160ms" })}
          >
            Straightforward prices, listed up front. Pick what fits your
            business — or book a consultation if you want to talk through an
            idea first.
          </p>

          <ul
            className="hero-enter mt-6 flex flex-wrap gap-3"
            style={cssVars({ "--enter-delay": "240ms" })}
          >
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label} className={`sticker ${item.color}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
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
