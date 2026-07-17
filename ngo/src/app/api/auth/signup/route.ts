import { NextResponse } from 'next/server';
import { connectDB } from '@/config/database';
import User from '@/models/User';
import { hashPassword } from '@/lib/password';
import { UserRole } from '@/constants/roles';

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json();

    if (!email || !password || !name) {
      return NextResponse.json({ ok: false, error: 'Email, name, and password required' }, { status: 400 });
    }

    if (password.length < 8) {
      return NextResponse.json({ ok: false, error: 'Password must be at least 8 characters' }, { status: 400 });
    }

    await connectDB();

    // Check if user already exists
    const existing = await User.findOne({ email: email.toLowerCase().trim() }).exec();
    if (existing) {
      return NextResponse.json({ ok: false, error: 'User already exists' }, { status: 409 });
    }

    // Create new user with USER role (default)
    const user = await User.create({
      email: email.toLowerCase().trim(),
      name: name.trim(),
      password: hashPassword(password),
      role: UserRole.USER,
      status: 'active',
    });

    return NextResponse.json(
      {
        ok: true,
        user: {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Sign-up error:', err);
    return NextResponse.json({ ok: false, error: 'Sign-up failed' }, { status: 500 });
  }
}
