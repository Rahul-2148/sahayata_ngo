const requiredEnv = [
  'MONGODB_URI',
  'MONGODB_DB_NAME',
  'NEXTAUTH_SECRET',
  'JWT_SECRET',
  'NEXTAUTH_URL',
  'NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME',
];

export function validateEnv() {
  const missing: string[] = [];
  for (const key of requiredEnv) {
    if (!process.env[key]) missing.push(key);
  }
  if (missing.length) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}

export const ENV = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  IS_PROD: process.env.NODE_ENV === 'production',
  MONGODB_URI: process.env.MONGODB_URI || '',
  MONGODB_DB_NAME: process.env.MONGODB_DB_NAME || 'ngo_platform',
  NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET || '',
  JWT_SECRET: process.env.JWT_SECRET || '',
  NEXTAUTH_URL: process.env.NEXTAUTH_URL || 'http://localhost:3000',
  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID || '',
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET || '',
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || '',
  CLOUDINARY_CLOUD_NAME: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || '',
};

export default ENV;
