export * from './database';
export * from './razorpay';
export * from './stripe';
export * from './cloudinary';

export const CONFIG = {
  ENVIRONMENT: process.env.NODE_ENV || 'development',
  IS_PRODUCTION: process.env.NODE_ENV === 'production',
  IS_DEVELOPMENT: process.env.NODE_ENV === 'development',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
} as const;
