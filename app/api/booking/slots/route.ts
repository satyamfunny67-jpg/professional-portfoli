import { NextResponse } from 'next/server';
import { getSlotsForDate, getBookableDates } from '../../../../lib/slots';
import { bookingConfig, isCalendarConfigured } from '../../../../lib/booking-config';

export const dynamic = 'force-dynamic';

/**
 * GET /api/booking/slots            -> bookable dates + config
 * GET /api/booking/slots?date=...   -> slots for that YYYY-MM-DD
 */
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get('date');

    const meta = {
      timeZone: bookingConfig.timeZone,
      slotMinutes: bookingConfig.slotMinutes,
      configured: isCalendarConfigured(),
      hostName: bookingConfig.hostName,
    };

    if (!date) {
      return NextResponse.json({ ...meta, dates: getBookableDates() });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json({ error: 'Invalid date. Use YYYY-MM-DD.' }, { status: 400 });
    }

    const result = await getSlotsForDate(date);
    return NextResponse.json({ ...meta, ...result });
  } catch (error: any) {
    console.error('Error loading slots:', error);
    return NextResponse.json({ error: 'Failed to load availability' }, { status: 500 });
  }
}
