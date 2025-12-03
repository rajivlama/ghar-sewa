'use client';

import { useState, useEffect } from 'react';
import { formatCurrency, formatDate } from '@/lib/utils';
import { FiDollarSign, FiTrendingUp } from 'react-icons/fi';

export default function TaskerEarningsPage() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalEarnings: 0,
    availableBalance: 0,
    pendingPayouts: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEarningsData();
  }, []);

  const fetchEarningsData = async () => {
    try {
      // Fetch completed bookings to calculate earnings
      const response = await fetch('/api/bookings?status=completed');
      const data = await response.json();

      if (data.success) {
        const bookings = data.data;
        const total = bookings.reduce((sum: number, b: any) => sum + b.amount, 0);
        
        setStats({
          totalEarnings: total,
          availableBalance: total * 0.9, // Mock - 90% available
          pendingPayouts: total * 0.1, // Mock - 10% pending
        });

        // Mock transaction data
        setTransactions(
          bookings.map((b: any) => ({
            id: b._id,
            type: 'payout',
            amount: b.amount,
            date: b.completedAt || b.createdAt,
            description: `Payment for ${b.serviceId?.name || 'service'}`,
            status: 'completed',
          }))
        );
      }
    } catch (error) {
      console.error('Error fetching earnings:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Earnings</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Earnings</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(stats.totalEarnings)}
              </p>
            </div>
            <div className="bg-green-100 text-green-600 p-3 rounded-lg">
              <FiDollarSign className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Available Balance</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(stats.availableBalance)}
              </p>
            </div>
            <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
              <FiTrendingUp className="w-6 h-6" />
            </div>
          </div>
          <button className="btn-primary w-full mt-4">
            Request Withdrawal
          </button>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pending Payouts</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(stats.pendingPayouts)}
              </p>
            </div>
            <div className="bg-orange-100 text-orange-600 p-3 rounded-lg">
              <FiDollarSign className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Transaction History</h2>
        
        {transactions.length === 0 ? (
          <p className="text-gray-600 text-center py-8">No transactions yet</p>
        ) : (
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900">{transaction.description}</p>
                  <p className="text-sm text-gray-600">{formatDate(transaction.date)}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">
                    {formatCurrency(transaction.amount)}
                  </p>
                  <span className="badge badge-success">{transaction.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


