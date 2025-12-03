'use client';

import { useSession } from 'next-auth/react';
import { FiUser, FiMail, FiPhone } from 'react-icons/fi';

export default function CustomerProfilePage() {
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

        {/* Saved Addresses */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Saved Addresses</h2>
          <p className="text-gray-600 text-sm mb-4">Manage your delivery addresses</p>
          
          <button className="btn-outline w-full">
            Add New Address
          </button>
        </div>
      </div>
    </div>
  );
}


