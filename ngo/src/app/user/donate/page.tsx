'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';

export default function DonatePage() {
  const { data: session, status } = useSession();
  const [formData, setFormData] = useState({
    amount: '',
    donorName: '',
    donorEmail: '',
    paymentGateway: 'razorpay',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (status === 'loading') {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          amount: parseFloat(formData.amount),
          userId: (session?.user as any)?.id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to create donation');
      } else if (formData.paymentGateway === 'razorpay' && data.order) {
        // Redirect to Razorpay checkout
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        script.onload = () => {
          const options = {
            key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
            amount: data.order.amount,
            currency: data.order.currency,
            order_id: data.order.orderId,
            name: 'NGO Platform',
            description: 'Donation',
            prefill: {
              name: formData.donorName,
              email: formData.donorEmail,
            },
            handler: async (response: any) => {
              // Verify payment on server
              const verifyResponse = await fetch('/api/donations/verify/razorpay', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(response),
              });

              if (verifyResponse.ok) {
                setSuccess(true);
                setFormData({ amount: '', donorName: '', donorEmail: '', paymentGateway: 'razorpay', message: '' });
              } else {
                setError('Payment verification failed');
              }
            },
          };

          const rzp = new (window as any).Razorpay(options);
          rzp.open();
        };
        document.body.appendChild(script);
      } else if (formData.paymentGateway === 'stripe' && data.intent) {
        setSuccess(true);
        setFormData({ amount: '', donorName: '', donorEmail: '', paymentGateway: 'razorpay', message: '' });
        // In production, redirect to Stripe payment page
        alert('Payment intent created. In production, this would redirect to Stripe payment page.');
      }
    } catch (err) {
      setError('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4">
      <div className="container mx-auto max-w-md">
        <div className="bg-[color:var(--card)] rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Make a Donation</h1>
          <p className="text-gray-600 mb-6">Help us make a difference</p>

          {success && (
            <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
              Thank you for your donation!
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                Donation Amount
              </label>
              <input
                id="amount"
                name="amount"
                type="number"
                step="0.01"
                min="1"
                value={formData.amount}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="100"
              />
            </div>

            <div>
              <label htmlFor="donorName" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                id="donorName"
                name="donorName"
                type="text"
                value={formData.donorName}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label htmlFor="donorEmail" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                id="donorEmail"
                name="donorEmail"
                type="email"
                value={formData.donorEmail}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="paymentGateway" className="block text-sm font-medium text-gray-700 mb-1">
                Payment Method
              </label>
              <select
                id="paymentGateway"
                name="paymentGateway"
                value={formData.paymentGateway}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="razorpay">Razorpay (India)</option>
                <option value="stripe">Stripe (International)</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Message (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Your message..."
                rows={3}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-400 font-medium transition"
            >
              {loading ? 'Processing...' : 'Donate Now'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
