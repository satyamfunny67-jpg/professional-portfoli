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
      tone="white"
    >
      <div className="mt-8 grid gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="rounded-[1.25rem] bg-yellow p-6">
            <h3 className="display-sm">
              You talk directly to the person who builds it.
            </h3>
          </div>

          <div className="rounded-[1.25rem] bg-tint p-6">
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="label text-ink-3">Email</dt>
                <dd className="mt-1 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="font-bold text-ink [overflow-wrap:anywhere]"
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
                <dd className="mt-1">
                  <a href={site.contact.phoneHref} className="font-bold text-ink">
                    {site.contact.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-ink-3">WhatsApp</dt>
                <dd className="mt-1">
                  <a
                    href={site.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-ink"
                  >
                    wa.me/917992081882
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label text-ink-3">Location</dt>
                <dd className="mt-1 font-bold text-ink">
                  {site.location.city}, {site.location.region}{" "}
                  {site.location.postalCode}, {site.location.country}
                </dd>
              </div>
            </dl>
          </div>

          <div className="tone-ink rounded-[1.25rem] bg-ink p-6 text-white">
            <h3 className="label text-white/70">Follow</h3>
            <SocialLinks className="mt-1" />
          </div>
        </div>

        <div className="rounded-[1.25rem] bg-tint p-6 sm:p-8 lg:col-span-7">
          <BriefComposer />
        </div>
      </div>
    </Section>
  );
}
