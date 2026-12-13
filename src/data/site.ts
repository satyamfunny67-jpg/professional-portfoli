export const site = {
  name: "Uttam Bhartiya",
  roles: ["Senior Web Developer", "Software Engineer", "UI/UX Designer"],
  url: "https://www.uttambhartiya.in",
  description:
    "Custom websites, production web apps, Android systems and AI digital products — designed and built by Uttam Bhartiya with Next.js, React, TypeScript and Node.js.",
  location: {
    city: "Chitrakoot Dham (Karwi)",
    region: "Uttar Pradesh",
    postalCode: "210205",
    country: "India",
    countryCode: "IN",
  },
  contact: {
    email: "businessofficialuttam@gmail.com",
    phoneDisplay: "+91 79920 81882",
    phoneHref: "tel:+917992081882",
    whatsapp: "https://wa.me/917992081882",
    razorpayUrl: "",
  },
  socials: [
    {
      label: "YouTube",
      handle: "@uttambhartiyaa",
      href: "https://www.youtube.com/@uttambhartiyaa",
    },
    {
      label: "Instagram",
      handle: "@uttambhartiyaa",
      href: "https://www.instagram.com/uttambhartiyaa/",
    },
    {
      label: "Facebook",
      handle: "Uttam Bhartiya",
      href: "https://www.facebook.com/profile.php?id=61594857262996",
    },
    {
      label: "LinkedIn",
      handle: "uttam-kb",
      href: "https://www.linkedin.com/in/uttam-kb/",
    },
  ],
};

export const stats = [
  { value: "14+", label: "Published client & live projects" },
  { value: "6+", label: "Industries brought to life" },
  { value: "₹20,000", label: "Custom website, one-time" },
  { value: "30 min", label: "1-on-1 consultation" },
];

export const capabilities = [
  {
    id: "web",
    title: "Web Development",
    description:
      "Custom websites and modern web applications engineered with Next.js, React, Node.js and TypeScript.",
    tags: ["Next.js 14", "React", "Node.js", "TypeScript"],
  },
  {
    id: "mobile",
    title: "Android & Mobile",
    description:
      "Cross-platform and native mobile apps with smooth performance, clean UI and offline-first UX.",
    tags: ["React Native", "Cross-platform", "Native apps", "Offline-first"],
  },
  {
    id: "ai",
    title: "AI Agents & Automation",
    description:
      "Autonomous AI agents, LLM integrations and multi-step workflows that take repetitive work off your plate.",
    tags: ["AI agents", "LLM integrations", "Multi-step workflows"],
  },
  {
    id: "systems",
    title: "System Design & Databases",
    description:
      "Scalable backends, REST APIs, authentication and optimised relational and document databases.",
    tags: ["REST APIs", "Authentication", "PostgreSQL", "MongoDB"],
  },
];

export const stack = [
  "Next.js 14",
  "React",
  "TypeScript",
  "Node.js",
  "React Native",
  "Android systems",
  "AI agents & LLMs",
  "System design",
  "PostgreSQL",
  "MongoDB",
  "REST APIs",
  "Authentication",
  "UI/UX design systems",
];

export type ProjectCategory =
  | "ngo-education"
  | "ecommerce"
  | "food"
  | "business";

export interface Project {
  name: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  url: string;
  image: string;
}

export const projectCategories: {
  id: "all" | ProjectCategory;
  label: string;
}[] = [
  { id: "all", label: "All work" },
  { id: "ngo-education", label: "NGO & education" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "food", label: "Food & beverage" },
  { id: "business", label: "Business & industry" },
];

