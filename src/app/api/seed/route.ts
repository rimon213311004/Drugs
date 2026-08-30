import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/db';
import User from '@/models/User';

export const dynamic = 'force-dynamic';

export async function GET() {
  return createAdmin();
}

export async function POST(request: NextRequest) {
  return createAdmin();
}

async function createAdmin() {
  try {
    console.log('Attempting to connect to MongoDB...');
    await connectDB();
    console.log('MongoDB connected successfully');

    const existingAdmin = await User.findOne({ email: 'drugs@gmail.com' });
    console.log('Existing admin check:', existingAdmin ? 'found' : 'not found');

    if (existingAdmin) {
      return NextResponse.json(
        { message: 'Admin already exists', email: 'drugs@gmail.com' },
        { status: 200 }
      );
    }

    const hashedPassword = await bcrypt.hash('!@#$2002rimon', 10);
    console.log('Password hashed successfully');

    const admin = await User.create({
      username: 'rimon',
      email: 'drugs@gmail.com',
      password: hashedPassword,
      role: 'admin',
    });

    console.log('Admin created successfully:', admin.email);
    return NextResponse.json(
      {
        message: 'Admin created successfully',
        user: {
          id: admin._id,
          username: admin.username,
          email: admin.email,
          role: admin.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Seed admin error:', error);
    return NextResponse.json(
      { error: 'Failed to create admin: ' + (error as Error).message },
      { status: 500 }
    );
  }
}
