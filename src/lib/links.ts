import { products, site, type CatalogueTerm } from "@/data/site";
import { formatINR, mailtoHref } from "@/lib/utils";

export const websiteHref = mailtoHref(
  `Custom Website Build — ${formatINR(products.website.price)}`,
  "Hi Uttam,\n\nI'm interested in the Custom Website Build (₹20,000 one-time).\n\nBusiness / organisation: \nWhat I need: \n\nThanks,",
);

export function catalogueHref(term: CatalogueTerm): string {
  return mailtoHref(
    `Catalogue Website plan — ${term.label} (${formatINR(term.price)}/month)`,
    `Hi Uttam,\n\nI'm interested in the Catalogue Website plan on the ${term.label} term (${formatINR(term.price)} per month).\n\nBusiness / organisation: \nProducts I want to list: \n\nThanks,`,
  );
}

export const consultationHref =
  site.contact.razorpayUrl ||
  mailtoHref(
    `1-on-1 Consultation booking — ${formatINR(products.consultation.price)}`,
    "Hi Uttam,\n\nI'd like to book a 1-on-1 consultation (30-minute Google Meet).\n\nTopic: \nPreferred day and time: \n\nThanks,",
  );
