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
    <section className="pt-10 sm:pt-16 lg:pt-20">
      <div className="mx-auto w-full max-w-container px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p
              className="hero-enter flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted"
              style={cssVars({ "--enter-delay": "0ms" })}
            >
              <span className="h-2 w-2 bg-success" aria-hidden="true" />
              Available for new projects
            </p>

            <h1
              className="hero-enter mt-6 text-[clamp(2.5rem,5.4vw,4.75rem)] font-extrabold leading-[1.02] tracking-[-0.035em]"
              style={cssVars({ "--enter-delay": "80ms" })}
            >
              Websites, apps and AI products built to{" "}
              <span className="text-accent-text">win customers.</span>
            </h1>

            <p
              className="hero-enter mt-6 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl"
              style={cssVars({ "--enter-delay": "160ms" })}
            >
              I&rsquo;m {site.name} — a senior web developer, software engineer
              and UI/UX designer. I design and build custom websites,
              production web apps, Android systems and AI automation for
              businesses, schools, NGOs and founders.
            </p>

            <div
              className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row"
              style={cssVars({ "--enter-delay": "240ms" })}
            >
              <ActionLink href="/products-pricing" size="lg">
                See products &amp; pricing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionLink>
              <ActionLink href={whatsappIntro} variant="secondary" size="lg">
                Chat on WhatsApp
              </ActionLink>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:justify-between">
            <div
              className="hero-enter border border-line bg-surface"
              style={cssVars({ "--enter-delay": "200ms" })}
            >
              <div className="flex items-start gap-5 p-5 sm:p-6">
                <Image
                  src="/images/avatar.webp"
                  alt="Illustrated portrait of Uttam Bhartiya"
                  width={480}
                  height={600}
                  priority
                  className="h-28 w-[89px] shrink-0 border border-line object-cover"
                />
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                    Profile
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">
                    {site.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Senior Web Developer, Software Engineer and UI/UX Designer.
                  </p>
                </div>
              </div>
              <dl className="divide-y divide-line border-t border-line text-sm">
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 px-5 py-3 sm:px-6">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                    Stack
                  </dt>
                  <dd>Next.js · React · TypeScript · Node.js</dd>
                </div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 px-5 py-3 sm:px-6">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                    Focus
                  </dt>
                  <dd>Websites · Web apps · Android · AI products</dd>
                </div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-4 px-5 py-3 sm:px-6">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                    Based in
                  </dt>
                  <dd>{site.location.city}, Uttar Pradesh, India</dd>
                </div>
              </dl>
            </div>

            <dl
              className="hero-enter grid grid-cols-2 border-l border-t border-line"
              style={cssVars({ "--enter-delay": "320ms" })}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col border-b border-r border-line bg-bg p-4 sm:p-5">
                  <dt className="order-2 mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-ink-muted">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-display text-2xl font-extrabold tracking-tight tabular-nums sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
