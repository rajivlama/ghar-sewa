'use client';

import { useState, useEffect } from 'react';
import { ITaskerDashboardStats } from '@/types';
import { FiDollarSign, FiClipboard, FiCheckCircle, FiStar } from 'react-icons/fi';
import BookingCard from '@/components/BookingCard';

export default function TaskerDashboard() {
  const [stats, setStats] = useState<ITaskerDashboardStats>({
    totalEarnings: 0,
    pendingPayouts: 0,
    completedJobs: 0,
    upcomingJobs: 0,
    rating: 0,
    totalReviews: 0,
  });
  const [upcomingBookings, setUpcomingBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch bookings
      const bookingsResponse = await fetch('/api/bookings');
      const bookingsData = await bookingsResponse.json();

      if (bookingsData.success) {
        const bookings = bookingsData.data;
        
        const completed = bookings.filter((b: any) => b.status === 'completed');
        const upcoming = bookings.filter((b: any) => 
          ['pending', 'accepted', 'in_progress'].includes(b.status)
        );

        const totalEarnings = completed.reduce((sum: number, b: any) => sum + b.amount, 0);

        setStats({
          totalEarnings,
          pendingPayouts: totalEarnings * 0.1, // Mock pending
          completedJobs: completed.length,
          upcomingJobs: upcoming.length,
          rating: 4.8, // Mock rating
          totalReviews: completed.length,
        });

        setUpcomingBookings(upcoming.slice(0, 3));
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      name: 'Total Earnings',
      value: `NPR ${stats.totalEarnings.toLocaleString()}`,
      icon: FiDollarSign,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
    {
      name: 'Pending Payouts',
      value: `NPR ${stats.pendingPayouts.toLocaleString()}`,
      icon: FiDollarSign,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
    },
    {
      name: 'Completed Jobs',
      value: stats.completedJobs,
      icon: FiCheckCircle,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      name: 'Rating',
      value: `${stats.rating.toFixed(1)} ⭐`,
      icon: FiStar,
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
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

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

      {/* Upcoming Jobs */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Jobs</h2>

        {upcomingBookings.length === 0 ? (
          <div className="card text-center py-12">
            <FiClipboard className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No upcoming jobs</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingBookings.map((booking) => (
              <BookingCard key={booking._id} booking={booking} showCustomer />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


