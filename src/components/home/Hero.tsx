import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ActionLink } from "@/components/ui/ActionLink";
import { HeroArt } from "@/components/ui/HeroArt";
import { site, stack, stats } from "@/data/site";
import { cssVars } from "@/lib/css-vars";
import { cn, whatsappHref } from "@/lib/utils";

const whatsappIntro = whatsappHref(
  "Hi Uttam, I found your website and would like to discuss a project.",
);

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-container px-4 sm:px-6">
      <div className="block bg-paper">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p
              className="hero-enter label"
              style={cssVars({ "--enter-delay": "0ms" })}
            >
              {site.roles.join(" · ")}
            </p>
            <h1
              className="hero-enter display-xl mt-4"
              style={cssVars({ "--enter-delay": "80ms" })}
            >
              Websites, apps and AI products,{" "}
              <span className="rounded-2xl bg-yellow px-2">engineered</span> to
              win customers.
            </h1>
            <p
              className="hero-enter lead mt-4 max-w-xl text-ink-2"
              style={cssVars({ "--enter-delay": "160ms" })}
            >
              I&rsquo;m {site.name}. I design and build custom websites,
              production web apps, Android systems and AI automation for
              businesses, schools, NGOs and founders — from the first wireframe
              to the deployed product.
            </p>
            <div
              className="hero-enter mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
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
          </div>

          <div
            className="hero-enter lg:col-span-5"
            style={cssVars({ "--enter-delay": "200ms" })}
          >
            <div className="rounded-[1.75rem] bg-blue p-4 sm:p-6">
              <HeroArt className="h-auto w-full" />
            </div>
          </div>
        </div>

        <dl
          className="hero-enter mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          style={cssVars({ "--enter-delay": "320ms" })}
        >
          {stats.map((stat) => (
            <div key={stat.label} className={cn("rounded-2xl p-5", stat.tone)}>
              <dd className="display-md">{stat.value}</dd>
              <dt className="label mt-1">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <ul
          className="hero-enter mt-6 flex flex-wrap gap-2"
          style={cssVars({ "--enter-delay": "400ms" })}
          aria-label="Technologies I work with"
        >
          {stack.map((item) => (
            <li key={item} className="chip">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
