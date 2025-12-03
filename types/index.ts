import { Types } from 'mongoose';

// User Roles
export enum UserRole {
  CUSTOMER = 'customer',
  TASKER = 'tasker',
  ADMIN = 'admin',
}

// Booking Status
export enum BookingStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

// Tasker Verification Status
export enum VerificationStatus {
  PENDING = 'pending',
  DOCUMENTS_SUBMITTED = 'documents_submitted',
  DOCUMENTS_VERIFIED = 'documents_verified',
  TRAINING_SCHEDULED = 'training_scheduled',
  TRAINING_COMPLETED = 'training_completed',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

// Payment Status
export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

// Warranty Status
export enum WarrantyStatus {
  ACTIVE = 'active',
  CLAIMED = 'claimed',
  UNDER_REVIEW = 'under_review',
  RESOLVED = 'resolved',
  EXPIRED = 'expired',
}

// Payment Method
export enum PaymentMethod {
  ESEWA = 'esewa',
  KHALTI = 'khalti',
  CASH = 'cash',
}

// Service Categories
export enum ServiceCategory {
  PLUMBING = 'plumbing',
  ELECTRICAL = 'electrical',
  CLEANING = 'cleaning',
  FURNITURE_ASSEMBLY = 'furniture_assembly',
  PAINTING = 'painting',
  APPLIANCE_REPAIR = 'appliance_repair',
  CARPENTRY = 'carpentry',
  AC_REPAIR = 'ac_repair',
  OTHER = 'other',
}

// User Interface
export interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
  avatar?: string;
  isActive: boolean;
  emailVerified: boolean;
  phoneVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Customer Profile
export interface ICustomerProfile {
  userId: Types.ObjectId;
  addresses: IAddress[];
  savedPaymentMethods: string[];
}

// Address Interface
export interface IAddress {
  _id?: Types.ObjectId;
  label: string;
  street: string;
  area: string;
  city: string;
  landmark?: string;
  isDefault: boolean;
}

// Tasker Profile
export interface ITaskerProfile {
  userId: Types.ObjectId;
  verificationStatus: VerificationStatus;
  skills: ServiceCategory[];
  serviceAreas: string[];
  hourlyRate?: number;
  bio?: string;
  experience?: string;
  documents: IDocument[];
  trainingDate?: Date;
  trainingCompleted: boolean;
  certificationNumber?: string;
  isAvailable: boolean;
  rating: number;
  totalJobs: number;
  totalEarnings: number;
}

// Document Interface
export interface IDocument {
  type: 'citizenship' | 'police_report' | 'certificate' | 'other';
  url: string;
  uploadedAt: Date;
  verified: boolean;
}

// Service Interface
export interface IService {
  _id: Types.ObjectId;
  name: string;
  nameNepali?: string;
  description: string;
  descriptionNepali?: string;
  category: ServiceCategory;
  basePrice: number;
  priceUnit: string;
  duration: number; // in minutes
  image?: string;
  isActive: boolean;
  warranty: boolean;
  warrantyDays: number;
  whatsIncluded: string[];
  additionalCharges?: IAdditionalCharge[];
  createdAt: Date;
  updatedAt: Date;
}

// Additional Charge Interface
export interface IAdditionalCharge {
  name: string;
  amount: number;
  description: string;
}

// Booking Interface
export interface IBooking {
  _id: Types.ObjectId;
  customerId: Types.ObjectId;
  taskerId?: Types.ObjectId;
  serviceId: Types.ObjectId;
  status: BookingStatus;
  scheduledDate: Date;
  scheduledTime: string;
  address: IAddress;
  notes?: string;
  amount: number;
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
  paymentId?: string;
  warranty?: IWarranty;
  completedAt?: Date;
  cancelledAt?: Date;
  cancellationReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Warranty Interface
export interface IWarranty {
  _id: Types.ObjectId;
  bookingId: Types.ObjectId;
  status: WarrantyStatus;
  expiryDate: Date;
  claimDate?: Date;
  claimDescription?: string;
  claimImages?: string[];
  resolution?: string;
  resolvedAt?: Date;
}

// Rating Interface
export interface IRating {
  _id: Types.ObjectId;
  bookingId: Types.ObjectId;
  customerId: Types.ObjectId;
  taskerId: Types.ObjectId;
  rating: number; // 1-5
  review?: string;
  images?: string[];
  response?: string; // Tasker's response
  createdAt: Date;
  updatedAt: Date;
}

// Transaction Interface
export interface ITransaction {
  _id: Types.ObjectId;
  bookingId: Types.ObjectId;
  userId: Types.ObjectId;
  type: 'payment' | 'refund' | 'payout' | 'withdrawal';
  amount: number;
  paymentMethod: PaymentMethod;
  paymentId?: string;
  status: PaymentStatus;
  description: string;
  createdAt: Date;
}

// Notification Interface
export interface INotification {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  title: string;
  message: string;
  type: 'booking' | 'payment' | 'warranty' | 'rating' | 'verification' | 'general';
  isRead: boolean;
  link?: string;
  createdAt: Date;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

// Dashboard Stats
export interface IDashboardStats {
  totalBookings: number;
  totalRevenue: number;
  activeTaskers: number;
  pendingVerifications: number;
  totalCustomers: number;
  completedBookings: number;
  cancelledBookings: number;
  averageRating: number;
}

// Tasker Dashboard Stats
export interface ITaskerDashboardStats {
  totalEarnings: number;
  pendingPayouts: number;
  completedJobs: number;
  upcomingJobs: number;
  rating: number;
  totalReviews: number;
}

// Customer Dashboard Stats
export interface ICustomerDashboardStats {
  totalBookings: number;
  activeBookings: number;
  completedBookings: number;
  totalSpent: number;
}


