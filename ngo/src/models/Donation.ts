import mongoose, { Schema, model, models } from 'mongoose';
import { PAYMENT_STATUS, DONATION_TYPES } from '@/constants/app';

export interface IDonationDoc extends mongoose.Document {
  userId?: mongoose.Types.ObjectId;
  amount: number;
  currency: 'INR' | 'USD';
  type: (typeof DONATION_TYPES)[keyof typeof DONATION_TYPES];
  paymentGateway: 'razorpay' | 'stripe';
  paymentId?: string;
  status: (typeof PAYMENT_STATUS)[keyof typeof PAYMENT_STATUS];
  transactionId?: mongoose.Types.ObjectId;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const DonationSchema = new Schema<IDonationDoc>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    amount: { type: Number, required: true, min: 1 },
    currency: { type: String, enum: ['INR', 'USD'], default: 'INR' },
    type: { type: String, enum: Object.values(DONATION_TYPES), default: DONATION_TYPES.ONE_TIME },
    paymentGateway: { type: String, enum: ['razorpay', 'stripe'], required: true },
    paymentId: { type: String, index: true },
    status: { type: String, enum: Object.values(PAYMENT_STATUS), default: PAYMENT_STATUS.PENDING },
    transactionId: { type: Schema.Types.ObjectId, ref: 'Transaction' },
    description: { type: String },
  },
  { timestamps: true }
);

DonationSchema.index({ userId: 1, status: 1 });
DonationSchema.index({ paymentId: 1 });

const Donation = models.Donation || model<IDonationDoc>('Donation', DonationSchema);
export default Donation;
