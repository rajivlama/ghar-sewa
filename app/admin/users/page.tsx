'use client';

import { FiUsers } from 'react-icons/fi';

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">User Management</h1>

      <div className="card text-center py-12">
        <FiUsers className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-600">User management features coming soon</p>
      </div>
    </div>
  );
}


