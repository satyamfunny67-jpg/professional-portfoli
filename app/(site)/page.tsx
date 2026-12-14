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

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=DM+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';

export default function HomePage() {
  return (
    <>
      <link rel="stylesheet" href={FONTS_URL} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: HOME_JSON_LD }} />
      <div className="home-page" dangerouslySetInnerHTML={{ __html: HOME_BODY_HTML }} />
      <HomeBehaviour />
    </>
  );
}
