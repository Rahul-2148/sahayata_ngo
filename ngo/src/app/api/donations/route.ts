import { NextRequest } from 'next/server';
import { connectDB } from '@/config/database';
import { jsonResponse, errorResponse } from '@/lib/api';
import { createRazorpayOrder } from '@/services/paymentService';

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { amount, donorName, donorEmail, paymentGateway, campaignId, message, userId } = body;

    if (!amount || !donorName || !donorEmail || !paymentGateway) {
      return errorResponse('Missing required fields', 400);
    }

    if (paymentGateway === 'razorpay') {
      const order = await createRazorpayOrder({
        amount,
        donorName,
        donorEmail,
        paymentGateway: 'razorpay',
        campaignId,
        message,
        userId,
      });

      return jsonResponse({ ok: true, order }, 201);
    } else if (paymentGateway === 'stripe') {
      const { createStripePaymentIntent } = await import('@/services/paymentService');
      const intent = await createStripePaymentIntent({
        amount,
        donorName,
        donorEmail,
        paymentGateway: 'stripe',
        campaignId,
        message,
        userId,
      });

      return jsonResponse({ ok: true, intent }, 201);
    } else {
      return errorResponse('Unsupported payment gateway', 400);
    }
  } catch (err) {
    console.error('Donation creation error:', err);
    return errorResponse(String(err), 500);
  }
}

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const url = new URL(request.url);
    const userId = url.searchParams.get('userId');
    const status = url.searchParams.get('status');
    const limit = parseInt(url.searchParams.get('limit') || '50');
    const skip = parseInt(url.searchParams.get('skip') || '0');

    const { getDonations } = await import('@/services/paymentService');
    const result = await getDonations({
      userId: userId || undefined,
      status: status || undefined,
      limit,
      skip,
    });

    return jsonResponse({ ok: true, data: result });
  } catch (err) {
    console.error('Get donations error:', err);
    return errorResponse(String(err), 500);
  }
}
