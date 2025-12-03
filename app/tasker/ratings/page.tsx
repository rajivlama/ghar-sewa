'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { formatDate } from '@/lib/utils';
import { FiStar } from 'react-icons/fi';

export default function TaskerRatingsPage() {
  const { data: session } = useSession();
  const [ratings, setRatings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [avgRating, setAvgRating] = useState(0);

  useEffect(() => {
    if (session?.user.id) {
      fetchRatings();
    }
  }, [session]);

  const fetchRatings = async () => {
    try {
      const response = await fetch(`/api/ratings?taskerId=${session?.user.id}`);
      const data = await response.json();

      if (data.success) {
        setRatings(data.data);
        if (data.data.length > 0) {
          const avg = data.data.reduce((sum: number, r: any) => sum + r.rating, 0) / data.data.length;
          setAvgRating(avg);
        }
      }
    } catch (error) {
      console.error('Error fetching ratings:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <FiStar
        key={i}
        className={`w-5 h-5 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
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
      <h1 className="text-3xl font-bold text-gray-900">Ratings & Reviews</h1>

      {/* Average Rating Card */}
      <div className="card bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="text-center">
          <div className="text-5xl font-bold text-gray-900 mb-2">
            {avgRating.toFixed(1)}
          </div>
          <div className="flex justify-center mb-2">
            {renderStars(Math.round(avgRating))}
          </div>
          <p className="text-gray-600">Based on {ratings.length} reviews</p>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {ratings.length === 0 ? (
          <div className="card text-center py-12">
            <FiStar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No reviews yet</p>
          </div>
        ) : (
          ratings.map((rating) => (
            <div key={rating._id} className="card">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-900">
                    {rating.customerId?.name || 'Customer'}
                  </p>
                  <p className="text-sm text-gray-600">{formatDate(rating.createdAt)}</p>
                </div>
                <div className="flex">
                  {renderStars(rating.rating)}
                </div>
              </div>

              {rating.review && (
                <p className="text-gray-700 mb-3">{rating.review}</p>
              )}

              {rating.images && rating.images.length > 0 && (
                <div className="flex gap-2 mb-3">
                  {rating.images.map((img: string, idx: number) => (
                    <div key={idx} className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                  ))}
                </div>
              )}

              {rating.response && (
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-gray-700 mb-1">Your Response:</p>
                  <p className="text-sm text-gray-600">{rating.response}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}


