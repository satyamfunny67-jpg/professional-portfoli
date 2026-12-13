import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/ui/Marquee";
import { Capabilities } from "@/components/home/Capabilities";
import { Work } from "@/components/home/Work";
import { Process } from "@/components/home/Process";
import { ProductsPreview } from "@/components/home/ProductsPreview";
import { FaqSection } from "@/components/home/FaqSection";
import { StartProject } from "@/components/contact/StartProject";
import { products, site, stack } from "@/data/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      email: `mailto:${site.contact.email}`,
      telephone: "+91-79920-81882",
      jobTitle:
        "Senior Web Developer, Software Engineer and UI/UX Designer",
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.city,
        addressRegion: site.location.region,
        postalCode: site.location.postalCode,
        addressCountry: site.location.countryCode,
      },
      sameAs: site.socials.map((social) => social.href),
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "React Native",
        "AI agents",
        "System design",
        "PostgreSQL",
        "MongoDB",
        "UI/UX design",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: "Uttam Bhartiya — Web Development & UI/UX Design",
      url: site.url,
      provider: { "@id": `${site.url}/#person` },
      areaServed: { "@type": "Country", name: "India" },
      priceRange: "₹₹",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Products & pricing",
        itemListElement: [
          {
            "@type": "Offer",
            name: products.website.name,
            description: products.website.summary,
            price: String(products.website.price),
            priceCurrency: "INR",
            url: `${site.url}/products-pricing/#website`,
          },
          {
            "@type": "Offer",
            name: products.catalogue.name,
            description: products.catalogue.summary,
            price: String(products.catalogue.terms[2].price),
            priceCurrency: "INR",
            url: `${site.url}/products-pricing/#catalogue`,
          },
          {
            "@type": "Offer",
            name: products.consultation.name,
            description: products.consultation.summary,
            price: String(products.consultation.price),
            priceCurrency: "INR",
            url: `${site.url}/products-pricing/#consultation`,
          },
        ],
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero />
      <div className="mt-12 sm:mt-16">
        <Marquee items={stack} />
      </div>
      <Capabilities />
      <Work />
      <Process />
      <ProductsPreview />
      <FaqSection />
      <StartProject index="06" />
    </>
  );
}
