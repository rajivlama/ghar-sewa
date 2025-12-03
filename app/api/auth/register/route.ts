import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import CustomerProfile from '@/models/CustomerProfile';
import TaskerProfile from '@/models/TaskerProfile';
import { UserRole } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, password, role } = await req.json();

    // Validate required fields
    if (!name || !email || !phone || !password) {
      return NextResponse.json(
        { success: false, error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Validate role
    const validRoles = [UserRole.CUSTOMER, UserRole.TASKER];
    if (role && !validRoles.includes(role)) {
      return NextResponse.json(
        { success: false, error: 'Invalid role' },
        { status: 400 }
      );
    }

    await dbConnect();

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { phone }],
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'User with this email or phone already exists' },
        { status: 400 }
      );
    }

    // Create user
    const user = await User.create({
      name,
      email,
      phone,
      password,
      role: role || UserRole.CUSTOMER,
    });

    // Create profile based on role
    if (user.role === UserRole.CUSTOMER) {
      await CustomerProfile.create({
        userId: user._id,
        addresses: [],
        savedPaymentMethods: [],
      });
    } else if (user.role === UserRole.TASKER) {
      await TaskerProfile.create({
        userId: user._id,
        skills: [],
        serviceAreas: [],
        documents: [],
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Registration successful',
        data: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Registration failed' },
      { status: 500 }
    );
  }
}


