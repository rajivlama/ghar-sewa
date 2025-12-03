'use client';

import { useSession } from 'next-auth/react';
import { FiUser, FiMail, FiShield, FiAward } from 'react-icons/fi';

export default function TaskerProfilePage() {
  const { data: session } = useSession();

  if (!session) return null;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h2>
          
          <div className="space-y-4">
            <div>
              <label className="label">Full Name</label>
              <div className="flex items-center space-x-2 text-gray-900">
                <FiUser className="w-5 h-5 text-gray-400" />
                <span>{session.user.name}</span>
              </div>
            </div>

            <div>
              <label className="label">Email</label>
              <div className="flex items-center space-x-2 text-gray-900">
                <FiMail className="w-5 h-5 text-gray-400" />
                <span>{session.user.email}</span>
              </div>
            </div>

            <div>
              <label className="label">Role</label>
              <span className="badge badge-info">{session.user.role}</span>
            </div>
          </div>

          <button className="btn-primary mt-6 w-full">
            Edit Profile
          </button>
        </div>

        {/* Verification Status */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Verification Status</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-success-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <FiShield className="w-5 h-5 text-success-600" />
                <span className="text-success-900 font-medium">Background Verified</span>
              </div>
              <span className="badge badge-success">Verified</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-success-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <FiAward className="w-5 h-5 text-success-600" />
                <span className="text-success-900 font-medium">Training Completed</span>
              </div>
              <span className="badge badge-success">Completed</span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>Certification Number:</strong> GS-2024-001234
            </p>
          </div>
        </div>

        {/* Skills & Service Areas */}
        <div className="card lg:col-span-2">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Skills & Service Areas</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label">Skills</label>
              <div className="flex flex-wrap gap-2">
                <span className="badge badge-info">Plumbing</span>
                <span className="badge badge-info">Electrical</span>
                <span className="badge badge-info">Carpentry</span>
              </div>
              <button className="btn-outline mt-4">
                Update Skills
              </button>
            </div>

            <div>
              <label className="label">Service Areas</label>
              <div className="flex flex-wrap gap-2">
                <span className="badge badge-success">Kathmandu</span>
                <span className="badge badge-success">Lalitpur</span>
                <span className="badge badge-success">Bhaktapur</span>
              </div>
              <button className="btn-outline mt-4">
                Update Areas
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


