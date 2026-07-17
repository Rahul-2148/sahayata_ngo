import { NextResponse } from 'next/server';
import NextAuth from 'next-auth';
import { authConfig } from '@/lib/auth';

const handler = NextAuth(authConfig as any) as any;

export async function POST(request: Request) {
  try {
    return await handler(request as any);
  } catch (err) {
    const error = err as Error;
    console.error('Sign-in proxy error:', error);
    return NextResponse.json({ ok: false, error: error.message || 'Sign-in failed' }, { status: 500 });
  }
}
