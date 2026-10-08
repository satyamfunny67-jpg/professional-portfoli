import { getContactsMeta, getContactId } from './contacts-store';
import { getGoogleSheetsWebhookUrl } from './google-sheets-config';

export async function addContactToSheet(name: string, email: string, mobile: string, message: string) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();

    const payload = {
      sheetName: 'Sheet1',
      source: 'portfolio-nextjs-contact-form',
      name,
      email,
      number: mobile && mobile.startsWith('+') ? "'" + mobile : mobile,
      subject: 'New Message from Portfolio NextJS',
      message,
      submittedAt: new Date().toISOString(),
    };

    const webhookStartedAt = Date.now();
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const responseText = await response.text();
    let result: any;
    try {
      result = JSON.parse(responseText);
    } catch {
      throw new Error('Google Sheets returned an unreadable response.');
    }
    if (!result || result.status !== 'success') {
      throw new Error(result?.message || 'Google Sheets did not confirm the message was saved.');
    }

    console.info(`[contact] Apps Script webhook round trip completed in ${Date.now() - webhookStartedAt}ms`);
    return result;
  } catch (error) {
    console.error('Error adding to Google Sheet:', error);
    throw error;
  }
}

export async function getContactsFromSheet() {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();

    // Append sheetName query param if required by the webhook GET handler
    const readUrl = new URL(webhookUrl);
    readUrl.searchParams.set('sheetName', 'Sheet1');

    // Cache for 30s so the admin panel loads in milliseconds instead of 10+ seconds
    const response = await fetch(readUrl.toString(), {
      next: { revalidate: 30, tags: ['sheet-contacts'] },
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const rows = await response.json();
    const meta = await getContactsMeta();
    const deletedSet = new Set(meta.deletedIds);
    const repliedSet = new Set(meta.repliedIds);

    // Convert array of objects to array with both index and property access
    if (Array.isArray(rows)) {
      const result: any[] = [];

      rows.forEach((row: any, index: number) => {
        const submittedAt = row.submittedAt || row.createdAt || '';
        const name = row.name || row.firstName || '';
        const email = row.email || '';
        const mobile = row.number || row.mobile || '';
        const message = row.message || row.subject || '';

        // Filter out empty rows (e.g. artifact logs from webhooks or blank submissions)
        if (!name && !email && !mobile && !message) {
          return;
        }

        const id = getContactId(row, index);
        if (deletedSet.has(id)) {
          return; // Skip deleted row
        }

        let status: 'pending' | 'replied' = 'pending';
        if (repliedSet.has(id) || row.status === 'replied' || row.replied === true || row.replied === 'true') {
          status = 'replied';
        }

        const contactItem: any = [submittedAt, name, email, mobile, message, status, id];
        contactItem.id = id;
        contactItem.submittedAt = submittedAt;
        contactItem.name = name;
        contactItem.email = email;
        contactItem.mobile = mobile;
        contactItem.message = message;
        contactItem.status = status;

        result.push(contactItem);
      });

      return result;
    }

    return [];
  } catch (error) {
    console.error('Error fetching from Google Sheet:', error);
    throw error;
  }
}

export async function getVisitorsFromSheet() {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();

    const readUrl = new URL(webhookUrl);
    readUrl.searchParams.set('sheetName', 'Visitors');

    // Cache for 30s so the admin dashboard doesn't stall on cold starts
    const response = await fetch(readUrl.toString(), {
      next: { revalidate: 30, tags: ['sheet-visitors'] },
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const rows = await response.json();

    if (Array.isArray(rows)) {
      return rows
        .filter((row: any) => row.ip || row.city || row.country || row.timestamp)
        .map((row: any) => ({
          timestamp: row.timestamp || '',
          ip: row.ip || '',
        city: row.city || '',
        region: row.region || '',
        country: row.country || '',
        browser: row.browser || '',
        os: row.os || '',
        device: row.device || '',
        page: row.page || '',
        referrer: row.referrer || '',
      }));
    }

    return [];
  } catch (error) {
    console.error('Error fetching visitors from Google Sheet:', error);
    return []; // Don't throw — visitors failing shouldn't break the admin panel
  }
}

export interface VisitorData {
  ip: string;
  city: string;
  region: string;
  country: string;
  browser: string;
  os: string;
  device: string;
  page: string;
  referrer: string;
}

export async function addVisitorToSheet(visitor: VisitorData) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();

    const payload = {
      sheetName: 'Visitors',
      source: 'portfolio-visitor-tracking',
      timestamp: new Date().toISOString(),
      ip: visitor.ip,
      city: visitor.city,
      region: visitor.region,
      country: visitor.country,
      browser: visitor.browser,
      os: visitor.os,
      device: visitor.device,
      page: visitor.page,
      referrer: visitor.referrer,
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    return await response.text();
  } catch (error) {
    console.error('Error logging visitor to Google Sheet:', error);
    throw error;
  }
}

export interface BookingRecord {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  businessCategory?: string;
  businessName?: string;
  serviceNeed?: string;
  businessGoal?: string;
  budgetRange?: string;
  targetStart?: string;
  topic?: string;
  notes?: string;
  startIso: string;
  endIso: string;
  meetLink: string;
  calendarLink?: string;
  timeZone: string;
  paymentId?: string;
  paymentStatus?: string;
  paymentAmount?: string | number;
  status?: 'pending' | 'completed' | string;
}

/** Mirrors a confirmed Google Meet booking into the "Bookings" tab of the sheet. */
export async function addBookingToSheet(booking: BookingRecord) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();

    const readable = new Intl.DateTimeFormat('en-GB', {
      timeZone: booking.timeZone,
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(booking.startIso));

    const bookingId = booking.id || `bk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

    const payload = {
      sheetName: 'Bookings',
      source: 'portfolio-booking-google-meet',
      id: bookingId,
      bookedAt: new Date().toISOString(),
      name: booking.name,
      email: booking.email,
      phone: booking.phone || '',
      businessCategory: booking.businessCategory || '',
      businessName: booking.businessName || '',
      serviceNeed: booking.serviceNeed || booking.topic || '',
      businessGoal: booking.businessGoal || '',
      budgetRange: booking.budgetRange || '',
      targetStart: booking.targetStart || '',
      topic: booking.topic || '',
      notes: booking.notes || '',
      start: booking.startIso,
      end: booking.endIso,
      localTime: `${readable} (${booking.timeZone})`,
      timeZone: booking.timeZone,
      meetLink: booking.meetLink,
      calendarLink: booking.calendarLink || '',
      paymentId: booking.paymentId || '',
      paymentStatus: booking.paymentStatus || '',
      paymentAmount: booking.paymentAmount ? String(booking.paymentAmount) : '',
      status: booking.status || 'pending',
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    return await response.text();
  } catch (error) {
    console.error('Error logging booking to Google Sheet:', error);
    throw error;
  }
}

export async function getBookingsFromSheet() {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();

    const readUrl = new URL(webhookUrl);
    readUrl.searchParams.set('sheetName', 'Bookings');

    const response = await fetch(readUrl.toString(), {
      next: { revalidate: 15, tags: ['sheet-bookings'] },
    });
    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const rows = await response.json();
    if (Array.isArray(rows)) {
      return rows.map((row: any, index: number) => {
        const email = String(row.email || '').trim().toLowerCase();
        const start = String(row.start || '').trim();
        const bookedAt = String(row.bookedAt || '').trim();
        const fallbackId = `bk_${email.replace(/[^a-z0-9]/g, '_')}_${start || bookedAt || index}`;
        const id = String(row.id || '').trim() || fallbackId;
        const status = String(row.status || '').trim().toLowerCase() === 'completed' ? 'completed' : 'pending';

        return {
          id,
          bookedAt: row.bookedAt || '',
          name: row.name || '',
          email: row.email || '',
          phone: row.phone || row.mobile || '',
          businessCategory: row.businessCategory || '',
          businessName: row.businessName || '',
          serviceNeed: row.serviceNeed || row.topic || '',
          businessGoal: row.businessGoal || '',
          budgetRange: row.budgetRange || '',
          targetStart: row.targetStart || '',
          topic: row.topic || '',
          notes: row.notes || '',
          start: row.start || '',
          end: row.end || '',
          localTime: row.localTime || row.start || '',
          timeZone: row.timeZone || '',
          meetLink: row.meetLink || '',
          calendarLink: row.calendarLink || '',
          paymentId: row.paymentId || '',
          paymentStatus: row.paymentStatus || '',
          paymentAmount: row.paymentAmount || '',
          status,
        };
      });
    }
    return [];
  } catch (error) {
    console.error('Error fetching bookings from Google Sheet:', error);
    return [];
  }
}

export async function updateBookingStatusInSheet(
  id: string,
  status: 'pending' | 'completed',
  identifier?: { start?: string; email?: string; bookedAt?: string }
) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();
    const payload = {
      action: 'updateBookingStatus',
      sheetName: 'Bookings',
      id,
      status,
      identifier,
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const res = await response.json().catch(() => ({}));
    return res;
  } catch (error) {
    console.error('Error updating booking status in Google Sheet:', error);
    throw error;
  }
}

export async function deleteBookingFromSheet(
  id: string,
  identifier?: { start?: string; email?: string; bookedAt?: string }
) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();
    const payload = {
      action: 'deleteBooking',
      sheetName: 'Bookings',
      id,
      identifier,
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const res = await response.json().catch(() => ({}));
    return res;
  } catch (error) {
    console.error('Error deleting booking from Google Sheet:', error);
    throw error;
  }
}

export async function deleteMultipleBookingsFromSheet(ids: string[]) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();
    const payload = {
      action: 'deleteBookings',
      sheetName: 'Bookings',
      ids,
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const res = await response.json().catch(() => ({}));
    return res;
  } catch (error) {
    console.error('Error deleting multiple bookings from Google Sheet:', error);
    throw error;
  }
}

/* ──────── Coupons Google Sheet Sync ──────── */

export interface SheetCoupon {
  id: string;
  code: string;
  type: 'percent' | 'flat';
  value: number;
  description?: string;
  isActive: boolean;
  expiresAt?: string | null;
  maxUses?: number | null;
  usedCount: number;
  createdAt: string;
  updatedAt?: string;
}

export async function getCouponsFromSheet(): Promise<SheetCoupon[]> {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();
    const readUrl = new URL(webhookUrl);
    readUrl.searchParams.set('sheetName', 'Coupons');

    const response = await fetch(readUrl.toString(), {
      next: { revalidate: 15, tags: ['sheet-coupons'] },
    });

    if (!response.ok) {
      return [];
    }

    const rows = await response.json();
    if (Array.isArray(rows)) {
      return rows
        .filter((row: any) => row.code)
        .map((row: any) => ({
          id: String(row.id || '').trim(),
          code: String(row.code || '').trim().toUpperCase(),
          type: row.type === 'flat' ? 'flat' : 'percent',
          value: Number(row.value) || 0,
          description: String(row.description || ''),
          isActive: String(row.isActive).toLowerCase() !== 'false',
          expiresAt: row.expiresAt ? String(row.expiresAt) : null,
          maxUses: row.maxUses ? Number(row.maxUses) : null,
          usedCount: Number(row.usedCount) || 0,
          createdAt: row.createdAt || new Date().toISOString(),
          updatedAt: row.updatedAt || undefined,
        }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching coupons from Google Sheet:', error);
    return [];
  }
}

export async function syncCouponToSheet(coupon: SheetCoupon) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();
    const payload = {
      action: 'saveCoupon',
      sheetName: 'Coupons',
      coupon: {
        id: coupon.id,
        code: coupon.code.toUpperCase(),
        type: coupon.type,
        value: coupon.value,
        description: coupon.description || '',
        isActive: coupon.isActive,
        expiresAt: coupon.expiresAt || '',
        maxUses: coupon.maxUses !== null && coupon.maxUses !== undefined ? coupon.maxUses : '',
        usedCount: coupon.usedCount || 0,
        createdAt: coupon.createdAt,
        updatedAt: coupon.updatedAt || new Date().toISOString(),
      },
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    const res = await response.json();
    return res;
  } catch (error) {
    console.error('Error syncing coupon to Google Sheet:', error);
    return null;
  }
}

export async function deleteCouponFromSheet(id: string, code?: string) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();
    const payload = {
      action: 'deleteCoupon',
      sheetName: 'Coupons',
      id,
      code: code ? code.toUpperCase() : undefined,
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error deleting coupon from Google Sheet:', error);
    return null;
  }
}

export async function incrementCouponUsageInSheet(code: string) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();
    const payload = {
      action: 'incrementCouponUsage',
      sheetName: 'Coupons',
      code: code.toUpperCase(),
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error incrementing coupon usage in Google Sheet:', error);
    return null;
  }
}

export async function bulkSyncCouponsToSheet(coupons: SheetCoupon[]) {
  try {
    const webhookUrl = getGoogleSheetsWebhookUrl();
    const payload = {
      action: 'bulkSyncCoupons',
      sheetName: 'Coupons',
      coupons: coupons.map((c) => ({
        id: c.id,
        code: c.code.toUpperCase(),
        type: c.type,
        value: c.value,
        description: c.description || '',
        isActive: c.isActive,
        expiresAt: c.expiresAt || '',
        maxUses: c.maxUses !== null && c.maxUses !== undefined ? c.maxUses : '',
        usedCount: c.usedCount || 0,
        createdAt: c.createdAt,
        updatedAt: c.updatedAt || new Date().toISOString(),
      })),
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Sheets webhook failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error bulk syncing coupons to Google Sheet:', error);
    return null;
  }
}

