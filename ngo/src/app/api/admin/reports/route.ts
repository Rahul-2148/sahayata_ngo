import { NextRequest } from 'next/server';
import { connectDB } from '@/config/database';
import { jsonResponse, errorResponse } from '@/lib/api';
import { withRoleCheck } from '@/middleware/roleCheck';
import { UserRole } from '@/constants/roles';
import Donation from '@/models/Donation';
import User from '@/models/User';
import Transaction from '@/models/Transaction';

export async function GET(request: NextRequest) {
  const roleCheck = await withRoleCheck(request, [UserRole.ADMIN, UserRole.SUPER_ADMIN]);
  if (roleCheck) return roleCheck;

  try {
    await connectDB();

    const url = new URL(request.url);
    const type = url.searchParams.get('type') || 'overview';

    switch (type) {
      case 'overview': {
        const totalDonations = await Donation.countDocuments();
        const totalRevenue = await Donation.aggregate([
          { $match: { status: 'completed' } },
          { $group: { _id: null, total: { $sum: '$amount' } } },
        ]);

        const totalUsers = await User.countDocuments();
        const activeUsers = await User.countDocuments({ lastLogin: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } });

        const completedTransactions = await Transaction.countDocuments({ status: 'completed' });
        const failedTransactions = await Transaction.countDocuments({ status: 'failed' });

        return jsonResponse({
          ok: true,
          data: {
            totalDonations,
            totalRevenue: totalRevenue[0]?.total || 0,
            totalUsers,
            activeUsers,
            completedTransactions,
            failedTransactions,
          },
        });
      }

      case 'donations': {
        const limit = parseInt(url.searchParams.get('limit') || '50');
        const skip = parseInt(url.searchParams.get('skip') || '0');
        const status = url.searchParams.get('status');

        const query: any = {};
        if (status) query.status = status;

        const donations = await Donation.find(query)
          .sort({ createdAt: -1 })
          .limit(limit)
          .skip(skip)
          .populate('userId', 'name email')
          .exec();

        const total = await Donation.countDocuments(query);

        return jsonResponse({ ok: true, data: { donations, total } });
      }

      case 'revenue': {
        const days = parseInt(url.searchParams.get('days') || '30');
        const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

        const revenueByDay = await Donation.aggregate([
          { $match: { status: 'completed', createdAt: { $gte: startDate } } },
          {
            $group: {
              _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
              total: { $sum: '$amount' },
              count: { $sum: 1 },
            },
          },
          { $sort: { _id: 1 } },
        ]);

        return jsonResponse({ ok: true, data: { revenueByDay } });
      }

      case 'payment-methods': {
        const paymentMethods = await Donation.aggregate([
          { $match: { status: 'completed' } },
          {
            $group: {
              _id: '$paymentGateway',
              total: { $sum: '$amount' },
              count: { $sum: 1 },
            },
          },
        ]);

        return jsonResponse({ ok: true, data: { paymentMethods } });
      }

      default:
        return errorResponse('Unknown report type', 400);
    }
  } catch (err) {
    console.error('Reports API error:', err);
    return errorResponse(String(err), 500);
  }
}
