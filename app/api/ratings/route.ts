import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Rating from '@/models/Rating';
import TaskerProfile from '@/models/TaskerProfile';
import Booking from '@/models/Booking';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { UserRole, BookingStatus } from '@/types';

// GET ratings
export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const taskerId = searchParams.get('taskerId');
    const bookingId = searchParams.get('bookingId');

    let query: any = {};

    if (taskerId) {
      query.taskerId = taskerId;
    }

    if (bookingId) {
      query.bookingId = bookingId;
    }

    const ratings = await Rating.find(query)
      .populate('customerId', 'name avatar')
      .populate('taskerId', 'name avatar')
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: ratings,
    });
  } catch (error: any) {
    console.error('Error fetching ratings:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch ratings' },
      { status: 500 }
    );
  }
}

// POST create rating
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== UserRole.CUSTOMER) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();

    const data = await req.json();

    // Verify booking exists and is completed
    const booking = await Booking.findById(data.bookingId);
    if (!booking) {
      return NextResponse.json(
        { success: false, error: 'Booking not found' },
        { status: 404 }
      );
    }

    if (booking.status !== BookingStatus.COMPLETED) {
      return NextResponse.json(
        { success: false, error: 'Can only rate completed bookings' },
        { status: 400 }
      );
    }

    if (booking.customerId.toString() !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Check if rating already exists
    const existingRating = await Rating.findOne({ bookingId: data.bookingId });
    if (existingRating) {
      return NextResponse.json(
        { success: false, error: 'Booking already rated' },
        { status: 400 }
      );
    }

    // Create rating
    const rating = await Rating.create({
      ...data,
      customerId: session.user.id,
      taskerId: booking.taskerId,
    });

    // Update tasker's average rating
    const allRatings = await Rating.find({ taskerId: booking.taskerId });
    const avgRating = allRatings.reduce((sum, r) => sum + r.rating, 0) / allRatings.length;

    await TaskerProfile.findOneAndUpdate(
      { userId: booking.taskerId },
      { rating: avgRating }
    );

    return NextResponse.json(
      {
        success: true,
        message: 'Rating submitted successfully',
        data: rating,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating rating:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create rating' },
      { status: 500 }
    );
  }
}


