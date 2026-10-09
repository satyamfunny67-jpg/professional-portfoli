import { NextRequest, NextResponse } from 'next/server';
import { getRazorpayClient, getConsultationConfig } from '../../../../../lib/razorpay';
import { isSlotBookable } from '../../../../../lib/slots';

export const dynamic = 'force-dynamic';

export async function GET() {
  const config = getConsultationConfig();
  return NextResponse.json({
    enabled: config.enabled,
    amount: config.amount,
    currency: config.currency,
    keyId: config.keyId,
  });
}

export async function POST(req: NextRequest) {
  try {
    const config = getConsultationConfig();
    if (!config.enabled) {
      return NextResponse.json(
        { error: 'Consultation payment is not active.', enabled: false },
        { status: 400 }
      );
    }

    const razorpay = getRazorpayClient();
    if (!razorpay) {
      return NextResponse.json(
        { error: 'Razorpay credentials are not configured.', enabled: false },
        { status: 500 }
      );
    }

    const body = await req.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || body.mobile || '').trim();
    const start = String(body.start || '').trim();

    if (!name || !email || !start) {
      return NextResponse.json({ error: 'Please provide name, email, and time slot.' }, { status: 400 });
    }

    // Verify slot bookability
    const startDate = new Date(start);
    if (Number.isNaN(startDate.getTime())) {
      return NextResponse.json({ error: 'Invalid time slot.' }, { status: 400 });
    }
    const bookable = await isSlotBookable(startDate.toISOString());
    if (!bookable) {
      return NextResponse.json(
        { error: 'Sorry, that slot is no longer available. Please select another slot.', code: 'SLOT_TAKEN' },
        { status: 409 }
      );
    }

    const couponCode = String(body.couponCode || '').trim();
    let finalAmount = config.amount;
    let discountAmount = 0;
    let appliedCoupon: any = null;

    if (couponCode) {
      const { validateCoupon } = await import('../../../../../lib/coupons');
      const couponResult = await validateCoupon(couponCode, config.amount, config.currency);
      if (!couponResult.valid) {
        return NextResponse.json({ error: couponResult.error || 'Invalid coupon code.' }, { status: 400 });
      }
      finalAmount = couponResult.finalAmount;
      discountAmount = couponResult.discountAmount;
      appliedCoupon = {
        code: couponResult.code,
        discountAmount,
        finalAmount,
        discountType: couponResult.discountType,
        discountValue: couponResult.discountValue,
      };
    }

    // If discount reduces payable amount to 0 (100% free coupon)
    if (finalAmount <= 0) {
      return NextResponse.json({
        free: true,
        orderId: null,
        amount: 0,
        currency: config.currency,
        keyId: config.keyId,
        coupon: appliedCoupon,
      });
    }

    // Razorpay receipt ID (max 40 chars)
    const shortTs = Date.now().toString().slice(-8);
    const receipt = `rcpt_${shortTs}_${Math.random().toString(36).substring(2, 7)}`;
    const amountInPaise = Math.round(finalAmount * 100);

    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: config.currency,
      receipt,
      notes: {
        customer_name: name.slice(0, 40),
        customer_email: email.slice(0, 40),
        customer_phone: phone ? phone.slice(0, 20) : '',
        booking_slot: startDate.toISOString(),
        coupon_code: appliedCoupon ? appliedCoupon.code : 'NONE',
        discount_amount: String(discountAmount),
      },
    });

    return NextResponse.json({
      free: false,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: config.keyId,
      coupon: appliedCoupon,
    });
  } catch (error: any) {
    console.error('Error creating Razorpay order:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to initiate payment. Please try again.' },
      { status: 500 }
    );
  }
}
