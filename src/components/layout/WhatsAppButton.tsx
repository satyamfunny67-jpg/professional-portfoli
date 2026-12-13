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
        className="fixed bottom-4 right-4 z-30 flex h-12 w-12 items-center justify-center border border-line-strong bg-surface text-ink transition-colors duration-150 hover:border-accent hover:text-accent-text sm:bottom-6 sm:right-6"
      >
        <WhatsappLogo className="h-6 w-6" aria-hidden="true" />
      </a>
    </aside>
  );
}
