type Key = string;

interface Bucket {
  tokens: number;
  last: number;
}

const buckets = new Map<Key, Bucket>();

export function rateLimit({ windowMs = 60_000, max = 60 } = {}) {
  return (handler: (req: Request) => Promise<Response>) => {
    return async (req: Request) => {
      const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'local';
      const key = `rl:${ip}`;
      const now = Date.now();
      const bucket = buckets.get(key) || { tokens: max, last: now };

      const elapsed = now - bucket.last;
      const refill = Math.floor((elapsed / windowMs) * max);
      bucket.tokens = Math.min(max, bucket.tokens + refill);
      bucket.last = now;

      if (bucket.tokens <= 0) {
        return new Response(JSON.stringify({ success: false, message: 'Too many requests' }), { status: 429, headers: { 'Content-Type': 'application/json' } });
      }

      bucket.tokens -= 1;
      buckets.set(key, bucket);

      return handler(req);
    };
  };
}

export default rateLimit;
