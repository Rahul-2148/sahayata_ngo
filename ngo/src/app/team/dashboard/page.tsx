'use client';

import { useSession, signOut } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';

export default function TeamDashboard() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);

  if (status === 'loading') {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (status === 'unauthenticated' || !['TEAM_MEMBER', 'ADMIN', 'SUPER_ADMIN'].includes((session?.user as any)?.role)) {
    redirect('/auth/signin');
  }

  const handleSignOut = async () => {
    setLoading(true);
    await signOut({ redirect: true, callbackUrl: '/' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Team Dashboard</h1>
              <p className="text-gray-600 mt-2">Collaborate and manage team initiatives</p>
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

        {/* Team Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Teams */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">My Teams</h3>
            <Link href="/team/list" className="block px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 text-center">
              View Teams
            </Link>
          </div>

          {/* Campaigns */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Campaigns</h3>
            <Link href="/team/campaigns" className="block px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-center">
              Manage Campaigns
            </Link>
          </div>

          {/* Team Analytics */}
          <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Analytics</h3>
            <Link href="/team/analytics" className="block px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 text-center">
              View Analytics
            </Link>
          </div>
        </div>

        {/* Team Info */}
        <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Team Information</h2>
          <div className="space-y-3">
            <p><strong>Team Role:</strong> <span className="px-2 py-1 bg-teal-100 text-teal-800 rounded">{(session?.user as any)?.role || 'TEAM_MEMBER'}</span></p>
            <p><strong>Member Since:</strong> Today</p>
            <p><strong>Active Campaigns:</strong> 0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
