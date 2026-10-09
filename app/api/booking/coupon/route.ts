import { NextRequest, NextResponse } from 'next/server';
import { validateCoupon } from '../../../../lib/coupons';
import { getConsultationConfig } from '../../../../lib/razorpay';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const code = String(body.code || '').trim();

    const config = getConsultationConfig();
    const result = await validateCoupon(code, config.amount, config.currency);

    if (!result.valid) {
      return NextResponse.json(
        {
          valid: false,
          error: result.error || 'Invalid coupon code.',
          originalAmount: config.amount,
          finalAmount: config.amount,
          currency: config.currency,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Error validating coupon:', error);
    return NextResponse.json({ valid: false, error: 'Could not validate coupon.' }, { status: 500 });
  }
}
