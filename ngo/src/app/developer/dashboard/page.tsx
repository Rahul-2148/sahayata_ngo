'use client';

import { useSession, signOut } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';

export default function DeveloperDashboard() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);

  if (status === 'loading') {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (status === 'unauthenticated' || !['DEVELOPER', 'SUPER_ADMIN'].includes((session?.user as any)?.role)) {
    redirect('/auth/signin');
  }

  const handleSignOut = async () => {
    setLoading(true);
    await signOut({ redirect: true, callbackUrl: '/' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gray-800 rounded-lg shadow-md p-6 mb-8 border border-gray-700">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-white">Developer Dashboard</h1>
              <p className="text-gray-400 mt-2">API access, integrations, and monitoring</p>
            </div>
            <button
              onClick={handleSignOut}
              disabled={loading}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-600"
            >
              {loading ? 'Signing out...' : 'Sign Out'}
            </button>
          </div>
        </div>

        {/* Developer Controls */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* API Keys */}
          <div className="bg-gray-800 rounded-lg shadow-md p-6 border border-gray-700">
            <h3 className="text-lg font-bold text-white mb-4">API Keys</h3>
            <Link href="/developer/api-keys" className="block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-center">
              Manage Keys
            </Link>
          </div>

          {/* Documentation */}
          <div className="bg-gray-800 rounded-lg shadow-md p-6 border border-gray-700">
            <h3 className="text-lg font-bold text-white mb-4">Documentation</h3>
            <Link href="/developer/docs" className="block px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-center">
              View Docs
            </Link>
          </div>

          {/* Webhooks */}
          <div className="bg-gray-800 rounded-lg shadow-md p-6 border border-gray-700">
            <h3 className="text-lg font-bold text-white mb-4">Webhooks</h3>
            <Link href="/developer/webhooks" className="block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-center">
              Manage
            </Link>
          </div>

          {/* Logs */}
          <div className="bg-gray-800 rounded-lg shadow-md p-6 border border-gray-700">
            <h3 className="text-lg font-bold text-white mb-4">Logs</h3>
            <Link href="/developer/logs" className="block px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-center">
              View Logs
            </Link>
          </div>
        </div>

        {/* API Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* API Calls */}
          <div className="bg-gray-800 rounded-lg shadow-md p-6 border border-gray-700">
            <p className="text-gray-400 text-sm">API Calls (24h)</p>
            <p className="text-3xl font-bold text-blue-400">0</p>
          </div>

          {/* Uptime */}
          <div className="bg-gray-800 rounded-lg shadow-md p-6 border border-gray-700">
            <p className="text-gray-400 text-sm">API Uptime</p>
            <p className="text-3xl font-bold text-green-400">100%</p>
          </div>

          {/* Errors */}
          <div className="bg-gray-800 rounded-lg shadow-md p-6 border border-gray-700">
            <p className="text-gray-400 text-sm">Errors (24h)</p>
            <p className="text-3xl font-bold text-red-400">0</p>
          </div>

          {/* Active Integrations */}
          <div className="bg-gray-800 rounded-lg shadow-md p-6 border border-gray-700">
            <p className="text-gray-400 text-sm">Active Integrations</p>
            <p className="text-3xl font-bold text-purple-400">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
