import SiteNav from '../../components/SiteNav';
import SiteFooter from '../../components/SiteFooter';

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=DM+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';

/**
 * Layout for the public pages (Home and Products & Pricing).
 * Both pages get the same navbar, footer and fonts from here.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="stylesheet" href={FONTS_URL} />
      <SiteNav />
      {children}
      <SiteFooter />
    </>
  );
}
