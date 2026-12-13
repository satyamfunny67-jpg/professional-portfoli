import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ActionLink } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { consultationSteps } from "@/data/site";
import { consultationHref } from "@/lib/links";
import { cn } from "@/lib/utils";

const tones = ["bg-blue", "bg-red", "bg-green"];

export function ConsultationSteps() {
  return (
    <div className="mt-8">
      <ol className="grid gap-4 lg:grid-cols-3">
        {consultationSteps.map((item, index) => (
          <li key={item.step}>
            <Reveal
              delay={index * 60}
              className="flex h-full min-h-[14rem] flex-col rounded-[1.25rem] bg-white p-6"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-full font-display text-lg font-extrabold text-ink",
                  tones[index % tones.length],
                )}
              >
                {item.step}
              </span>
              <h3 className="display-sm mt-5">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                {item.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal
        delay={240}
        className="tone-ink mt-4 flex flex-col gap-5 rounded-[1.25rem] bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <div>
          <p className="label text-white/70">Project credit</p>
          <p className="lead mt-2 max-w-2xl">
            Hire me within 30 days of the session and the ₹2,999 consultation
            fee is credited toward your project.
          </p>
        </div>
        <ActionLink href={consultationHref} variant="white" className="shrink-0">
          Book a session
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ActionLink>
      </Reveal>
    </div>
  );
}
