# Uttam Bhartiya — Website v2

Next.js 14 (App Router). Design rationale: DESIGN_BRIEF.md.

- `app/page.tsx` — home: hero (asymmetric bento), about, work (3 + See all), capabilities, process, consultation, FAQ, contact
- `app/products-pricing/` — Products & Pricing page (carried over unchanged)
- `components/SiteNav.tsx` — shared navbar: Home + Products & Pricing, no menu button
- `components/ProjectsGrid.tsx` — project list with See all / Show less
- `lib/projects.ts` — the 14 real projects, links and contact details
- `app/globals.css` — design tokens and all styles

Run: `npm install && npm run dev` (port 3100 by default in this sandbox: 3101).
Not yet ported from the current site: the live booking calendar and Razorpay payment flow (the consultation CTA goes to WhatsApp for now).
