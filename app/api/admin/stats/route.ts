import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import Booking from '@/models/Booking';
import TaskerProfile from '@/models/TaskerProfile';
import Rating from '@/models/Rating';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { UserRole, BookingStatus, VerificationStatus } from '@/types';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== UserRole.ADMIN) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();

    // Get stats
    const [
      totalBookings,
      completedBookings,
      cancelledBookings,
      activeTaskers,
      pendingVerifications,
      totalCustomers,
      ratings,
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ status: BookingStatus.COMPLETED }),
      Booking.countDocuments({ status: BookingStatus.CANCELLED }),
      TaskerProfile.countDocuments({ 
        verificationStatus: VerificationStatus.APPROVED,
        isAvailable: true 
      }),
      TaskerProfile.countDocuments({ 
        verificationStatus: { 
          $in: [
            VerificationStatus.PENDING,
            VerificationStatus.DOCUMENTS_SUBMITTED,
          ] 
        } 
      }),
      User.countDocuments({ role: UserRole.CUSTOMER }),
      Rating.find(),
    ]);

    // Calculate revenue
    const completedBookingsWithAmount = await Booking.find({
      status: BookingStatus.COMPLETED,
    });
    const totalRevenue = completedBookingsWithAmount.reduce(
      (sum, booking) => sum + booking.amount,
      0
    );

    // Calculate average rating
    const averageRating = ratings.length > 0
      ? ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length
      : 0;

    return NextResponse.json({
      success: true,
      data: {
        totalBookings,
        totalRevenue,
        activeTaskers,
        pendingVerifications,
        totalCustomers,
        completedBookings,
        cancelledBookings,
        averageRating: parseFloat(averageRating.toFixed(1)),
      },
    });
  } catch (error: any) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}


