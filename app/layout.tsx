import type { Metadata } from 'next';
import { Baloo_2, DM_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './portfolio.css';
import './globals.css';

const baloo = Baloo_2({ subsets: ['latin'], weight: ['500', '700', '800'], variable: '--font-baloo', display: 'swap' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-jakarta', display: 'swap' });
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.uttambhartiya.in'),
  title: 'Uttam Bhartiya | Web Developer & Software Engineer Chitrakoot',
  description:
    'Senior web developer, software engineer & UI/UX designer. Building custom websites, Next.js web apps, Android systems & AI automation for clients worldwide.',
  keywords: [
    'web developer',
    'website developer',
    'ui/ux designer',
    'web designer',
    'website design',
    'software engineer',
    'full stack developer',
    'solutions architect',
    'custom website development',
    'hire web developer',
    'freelance web developer',
    'frontend developer',
    'ecommerce website developer',
    'react developer',
    'nextjs developer',
    'mobile app developer',
    'ai agent developer',
    'uttam bhartiya',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.uttambhartiya.in/',
    siteName: 'Uttam Bhartiya',
    title: 'Uttam Bhartiya | Web Developer & Software Engineer Chitrakoot',
    description:
      'Senior web developer, software engineer & UI/UX designer. Building custom websites, Next.js web apps, Android systems & AI automation for clients worldwide.',
    images: [
      {
        url: '/og-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Uttam Bhartiya - Software Engineer & Solutions Architect',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Uttam Bhartiya | Web Developer & Software Engineer Chitrakoot',
    description:
      'Senior web developer, software engineer & UI/UX designer. Building custom websites, Next.js web apps, Android systems & AI automation for clients worldwide.',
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
        'https://www.linkedin.com/in/uttam-kb/',
        'https://www.instagram.com/uttambhartiyaa/',
        'https://www.facebook.com/profile.php?id=61594857262996',
        'https://www.youtube.com/@uttambhartiyaa',
      ],
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${baloo.variable} ${jakarta.variable} ${dmMono.variable}`}>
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
