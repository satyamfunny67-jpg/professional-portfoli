# Uttam Bhartiya — New Website: Design Brief

## Positioning (what a visitor must feel in 5 seconds)
"This is a senior engineer-designer. He builds real, working products and I can trust him with my project."
Feelings to create: calm, confident, precise, human. Not flashy, not template-like.

## Psychology decisions
- Calm base: cool cloud-white surfaces (Pantone "Cloud Dancer" direction) reduce eye strain and feel premium.
- Trust colour: deep ink navy for structure, text and the primary frame (trust, competence, stability).
- Action colour: signal red (#ff2a55, from the existing brand) used ONLY for primary CTAs and one key word, so action always stands out.
- Anxiety reduction: transparent prices (₹2999, credited to the project), visible 4-step process, named live projects with real links.
- Social proof is only real facts from the site: 14 projects, 6+ industries, live URLs. No invented metrics or testimonials.

## Colour tokens
- ink-900  #0b1224  (text, structure)
- ink-700  #26324d  (secondary text)
- cloud-50 #f6f8fb  (page background)
- cloud-100 #eef2f7 (surfaces)
- line     #d9e0ea  (hairlines)
- signal   #ff2a55  (primary CTA, single accent word)
- ice      #9fd3ff  (glass highlight only)
- Contrast: ink-900 on cloud-50 ≈ 17:1; signal on white for CTA text must be used as fill with white text ≥ 4.5:1 (checked in build).

## Typography
- Display: Bricolage Grotesque (variable: weight + width axes). Headline uses one axis change only (weight on load).
- Body: Inter (400/500/600).
- Labels/numbers: JetBrains Mono (process steps, tags, metadata).
- Scale: 1.250 major third, fluid clamp() headlines.

## Layout (asymmetric bento, not a centred template)
- 12-column grid. Hero: headline spans 7 cols; right side is a 3-tile bento (process, availability, consultation).
- Sections use different widths and alignments to break rhythm (no equal three-column rows).
- Breakpoints: 375 / 768 / 1024 / 1440.

## Material
- Glass only on: sticky navbar, one floating booking card. Blur 14px, border 1px white 55%, top highlight.
- No neumorphism (weak contrast). No clay style (wrong for B2B trust).
- No emoji icons. SVG icons only.

## Motion
- 150–300ms ease-out. Scroll reveal via IntersectionObserver. Respect prefers-reduced-motion.

## Avoid (AI-slop checklist)
- No purple-blue gradient blobs, no glass cards on every section, no fake testimonials, no stock "Lorem".
- Each section has one job and one primary action.

## Accessibility
- Semantic landmarks, one h1, visible focus rings, 44px touch targets, alt text, keyboard-operable FAQ and projects toggle.

## Pages
- / (Home): hero, about, work (3 + See more), capabilities, process, proof, consultation, FAQ, contact.
- /products-pricing: same navbar; content to be kept from the existing site.
