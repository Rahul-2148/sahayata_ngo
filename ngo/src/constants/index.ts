import { UserRole } from './roles';

export * from './roles';
export * from './app';

export const APP_CONFIG = {
  name: process.env.NEXT_PUBLIC_APP_NAME || 'NGO Platform',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  description: 'Production-grade NGO platform with multi-role system',
  version: '1.0.0',
  defaultRole: UserRole.USER,
};

export const PAYMENT_GATEWAYS = {
  RAZORPAY: 'razorpay',
  STRIPE: 'stripe',
} as const;
