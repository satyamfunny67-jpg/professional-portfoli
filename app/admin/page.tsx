import { getBookingsFromSheet, getContactsFromSheet, getVisitorsFromSheet, getCouponsFromSheet } from '../../lib/google-sheets';
import { CouponItem } from '../../lib/coupons';
import { checkAdminAuth } from '../../lib/admin-auth';
import AdminDashboard from './AdminDashboard';
import LoginForm from './LoginForm';

export const metadata = {
  title: 'Admin Panel | Portfolio',
  robots: 'noindex, nofollow',
};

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
    const [contactsData, visitorsData, bookingsData, couponsData] = await Promise.all([
      getContactsFromSheet(),
      getVisitorsFromSheet(),
      getBookingsFromSheet(),
      getCouponsFromSheet(),
    ]);
    contacts = contactsData;
    visitors = visitorsData;
    bookings = bookingsData;
    coupons = couponsData;
  } catch (err: any) {
    error = err.message || 'Failed to fetch data';
    try {
      coupons = await getCouponsFromSheet();
    } catch {
      coupons = [];
    }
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
