import Razorpay from 'razorpay';
import Stripe from 'stripe';
import { connectDB } from '@/config/database';
import Donation from '@/models/Donation';
import Transaction from '@/models/Transaction';
import { logger } from '@/lib/logger';

// Initialize payment gateways
export function getRazorpay() {
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
  });
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export interface CreateDonationParams {
  userId?: string;
  amount: number;
  currency?: string;
  donorName: string;
  donorEmail: string;
  paymentGateway: 'razorpay' | 'stripe';
  campaignId?: string;
  message?: string;
}

/**
 * Create a donation order with Razorpay
 */
export async function createRazorpayOrder(params: CreateDonationParams) {
  try {
    await connectDB();

    const razorpay = getRazorpay();
    const order = await razorpay.orders.create({
      amount: Math.round(params.amount * 100), // Convert to paise
      currency: params.currency || 'INR',
      receipt: `donation-${Date.now()}`,
      notes: {
        donor_name: params.donorName,
        donor_email: params.donorEmail,
        user_id: params.userId || 'anonymous',
        campaign_id: params.campaignId || 'general',
      },
    });

    // Store donation record
    const donation = await Donation.create({
      amount: params.amount,
      currency: params.currency || 'INR',
      donorName: params.donorName,
      donorEmail: params.donorEmail,
      paymentGateway: 'razorpay',
      paymentId: order.id,
      status: 'pending',
      userId: params.userId,
      campaignId: params.campaignId,
      message: params.message,
    });

    return {
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      donationId: donation._id.toString(),
    };
  } catch (error) {
    logger.error('Razorpay order creation failed', { error, params });
    throw error;
  }
}

/**
 * Verify Razorpay payment signature
 */
export async function verifyRazorpayPayment(
  razorpay_order_id: string,
  razorpay_payment_id: string,
  razorpay_signature: string
) {
  try {
    const { createHmac } = await import('crypto');
    const hmac = createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!);
    hmac.update(`${razorpay_order_id}|${razorpay_payment_id}`);
    const generated_signature = hmac.digest('hex');

    if (generated_signature !== razorpay_signature) {
      throw new Error('Invalid signature');
    }

    await connectDB();

    // Update donation status
    const donation = await Donation.findOneAndUpdate(
      { paymentId: razorpay_order_id },
      {
        status: 'completed',
        paymentGateway: 'razorpay',
        metadata: { razorpay_payment_id, razorpay_signature },
      },
      { new: true }
    );

    if (!donation) {
      throw new Error('Donation not found');
    }

    // Create transaction record
    await Transaction.create({
      donationId: donation._id,
      userId: donation.userId,
      amount: donation.amount,
      currency: donation.currency,
      paymentGateway: 'razorpay',
      paymentId: razorpay_payment_id,
      status: 'completed',
      metadata: { razorpay_order_id },
    });

    logger.info('Razorpay payment verified', { razorpay_order_id, razorpay_payment_id });

    return donation;
  } catch (error) {
    logger.error('Razorpay verification failed', { error });
    throw error;
  }
}

/**
 * Create a Stripe payment intent
 */
export async function createStripePaymentIntent(params: CreateDonationParams) {
  try {
    await connectDB();

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(params.amount * 100), // Convert to cents
      currency: (params.currency || 'usd').toLowerCase(),
      metadata: {
        donor_name: params.donorName,
        donor_email: params.donorEmail,
        user_id: params.userId || 'anonymous',
        campaign_id: params.campaignId || 'general',
      },
    });

    // Store donation record
    const donation = await Donation.create({
      amount: params.amount,
      currency: params.currency || 'usd',
      donorName: params.donorName,
      donorEmail: params.donorEmail,
      paymentGateway: 'stripe',
      paymentId: paymentIntent.id,
      status: 'pending',
      userId: params.userId,
      campaignId: params.campaignId,
      message: params.message,
    });

    return {
      clientSecret: paymentIntent.client_secret,
      amount: paymentIntent.amount,
      currency: paymentIntent.currency,
      donationId: donation._id.toString(),
    };
  } catch (error) {
    logger.error('Stripe payment intent creation failed', { error, params });
    throw error;
  }
}

/**
 * Handle Stripe webhook events
 */
export async function handleStripeWebhook(event: Stripe.Event) {
  try {
    await connectDB();

    switch (event.type) {
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;

        const donation = await Donation.findOneAndUpdate(
          { paymentId: paymentIntent.id },
          {
            status: 'completed',
            metadata: { stripe_payment_intent: paymentIntent.id },
          },
          { new: true }
        );

        if (donation) {
          await Transaction.create({
            donationId: donation._id,
            userId: donation.userId,
            amount: donation.amount,
            currency: donation.currency,
            paymentGateway: 'stripe',
            paymentId: paymentIntent.id,
            status: 'completed',
          });

          logger.info('Stripe payment succeeded', { paymentIntent: paymentIntent.id });
        }
        break;
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;

        await Donation.findOneAndUpdate(
          { paymentId: paymentIntent.id },
          {
            status: 'failed',
            failureReason: paymentIntent.last_payment_error?.message,
          }
        );

        logger.warn('Stripe payment failed', { paymentIntent: paymentIntent.id });
        break;
      }

      default:
        logger.debug('Unhandled Stripe event', { type: event.type });
    }
  } catch (error) {
    logger.error('Stripe webhook handling failed', { error });
    throw error;
  }
}

/**
 * Get donations with filters
 */
export async function getDonations(filters?: {
  userId?: string;
  status?: string;
  paymentGateway?: string;
  limit?: number;
  skip?: number;
}) {
  try {
    await connectDB();

    const query: any = {};
    if (filters?.userId) query.userId = filters.userId;
    if (filters?.status) query.status = filters.status;
    if (filters?.paymentGateway) query.paymentGateway = filters.paymentGateway;

    const donations = await Donation.find(query)
      .sort({ createdAt: -1 })
      .limit(filters?.limit || 50)
      .skip(filters?.skip || 0)
      .populate('userId', 'name email')
      .exec();

    const total = await Donation.countDocuments(query);

    return { donations, total };
  } catch (error) {
    logger.error('Get donations failed', { error });
    throw error;
  }
}
