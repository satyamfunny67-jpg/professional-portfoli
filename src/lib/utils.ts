import { site } from "@/data/site";

export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function formatINR(amount: number): string {
  const digits = String(Math.round(Math.abs(amount)));
  const lastThree = digits.slice(-3);
  const rest = digits.slice(0, -3);
  const grouped =
    (rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},` : "") + lastThree;
  return `${amount < 0 ? "-" : ""}₹${grouped}`;
}

export function mailtoHref(subject: string, body?: string): string {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${site.contact.email}?${params.join("&")}`;
}

export function whatsappHref(text: string): string {
  return `${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function isHttpHref(href: string): boolean {
  return href.startsWith("http");
}
