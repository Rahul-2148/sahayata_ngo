'use client';

import { useSession, signOut } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);

  if (status === 'loading') {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (status === 'unauthenticated' || !['ADMIN', 'SUPER_ADMIN'].includes((session?.user as any)?.role)) {
    redirect('/auth/signin');
  }

  const handleSignOut = async () => {
    setLoading(true);
    await signOut({ redirect: true, callbackUrl: '/' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
              <p className="text-gray-600 mt-2">Manage platform, users, and donations</p>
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

        {/* Admin Controls */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* User Management */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">User Management</h3>
            <Link href="/admin/users" className="block px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-center">
              Manage Users
            </Link>
          </div>

          {/* Donations */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Donations</h3>
            <Link href="/admin/donations" className="block px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-center">
              View Donations
            </Link>
          </div>

          {/* Reports */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Reports</h3>
            <Link href="/admin/reports" className="block px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-center">
              View Reports
            </Link>
          </div>

          {/* Settings */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Settings</h3>
            <Link href="/admin/settings" className="block px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 text-center">
              Settings
            </Link>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Total Users */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Total Users</p>
            <p className="text-3xl font-bold text-blue-600">-</p>
          </div>

          {/* Total Donations */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Total Donations</p>
            <p className="text-3xl font-bold text-green-600">$0</p>
          </div>

          {/* Pending Transactions */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Pending Transactions</p>
            <p className="text-3xl font-bold text-yellow-600">0</p>
          </div>

          {/* Active Teams */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Active Teams</p>
            <p className="text-3xl font-bold text-purple-600">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
