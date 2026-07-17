import { NextResponse } from 'next/server';
import { logger } from '@/lib/logger';

export class ApiError extends Error {
  status: number;
  details?: any;
  constructor(message: string, status = 500, details?: any) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export function handleError(err: unknown) {
  const e = err as any;
  if (e instanceof ApiError) {
    logger.warn('ApiError', { message: e.message, status: e.status, details: e.details });
    return NextResponse.json({ success: false, message: e.message, details: e.details }, { status: e.status });
  }

  logger.error('UnhandledError', { error: String(err) });
  return NextResponse.json({ success: false, message: 'Internal Server Error' }, { status: 500 });
}

export default handleError;
