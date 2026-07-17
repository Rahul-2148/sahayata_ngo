import { connectDB } from '@/config/database';

export function withDB(handler: (req: Request) => Promise<Response>) {
  return async (req: Request) => {
    await connectDB();
    return handler(req);
  };
}

export default withDB;
