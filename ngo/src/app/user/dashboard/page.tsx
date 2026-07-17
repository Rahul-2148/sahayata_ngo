'use client';

import { useSession, signOut } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';

export default function UserDashboard() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);

  if (status === 'loading') {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (status === 'unauthenticated') {
    redirect('/auth/signin');
  }

  const handleSignOut = async () => {
    setLoading(true);
    await signOut({ redirect: true, callbackUrl: '/' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Welcome, {session?.user?.name}!</h1>
              <p className="text-gray-600 mt-2">User Dashboard</p>
            </div>
            <button
              onClick={handleSignOut}
              disabled={loading}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:bg-gray-400"
            >
              {loading ? 'Signing out...' : 'Sign Out'}
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Profile Card */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Your Profile</h2>
            <div className="space-y-3">
              <p><strong>Email:</strong> {session?.user?.email}</p>
              <p><strong>Name:</strong> {session?.user?.name}</p>
              <p><strong>Role:</strong> <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">{(session?.user as any)?.role || 'USER'}</span></p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <Link href="/user/donate" className="block px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-center">
                Make a Donation
              </Link>
              <Link href="/user/donations" className="block px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-center">
                View My Donations
              </Link>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Your Statistics</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Total Donations:</span>
                <strong>$0.00</strong>
              </div>
              <div className="flex justify-between">
                <span>Active Campaigns:</span>
                <strong>0</strong>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
            <p className="text-gray-600">No recent activity yet.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
