import mongoose, { Schema, model, models } from 'mongoose';

export interface ITransactionDoc extends mongoose.Document {
  donationId?: mongoose.Types.ObjectId;
  userId?: mongoose.Types.ObjectId;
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

const TransactionSchema = new Schema<ITransactionDoc>(
  {
    donationId: { type: Schema.Types.ObjectId, ref: 'Donation', index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    amount: { type: Number, required: true },
    currency: { type: String, required: true },
    paymentGateway: { type: String, required: true },
    paymentId: { type: String, required: true, index: true },
    status: { type: String, required: true, index: true },
    metadata: { type: Schema.Types.Mixed },
    failureReason: { type: String },
  },
  { timestamps: true }
);

TransactionSchema.index({ paymentId: 1 });
TransactionSchema.index({ userId: 1, status: 1 });

const Transaction = models.Transaction || model<ITransactionDoc>('Transaction', TransactionSchema);
export default Transaction;
