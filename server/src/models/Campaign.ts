import mongoose, { Document, Schema } from 'mongoose';

export interface ICampaign extends Document {
  name: string;
  type: 'Follow-up' | 'Invitation' | 'Reminder' | 'Birthday' | 'Anniversary' | 'Special Program' | 'New Member Welcome' | 'Backslider Outreach';
  status: 'Draft' | 'Scheduled' | 'Active' | 'Paused' | 'Completed';
  targetAudience: {
    filters: any;
    memberIds: mongoose.Types.ObjectId[];
    count: number;
  };
  script: {
    scriptId?: mongoose.Types.ObjectId;
    voiceGender: 'Male' | 'Female';
    accent: string;
    language: 'English-NG' | 'Yoruba' | 'Igbo' | 'Hausa' | 'Pidgin';
  };
  schedule: {
    startDate: Date;
    endDate?: Date;
    timeWindows: { from: string; to: string }[];
    daysOfWeek: number[];
    timezone: string;
  };
  geminiPromptConfig?: any;
  stats: {
    totalCalls: number;
    answered: number;
    voicemail: number;
    failed: number;
    callbacks: number;
  };
  createdBy?: mongoose.Types.ObjectId;
}

const campaignSchema = new Schema<ICampaign>({
  name: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['Follow-up', 'Invitation', 'Reminder', 'Birthday', 'Anniversary', 'Special Program', 'New Member Welcome', 'Backslider Outreach'],
    required: true
  },
  status: {
    type: String,
    enum: ['Draft', 'Scheduled', 'Active', 'Paused', 'Completed'],
    default: 'Draft'
  },
  targetAudience: {
    filters: { type: Schema.Types.Mixed },
    memberIds: [{ type: Schema.Types.ObjectId, ref: 'Member' }],
    count: { type: Number, default: 0 }
  },
  script: {
    scriptId: { type: Schema.Types.ObjectId, ref: 'Script' },
    voiceGender: { type: String, enum: ['Male', 'Female'], default: 'Female' },
    accent: { type: String, default: 'Nigerian' },
    language: { type: String, enum: ['English-NG', 'Yoruba', 'Igbo', 'Hausa', 'Pidgin'], default: 'English-NG' }
  },
  schedule: {
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    timeWindows: [{ from: String, to: String }],
    daysOfWeek: [{ type: Number }], // 0 (Sun) to 6 (Sat)
    timezone: { type: String, default: 'Africa/Lagos' }
  },
  geminiPromptConfig: { type: Schema.Types.Mixed },
  stats: {
    totalCalls: { type: Number, default: 0 },
    answered: { type: Number, default: 0 },
    voicemail: { type: Number, default: 0 },
    failed: { type: Number, default: 0 },
    callbacks: { type: Number, default: 0 }
  },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true
});

export default mongoose.model<ICampaign>('Campaign', campaignSchema);
