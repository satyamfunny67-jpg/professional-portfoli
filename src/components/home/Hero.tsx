import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ActionLink } from "@/components/ui/ActionLink";
import { RobotArm } from "@/components/ui/RobotArm";
import { site, stats } from "@/data/site";
import { cssVars } from "@/lib/css-vars";
import { whatsappHref } from "@/lib/utils";

const whatsappIntro = whatsappHref(
  "Hi Uttam, I found your website and would like to discuss a project.",
);

export function Hero() {
  return (
    <section className="px-5 pb-14 pt-10 sm:px-8 lg:px-12 lg:pb-20 lg:pt-14">
      <div className="mx-auto grid w-full max-w-container gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-7">
          <p
            className="hud-label hero-enter flex items-center gap-2"
            style={cssVars({ "--enter-delay": "0ms" })}
          >
            <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
            System online — accepting projects
          </p>

          <h1
            className="hero-enter mt-5 font-display text-[clamp(2.5rem,5.2vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.03em]"
            style={cssVars({ "--enter-delay": "80ms" })}
          >
            Websites, apps and AI products,{" "}
            <span className="text-accent">engineered</span> to win customers.
          </h1>

          <p
            className="hero-enter lead mt-6 max-w-xl text-text-2"
            style={cssVars({ "--enter-delay": "160ms" })}
          >
            I&rsquo;m {site.name} — a senior web developer, software engineer
            and UI/UX designer. I design and build custom websites, production
            web apps, Android systems and AI automation for businesses,
            schools, NGOs and founders.
          </p>

          <div
            className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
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

          <dl
            className="hero-enter mt-10 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4"
            style={cssVars({ "--enter-delay": "320ms" })}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="bg-bg/90 p-4">
                <dd className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {stat.value}
                </dd>
                <dt className="hud-label mt-1 text-[11px]">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div
            className="hud-panel hero-enter relative overflow-hidden p-4 sm:p-5"
            style={cssVars({ "--enter-delay": "200ms" })}
          >
            <div className="flex items-center justify-between border-b border-line pb-3">
              <span className="hud-label">ARM-06 // Six-axis</span>
              <span className="hud-label text-accent">Active</span>
            </div>
            <div className="relative">
              <RobotArm />
              <span className="scan-line" aria-hidden="true" />
            </div>
            <div className="flex items-center justify-between border-t border-line pt-3">
              <span className="hud-label">X 318.0 · Y 150.0 · Z 088.4</span>
              <span className="hud-label">Rev 2.6</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
