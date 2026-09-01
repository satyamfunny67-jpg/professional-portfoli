import { NextResponse } from 'next/server';
import { createMeeting } from '../../../lib/google-calendar';
import { isSlotBookable } from '../../../lib/slots';
import { bookingConfig, isCalendarConfigured, formatTimeLabel } from '../../../lib/booking-config';
import { addBookingToSheet } from '../../../lib/google-sheets';

export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** POST /api/booking — books a Google Meet at the chosen slot. */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const topic = String(body.topic || '').trim();
    const notes = String(body.notes || '').trim();
    const start = String(body.start || '').trim();

    if (!name || !email || !start) {
      return NextResponse.json({ error: 'Name, email and a time slot are required.' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const startDate = new Date(start);
    if (Number.isNaN(startDate.getTime())) {
      return NextResponse.json({ error: 'That time slot is not valid.' }, { status: 400 });
    }
    const endDate = new Date(startDate.getTime() + bookingConfig.slotMinutes * 60_000);

    if (!isCalendarConfigured()) {
      return NextResponse.json(
        {
          error:
            'Booking is not connected to Google Calendar yet. Add your Google credentials to .env.local (see BOOKING_SETUP.md).',
          code: 'NOT_CONFIGURED',
        },
        { status: 503 }
      );
    }

    // Re-check server-side so a stale page can't double-book a taken slot.
    const bookable = await isSlotBookable(startDate.toISOString());
    if (!bookable) {
      return NextResponse.json(
        { error: 'Sorry, that slot was just taken. Please pick another time.', code: 'SLOT_TAKEN' },
        { status: 409 }
      );
    }

    const meeting = await createMeeting({ name, email, topic, notes, start: startDate, end: endDate });

    // Mirror the booking into the Google Sheet so it shows up in /admin. Never fatal.
    addBookingToSheet({
      name,
      email,
      topic,
      notes,
      startIso: meeting.start,
      endIso: meeting.end,
      meetLink: meeting.meetLink,
      timeZone: bookingConfig.timeZone,
    }).catch((e) => console.error('Booking sheet log failed:', e));

    return NextResponse.json({
      success: true,
      meetLink: meeting.meetLink,
      htmlLink: meeting.htmlLink,
      start: meeting.start,
      end: meeting.end,
      timeZone: bookingConfig.timeZone,
      label: `${new Intl.DateTimeFormat('en-US', {
        timeZone: bookingConfig.timeZone,
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }).format(startDate)} at ${formatTimeLabel(startDate, bookingConfig.timeZone)}`,
    });
  } catch (error: any) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { error: 'Could not create the meeting. Please try again or use the contact form.' },
      { status: 500 }
    );
  }
}
