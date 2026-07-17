'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';

interface Report {
  totalDonations: number;
  totalRevenue: number;
  totalUsers: number;
  activeUsers: number;
  completedTransactions: number;
  failedTransactions: number;
}

export default function AdminReportsPage() {
  const { data: session, status } = useSession();
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  if (status === 'loading') {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (status === 'unauthenticated' || !['ADMIN', 'SUPER_ADMIN'].includes((session?.user as any)?.role)) {
    redirect('/auth/signin');
  }

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/reports?type=overview');
      const data = await response.json();

      if (data.ok) {
        setReport(data.data);
      } else {
        setError('Failed to load reports');
      }
    } catch (err) {
      setError('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-8 px-4">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Reports & Analytics</h1>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {report && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Total Donations */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
              <p className="text-gray-600 text-sm">Total Donations</p>
              <p className="text-4xl font-bold text-blue-600 mt-2">{report.totalDonations}</p>
            </div>

            {/* Total Revenue */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
              <p className="text-gray-600 text-sm">Total Revenue</p>
              <p className="text-4xl font-bold text-green-600 mt-2">${report.totalRevenue.toFixed(2)}</p>
            </div>

            {/* Total Users */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
              <p className="text-gray-600 text-sm">Total Users</p>
              <p className="text-4xl font-bold text-purple-600 mt-2">{report.totalUsers}</p>
            </div>

            {/* Active Users */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
              <p className="text-gray-600 text-sm">Active Users (30 days)</p>
              <p className="text-4xl font-bold text-indigo-600 mt-2">{report.activeUsers}</p>
            </div>

            {/* Completed Transactions */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
              <p className="text-gray-600 text-sm">Completed Transactions</p>
              <p className="text-4xl font-bold text-cyan-600 mt-2">{report.completedTransactions}</p>
            </div>

            {/* Failed Transactions */}
            <div className="bg-[color:var(--card)] rounded-lg shadow-md p-6">
              <p className="text-gray-600 text-sm">Failed Transactions</p>
              <p className="text-4xl font-bold text-red-600 mt-2">{report.failedTransactions}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
