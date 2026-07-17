import { z } from 'zod';

export const donationSchema = z.object({
  userId: z.string().optional(),
  amount: z.number().min(1),
  currency: z.enum(['INR', 'USD']),
  type: z.enum(['one-time', 'monthly', 'yearly']),
  paymentGateway: z.enum(['razorpay', 'stripe']),
  description: z.string().max(1000).optional(),
});

export default donationSchema;
