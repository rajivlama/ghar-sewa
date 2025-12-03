import { Schema, model, models } from 'mongoose';
import { IRating } from '@/types';

const ratingSchema = new Schema<IRating>(
  {
    bookingId: {
      type: Schema.Types.ObjectId,
      ref: 'Booking',
      required: true,
      unique: true,
    },
    customerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    taskerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    review: String,
    images: [String],
    response: String,
  },
  {
    timestamps: true,
  }
);

// Indexes
ratingSchema.index({ taskerId: 1, createdAt: -1 });
ratingSchema.index({ bookingId: 1 });

const Rating = models.Rating || model<IRating>('Rating', ratingSchema);

export default Rating;


