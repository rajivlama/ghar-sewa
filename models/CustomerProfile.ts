import { Schema, model, models } from 'mongoose';
import { ICustomerProfile, IAddress } from '@/types';

const addressSchema = new Schema<IAddress>({
  label: {
    type: String,
    required: true,
  },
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
    default: 'Kathmandu',
  },
  landmark: String,
  isDefault: {
    type: Boolean,
    default: false,
  },
});

const customerProfileSchema = new Schema<ICustomerProfile>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    addresses: [addressSchema],
    savedPaymentMethods: [String],
  },
  {
    timestamps: true,
  }
);

const CustomerProfile = models.CustomerProfile || model<ICustomerProfile>('CustomerProfile', customerProfileSchema);

export default CustomerProfile;


