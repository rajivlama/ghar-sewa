'use client';

import { useState, useEffect } from 'react';
import { IWarranty, WarrantyStatus } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';
import { FiShield, FiAlertCircle } from 'react-icons/fi';

export default function CustomerWarrantiesPage() {
  const [warranties, setWarranties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWarranties();
  }, []);

  const fetchWarranties = async () => {
    try {
      const response = await fetch('/api/warranties');
      const data = await response.json();

      if (data.success) {
        setWarranties(data.data);
      }
    } catch (error) {
      console.error('Error fetching warranties:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: WarrantyStatus) => {
    switch (status) {
      case WarrantyStatus.ACTIVE:
        return 'badge-success';
      case WarrantyStatus.CLAIMED:
        return 'badge-warning';
      case WarrantyStatus.RESOLVED:
        return 'badge-info';
      case WarrantyStatus.EXPIRED:
        return 'badge-error';
      default:
        return 'badge-info';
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
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Warranties</h1>
        <p className="text-gray-600 mt-2">Track your 7-day service warranties</p>
      </div>

      {warranties.length === 0 ? (
        <div className="card text-center py-12">
          <FiShield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No warranties found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {warranties.map((warranty) => {
            const booking = warranty.bookingId;
            const service = booking?.serviceId;

            return (
              <div key={warranty._id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {service?.name || 'Service'}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Booking #{booking?._id.slice(-6)}
                    </p>
                  </div>
                  <span className={`badge ${getStatusColor(warranty.status)}`}>
                    {warranty.status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Amount:</span>
                    <p className="font-medium">{formatCurrency(booking?.amount || 0)}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Expiry Date:</span>
                    <p className="font-medium">{formatDate(warranty.expiryDate)}</p>
                  </div>
                </div>

                {warranty.status === WarrantyStatus.ACTIVE && (
                  <div className="mt-4 p-3 bg-success-50 border border-success-200 rounded-lg flex items-start space-x-2">
                    <FiShield className="w-5 h-5 text-success-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-success-900">Warranty Active</p>
                      <p className="text-success-700">
                        Report any issues before {formatDate(warranty.expiryDate)}
                      </p>
                    </div>
                  </div>
                )}

                {warranty.status === WarrantyStatus.CLAIMED && warranty.claimDescription && (
                  <div className="mt-4 p-3 bg-warning-50 border border-warning-200 rounded-lg">
                    <p className="text-sm font-medium text-warning-900 mb-1">Claim Details:</p>
                    <p className="text-sm text-warning-700">{warranty.claimDescription}</p>
                    <p className="text-xs text-warning-600 mt-2">
                      Claimed on {formatDate(warranty.claimDate)}
                    </p>
                  </div>
                )}

                {warranty.status === WarrantyStatus.ACTIVE && (
                  <button className="btn-outline w-full mt-4">
                    File Warranty Claim
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}


