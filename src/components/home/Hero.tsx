import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ActionLink } from "@/components/ui/ActionLink";
import { site, stats } from "@/data/site";
import { cssVars } from "@/lib/css-vars";
import { whatsappHref } from "@/lib/utils";

const whatsappIntro = whatsappHref(
  "Hi Uttam, I found your website and would like to discuss a project.",
);

export function Hero() {
  return (
    <section className="px-4 pb-4 pt-8 sm:px-6 sm:pt-12 lg:px-8 lg:pt-16">
      <div className="mx-auto w-full max-w-container">
        <div
          className="hero-enter flex flex-wrap items-center gap-3"
          style={cssVars({ "--enter-delay": "0ms" })}
        >
          <span className="sticker bg-white">
            <span className="h-2.5 w-2.5 rounded-full bg-red" aria-hidden="true" />
            Available for new projects
          </span>
          <span className="label text-ink-3">
            Chitrakoot Dham, Uttar Pradesh — India
          </span>
        </div>

        <h1
          className="hero-enter display mt-6 text-[clamp(2.4rem,12.2vw,11.2rem)]"
          style={cssVars({ "--enter-delay": "80ms" })}
        >
          <span className="block">Websites, apps</span>
          <span className="block">&amp; AI products</span>
          <span className="mt-3 block font-sans text-[0.42em] font-extrabold normal-case leading-[1.05] tracking-[-0.04em] sm:text-[0.46em]">
            built to{" "}
            <span className="serif-accent text-[1.3em] text-red-ink">
              win customers.
            </span>
          </span>
        </h1>

        <div className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:items-end">
          <div
            className="hero-enter lg:col-span-6"
            style={cssVars({ "--enter-delay": "160ms" })}
          >
            <p className="glass-soft max-w-xl p-5 text-lg leading-relaxed text-ink-2 sm:p-6 sm:text-xl">
              I&rsquo;m {site.name} — a senior web developer, software engineer
              and UI/UX designer. I design and build custom websites,
              production web apps, Android systems and AI automation for
              businesses, schools, NGOs and founders.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ActionLink href="/products-pricing" size="lg">
                See products &amp; pricing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionLink>
              <ActionLink href={whatsappIntro} variant="secondary" size="lg">
                Chat on WhatsApp
              </ActionLink>
            </div>
          </div>

          <div
            className="hero-enter lg:col-span-6"
            style={cssVars({ "--enter-delay": "240ms" })}
          >
            <div className="glass relative p-5 sm:p-6">
              <span className="sticker absolute -right-3 -top-4 -rotate-6 bg-yellow">
                Senior engineer
              </span>
              <div className="flex items-start gap-5">
                <Image
                  src="/images/avatar.webp"
                  alt="Illustrated portrait of Uttam Bhartiya"
                  width={480}
                  height={600}
                  priority
                  className="h-28 w-[89px] shrink-0 rounded-2xl border-[3px] border-ink object-cover shadow-[4px_4px_0_rgb(var(--ink))] sm:h-32 sm:w-[102px]"
                />
                <div className="min-w-0">
                  <p className="label text-ink-3">Profile</p>
                  <h2 className="mt-1 font-sans text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {site.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-2 sm:text-base">
                    Senior Web Developer, Software Engineer and UI/UX Designer.
                  </p>
                </div>
              </div>
              <dl className="mt-5 grid gap-4 border-t-2 border-ink pt-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="label text-ink-3">Stack</dt>
                  <dd className="mt-1 font-semibold">
                    Next.js · React · TypeScript · Node.js
                  </dd>
                </div>
                <div>
                  <dt className="label text-ink-3">Focus</dt>
                  <dd className="mt-1 font-semibold">
                    Websites · Apps · Android · AI
                  </dd>
                </div>
                <div>
                  <dt className="label text-ink-3">Based in</dt>
                  <dd className="mt-1 font-semibold">
                    Chitrakoot Dham (Karwi), UP
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <dl
          className="hero-enter mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6"
          style={cssVars({ "--enter-delay": "320ms" })}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="neu rounded-2xl p-5">
              <dt className="label text-ink-3">{stat.label}</dt>
              <dd className="display mt-2 text-4xl sm:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
