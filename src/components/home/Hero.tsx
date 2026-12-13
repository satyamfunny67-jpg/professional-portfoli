import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ActionLink } from "@/components/ui/ActionLink";
import { site, stack, stats } from "@/data/site";
import { cssVars } from "@/lib/css-vars";
import { whatsappHref } from "@/lib/utils";

const whatsappIntro = whatsappHref(
  "Hi Uttam, I found your website and would like to discuss a project.",
);

export function Hero() {
  return (
    <section className="px-5 pb-12 pt-10 text-center sm:px-8 sm:pb-14 sm:pt-14 lg:px-12 lg:pb-16 lg:pt-16">
      <div className="mx-auto w-full max-w-container">
        <p
          className="hero-enter label text-ink-2"
          style={cssVars({ "--enter-delay": "0ms" })}
        >
          {site.roles.join(" · ")}
        </p>

        <h1
          className="hero-enter display-xl mx-auto mt-5 max-w-[14ch]"
          style={cssVars({ "--enter-delay": "80ms" })}
        >
          Websites, apps and AI products, built to{" "}
          <em className="italic font-normal">win customers.</em>
        </h1>

        <p
          className="hero-enter lead mx-auto mt-5 max-w-2xl text-ink-2"
          style={cssVars({ "--enter-delay": "160ms" })}
        >
          I&rsquo;m {site.name}. I design and build custom websites,
          production web apps, Android systems and AI automation for
          businesses, schools, NGOs and founders — from the first wireframe to
          the deployed product.
        </p>

        <div
          className="hero-enter mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={cssVars({ "--enter-delay": "240ms" })}
        >
          <ActionLink href="/products-pricing" size="lg">
            See products &amp; pricing
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ActionLink>
          <ActionLink href={whatsappIntro} variant="outline" size="lg">
            Chat on WhatsApp
          </ActionLink>
        </div>

        <dl
          className="hero-enter mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-4"
          style={cssVars({ "--enter-delay": "320ms" })}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-paper p-4 sm:p-5">
              <dd className="display-md">{stat.value}</dd>
              <dt className="label mt-1 text-ink-3">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <ul
          className="hero-enter label mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-x-6 gap-y-1 text-ink-3"
          style={cssVars({ "--enter-delay": "400ms" })}
          aria-label="Technologies I work with"
        >
          {stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
