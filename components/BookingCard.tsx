import Link from 'next/link';
import { IBooking } from '@/types';
import { formatCurrency, formatDate, getCategoryDisplayName } from '@/lib/utils';
import { BookingStatus, PaymentStatus } from '@/types';

interface BookingCardProps {
  booking: IBooking & {
    serviceId: any;
    customerId?: any;
    taskerId?: any;
  };
  showCustomer?: boolean;
  showTasker?: boolean;
}

export default function BookingCard({ booking, showCustomer, showTasker }: BookingCardProps) {
  const getStatusColor = (status: BookingStatus) => {
    switch (status) {
      case BookingStatus.COMPLETED:
        return 'badge-success';
      case BookingStatus.CANCELLED:
        return 'badge-error';
      case BookingStatus.IN_PROGRESS:
        return 'badge-info';
      case BookingStatus.ACCEPTED:
        return 'badge-info';
      default:
        return 'badge-warning';
    }
  };

  return (
    <Link href={`/bookings/${booking._id}`}>
      <div className="card hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-lg text-gray-900">
              {booking.serviceId?.name || 'Service'}
            </h3>
            <p className="text-sm text-gray-500">
              {getCategoryDisplayName(booking.serviceId?.category || '')}
            </p>
          </div>
          <span className={`badge ${getStatusColor(booking.status)}`}>
            {booking.status.replace('_', ' ').toUpperCase()}
          </span>
        </div>

        {showCustomer && booking.customerId && (
          <div className="mb-3">
            <p className="text-sm text-gray-600">
              <span className="font-medium">Customer:</span> {booking.customerId.name}
            </p>
          </div>
        )}

        {showTasker && booking.taskerId && (
          <div className="mb-3">
            <p className="text-sm text-gray-600">
              <span className="font-medium">Tasker:</span> {booking.taskerId.name}
            </p>
          </div>
        )}

        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Date:</span>
            <span className="font-medium">{formatDate(booking.scheduledDate)}</span>
          </div>
          <div className="flex justify-between">
            <span>Time:</span>
            <span className="font-medium">{booking.scheduledTime}</span>
          </div>
          <div className="flex justify-between">
            <span>Location:</span>
            <span className="font-medium">{booking.address.area}, {booking.address.city}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
          <div>
            <span className="text-sm text-gray-600">Amount:</span>
            <div className="text-xl font-bold text-primary-600">
              {formatCurrency(booking.amount)}
            </div>
          </div>
          <div className="text-right">
            <span
              className={`badge ${
                booking.paymentStatus === PaymentStatus.PAID
                  ? 'badge-success'
                  : booking.paymentStatus === PaymentStatus.FAILED
                  ? 'badge-error'
                  : 'badge-warning'
              }`}
            >
              {booking.paymentStatus}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}


