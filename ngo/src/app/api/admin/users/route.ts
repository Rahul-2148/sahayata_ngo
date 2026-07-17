import { NextRequest } from 'next/server';
import { connectDB } from '@/config/database';
import { jsonResponse, errorResponse } from '@/lib/api';
import { withRoleCheck } from '@/middleware/roleCheck';
import { UserRole } from '@/constants/roles';
import User from '@/models/User';

export async function GET(request: NextRequest) {
  const roleCheck = await withRoleCheck(request, [UserRole.ADMIN, UserRole.SUPER_ADMIN]);
  if (roleCheck) return roleCheck;

  try {
    await connectDB();

    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit') || '50');
    const skip = parseInt(url.searchParams.get('skip') || '0');
    const role = url.searchParams.get('role');
    const status = url.searchParams.get('status');

    const query: any = {};
    if (role) query.role = role;
    if (status) query.status = status;

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip)
      .exec();

    const total = await User.countDocuments(query);

    return jsonResponse({ ok: true, data: { users, total } });
  } catch (err) {
    console.error('Users API error:', err);
    return errorResponse(String(err), 500);
  }
}

export async function PATCH(request: NextRequest) {
  const roleCheck = await withRoleCheck(request, [UserRole.SUPER_ADMIN]);
  if (roleCheck) return roleCheck;

  try {
    await connectDB();

    const { userId, role, status } = await request.json();

    if (!userId) {
      return errorResponse('User ID required', 400);
    }

    const user = await User.findByIdAndUpdate(
      userId,
      {
        ...(role && { role }),
        ...(status && { status }),
      },
      { new: true }
    ).select('-password');

    if (!user) {
      return errorResponse('User not found', 404);
    }

    return jsonResponse({ ok: true, data: { user } });
  } catch (err) {
    console.error('User update error:', err);
    return errorResponse(String(err), 500);
  }
}
