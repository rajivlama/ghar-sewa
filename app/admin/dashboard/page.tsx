'use client';

import { useState, useEffect } from 'react';
import { IDashboardStats } from '@/types';
import { FiUsers, FiShoppingBag, FiDollarSign, FiUserCheck, FiAlertCircle } from 'react-icons/fi';

export default function AdminDashboard() {
  const [stats, setStats] = useState<IDashboardStats>({
    totalBookings: 0,
    totalRevenue: 0,
    activeTaskers: 0,
    pendingVerifications: 0,
    totalCustomers: 0,
    completedBookings: 0,
    cancelledBookings: 0,
    averageRating: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await fetch('/api/admin/stats');
      const data = await response.json();

      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      name: 'Total Revenue',
      value: `NPR ${stats.totalRevenue.toLocaleString()}`,
      icon: FiDollarSign,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
    {
      name: 'Total Bookings',
      value: stats.totalBookings,
      icon: FiShoppingBag,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      name: 'Active Taskers',
      value: stats.activeTaskers,
      icon: FiUserCheck,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
    {
      name: 'Total Customers',
      value: stats.totalCustomers,
      icon: FiUsers,
      color: 'text-cyan-600',
      bg: 'bg-cyan-100',
    },
    {
      name: 'Pending Verifications',
      value: stats.pendingVerifications,
      icon: FiAlertCircle,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
    },
    {
      name: 'Completed Bookings',
      value: stats.completedBookings,
      icon: FiShoppingBag,
      color: 'text-success-600',
      bg: 'bg-success-100',
    },
    {
      name: 'Cancelled Bookings',
      value: stats.cancelledBookings,
      icon: FiShoppingBag,
      color: 'text-red-600',
      bg: 'bg-red-100',
    },
    {
      name: 'Average Rating',
      value: `${stats.averageRating} ⭐`,
      icon: FiUserCheck,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100',
    },
  ];

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card hover:shadow-lg transition-shadow cursor-pointer">
          <FiAlertCircle className="w-12 h-12 text-orange-600 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Pending Verifications
          </h3>
          <p className="text-gray-600 mb-4">
            {stats.pendingVerifications} taskers awaiting verification
          </p>
          <a href="/admin/taskers" className="text-primary-600 font-medium hover:text-primary-700">
            Review Now →
          </a>
        </div>

        <div className="card hover:shadow-lg transition-shadow cursor-pointer">
          <FiShoppingBag className="w-12 h-12 text-blue-600 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Manage Bookings
          </h3>
          <p className="text-gray-600 mb-4">
            View and manage all platform bookings
          </p>
          <a href="/admin/bookings" className="text-primary-600 font-medium hover:text-primary-700">
            View Bookings →
          </a>
        </div>

        <div className="card hover:shadow-lg transition-shadow cursor-pointer">
          <FiUserCheck className="w-12 h-12 text-purple-600 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Manage Services
          </h3>
          <p className="text-gray-600 mb-4">
            Add or edit service offerings
          </p>
          <a href="/admin/services" className="text-primary-600 font-medium hover:text-primary-700">
            Manage Services →
          </a>
        </div>
      </div>
    </div>
  );
}


