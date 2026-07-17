import { PAYMENT_STATUS, DONATION_TYPES } from '@/constants';

export interface IDonation {
  _id: string;
  userId: string;
  amount: number;
  currency: 'INR' | 'USD';
  type: (typeof DONATION_TYPES)[keyof typeof DONATION_TYPES];
  paymentGateway: 'razorpay' | 'stripe';
  paymentId: string;
  status: (typeof PAYMENT_STATUS)[keyof typeof PAYMENT_STATUS];
  transactionId?: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITransaction {
  _id: string;
  donationId: string;
  userId: string;
  amount: number;
  currency: string;
  paymentGateway: string;
  paymentId: string;
  status: string;
  metadata?: Record<string, any>;
  failureReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IRazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export interface IStripePaymentIntent {
  clientSecret: string;
  paymentIntentId: string;
}
