import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { consultationSteps } from "@/data/site";
import { consultationHref } from "@/lib/links";

export function ConsultationSteps() {
  return (
    <div className="mx-auto mt-10 max-w-4xl lg:mt-14">
      <ol className="grid gap-6 md:grid-cols-3">
        {consultationSteps.map((item, index) => (
          <li key={item.step}>
            <Reveal
              delay={index * 60}
              className="card mx-auto flex h-full aspect-[4/5] w-full max-w-[19rem] flex-col p-6 md:max-w-none"
            >
              <span aria-hidden="true" className="display-md">
                {item.step}
              </span>
              <h3 className="display-sm mt-8">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">
                {item.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal
        delay={240}
        className="tone-invert mt-8 flex flex-col items-center gap-4 bg-paper p-6 text-center sm:p-8"
      >
        <p className="label text-ink-3">Project credit</p>
        <p className="lead max-w-2xl">
          Hire me within 30 days of the session and the ₹2,999 consultation
          fee is credited toward your project.
        </p>
        <ActionLink href={consultationHref}>
          Book a session
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ActionLink>
      </Reveal>
    </div>
  );
}
