import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { consultationSteps } from "@/data/site";
import { consultationHref } from "@/lib/links";

export function ConsultationSteps() {
  return (
    <div className="mt-10">
      <ol className="grid border-l border-t border-line lg:grid-cols-3">
        {consultationSteps.map((item, index) => (
          <li key={item.step}>
            <Reveal delay={index * 60} className="flex h-full flex-col border-b border-r border-line bg-bg p-6">
              <span
                aria-hidden="true"
                className="font-display text-5xl font-extrabold leading-none tracking-tight text-accent-text"
              >
                {item.step}
              </span>
              <h3 className="mt-8 font-display text-xl font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal
        delay={180}
        className="mt-4 flex flex-col gap-6 border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-text">
            Project credit
          </p>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-ink">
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
