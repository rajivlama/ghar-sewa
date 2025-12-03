import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Warranty from '@/models/Warranty';
import Booking from '@/models/Booking';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { WarrantyStatus, UserRole } from '@/types';

// GET warranties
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
    const bookingId = searchParams.get('bookingId');
    const status = searchParams.get('status');

    let query: any = {};

    if (bookingId) {
      query.bookingId = bookingId;
    }

    if (status) {
      query.status = status;
    }

    // If customer, filter by their bookings
    if (session.user.role === UserRole.CUSTOMER) {
      const bookings = await Booking.find({ customerId: session.user.id }).select('_id');
      query.bookingId = { $in: bookings.map((b) => b._id) };
    }

    const warranties = await Warranty.find(query)
      .populate({
        path: 'bookingId',
        populate: [
          { path: 'customerId', select: 'name email phone' },
          { path: 'serviceId', select: 'name category' },
        ],
      })
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: warranties,
    });
  } catch (error: any) {
    console.error('Error fetching warranties:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch warranties' },
      { status: 500 }
    );
  }
}

// POST claim warranty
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

    const { bookingId, claimDescription, claimImages } = await req.json();

    // Verify booking belongs to user
    const booking = await Booking.findById(bookingId);
    if (!booking || booking.customerId.toString() !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Find warranty
    const warranty = await Warranty.findOne({ bookingId });
    if (!warranty) {
      return NextResponse.json(
        { success: false, error: 'Warranty not found' },
        { status: 404 }
      );
    }

    // Check if warranty is still valid
    if (new Date() > warranty.expiryDate) {
      return NextResponse.json(
        { success: false, error: 'Warranty has expired' },
        { status: 400 }
      );
    }

    if (warranty.status !== WarrantyStatus.ACTIVE) {
      return NextResponse.json(
        { success: false, error: 'Warranty already claimed' },
        { status: 400 }
      );
    }

    // Update warranty
    warranty.status = WarrantyStatus.CLAIMED;
    warranty.claimDate = new Date();
    warranty.claimDescription = claimDescription;
    warranty.claimImages = claimImages || [];
    await warranty.save();

    return NextResponse.json({
      success: true,
      message: 'Warranty claim submitted successfully',
      data: warranty,
    });
  } catch (error: any) {
    console.error('Error claiming warranty:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to claim warranty' },
      { status: 500 }
    );
  }
}


