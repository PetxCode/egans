import mongoose, { Document, Schema } from 'mongoose';

export interface ICallLog extends Document {
  callId: string;
  memberId: mongoose.Types.ObjectId;
  campaignId?: mongoose.Types.ObjectId;
  callType: 'Follow-up' | 'Invitation' | 'Reminder' | 'Birthday' | 'Manual';
  status: 'Initiated' | 'Ringing' | 'Answered' | 'Voicemail' | 'No Answer' | 'Busy' | 'Failed' | 'Completed';
  direction: 'Outbound' | 'Inbound';
  duration: number;
  voiceGender: 'Male' | 'Female';
  scriptUsed?: string;
  geminiScriptVersion?: string;
  transcript?: string;
  memberResponse?: string;
  outcome: 'Positive' | 'Neutral' | 'Negative' | 'No Response' | 'Callback Requested';
  callbackScheduled?: Date;
  agentNotes?: string;
  startedAt?: Date;
  endedAt?: Date;
  recordingUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const callLogSchema = new Schema<ICallLog>({
  callId: { type: String, required: true, unique: true },
  memberId: { type: Schema.Types.ObjectId, ref: 'Member', required: true },
  campaignId: { type: Schema.Types.ObjectId, ref: 'Campaign' },
  callType: { 
    type: String, 
    enum: ['Follow-up', 'Invitation', 'Reminder', 'Birthday', 'Manual'],
    required: true
  },
  status: {
    type: String,
    enum: ['Initiated', 'Ringing', 'Answered', 'Voicemail', 'No Answer', 'Busy', 'Failed', 'Completed'],
    default: 'Initiated'
  },
  direction: { type: String, enum: ['Outbound', 'Inbound'], default: 'Outbound' },
  duration: { type: Number, default: 0 },
  voiceGender: { type: String, enum: ['Male', 'Female'] },
  scriptUsed: { type: String },
  geminiScriptVersion: { type: String },
  transcript: { type: String },
  memberResponse: { type: String },
  outcome: { 
    type: String, 
    enum: ['Positive', 'Neutral', 'Negative', 'No Response', 'Callback Requested'],
    default: 'No Response'
  },
  callbackScheduled: { type: Date },
  agentNotes: { type: String },
  startedAt: { type: Date },
  endedAt: { type: Date },
  recordingUrl: { type: String }
}, {
  timestamps: true
});

callLogSchema.pre('save', function() {
  if (!this.callId) {
    const randomStr = Math.random().toString(36).substring(2, 10).toUpperCase();
    this.callId = `CALL-${randomStr}`;
  }
});

export default mongoose.model<ICallLog>('CallLog', callLogSchema);
