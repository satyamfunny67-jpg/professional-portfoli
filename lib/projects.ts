export type Project = {
  n: string;
  client: string;
  category: string;
  summary: string;
  url: string;
  image: string;
  alt: string;
};

// Real projects and live links from the current site.
export const projects: Project[] = [
  { n: '01', client: 'Red Brigade Lucknow', category: 'NGO & Social Impact', summary: 'Impact storytelling and structured digital action paths for a renowned women-led movement.', url: 'https://redbrigade-lucknow.org/', image: '/work/red-brigade-lucknow-website.webp', alt: 'Red Brigade Lucknow website' },
  { n: '02', client: 'Shishu Vidya Niketan', category: 'Education & School Portal', summary: 'A warm, structured, parent-friendly home for academic programs and admissions.', url: 'https://www.shishuvidyaniketan.in/', image: '/work/shishu-vidya-niketan-website.webp', alt: 'Shishu Vidya Niketan school website' },
  { n: '03', client: 'Paramount Coaching', category: 'EdTech & Coaching', summary: 'Course discovery, faculty credibility and student-first conversion paths for aspirants.', url: 'https://www.paramountcoaching.co.in/', image: '/work/paramount-coaching-website.webp', alt: 'Paramount Coaching website' },
  { n: '04', client: 'Luma Market', category: 'Wholesale & Retail E-Commerce', summary: 'Multi-category storefront with dynamic catalogue, quick-view modals and smooth cart UI.', url: 'https://demo-wholesale-ecommerce-nine.vercel.app/', image: '/work/luma-market-ecommerce.webp', alt: 'Luma Market e-commerce storefront' },
  { n: '05', client: 'Bean & Brew Cafe', category: 'Specialty Cafe', summary: 'Artisanal coffee showcase with an interactive brew quiz, live ordering and bakery menu.', url: 'https://uttamongithb.github.io/coffee-light-theme-landing-page/', image: '/work/bean-brew-light.webp', alt: 'Bean & Brew cafe landing page, light theme' },
  { n: '06', client: 'Bean & Brew Roastery', category: 'Dark-Themed Roastery', summary: 'Atmospheric single-origin tasting profiles, table booking and the craft coffee story.', url: 'https://uttamongithb.github.io/coffee-dark-theme-landing-page-/', image: '/work/bean-brew-dark.webp', alt: 'Bean & Brew roastery landing page, dark theme' },
  { n: '07', client: 'AURUM Dining', category: 'Fine Dining & Restaurant', summary: 'Cinematic gastronomic experience with curated seasonal menus and reservations.', url: 'https://restaurant-demo-kappa-ten.vercel.app/', image: '/work/aurum-dining.webp', alt: 'AURUM Dining restaurant website' },
  { n: '08', client: 'Kuncha Studio', category: 'Fashion E-Commerce', summary: 'Vibrant ethnic-wear store with collection showcases, purchase toasts and cart UI.', url: 'https://kuncha-studio.vercel.app/', image: '/work/kuncha-studio.webp', alt: 'Kuncha Studio fashion storefront' },
  { n: '09', client: 'SamMegh Technologies', category: 'IT Agency Redesign', summary: 'Corporate overhaul with tech-stack badges, client marquee and service suites.', url: 'https://sammegh-redesign.vercel.app/', image: '/work/sammegh-technologies.webp', alt: 'SamMegh Technologies agency website' },
  { n: '10', client: 'Aster Grove School', category: 'Modern School', summary: 'Inquiry-based learning showcase, campus tour booking and an admissions gateway.', url: 'https://uttamongithb.github.io/school-website-landing-page/', image: '/work/aster-grove-school.webp', alt: 'Aster Grove School website' },
  { n: '11', client: 'Brightwood Public School', category: 'CBSE School & Campus', summary: 'K-12 portal with mentor narratives, academic programmes and campus visit scheduling.', url: 'https://uttamongithb.github.io/school-website-landing-page-1/', image: '/work/brightwood-public-school.webp', alt: 'Brightwood Public School website' },
  { n: '12', client: 'Harit Organics', category: 'Organic Wellness & Herbal', summary: 'Small-batch herbal showcase with a shade-drying narrative, batch certification and wholesale enquiries.', url: 'https://uttamongithb.github.io/harit-organic-landing-page/', image: '/work/harit-organics.webp', alt: 'Harit Organics herbal brand website' },
  { n: '13', client: 'Vriksha Plywood Industries', category: 'Industrial & B2B Portal', summary: 'Engineering showcase with interactive 5-layer exploded views, certification metrics and price-list procurement.', url: 'https://uttamongithb.github.io/VRIKSHA-plywood-landingpage/', image: '/work/vriksha-plywood.webp', alt: 'Vriksha Plywood industrial website' },
  { n: '14', client: 'Aangan Real Estate', category: 'Luxury Real Estate & Architecture', summary: 'Portfolio of luxury homes across Bengaluru, Mumbai and Delhi, with private viewing booking.', url: 'https://uttamongithb.github.io/aangan-real-estate-landingpage/', image: '/work/aangan-real-estate.webp', alt: 'Aangan Real Estate website' },
];

export const CONTACT = {
  email: 'businessofficialuttam@gmail.com',
  whatsapp: 'https://wa.me/917992081882',
  location: 'Chitrakoot, Uttar Pradesh, India',
};

export const socials = [
  { label: 'YouTube', href: 'https://www.youtube.com/@uttambhartiyaa' },
  { label: 'Instagram', href: 'https://www.instagram.com/uttambhartiyaa/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61594857262996' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/uttam-kb/' },
];
