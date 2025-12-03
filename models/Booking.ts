import { Schema, model, models } from 'mongoose';
import { IBooking, BookingStatus, PaymentStatus, PaymentMethod, IAddress } from '@/types';

const addressSchema = new Schema<IAddress>({
  label: String,
  street: {
    type: String,
    required: true,
  },
  area: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  landmark: String,
  isDefault: Boolean,
});

const bookingSchema = new Schema<IBooking>(
  {
    customerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    taskerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    serviceId: {
      type: Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(BookingStatus),
      default: BookingStatus.PENDING,
    },
    scheduledDate: {
      type: Date,
      required: true,
    },
    scheduledTime: {
      type: String,
      required: true,
    },
    address: {
      type: addressSchema,
      required: true,
    },
    notes: String,
    amount: {
      type: Number,
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: Object.values(PaymentStatus),
      default: PaymentStatus.PENDING,
    },
    paymentMethod: {
      type: String,
      enum: Object.values(PaymentMethod),
    },
    paymentId: String,
    completedAt: Date,
    cancelledAt: Date,
    cancellationReason: String,
  },
  {
    timestamps: true,
  }
);

// Indexes for queries
bookingSchema.index({ customerId: 1, createdAt: -1 });
bookingSchema.index({ taskerId: 1, status: 1 });
bookingSchema.index({ status: 1, scheduledDate: 1 });

const Booking = models.Booking || model<IBooking>('Booking', bookingSchema);

export default Booking;


