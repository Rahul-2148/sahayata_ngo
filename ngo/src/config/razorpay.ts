import Razorpay from 'razorpay';

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  throw new Error('Razorpay keys are not configured in environment variables');
}

export const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export const RAZORPAY_CONFIG = {
  CURRENCY: 'INR',
  RECEIPT_PREFIX: 'ngo_',
  TIMEOUT: 900, // 15 minutes
  NOTES_PREFIX: 'ngo-platform',
};

export const RAZORPAY_WEBHOOK_EVENTS = {
  PAYMENT_AUTHORIZED: 'payment.authorized',
  PAYMENT_FAILED: 'payment.failed',
  PAYMENT_CAPTURED: 'payment.captured',
  REFUND_CREATED: 'refund.created',
  ORDER_PAID: 'order.paid',
} as const;
