import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { consultationSteps } from "@/data/site";
import { consultationHref } from "@/lib/links";

export function ConsultationSteps() {
  return (
    <div className="mt-10">
      <ol className="grid gap-6 lg:grid-cols-3">
        {consultationSteps.map((item, index) => (
          <li key={item.step}>
            <Reveal delay={index * 60} className="glass flex h-full flex-col p-6">
              <span
                aria-hidden="true"
                className="display outline-type text-7xl"
              >
                {item.step}
              </span>
              <h3 className="mt-6 font-sans text-2xl font-extrabold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">
                {item.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal
        delay={180}
        className="brutal mt-6 flex flex-col gap-6 bg-yellow p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <div>
          <span className="sticker bg-white">Project credit</span>
          <p className="mt-3 max-w-2xl text-base font-semibold leading-relaxed text-ink sm:text-lg">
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
