'use client';

import { useSession, signOut } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';

export default function SuperAdminDashboard() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);

  if (status === 'loading') {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (status === 'unauthenticated' || (session?.user as any)?.role !== 'SUPER_ADMIN') {
    redirect('/auth/signin');
  }

  const handleSignOut = async () => {
    setLoading(true);
    await signOut({ redirect: true, callbackUrl: '/' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Super Admin Dashboard</h1>
              <p className="text-gray-600 mt-2">System-wide control and management</p>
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
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          {/* User Management */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Users</h3>
            <Link href="/super-admin/users" className="block px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-center">
              Manage All
            </Link>
          </div>

          {/* Payment Gateway */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Payments</h3>
            <Link href="/super-admin/payments" className="block px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-center">
              Manage
            </Link>
          </div>

          {/* System Settings */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">System</h3>
            <Link href="/super-admin/system" className="block px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 text-center">
              Settings
            </Link>
          </div>

          {/* Audit Logs */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Audit</h3>
            <Link href="/super-admin/audit" className="block px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-center">
              View Logs
            </Link>
          </div>

          {/* Integrations */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Integrations</h3>
            <Link href="/super-admin/integrations" className="block px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 text-center">
              Manage
            </Link>
          </div>
        </div>

        {/* System Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Total Users */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Total Users</p>
            <p className="text-3xl font-bold text-blue-600">-</p>
          </div>

          {/* Total Revenue */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Total Revenue</p>
            <p className="text-3xl font-bold text-green-600">$0</p>
          </div>

          {/* Active Teams */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Active Teams</p>
            <p className="text-3xl font-bold text-purple-600">0</p>
          </div>

          {/* System Health */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">System Health</p>
            <p className="text-3xl font-bold text-green-600">✓</p>
          </div>

          {/* Pending Tasks */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Pending Tasks</p>
            <p className="text-3xl font-bold text-yellow-600">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
