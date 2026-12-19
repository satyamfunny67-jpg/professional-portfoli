import type { Metadata } from 'next';
import '../../components/home/home.css';
import { HOME_BODY_HTML, HOME_JSON_LD } from '../../components/home/home-content';
import HomeBehaviour from '../../components/home/HomeBehaviour';

export const metadata: Metadata = {
  title: 'Uttam Bhartiya | Web Developer & Software Engineer Chitrakoot',
  description:
    'Senior web developer, software engineer & UI/UX designer. Building custom websites, Next.js web apps, Android systems & AI automation for clients worldwide.',
  alternates: {
    canonical: 'https://www.uttambhartiya.in/',
  },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: HOME_JSON_LD }} />
      <div className="home-page" dangerouslySetInnerHTML={{ __html: HOME_BODY_HTML }} />
      <HomeBehaviour />
    </>
  );
}
