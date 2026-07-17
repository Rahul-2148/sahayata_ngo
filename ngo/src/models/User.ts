import mongoose, { Schema, model, models } from 'mongoose';
import { UserRole } from '@/constants/roles';

export interface IUserDoc extends mongoose.Document {
  email: string;
  name: string;
  password?: string;
  avatar?: string;
  phone?: string;
  role: UserRole;
  status: 'active' | 'inactive' | 'suspended';
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUserDoc>(
  {
    email: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    password: { type: String },
    avatar: { type: String },
    phone: { type: String, index: true },
    role: { type: String, enum: Object.values(UserRole), default: UserRole.USER, index: true },
    status: { type: String, enum: ['active', 'inactive', 'suspended'], default: 'active' },
    lastLogin: { type: Date },
  },
  { timestamps: true }
);

// Compound index for frequent queries
UserSchema.index({ email: 1, role: 1 });

const User = models.User || model<IUserDoc>('User', UserSchema);
export default User;
