import mongoose, { Schema, model, models } from 'mongoose';

export interface ITeamMember {
  userId: mongoose.Types.ObjectId;
  role: 'lead' | 'member';
  joinedAt: Date;
}

export interface ITeamDoc extends mongoose.Document {
  name: string;
  description?: string;
  avatar?: string;
  createdBy: mongoose.Types.ObjectId;
  members: ITeamMember[];
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const TeamMemberSchema = new Schema<ITeamMember>(
  {
    userId: { type: Schema.Types.ObjectId, required: true, ref: 'User', index: true },
    role: { type: String, enum: ['lead', 'member'], default: 'member' },
    joinedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const TeamSchema = new Schema<ITeamDoc>(
  {
    name: { type: String, required: true, index: true },
    description: { type: String },
    avatar: { type: String },
    createdBy: { type: Schema.Types.ObjectId, required: true, ref: 'User', index: true },
    members: { type: [TeamMemberSchema], default: [] },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  { timestamps: true }
);

TeamSchema.index({ name: 1 });

const Team = models.Team || model<ITeamDoc>('Team', TeamSchema);
export default Team;
