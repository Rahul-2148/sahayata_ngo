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
  createdAt: string;
}

export default function DonationsListPage() {
  const { data: session, status } = useSession();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  if (status === 'loading') {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (status === 'unauthenticated') {
    redirect('/auth/signin');
  }

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const userId = (session?.user as any)?.id;
      const response = await fetch(`/api/donations?userId=${userId}`);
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="container mx-auto">
        <div className="bg-[color:var(--card)] rounded-lg shadow-md p-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800">My Donations</h1>
            <p className="text-gray-600 mt-2">View and manage your donation history</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : donations.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">No donations yet</p>
              <a href="/user/donate" className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                Make a Donation
              </a>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b border-gray-300">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Date</th>
                    <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Amount</th>
                    <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Gateway</th>
                    <th className="px-6 py-3 text-left text-sm font-bold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((donation) => (
                    <tr key={donation._id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-3 text-sm text-gray-700">
                        {new Date(donation.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-3 text-sm font-bold text-gray-700">
                        {donation.currency} {donation.amount}
                      </td>
                      <td className="px-6 py-3 text-sm text-gray-600 capitalize">{donation.paymentGateway}</td>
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
