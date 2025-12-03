import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Booking from '@/models/Booking';
import Warranty from '@/models/Warranty';
import TaskerProfile from '@/models/TaskerProfile';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { BookingStatus, WarrantyStatus } from '@/types';
import { calculateWarrantyExpiry } from '@/lib/utils';

// GET single booking
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();

    const { id } = await params;
    const booking = await Booking.findById(id)
      .populate('customerId', 'name email phone avatar')
      .populate('taskerId', 'name email phone avatar')
      .populate('serviceId');

    if (!booking) {
      return NextResponse.json(
        { success: false, error: 'Booking not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: booking,
    });
  } catch (error: any) {
    console.error('Error fetching booking:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch booking' },
      { status: 500 }
    );
  }
}

// PUT update booking status
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();

    const { id } = await params;
    const { status, taskerId } = await req.json();

    const booking = await Booking.findById(id).populate('serviceId');

    if (!booking) {
      return NextResponse.json(
        { success: false, error: 'Booking not found' },
        { status: 404 }
      );
    }

    // Update booking
    booking.status = status;
    if (taskerId) {
      booking.taskerId = taskerId;
    }

    // If completed, create warranty
    if (status === BookingStatus.COMPLETED && !booking.completedAt) {
      booking.completedAt = new Date();

      // Create warranty if applicable
      const service = booking.serviceId as any;
      if (service.warranty) {
        const expiryDate = calculateWarrantyExpiry(new Date(), service.warrantyDays);
        await Warranty.create({
          bookingId: booking._id,
          status: WarrantyStatus.ACTIVE,
          expiryDate,
        });
      }

      // Update tasker stats
      if (booking.taskerId) {
        await TaskerProfile.findOneAndUpdate(
          { userId: booking.taskerId },
          {
            $inc: { totalJobs: 1, totalEarnings: booking.amount },
          }
        );
      }
    }

    await booking.save();

    return NextResponse.json({
      success: true,
      message: 'Booking updated successfully',
      data: booking,
    });
  } catch (error: any) {
    console.error('Error updating booking:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update booking' },
      { status: 500 }
    );
  }
}

