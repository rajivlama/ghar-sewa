import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import TaskerProfile from '@/models/TaskerProfile';
import User from '@/models/User';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { UserRole, VerificationStatus } from '@/types';

// GET taskers
export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const skill = searchParams.get('skill');
    const area = searchParams.get('area');
    const available = searchParams.get('available');
    const status = searchParams.get('status');

    let query: any = {};

    if (skill) {
      query.skills = skill;
    }

    if (area) {
      query.serviceAreas = area;
    }

    if (available === 'true') {
      query.isAvailable = true;
      query.verificationStatus = VerificationStatus.APPROVED;
    }

    if (status) {
      query.verificationStatus = status;
    }

    const taskers = await TaskerProfile.find(query)
      .populate('userId', 'name email phone avatar')
      .sort({ rating: -1, totalJobs: -1 });

    return NextResponse.json({
      success: true,
      data: taskers,
    });
  } catch (error: any) {
    console.error('Error fetching taskers:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch taskers' },
      { status: 500 }
    );
  }
}

// PUT update tasker verification (Admin only)
export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== UserRole.ADMIN) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();

    const { taskerId, verificationStatus, certificationNumber, trainingDate } = await req.json();

    const updateData: any = { verificationStatus };

    if (certificationNumber) {
      updateData.certificationNumber = certificationNumber;
    }

    if (trainingDate) {
      updateData.trainingDate = trainingDate;
    }

    if (verificationStatus === VerificationStatus.TRAINING_COMPLETED) {
      updateData.trainingCompleted = true;
    }

    const tasker = await TaskerProfile.findByIdAndUpdate(taskerId, updateData, {
      new: true,
    }).populate('userId');

    if (!tasker) {
      return NextResponse.json(
        { success: false, error: 'Tasker not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Tasker verification updated successfully',
      data: tasker,
    });
  } catch (error: any) {
    console.error('Error updating tasker:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update tasker' },
      { status: 500 }
    );
  }
}


