'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { IBooking, ICustomerDashboardStats } from '@/types';
import { FiShoppingBag, FiCheckCircle, FiDollarSign, FiPlus } from 'react-icons/fi';
import BookingCard from '@/components/BookingCard';

export default function CustomerDashboard() {
  const [stats, setStats] = useState<ICustomerDashboardStats>({
    totalBookings: 0,
    activeBookings: 0,
    completedBookings: 0,
    totalSpent: 0,
  });
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await fetch('/api/bookings');
      const data = await response.json();

      if (data.success) {
        const bookings = data.data;
        
        // Calculate stats
        const active = bookings.filter((b: IBooking) => 
          ['pending', 'accepted', 'in_progress'].includes(b.status)
        ).length;
        const completed = bookings.filter((b: IBooking) => b.status === 'completed').length;
        const totalSpent = bookings
          .filter((b: IBooking) => b.status === 'completed')
          .reduce((sum: number, b: IBooking) => sum + b.amount, 0);

        setStats({
          totalBookings: bookings.length,
          activeBookings: active,
          completedBookings: completed,
          totalSpent,
        });

        setRecentBookings(bookings.slice(0, 3));
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      name: 'Total Bookings',
      value: stats.totalBookings,
      icon: FiShoppingBag,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      name: 'Active Bookings',
      value: stats.activeBookings,
      icon: FiShoppingBag,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
    },
    {
      name: 'Completed',
      value: stats.completedBookings,
      icon: FiCheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
    {
      name: 'Total Spent',
      value: `NPR ${stats.totalSpent.toLocaleString()}`,
      icon: FiDollarSign,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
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
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <Link href="/services" className="btn-primary flex items-center space-x-2">
          <FiPlus className="w-5 h-5" />
          <span>Book a Service</span>
        </Link>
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

      {/* Recent Bookings */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Recent Bookings</h2>
          <Link href="/customer/bookings" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            View all →
          </Link>
        </div>

        {recentBookings.length === 0 ? (
          <div className="card text-center py-12">
            <FiShoppingBag className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No bookings yet</p>
            <Link href="/services" className="btn-primary">
              Browse Services
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentBookings.map((booking) => (
              <BookingCard key={booking._id} booking={booking} showTasker />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


