import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Uttam Bhartiya | Web Developer & Software Engineer Chitrakoot',
  description:
    'Full-stack web developer & software engineer in Chitrakoot, UP. Specializing in Next.js, React, MERN & high-impact custom web applications. Book a consultation.',
  alternates: {
    canonical: 'https://www.uttambhartiya.in/',
  },
};

export default function Home() {
  return (
    <iframe
      title="Uttam Bhartiya - Web Developer & Software Engineer Portfolio"
      src="/portfolio.html"
      style={{ width: '100%', height: '100vh', border: 0, display: 'block' }}
    />
  );
}
