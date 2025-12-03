import { Schema, model, models } from 'mongoose';
import { IService, ServiceCategory, IAdditionalCharge } from '@/types';

const additionalChargeSchema = new Schema<IAdditionalCharge>({
  name: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  description: String,
});

const serviceSchema = new Schema<IService>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    nameNepali: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    descriptionNepali: String,
    category: {
      type: String,
      enum: Object.values(ServiceCategory),
      required: true,
    },
    basePrice: {
      type: Number,
      required: true,
      min: 0,
    },
    priceUnit: {
      type: String,
      required: true,
      default: 'per service',
    },
    duration: {
      type: Number,
      required: true,
      default: 60,
    },
    image: String,
    isActive: {
      type: Boolean,
      default: true,
    },
    warranty: {
      type: Boolean,
      default: true,
    },
    warrantyDays: {
      type: Number,
      default: 7,
    },
    whatsIncluded: [String],
    additionalCharges: [additionalChargeSchema],
  },
  {
    timestamps: true,
  }
);

// Index for searching
serviceSchema.index({ name: 'text', description: 'text' });
serviceSchema.index({ category: 1, isActive: 1 });

const Service = models.Service || model<IService>('Service', serviceSchema);

export default Service;


