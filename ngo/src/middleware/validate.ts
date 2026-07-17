import { ZodSchema } from 'zod';
import { ApiError } from './errorHandler';

export function validateBody<T extends ZodSchema>(schema: T) {
  return (handler: (body: ReturnType<T['parse']>, req: Request) => Promise<Response | any>) => {
    return async (req: Request) => {
      let body: any = null;
      try {
        body = await req.json();
      } catch (e) {
        throw new ApiError('Invalid JSON body', 400);
      }

      try {
        const parsed = schema.parse(body);
        return await handler(parsed, req);
      } catch (err: any) {
        // zod error
        if (err?.issues) {
          throw new ApiError('Validation error', 422, err.issues);
        }
        throw err;
      }
    };
  };
}
