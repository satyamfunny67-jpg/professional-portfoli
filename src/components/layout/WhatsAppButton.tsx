import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/data/site";

export function WhatsAppButton() {
  return (
    <aside aria-label="Quick contact">
      <a
        href={site.contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
        className="fixed bottom-4 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-ink bg-yellow text-ink shadow-[4px_4px_0_rgb(var(--ink))] transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 sm:bottom-6 sm:right-6"
      >
        <WhatsappLogo className="h-7 w-7" aria-hidden="true" />
      </a>
    </aside>
  );
}
