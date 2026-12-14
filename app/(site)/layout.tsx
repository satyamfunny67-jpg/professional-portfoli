import SiteNav from '../../components/SiteNav';

/**
 * Layout for the public pages (Home and Products & Pricing).
 * Both pages get the same navbar from here, so it does not change between them.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteNav />
      {children}
    </>
  );
}