export const projects: Project[] = [
  {
    name: "Red Brigade Lucknow",
    category: "ngo-education",
    categoryLabel: "NGO & social impact",
    description:
      "Impact storytelling and clear digital action paths for a women-led social movement.",
    url: "https://redbrigade-lucknow.org/",
    image: "/projects/red-brigade-lucknow.webp",
  },
  {
    name: "Shishu Vidya Niketan",
    category: "ngo-education",
    categoryLabel: "School portal",
    description:
      "A warm, parent-friendly digital home for academic programmes and admissions.",
    url: "https://www.shishuvidyaniketan.in/",
    image: "/projects/shishu-vidya-niketan.webp",
  },
  {
    name: "Paramount Coaching",
    category: "ngo-education",
    categoryLabel: "Coaching institute",
    description:
      "Course discovery, faculty credibility and student-first enquiry paths for aspirants.",
    url: "https://www.paramountcoaching.co.in/",
    image: "/projects/paramount-coaching.webp",
  },
  {
    name: "Aster Grove School",
    category: "ngo-education",
    categoryLabel: "School landing page",
    description:
      "Inquiry-based learning showcase with campus tour booking and an admissions gateway.",
    url: "https://uttamongithb.github.io/school-website-landing-page/",
    image: "/projects/aster-grove-school.webp",
  },
  {
    name: "Brightwood Public School",
    category: "ngo-education",
    categoryLabel: "CBSE school",
    description:
      "K–12 portal with mentor narratives, academic programmes and campus visit scheduling.",
    url: "https://uttamongithb.github.io/school-website-landing-page-1/",
    image: "/projects/brightwood-public-school.webp",
  },
  {
    name: "Luma Market",
    category: "ecommerce",
    categoryLabel: "E-commerce platform",
    description:
      "Multi-category storefront with a product catalogue, quick view, collection filtering and cart.",
    url: "https://demo-wholesale-ecommerce-nine.vercel.app/",
    image: "/projects/luma-market.webp",
  },
  {
    name: "Kuncha Studio",
    category: "ecommerce",
    categoryLabel: "Fashion e-commerce",
    description:
      "Indian ethnic fashion store with collection showcases, purchase feedback and cart.",
    url: "https://kuncha-studio.vercel.app/",
    image: "/projects/kuncha-studio.webp",
  },
  {
    name: "Bean & Brew Cafe",
    category: "food",
    categoryLabel: "Café landing page",
    description:
      "Artisanal coffee showcase with an interactive brew quiz, ordering and a bakery menu.",
    url: "https://uttamongithb.github.io/coffee-light-theme-landing-page/",
    image: "/projects/bean-brew-cafe.webp",
  },
  {
    name: "Bean & Brew Roastery",
    category: "food",
    categoryLabel: "Roastery landing page",
    description:
      "Single-origin tasting profiles, table booking and the craft coffee story in a dark theme.",
    url: "https://uttamongithb.github.io/coffee-dark-theme-landing-page-/",
    image: "/projects/bean-brew-roastery.webp",
  },
  {
    name: "AURUM Dining",
    category: "food",
    categoryLabel: "Restaurant",
    description:
      "Cinematic fine-dining experience with curated seasonal menus and reservations.",
    url: "https://restaurant-demo-kappa-ten.vercel.app/",
    image: "/projects/aurum-dining.webp",
  },
  {
    name: "SamMegh Technologies",
    category: "business",
    categoryLabel: "IT agency",
    description:
      "Corporate redesign with technology badges, a client marquee and service suites.",
    url: "https://sammegh-redesign.vercel.app/",
    image: "/projects/sammegh-technologies.webp",
  },
  {
    name: "Harit Organics",
    category: "business",
    categoryLabel: "Herbal brand",
    description:
      "Farm-to-jar herbal range with batch certification and a wholesale inquiry gateway.",
    url: "https://uttamongithb.github.io/harit-organic-landing-page/",
    image: "/projects/harit-organics.webp",
  },
  {
    name: "Vriksha Plywood Industries",
    category: "business",
    categoryLabel: "Manufacturing & B2B",
    description:
      "Plywood engineering showcase with exploded layer views, certification metrics and a price list.",
    url: "https://uttamongithb.github.io/VRIKSHA-plywood-landingpage/",
    image: "/projects/vriksha-plywood.webp",
  },
  {
    name: "Aangan Real Estate",
    category: "business",
    categoryLabel: "Real estate",
    description:
      "Luxury residences portfolio with property pricing and private viewing booking.",
    url: "https://uttamongithb.github.io/aangan-real-estate-landingpage/",
    image: "/projects/aangan-real-estate.webp",
  },
];

export const process = [
  {
    step: "01",
    title: "Consultation",
    subtitle: "Understand",
    description:
      "We meet to understand your idea, business, requirements, challenges and what you want to build.",
  },
  {
    step: "02",
    title: "Strategy",
    subtitle: "Plan",
    description:
      "We define the solution, features, user flow, technology stack, timeline and cost, then share the plan for your approval.",
  },
  {
    step: "03",
    title: "Preparation",
    subtitle: "Get ready",
    description:
      "You share the documents, images, content and brand assets. Once everything is ready, the project is confirmed and development begins.",
  },
  {
    step: "04",
    title: "Build & Deliver",
    subtitle: "Create & handover",
    description:
      "I develop the product to the approved plan, test it, make the agreed revisions and hand over the finished project. Deployment is available when required.",
  },
];

export interface CatalogueTerm {
  id: "monthly" | "quarterly" | "yearly";
  label: string;
  price: number;
  months: number;
  note: string;
}

