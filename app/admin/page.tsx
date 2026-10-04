import { cookies } from 'next/headers';
import { getBookingsFromSheet, getContactsFromSheet, getVisitorsFromSheet } from '../../lib/google-sheets';
import { getCouponsList, CouponItem } from '../../lib/coupons';
import AdminDashboard from './AdminDashboard';
import LoginForm from './LoginForm';

export const metadata = {
  title: 'Admin Panel | Portfolio',
  robots: 'noindex, nofollow',
};

export default async function AdminPage() {
  const cookieStore = cookies();
  const isAuthenticated = cookieStore.get('admin_auth')?.value === 'authenticated';

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  let contacts: any[] = [];
  let visitors: any[] = [];
  let bookings: any[] = [];
  let coupons: CouponItem[] = [];
  let error: string | null = null;

  try {
    const [contactsData, visitorsData, bookingsData] = await Promise.all([
      getContactsFromSheet(),
      getVisitorsFromSheet(),
      getBookingsFromSheet(),
    ]);
    contacts = contactsData;
    visitors = visitorsData;
    bookings = bookingsData;
    coupons = getCouponsList();
  } catch (err: any) {
    error = err.message || 'Failed to fetch data';
    try {
      coupons = getCouponsList();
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
