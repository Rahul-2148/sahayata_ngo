import mongoose, { Schema, model, models } from 'mongoose';

export interface IAuditDoc extends mongoose.Document {
  actor?: mongoose.Types.ObjectId;
  action: string;
  resource?: string;
  resourceId?: mongoose.Types.ObjectId | string;
  meta?: Record<string, any>;
  createdAt: Date;
}

const AuditSchema = new Schema<IAuditDoc>(
  {
    actor: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    action: { type: String, required: true, index: true },
    resource: { type: String },
    resourceId: { type: Schema.Types.Mixed },
    meta: { type: Schema.Types.Mixed },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

AuditSchema.index({ actor: 1 });
AuditSchema.index({ action: 1 });

const Audit = models.Audit || model<IAuditDoc>('Audit', AuditSchema);
export default Audit;
