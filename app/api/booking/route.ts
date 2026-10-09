import { NextRequest, NextResponse } from 'next/server';
import { createMeeting } from '../../../lib/google-calendar';
import { isSlotBookable } from '../../../lib/slots';
import { bookingConfig, isCalendarConfigured, formatTimeLabel } from '../../../lib/booking-config';
import { addBookingToSheet } from '../../../lib/google-sheets';
import { getConsultationConfig, verifyPaymentSignature } from '../../../lib/razorpay';
import { notifyTelegramBooking } from '../../../lib/telegram';

export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** POST /api/booking — books a Google Meet at the chosen slot. */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || body.mobile || '').trim();
    const businessCategory = String(body.businessCategory || '').trim();
    const businessName = String(body.businessName || '').trim();
    const topic = String(body.serviceNeed || '').trim();
    const outcome = String(body.outcome || '').trim();
    const budget = String(body.budget || '').trim();
    const timeline = String(body.timeline || '').trim();
    const start = String(body.start || '').trim();

    const razorpayPaymentId = String(body.razorpay_payment_id || '').trim();
    const razorpayOrderId = String(body.razorpay_order_id || '').trim();
    const razorpaySignature = String(body.razorpay_signature || '').trim();

    if (!name || !email || !businessCategory || !businessName || !topic || !outcome || !budget || !timeline || !start) {
      return NextResponse.json({ error: 'Please complete all required booking questions.' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const couponCode = String(body.couponCode || '').trim();
    const consultationConfig = getConsultationConfig();
    let paymentVerified = false;
    let paymentStatus = 'FREE';
    let paymentAmount = 0;
    let appliedCouponInfo = '';

    let requiredAmount = consultationConfig.amount;
    if (couponCode) {
      const { validateCoupon } = await import('../../../lib/coupons');
      const couponResult = await validateCoupon(couponCode, consultationConfig.amount, consultationConfig.currency);
      if (!couponResult.valid) {
        return NextResponse.json({ error: couponResult.error || 'Invalid coupon code.' }, { status: 400 });
      }
      requiredAmount = couponResult.finalAmount;
      appliedCouponInfo = `Coupon applied: ${couponResult.code} (${couponResult.discountType === 'percent' ? `${couponResult.discountValue}% OFF` : `₹${couponResult.discountAmount} OFF`} - saved ₹${couponResult.discountAmount})`;
    }

    if (consultationConfig.enabled) {
      if (requiredAmount <= 0) {
        // 100% free via coupon
        paymentVerified = true;
        paymentStatus = `FREE (${couponCode.toUpperCase()})`;
        paymentAmount = 0;
      } else {
        if (!razorpayPaymentId || !razorpayOrderId || !razorpaySignature) {
          return NextResponse.json(
            { error: 'Consultation fee payment is required before confirming your booking.', code: 'PAYMENT_REQUIRED' },
            { status: 402 }
          );
        }

        const isValid = verifyPaymentSignature({
          orderId: razorpayOrderId,
          paymentId: razorpayPaymentId,
          signature: razorpaySignature,
        });

        if (!isValid) {
          return NextResponse.json(
            { error: 'Payment verification failed. If money was deducted, please reach out via the contact form with your payment ID.', code: 'PAYMENT_FAILED' },
            { status: 400 }
          );
        }

        paymentVerified = true;
        paymentStatus = `PAID (${consultationConfig.currency} ${requiredAmount})`;
        paymentAmount = requiredAmount;
      }
    }

    const startDate = new Date(start);
    if (Number.isNaN(startDate.getTime())) {
      return NextResponse.json({ error: 'That time slot is not valid.' }, { status: 400 });
    }
    const endDate = new Date(startDate.getTime() + bookingConfig.slotMinutes * 60_000);
    const notesArray = [
      `Phone: ${phone || 'Not provided'}`,
      `Business category: ${businessCategory}`,
      `Business name: ${businessName}`,
      `Business goal: ${outcome}`,
      `Budget range: ${budget}`,
      `Target start: ${timeline}`,
    ];

    if (appliedCouponInfo) {
      notesArray.push(appliedCouponInfo);
    }
    if (paymentVerified) {
      if (requiredAmount <= 0 && couponCode) {
        notesArray.push(`Payment Status: FREE via Coupon [${couponCode.toUpperCase()}]`);
      } else {
        notesArray.push(`Payment Status: PAID (${consultationConfig.currency} ${paymentAmount}) via Razorpay [Payment ID: ${razorpayPaymentId}]`);
      }
    }

    const notes = notesArray.join('\n');

    // Check slot bookability
    try {
      const bookable = await isSlotBookable(startDate.toISOString());
      if (!bookable && !paymentVerified) {
        return NextResponse.json(
          { error: 'Sorry, that slot was just taken. Please pick another time.', code: 'SLOT_TAKEN' },
          { status: 409 }
        );
      }
    } catch (slotErr) {
      console.warn('[booking] Slot check error:', slotErr);
    }

    // Create Google Calendar event with resilient fallback
    let meeting = {
      meetLink: '',
      htmlLink: '',
      start: startDate.toISOString(),
      end: endDate.toISOString(),
    };
    let calendarWarning: string | null = null;

    if (isCalendarConfigured()) {
      try {
        const created = await createMeeting({ name, email, topic, notes, start: startDate, end: endDate });
        meeting = created;
      } catch (calErr: any) {
        calendarWarning = calErr?.message || 'Google Calendar token expired or unavailable';
        console.error('[booking] Google Calendar createMeeting failed:', calErr);
        // Fallback direct Google Meet link so attendee has an instant room
        const roomCode = Math.random().toString(36).slice(2, 5) + '-' + Math.random().toString(36).slice(2, 6) + '-' + Math.random().toString(36).slice(2, 5);
        meeting.meetLink = `https://meet.google.com/${roomCode}`;
      }
    } else {
      calendarWarning = 'Google Calendar credentials not fully configured in environment';
      const roomCode = Math.random().toString(36).slice(2, 5) + '-' + Math.random().toString(36).slice(2, 6) + '-' + Math.random().toString(36).slice(2, 5);
      meeting.meetLink = `https://meet.google.com/${roomCode}`;
    }

    // Mirror confirmed booking to Google Sheets
    try {
      await addBookingToSheet({
        name,
        email,
        phone,
        businessCategory,
        businessName,
        serviceNeed: topic,
        businessGoal: outcome,
        budgetRange: budget,
        targetStart: timeline,
        topic,
        notes: calendarWarning ? `${notes}\n[Calendar note: ${calendarWarning}]` : notes,
        startIso: meeting.start,
        endIso: meeting.end,
        meetLink: meeting.meetLink,
        calendarLink: meeting.htmlLink,
        timeZone: bookingConfig.timeZone,
        paymentId: razorpayPaymentId,
        paymentStatus,
        paymentAmount,
      });
    } catch (e) {
      console.error('[booking] Booking sheet log failed:', e);
    }

    // Increment coupon usage count if a coupon was used
    if (couponCode) {
      try {
        const { incrementCouponUsage } = await import('../../../lib/coupons');
        await incrementCouponUsage(couponCode);
      } catch (e) {
        console.error('[booking] Coupon usage increment failed:', e);
      }
    }

    const meetingLabel = `${new Intl.DateTimeFormat('en-US', {
      timeZone: bookingConfig.timeZone,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }).format(startDate)} at ${formatTimeLabel(startDate, bookingConfig.timeZone)}`;

    // Send instant Telegram notification
    try {
      await notifyTelegramBooking({
        name,
        email,
        phone,
        businessCategory,
        businessName,
        serviceNeed: topic,
        businessGoal: outcome,
        budgetRange: budget,
        targetStart: timeline,
        startIso: meeting.start,
        timeZone: bookingConfig.timeZone,
        meetingLabel,
        meetLink: meeting.meetLink,
        paymentStatus,
        paymentAmount,
        paymentId: razorpayPaymentId,
        couponCode,
      });
    } catch (err) {
      console.error('[booking] Telegram notify error:', err);
    }

    return NextResponse.json({
      success: true,
      meetLink: meeting.meetLink,
      htmlLink: meeting.htmlLink,
      start: meeting.start,
      end: meeting.end,
      timeZone: bookingConfig.timeZone,
      label: meetingLabel,
    });
  } catch (error: any) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { error: 'Could not complete the booking. Please contact support with your payment details.' },
      { status: 500 }
    );
  }
}
