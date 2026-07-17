import mongoose, { Connection } from 'mongoose';

let cachedConnection: Connection | null = null;

if (!process.env.MONGODB_URI) {
  throw new Error('MONGODB_URI is not defined in environment variables');
}

export async function connectDB(): Promise<Connection> {
  // Return cached connection if available
  if (cachedConnection) {
    return cachedConnection;
  }

  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI as string, {
      dbName: process.env.MONGODB_DB_NAME || 'ngo_platform',
      maxPoolSize: 10,
      minPoolSize: 2,
      socketTimeoutMS: 45000,
      serverSelectionTimeoutMS: 5000,
      retryWrites: true,
    });

    cachedConnection = connection.connection;
    console.log('✅ MongoDB connected successfully');

    return cachedConnection;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    throw error;
  }
}

export async function disconnectDB(): Promise<void> {
  if (cachedConnection) {
    await mongoose.disconnect();
    cachedConnection = null;
    console.log('✅ MongoDB disconnected');
  }
}

export function getDB(): Connection | null {
  return cachedConnection;
}
