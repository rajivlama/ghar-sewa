import { Schema, model, models } from 'mongoose';
import { ITaskerProfile, IDocument, VerificationStatus, ServiceCategory } from '@/types';

const documentSchema = new Schema<IDocument>({
  type: {
    type: String,
    enum: ['citizenship', 'police_report', 'certificate', 'other'],
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
  verified: {
    type: Boolean,
    default: false,
  },
});

const taskerProfileSchema = new Schema<ITaskerProfile>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    verificationStatus: {
      type: String,
      enum: Object.values(VerificationStatus),
      default: VerificationStatus.PENDING,
    },
    skills: [{
      type: String,
      enum: Object.values(ServiceCategory),
    }],
    serviceAreas: [String],
    hourlyRate: Number,
    bio: String,
    experience: String,
    documents: [documentSchema],
    trainingDate: Date,
    trainingCompleted: {
      type: Boolean,
      default: false,
    },
    certificationNumber: String,
    isAvailable: {
      type: Boolean,
      default: true,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalJobs: {
      type: Number,
      default: 0,
    },
    totalEarnings: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for searching taskers
// Note: MongoDB doesn't allow compound indexes on parallel arrays (skills and serviceAreas)
// So we create separate indexes
taskerProfileSchema.index({ skills: 1, isAvailable: 1 });
taskerProfileSchema.index({ serviceAreas: 1, isAvailable: 1 });

const TaskerProfile = models.TaskerProfile || model<ITaskerProfile>('TaskerProfile', taskerProfileSchema);

export default TaskerProfile;

