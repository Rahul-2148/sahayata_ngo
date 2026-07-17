import { NextRequest } from 'next/server';
import { verifyRazorpayPayment } from '@/services/paymentService';
import { jsonResponse, errorResponse } from '@/lib/api';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return errorResponse('Missing payment verification data', 400);
    }

    const donation = await verifyRazorpayPayment(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    return jsonResponse(
      { ok: true, message: 'Payment verified successfully', donation },
      200
    );
  } catch (err) {
    console.error('Razorpay verification error:', err);
    return errorResponse(String(err), 401);
  }
}
