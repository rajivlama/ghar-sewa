import { Schema, model, models } from 'mongoose';
import { IWarranty, WarrantyStatus } from '@/types';

const warrantySchema = new Schema<IWarranty>(
  {
    bookingId: {
      type: Schema.Types.ObjectId,
      ref: 'Booking',
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: Object.values(WarrantyStatus),
      default: WarrantyStatus.ACTIVE,
    },
    expiryDate: {
      type: Date,
      required: true,
    },
    claimDate: Date,
    claimDescription: String,
    claimImages: [String],
    resolution: String,
    resolvedAt: Date,
  },
  {
    timestamps: true,
  }
);

// Index for queries
warrantySchema.index({ bookingId: 1 });
warrantySchema.index({ status: 1, expiryDate: 1 });

const Warranty = models.Warranty || model<IWarranty>('Warranty', warrantySchema);

export default Warranty;


