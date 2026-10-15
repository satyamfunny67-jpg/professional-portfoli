import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.uttambhartiya.in'),
  title: 'Uttam Bhartiya | Web Developer & Software Engineer Chitrakoot',
  description:
    'Full-stack web developer & software engineer in Chitrakoot, UP. Specializing in Next.js, React, MERN & high-impact custom web applications. Book a consultation.',
  keywords: [
    'web developer in chitrakoot',
    'software engineer in chitrakoot',
    'website developer chitrakoot',
    'full stack developer chitrakoot',
    'react developer uttar pradesh',
    'nextjs developer uttar pradesh',
    'uttam bhartiya',
    'uttam bharti',
    'custom website design chitrakoot',
    'ecommerce website developer',
  ],
  authors: [{ name: 'Uttam Bhartiya', url: 'https://www.uttambhartiya.in' }],
  creator: 'Uttam Bhartiya',
  publisher: 'Uttam Bhartiya',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: 'https://www.uttambhartiya.in/',
  },
  verification: {
    google: '_mBUwxJshLV8iw0wvFxbpKra0DVdPh8FPGMnuyrxtug',
  },
  other: {
    'geo.region': 'IN-UP',
    'geo.placename': 'Chitrakoot',
    'geo.position': '25.1764;80.8667',
    ICBM: '25.1764, 80.8667',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.uttambhartiya.in/',
    siteName: 'Uttam Bhartiya',
    title: 'Uttam Bhartiya | Web Developer & Software Engineer Chitrakoot',
    description:
      'Full-stack web developer & software engineer in Chitrakoot, UP. Specializing in Next.js, React, MERN & high-impact custom web applications.',
    images: [
      {
        url: '/og-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Uttam Bhartiya, Web Developer and Software Engineer in Chitrakoot',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Uttam Bhartiya | Web Developer & Software Engineer Chitrakoot',
    description:
      'Full-stack web developer & software engineer in Chitrakoot, UP. Specializing in Next.js, React, MERN & high-impact custom web applications.',
    images: ['/og-banner.jpg'],
  },
  icons: {
    icon: [
      {
        url: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/favicon.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
    shortcut: ['/favicon-32x32.png'],
    apple: [
      {
        url: '/favicon.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  },
};

const jsonLdData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.uttambhartiya.in/#website',
      url: 'https://www.uttambhartiya.in/',
      name: 'Uttam Bhartiya - Web Developer & Software Engineer',
      description: 'Official portfolio of Uttam Bhartiya, leading software engineer and website developer in Chitrakoot, Uttar Pradesh.',
      inLanguage: 'en-IN',
      publisher: {
        '@id': 'https://www.uttambhartiya.in/#uttam-bhartiya',
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://www.uttambhartiya.in/#uttam-bhartiya',
      name: 'Uttam Bhartiya',
      alternateName: [
        'Uttam',
        'Uttam Bharti',
        'Uttam Kumar Bhartiya',
        'Uttam Developer',
      ],
      url: 'https://www.uttambhartiya.in/',
      image: 'https://www.uttambhartiya.in/uttam-kumar-bhartiya.jpg',
      jobTitle: 'Software Engineer & Full Stack Web Developer',
      description:
        'Software Engineer and Full Stack Developer based in Chitrakoot, Uttar Pradesh, India, specializing in React, Next.js, Node.js, MERN stack, PHP, and AI-powered web applications.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chitrakoot',
        addressRegion: 'Uttar Pradesh',
        postalCode: '210205',
        addressCountry: 'IN',
      },
      homeLocation: {
        '@type': 'Place',
        name: 'Chitrakoot, Uttar Pradesh, India',
      },
      knowsAbout: [
        'Website Development',
        'Software Engineering',
        'Full Stack Development',
        'MERN Stack',
        'React',
        'Next.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JavaScript',
        'TypeScript',
        'PHP',
        'Tailwind CSS',
        'REST APIs',
        'E-Commerce Development',
        'AI Development',
        'UI/UX Design',
      ],
      sameAs: [
        'https://github.com/uttamongithb',
        'https://www.linkedin.com/in/uttam-kb/',
        'https://www.instagram.com/uttam_x1411',
      ],
    },
    {
      '@type': ['LocalBusiness', 'ProfessionalService'],
      '@id': 'https://www.uttambhartiya.in/#local-business',
      name: 'Uttam Bhartiya - Web Development & Software Engineering Services',
      alternateName: 'Best Web Developer in Chitrakoot',
      url: 'https://www.uttambhartiya.in/',
      logo: 'https://www.uttambhartiya.in/favicon.png?v=2',
      image: 'https://www.uttambhartiya.in/uttam-kumar-bhartiya.jpg',
      description:
        'Professional website development, custom web applications, and software engineering services in Chitrakoot, Uttar Pradesh. Serving clients in Chitrakoot, Karwi, Banda, Satna, Prayagraj, and globally.',
      priceRange: '₹₹ / $$',
      telephone: '+917992081882',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Chitrakoot Dham (Karwi)',
        addressLocality: 'Chitrakoot',
        addressRegion: 'Uttar Pradesh',
        postalCode: '210205',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 25.1764,
        longitude: 80.8667,
      },
      areaServed: [
        { '@type': 'City', name: 'Chitrakoot' },
        { '@type': 'City', name: 'Karwi' },
        { '@type': 'City', name: 'Banda' },
        { '@type': 'City', name: 'Satna' },
        { '@type': 'City', name: 'Prayagraj' },
        { '@type': 'City', name: 'Lucknow' },
        { '@type': 'AdministrativeArea', name: 'Uttar Pradesh' },
        { '@type': 'Country', name: 'India' },
        { '@type': 'AdministrativeArea', name: 'Worldwide (Remote)' },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '20:00',
        },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Web & Software Development Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Custom Website Development',
              description: 'Tailored, responsive, fast-loading business and brand websites designed for conversions.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Full Stack Web Applications (React, Next.js, MERN)',
              description: 'Robust dynamic web applications with database architecture, user auth, and API integrations.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'E-Commerce & Dropshipping Websites',
              description: 'High-converting online stores with payment gateways, inventory management, and speed optimization.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Software Engineering & REST API Development',
              description: 'Scalable backend logic, database modeling, cloud deployments, and custom API architectures.',
            },
          },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.uttambhartiya.in/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Who is the best web developer in Chitrakoot?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Uttam Bhartiya is one of the top-rated software engineers and full-stack web developers in Chitrakoot, Uttar Pradesh. He specializes in React, Next.js, Node.js, MERN stack, custom website design, and high-performance web applications.',
          },
        },
        {
          '@type': 'Question',
          name: 'How can I hire a website developer or software engineer near me?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can hire Uttam Bhartiya by submitting your project requirements on his official portfolio website (https://www.uttambhartiya.in/#contact) or by booking an instant 30-minute 1-on-1 Google Meet consultation directly on the site.',
          },
        },
        {
          '@type': 'Question',
          name: 'What web development services are available in Chitrakoot?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Services include custom website development, responsive UI/UX design, full-stack web application development (MERN/Next.js), e-commerce portals, school & coaching websites, REST API engineering, and AI automation.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Uttam Bhartiya work with clients outside Chitrakoot?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes! While based in Chitrakoot (Uttar Pradesh), Uttam works remotely with startups, businesses, NGOs, and educational institutes across India (Lucknow, Delhi, Mumbai, Bangalore) and internationally.',
          },
        },
      ],
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
