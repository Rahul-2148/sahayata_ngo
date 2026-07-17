import NextAuth from 'next-auth';
import { authConfig } from '@/lib/auth';

const handler = NextAuth(authConfig as any) as any;
export const { GET, POST } = handler.handlers || { GET: handler, POST: handler };
