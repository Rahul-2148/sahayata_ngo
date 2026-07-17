import { NextRequest, NextResponse } from 'next/server';
import { withRoleCheck } from '@/middleware/roleCheck';
import { UserRole } from '@/constants/roles';

export async function GET(request: NextRequest) {
  const roleCheckResult = await withRoleCheck(request, [UserRole.ADMIN, UserRole.SUPER_ADMIN]);
  if (roleCheckResult) {
    return roleCheckResult;
  }

  return NextResponse.json({
    ok: true,
    message: 'You have admin access',
    timestamp: new Date().toISOString(),
  });
}
