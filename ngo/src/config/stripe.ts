import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Stripe secret key is not configured in environment variables');
}

export const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY, {
  maxNetworkRetries: 3,
  timeout: 30000,
});

export const STRIPE_CONFIG = {
  CURRENCY: 'usd',
  DEFAULT_CURRENCY: 'usd',
  PAYMENT_METHOD_TYPES: ['card'],
  CONFIRMATION_METHOD: 'automatic' as const,
};

export const STRIPE_WEBHOOK_EVENTS = {
  PAYMENT_INTENT_SUCCEEDED: 'payment_intent.succeeded',
  PAYMENT_INTENT_PAYMENT_FAILED: 'payment_intent.payment_failed',
  CHARGE_REFUNDED: 'charge.refunded',
  CUSTOMER_CREATED: 'customer.created',
  INVOICE_PAID: 'invoice.paid',
} as const;
