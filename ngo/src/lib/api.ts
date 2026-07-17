import { NextResponse } from 'next/server';

export function jsonResponse<T = unknown>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

export function errorResponse(message = 'Internal Server Error', status = 500) {
  return NextResponse.json({ success: false, message }, { status });
}

export type Handler = (req: Request, params?: any) => Promise<Response | ReturnType<typeof jsonResponse>>;

export function withHandler(handler: Handler) {
  return async (req: Request) => {
    try {
      return await handler(req);
    } catch (err: any) {
      // throw to be handled by route-level error handling or fallback
      throw err;
    }
  };
}
