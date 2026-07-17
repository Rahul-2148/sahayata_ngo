import { NextResponse } from 'next/server';
import { connectDB } from '@/config/database';
import User from '@/models/User';
import Team from '@/models/Team';
import Audit from '@/models/Audit';
import { UserRole } from '@/constants/roles';
import { randomBytes, scryptSync } from 'crypto';

// Dev-only seed endpoint. Protect with SEED_API_KEY or allow only in development.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const key = url.searchParams.get('key') || process.env.SEED_API_KEY;

  if (process.env.NODE_ENV !== 'development' && !key) {
    return NextResponse.json({ ok: false, error: 'Seed endpoint disabled in production' }, { status: 403 });
  }

  if (process.env.SEED_API_KEY && key !== process.env.SEED_API_KEY) {
    return NextResponse.json({ ok: false, error: 'Invalid seed key' }, { status: 401 });
  }

  await connectDB();

  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'Password123!';

  // Simple scrypt-based password hashing (salt:hash)
  function hashPassword(pw: string) {
    const salt = randomBytes(16).toString('hex');
    const derived = scryptSync(pw, salt, 64).toString('hex');
    return `${salt}:${derived}`;
  }

  function userExists(email: string) {
    return User.findOne({ email: email.toLowerCase().trim() }).exec();
  }

  try {
    const existing = await userExists(adminEmail);
    let admin;

    if (!existing) {
      admin = await User.create({
        email: adminEmail,
        name: 'Platform Admin',
        password: hashPassword(adminPassword),
        role: UserRole.ADMIN,
        status: 'active',
      });
    } else {
      admin = existing;
      // Ensure role is at least ADMIN
      if (admin.role !== UserRole.ADMIN) {
        admin.role = UserRole.ADMIN as any;
        await admin.save();
      }
    }

    // Create a sample team and add admin as owner/member
    const team = await Team.findOneAndUpdate(
      { name: 'Core Team' },
      {
        $setOnInsert: { name: 'Core Team', description: 'Seeded core team' },
      },
      { upsert: true, new: true }
    ).exec();

    // Add admin to team members if not present
    const isMember = team.members?.some((m: any) => m.user.toString() === admin._id.toString());
    if (!isMember) {
      team.members = team.members || [];
      team.members.push({ user: admin._id, role: 'OWNER', joinedAt: new Date() });
      await team.save();
    }

    // Log audit
    await Audit.create({ actor: admin._id, action: 'seed:initial', resource: 'system', meta: { adminEmail } });

    return NextResponse.json({ ok: true, admin: { email: admin.email, id: admin._id }, team: { id: team._id, name: team.name } });
  } catch (err) {
    console.error('Seed error', err);
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
