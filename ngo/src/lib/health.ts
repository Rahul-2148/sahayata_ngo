import mongoose from 'mongoose';
import { connectDB } from '@/config/database';

export async function checkDbHealth() {
  try {
    await connectDB();
    const state = mongoose.connection.readyState; // 0 disconnected, 1 connected
    return { ok: state === 1, state };
  } catch (err) {
    return { ok: false, error: String(err) };
  }
}

export default checkDbHealth;
