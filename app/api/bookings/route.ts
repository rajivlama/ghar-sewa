import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Booking from '@/models/Booking';
import Service from '@/models/Service';
import Warranty from '@/models/Warranty';
import Transaction from '@/models/Transaction';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { BookingStatus, PaymentStatus, UserRole } from '@/types';
import { calculateWarrantyExpiry } from '@/lib/utils';

// GET bookings
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const role = session.user.role;

    let query: any = {};

    // Filter by user role
    if (role === UserRole.CUSTOMER) {
      query.customerId = session.user.id;
    } else if (role === UserRole.TASKER) {
      query.taskerId = session.user.id;
    }
    // Admin can see all bookings

    if (status) {
      query.status = status;
    }

    const bookings = await Booking.find(query)
      .populate('customerId', 'name email phone avatar')
      .populate('taskerId', 'name email phone avatar')
      .populate('serviceId')
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: bookings,
    });
  } catch (error: any) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

// POST create booking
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

    // Validate service exists
    const service = await Service.findById(data.serviceId);
    if (!service || !service.isActive) {
      return NextResponse.json(
        { success: false, error: 'Service not available' },
        { status: 400 }
      );
    }

    // Create booking
    const booking = await Booking.create({
      ...data,
      customerId: session.user.id,
      amount: data.amount || service.basePrice,
      status: BookingStatus.PENDING,
      paymentStatus: PaymentStatus.PENDING,
    });

    // Create transaction record
    await Transaction.create({
      bookingId: booking._id,
      userId: session.user.id,
      type: 'payment',
      amount: booking.amount,
      paymentMethod: data.paymentMethod,
      status: PaymentStatus.PENDING,
      description: `Payment for booking #${booking._id}`,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Booking created successfully',
        data: booking,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create booking' },
      { status: 500 }
    );
  }
}


