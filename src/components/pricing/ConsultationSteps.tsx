import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { consultationSteps } from "@/data/site";
import { consultationHref } from "@/lib/links";

export function ConsultationSteps() {
  return (
    <div className="mt-10">
      <ol className="grid gap-4 md:grid-cols-3">
        {consultationSteps.map((item, index) => (
          <li key={item.step}>
            <Reveal delay={index * 60} className="hud-panel flex h-full flex-col p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-accent font-mono text-xs font-semibold text-accent">
                  {item.step}
                </span>
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-3">
                {item.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal
        delay={240}
        className="hud-panel hud-panel-accent mt-4 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="hud-label text-accent">Project credit</p>
          <p className="lead mt-2 max-w-2xl">
            Hire me within 30 days of the session and the ₹2,999 consultation
            fee is credited toward your project.
          </p>
        </div>
        <ActionLink href={consultationHref} className="shrink-0">
          Book a session
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ActionLink>
      </Reveal>
    </div>
  );
}
