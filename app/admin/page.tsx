import { getBookingsFromSheet, getContactsFromSheet, getVisitorsFromSheet } from '../../lib/google-sheets';
import { CouponItem, getCouponsList, ensureCouponsFile } from '../../lib/coupons';
import { checkAdminAuth } from '../../lib/admin-auth';
import AdminDashboard from './AdminDashboard';
import LoginForm from './LoginForm';

export const metadata = {
  title: 'Admin Panel | Portfolio',
  robots: 'noindex, nofollow',
};

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const isAuthenticated = checkAdminAuth();

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  let contacts: any[] = [];
  let visitors: any[] = [];
  let bookings: any[] = [];
  let coupons: CouponItem[] = [];
  let error: string | null = null;

  try {
    const [contactsRes, visitorsRes, bookingsRes, couponsRes] = await Promise.allSettled([
      getContactsFromSheet(),
      getVisitorsFromSheet(),
      getBookingsFromSheet(),
      getCouponsList(),
    ]);

    if (contactsRes.status === 'fulfilled') {
      contacts = contactsRes.value;
    } else {
      console.warn('[admin] Contacts fetch warning:', contactsRes.reason);
    }

    if (visitorsRes.status === 'fulfilled') {
      visitors = visitorsRes.value;
    } else {
      console.warn('[admin] Visitors fetch warning:', visitorsRes.reason);
    }

    if (bookingsRes.status === 'fulfilled') {
      bookings = bookingsRes.value;
    } else {
      console.warn('[admin] Bookings fetch warning:', bookingsRes.reason);
    }

    if (couponsRes.status === 'fulfilled') {
      coupons = couponsRes.value;
    } else {
      coupons = ensureCouponsFile();
    }
  } catch (err: any) {
    error = err.message || 'Failed to fetch data';
    coupons = ensureCouponsFile();
  }

  return (
    <AdminDashboard
      initialContacts={contacts}
      initialVisitors={visitors}
      initialBookings={bookings}
      initialCoupons={coupons}
      error={error}
    />
  );
}
