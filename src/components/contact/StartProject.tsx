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
      <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="glass p-6 sm:p-8 lg:col-span-7">
          <BriefComposer />
        </div>

        <aside className="lg:col-span-5">
          <div className="glass p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <Image
                src="/images/avatar.webp"
                alt=""
                width={96}
                height={120}
                className="h-16 w-[51px] shrink-0 rounded-xl border-2 border-ink object-cover"
              />
              <div>
                <p className="font-sans text-lg font-extrabold tracking-tight">
                  {site.name}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-2">
                  You talk directly to the person who builds it.
                </p>
              </div>
            </div>

            <dl className="mt-6 divide-y-2 divide-ink/15 border-t-2 border-ink text-sm">
              <div className="py-4">
                <dt className="label text-ink-3">Email</dt>
                <dd className="mt-1 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="font-semibold text-ink transition-colors duration-150 hover:text-blue [overflow-wrap:anywhere]"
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
                <dt className="label text-ink-3">Phone</dt>
                <dd className="mt-1">
                  <a
                    href={site.contact.phoneHref}
                    className="font-semibold text-ink transition-colors duration-150 hover:text-blue"
                  >
                    {site.contact.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="label text-ink-3">WhatsApp</dt>
                <dd className="mt-1">
                  <a
                    href={site.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-ink transition-colors duration-150 hover:text-blue"
                  >
                    wa.me/917992081882
                  </a>
                </dd>
              </div>
              <div className="py-4">
                <dt className="label text-ink-3">Location</dt>
                <dd className="mt-1 font-semibold text-ink">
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
