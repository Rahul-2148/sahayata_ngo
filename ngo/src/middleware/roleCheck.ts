import { ROLE_PERMISSIONS } from '@/constants/roles';
import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function withRoleCheck(_request: NextRequest, requiredRoles: string[] | string) {
  const token = await getToken({ req: _request as any, secret: process.env.NEXTAUTH_SECRET });

  if (!token) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const userRole = (token as any).role as string;

  if (typeof requiredRoles === 'string') {
    if (userRole !== requiredRoles) {
      return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
    }
  } else if (Array.isArray(requiredRoles)) {
    if (!requiredRoles.includes(userRole)) {
      return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
    }
  }

  return null;
}

export async function withPermissionCheck(_request: NextRequest, requiredPermission: string) {
  const token = await getToken({ req: _request as any, secret: process.env.NEXTAUTH_SECRET });

  if (!token) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const userRole = (token as any).role as string;
  const permissions = ROLE_PERMISSIONS[userRole as keyof typeof ROLE_PERMISSIONS] || [];

  if (!permissions.includes(requiredPermission)) {
    return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
  }

  return null;
}

export async function getSessionUser(_request: NextRequest) {
  const token = await getToken({ req: _request as any, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return null;
  return (token as any) || null;
}
