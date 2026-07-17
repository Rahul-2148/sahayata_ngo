'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';

interface Donation {
  _id: string;
  amount: number;
  currency: string;
  status: string;
  paymentGateway: string;
  donorName: string;
  donorEmail: string;
  createdAt: string;
}

export default function AdminDonationsPage() {
  const { data: session, status } = useSession();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  if (status === 'loading') {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (status === 'unauthenticated' || !['ADMIN', 'SUPER_ADMIN'].includes((session?.user as any)?.role)) {
    redirect('/auth/signin');
  }

  useEffect(() => {
    fetchDonations();
  }, [statusFilter]);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const query = statusFilter ? `?status=${statusFilter}` : '';
      const response = await fetch(`/api/admin/reports?type=donations${query}`);
      const data = await response.json();

      if (data.ok) {
        setDonations(data.data.donations || []);
      } else {
        setError('Failed to load donations');
      }
    } catch (err) {
      setError('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-8 px-4">
      <div className="container mx-auto">
        <div className="bg-[color:var(--card)] rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Donation Management</h1>
          <p className="text-gray-600">View and manage all donations</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Filter */}
        <div className="bg-[color:var(--card)] rounded-lg shadow-md p-4 mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        {/* Donations Table */}
        <div className="bg-[color:var(--card)] rounded-lg shadow-md overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">Loading...</div>
          ) : donations.length === 0 ? (
            <div className="p-8 text-center text-gray-600">No donations found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b border-gray-300">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Donor Name</th>
                    <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Email</th>
                    <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Amount</th>
                    <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Gateway</th>
                    <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((donation) => (
                    <tr key={donation._id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-3 text-sm text-gray-700">{donation.donorName}</td>
                      <td className="px-6 py-3 text-sm text-gray-700">{donation.donorEmail}</td>
                      <td className="px-6 py-3 text-sm font-bold text-gray-700">
                        {donation.currency} {donation.amount}
                      </td>
                      <td className="px-6 py-3 text-sm capitalize text-gray-700">{donation.paymentGateway}</td>
                      <td className="px-6 py-3 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            donation.status === 'completed'
                              ? 'bg-green-100 text-green-800'
                              : donation.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-sm text-gray-700">
                        {new Date(donation.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