export const products = {
  website: {
    id: "website",
    label: "One-time build",
    name: "Custom Website Build",
    price: 20000,
    originalPrice: 30000,
    summary: "A complete, working website designed around your brand.",
    features: [
      "Up to 6 pages",
      "Fully responsive design",
      "Modern UI/UX designed around your brand",
      "SEO-ready structure",
      "Delivered as a complete, working website",
    ],
    cta: "Start your website",
  },
  catalogue: {
    id: "catalogue",
    label: "Subscription",
    name: "Catalogue Website",
    summary: "An online catalogue for sellers with up to 100 products.",
    features: [
      "List up to 100 products",
      "Product pages with images, price and description",
      "Mobile-friendly catalogue and search",
    ],
    terms: [
      {
        id: "monthly",
        label: "Monthly",
        price: 2000,
        months: 1,
        note: "Standard rate",
      },
      {
        id: "quarterly",
        label: "3+ months",
        price: 1500,
        months: 3,
        note: "Committed term",
      },
      {
        id: "yearly",
        label: "1 year",
        price: 1000,
        months: 12,
        note: "Best value",
      },
    ] as CatalogueTerm[],
    cta: "Get the catalogue plan",
  },
  consultation: {
    id: "consultation",
    label: "Per session",
    name: "1-on-1 Consultation",
    price: 2999,
    summary: "A focused session to review your idea, website, app or architecture.",
    features: [
      "30-minute Google Meet session",
      "Website, app and architecture advice",
      "Review of your idea or existing project",
      "Clear action plan after the call",
      "Booking with secure Razorpay payment",
      "Fee credited toward your project if you hire me within 30 days",
    ],
    cta: "Book a session",
  },
};

export interface Faq {
  question: string;
  answer: string;
}

export const homeFaqs: Faq[] = [
  {
    question: "What kind of work do you take on?",
    answer:
      "Custom websites, production web apps, Android and cross-platform apps, AI agents and workflow automation — from design through deployment. Most clients start with a website or a consultation.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "A Custom Website Build is ₹20,000 one-time (was ₹30,000) for up to 6 pages, fully responsive, with an SEO-ready structure. A Catalogue Website is a subscription from ₹1,000 per month on a one-year term. The products & pricing page has the full breakdown.",
  },
  {
    question: "How does the catalogue plan work?",
    answer:
      "You can list up to 100 products, each with images, price and description, in a mobile-friendly catalogue with search. It is ₹2,000 per month on the standard rate, ₹1,500 per month on a committed term of 3+ months, and ₹1,000 per month on a one-year term.",
  },
  {
    question: "What happens in the 1-on-1 consultation?",
    answer:
      "A 30-minute Google Meet session where we cover your website, app or architecture questions and review your idea or existing project. You leave with a clear action plan. The ₹2,999 fee is credited toward your project if you hire me within 30 days.",
  },
  {
    question: "How do I get started?",
    answer:
      "Send a short note on WhatsApp or by email with what you need. If you are still deciding what to build, book a consultation first.",
  },
  {
    question: "Do you work with clients outside Chitrakoot?",
    answer:
      "Yes. I work remotely with businesses across India, and conversations happen over WhatsApp, email and Google Meet.",
  },
];

export const pricingFaqs: Faq[] = [
  {
    question: "What is included in the ₹20,000 website build?",
    answer:
      "Up to 6 pages, a fully responsive design, modern UI/UX designed around your brand, an SEO-ready structure, and delivery as a complete, working website.",
  },
  {
    question: "What if I need more than 6 pages?",
    answer:
      "Tell me what you have in mind and I will quote it before any work starts.",
  },
  {
    question: "Which catalogue term should I choose?",
    answer:
      "Monthly at ₹2,000 is the standard rate. A committed term of 3+ months brings it to ₹1,500 per month, and a one-year term to ₹1,000 per month — the best value. Pick the term you want when you get started.",
  },
  {
    question: "How do I pay for the consultation?",
    answer:
      "Booking is completed with a secure Razorpay payment. Use the Book a session button to get started.",
  },
  {
    question: "Is the consultation fee adjusted if I hire you?",
    answer:
      "Yes. If you hire me within 30 days of the session, the ₹2,999 fee is credited toward your project.",
  },
  {
    question: "Do I need a consultation before starting a project?",
    answer:
      "No. If you already know what you want, message me on WhatsApp or by email. The consultation is useful when you want to review an idea, an existing project or an architecture decision before committing.",
  },
];

export const comparison = [
  {
    criterion: "Best for",
    website: "Businesses that need a complete, branded website",
    catalogue: "Sellers who want to list their products online",
    consultation: "Founders and businesses deciding what to build",
  },
  {
    criterion: "What you get",
    website: "Up to 6 pages, responsive design, SEO-ready structure",
    catalogue: "Catalogue of up to 100 products with search",
    consultation: "30-minute Google Meet session and an action plan",
  },
  {
    criterion: "Price",
    website: "₹20,000 one-time (was ₹30,000)",
    catalogue: "₹1,000–₹2,000 per month",
    consultation: "₹2,999 per session",
  },
  {
    criterion: "How to start",
    website: "Email or WhatsApp",
    catalogue: "Email or WhatsApp",
    consultation: "Book with secure Razorpay payment",
  },
];

export const consultationSteps = [
  {
    step: "01",
    title: "Request a slot",
    description:
      "Message me on WhatsApp or by email with the topic you want to cover and the day that suits you.",
  },
  {
    step: "02",
    title: "Pay securely",
    description:
      "Complete the ₹2,999 booking with a secure Razorpay payment.",
  },
  {
    step: "03",
    title: "Join the call",
    description:
      "A 30-minute Google Meet session, followed by a clear action plan for your project.",
  },
];
