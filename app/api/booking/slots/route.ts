import { NextResponse } from 'next/server';
import { getSlotsForDate, getBookableDates } from '../../../../lib/slots';
import { bookingConfig, isCalendarConfigured } from '../../../../lib/booking-config';
import { checkRateLimit, getClientIp } from '../../../../lib/rate-limiter';

export const dynamic = 'force-dynamic';

/**
 * GET /api/booking/slots            -> bookable dates + config
 * GET /api/booking/slots?date=...   -> slots for that YYYY-MM-DD
 */
export async function GET(req: Request) {
  try {
    const ip = getClientIp(req);
    // Rate limit: Max 60 slot requests per minute per IP
    const limit = checkRateLimit(`slots:${ip}`, 60, 60_000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `Too many requests. Please wait ${limit.resetSeconds} seconds.` },
        { status: 429 }
      );
    }

    const { searchParams } = new URL(req.url);
    const date = searchParams.get('date');

    const meta = {
      timeZone: bookingConfig.timeZone,
      slotMinutes: bookingConfig.slotMinutes,
      configured: isCalendarConfigured(),
      hostName: bookingConfig.hostName,
    };

    if (!date) {
      const dates = getBookableDates();
      const firstAvailable = dates.find((d) => d.isWorkingDay);
      let initialSlots: any[] = [];
      if (firstAvailable) {
        try {
          const res = await getSlotsForDate(firstAvailable.date);
          initialSlots = res.slots || [];
        } catch (_) {}
      }
      return NextResponse.json(
        {
          ...meta,
          dates,
          initialDate: firstAvailable ? firstAvailable.date : null,
          initialSlots,
        },
        {
          headers: {
            'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
          },
        }
      );
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json({ error: 'Invalid date. Use YYYY-MM-DD.' }, { status: 400 });
    }

    const result = await getSlotsForDate(date);
    return NextResponse.json(
      { ...meta, ...result },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60',
        },
      }
    );
  } catch (error: any) {
    console.error('Error loading slots:', error);
    return NextResponse.json({ error: 'Failed to load availability' }, { status: 500 });
  }
}
