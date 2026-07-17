import { NextResponse } from 'next/server';
import checkDbHealth from '@/lib/health';
import { logger } from '@/lib/logger';

export async function GET() {
  const db = await checkDbHealth();
  const ok = db?.ok ?? false;
  logger.info('health.check', { db });
  return NextResponse.json({ success: ok, database: db }, { status: ok ? 200 : 503 });
}
