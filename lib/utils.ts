import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// Format currency in NPR
export function formatCurrency(amount: number): string {
  return `NPR ${amount.toLocaleString('en-NP')}`;
}

// Format date
export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Format date with time
export function formatDateTime(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Calculate warranty expiry date
export function calculateWarrantyExpiry(completedDate: Date, days: number = 7): Date {
  const expiry = new Date(completedDate);
  expiry.setDate(expiry.getDate() + days);
  return expiry;
}

// Check if warranty is still valid
export function isWarrantyValid(expiryDate: Date): boolean {
  return new Date() < new Date(expiryDate);
}

// Generate random ID
export function generateId(prefix: string = ''): string {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 9);
  return `${prefix}${timestamp}${randomStr}`;
}

// Truncate text
export function truncateText(text: string, length: number = 100): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

// Get initials from name
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
}

// Validate phone number (Nepal format)
export function validateNepalPhone(phone: string): boolean {
  // Nepal phone numbers: 10 digits starting with 97 or 98
  const regex = /^(97|98)\d{8}$/;
  return regex.test(phone.replace(/\s+/g, ''));
}

// Format phone number
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\s+/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.substring(0, 3)}-${cleaned.substring(3, 6)}-${cleaned.substring(6)}`;
  }
  return phone;
}

// Calculate platform fee (10% for example)
export function calculatePlatformFee(amount: number, feePercentage: number = 10): number {
  return (amount * feePercentage) / 100;
}

// Get service category display name
export function getCategoryDisplayName(category: string): string {
  return category
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

// Time ago helper
export function timeAgo(date: Date | string): string {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  return formatDate(date);
}

// Generate time slots for booking
export function generateTimeSlots(): string[] {
  const slots: string[] = [];
  for (let hour = 8; hour <= 18; hour++) {
    slots.push(`${hour}:00`);
    if (hour < 18) {
      slots.push(`${hour}:30`);
    }
  }
  return slots;
}

// Check if booking is editable (before 24 hours)
export function isBookingEditable(scheduledDate: Date): boolean {
  const now = new Date();
  const scheduled = new Date(scheduledDate);
  const hoursUntil = (scheduled.getTime() - now.getTime()) / (1000 * 60 * 60);
  return hoursUntil > 24;
}


