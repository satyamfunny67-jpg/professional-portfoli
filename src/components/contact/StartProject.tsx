import { Section } from "@/components/ui/Section";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { BriefComposer } from "@/components/contact/BriefComposer";
import { CopyButton } from "@/components/contact/CopyButton";
import { site } from "@/data/site";

interface StartProjectProps {
  index: string;
}

export function StartProject({ index }: StartProjectProps) {
  return (
    <Section
      id="contact"
      index={index}
      eyebrow="Contact"
      title="Start a project"
      lead="Tell me what you need — pick a service, add a short note, and send it on WhatsApp or by email."
    >
      <div className="mx-auto mt-10 max-w-2xl lg:mt-14">
        <BriefComposer />
      </div>

      <div className="mx-auto mt-14 max-w-3xl border-t border-hairline pt-10">
        <dl className="grid gap-8 text-center sm:grid-cols-3">
          <div>
            <dt className="label text-ink-3">Email</dt>
            <dd className="mt-2 flex flex-col items-center gap-2">
              <a
                href={`mailto:${site.contact.email}`}
                className="text-ink [overflow-wrap:anywhere]"
              >
                {site.contact.email}
              </a>
              <CopyButton
                text={site.contact.email}
                label="Copy email address"
              />
            </dd>
          </div>
          <div>
            <dt className="label text-ink-3">Phone</dt>
            <dd className="mt-2">
              <a href={site.contact.phoneHref} className="text-ink">
                {site.contact.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="label text-ink-3">WhatsApp</dt>
            <dd className="mt-2">
              <a
                href={site.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink"
              >
                wa.me/917992081882
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
        </dl>

        <div className="mt-8 text-center">
          <p className="label text-ink-3">Follow</p>
          <SocialLinks row className="mt-2" />
        </div>
      </div>
    </Section>
  );
}
