import mongoose, { Document, Schema } from 'mongoose';

export interface IMember extends Document {
  memberId: string;
  fullName: string;
  phone: string[];
  email: string;
  gender: 'Male' | 'Female' | 'Other';
  memberStatus: 'Active' | 'Inactive' | 'New' | 'Visitor' | 'Backslider';
  unit: string;
  cell: string;
  zone: string;
  address: string;
  birthday?: Date;
  anniversary?: Date;
  lastContactDate?: Date;
  callHistory: mongoose.Types.ObjectId[];
  tags: string[];
  notes: string;
  sheetRowId?: string;
  syncedAt?: Date;
}

const memberSchema = new Schema<IMember>({
  memberId: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  phone: { type: [String], required: true },
  email: { type: String },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  memberStatus: { type: String, enum: ['Active', 'Inactive', 'New', 'Visitor', 'Backslider'], default: 'New' },
  unit: { type: String },
  cell: { type: String },
  zone: { type: String },
  address: { type: String },
  birthday: { type: Date },
  anniversary: { type: Date },
  lastContactDate: { type: Date },
  callHistory: [{ type: Schema.Types.ObjectId, ref: 'CallLog' }],
  tags: { type: [String], default: [] },
  notes: { type: String },
  sheetRowId: { type: String },
  syncedAt: { type: Date }
}, {
  timestamps: true
});

// Pre-save middleware to generate memberId
memberSchema.pre('save', function() {
  if (!this.memberId) {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    this.memberId = `AGC-${randomNum}`;
  }
});

export default mongoose.model<IMember>('Member', memberSchema);
