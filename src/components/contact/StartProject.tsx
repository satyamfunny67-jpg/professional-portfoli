import Image from "next/image";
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
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <BriefComposer />
        </div>

        <aside className="lg:col-span-5">
          <div className="border border-line bg-surface p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <Image
                src="/images/avatar.webp"
                alt=""
                width={96}
                height={120}
                className="h-16 w-[51px] shrink-0 border border-line object-cover"
              />
              <div>
                <p className="font-display text-lg font-bold tracking-tight">
                  {site.name}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  You talk directly to the person who builds it.
                </p>
              </div>
            </div>

            <dl className="mt-6 divide-y divide-line border-t border-line text-sm">
              <div className="py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                  Email
                </dt>
                <dd className="mt-1 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="text-ink transition-colors duration-150 hover:text-accent-text [overflow-wrap:anywhere]"
                  >
                    {site.contact.email}
                  </a>
                  <CopyButton
                    text={site.contact.email}
                    label="Copy email address"
                  />
                </dd>
              </div>
              <div className="py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href={site.contact.phoneHref}
                    className="text-ink transition-colors duration-150 hover:text-accent-text"
                  >
                    {site.contact.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                  WhatsApp
                </dt>
                <dd className="mt-1">
                  <a
                    href={site.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink transition-colors duration-150 hover:text-accent-text"
                  >
                    wa.me/917992081882
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                  Location
                </dt>
                <dd className="mt-1 text-ink">
                  {site.location.city}, {site.location.region}{" "}
                  {site.location.postalCode}, {site.location.country}
                </dd>
              </div>
            </dl>

            <SocialLinks className="mt-6" />
          </div>
        </aside>
      </div>
    </Section>
  );
}
