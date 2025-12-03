'use client';

import { useState, useEffect } from 'react';
import { VerificationStatus } from '@/types';
import { FiShield, FiCheck, FiX } from 'react-icons/fi';

export default function AdminTaskersPage() {
  const [taskers, setTaskers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('');

  useEffect(() => {
    fetchTaskers();
  }, [filter]);

  const fetchTaskers = async () => {
    try {
      const params = new URLSearchParams();
      if (filter) params.append('status', filter);

      const response = await fetch(`/api/taskers?${params}`);
      const data = await response.json();

      if (data.success) {
        setTaskers(data.data);
      }
    } catch (error) {
      console.error('Error fetching taskers:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateVerification = async (taskerId: string, status: VerificationStatus) => {
    try {
      const response = await fetch('/api/taskers', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskerId, verificationStatus: status }),
      });

      if (response.ok) {
        fetchTaskers();
      }
    } catch (error) {
      console.error('Error updating verification:', error);
    }
  };

  const getStatusColor = (status: VerificationStatus) => {
    switch (status) {
      case VerificationStatus.APPROVED:
        return 'badge-success';
      case VerificationStatus.REJECTED:
        return 'badge-error';
      case VerificationStatus.TRAINING_COMPLETED:
        return 'badge-info';
      default:
        return 'badge-warning';
    }
  };

  const filters = [
    { label: 'All', value: '' },
    { label: 'Pending', value: VerificationStatus.PENDING },
    { label: 'Documents Submitted', value: VerificationStatus.DOCUMENTS_SUBMITTED },
    { label: 'Training Completed', value: VerificationStatus.TRAINING_COMPLETED },
    { label: 'Approved', value: VerificationStatus.APPROVED },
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
      <h1 className="text-3xl font-bold text-gray-900">Tasker Verification</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === f.value
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Taskers List */}
      {taskers.length === 0 ? (
        <div className="card text-center py-12">
          <FiShield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No taskers found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {taskers.map((tasker) => (
            <div key={tasker._id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {tasker.userId?.name || 'Tasker'}
                  </h3>
                  <p className="text-sm text-gray-600">{tasker.userId?.email}</p>
                  <p className="text-sm text-gray-600">{tasker.userId?.phone}</p>
                </div>
                <span className={`badge ${getStatusColor(tasker.verificationStatus)}`}>
                  {tasker.verificationStatus.replace(/_/g, ' ').toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                <div>
                  <span className="text-gray-600">Skills:</span>
                  <p className="font-medium">{tasker.skills.length} skills</p>
                </div>
                <div>
                  <span className="text-gray-600">Rating:</span>
                  <p className="font-medium">{tasker.rating.toFixed(1)} ⭐</p>
                </div>
                <div>
                  <span className="text-gray-600">Total Jobs:</span>
                  <p className="font-medium">{tasker.totalJobs}</p>
                </div>
                <div>
                  <span className="text-gray-600">Documents:</span>
                  <p className="font-medium">{tasker.documents.length} uploaded</p>
                </div>
              </div>

              {tasker.verificationStatus === VerificationStatus.DOCUMENTS_SUBMITTED && (
                <div className="flex gap-3">
                  <button
                    onClick={() => updateVerification(tasker._id, VerificationStatus.DOCUMENTS_VERIFIED)}
                    className="btn-primary flex-1 flex items-center justify-center space-x-2"
                  >
                    <FiCheck className="w-5 h-5" />
                    <span>Verify Documents</span>
                  </button>
                  <button
                    onClick={() => updateVerification(tasker._id, VerificationStatus.REJECTED)}
                    className="btn-secondary flex-1 flex items-center justify-center space-x-2"
                  >
                    <FiX className="w-5 h-5" />
                    <span>Reject</span>
                  </button>
                </div>
              )}

              {tasker.verificationStatus === VerificationStatus.TRAINING_COMPLETED && (
                <button
                  onClick={() => updateVerification(tasker._id, VerificationStatus.APPROVED)}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <FiCheck className="w-5 h-5" />
                  <span>Approve Tasker</span>
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


