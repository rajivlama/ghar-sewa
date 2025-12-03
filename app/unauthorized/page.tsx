import Link from 'next/link';
import { FiAlertTriangle } from 'react-icons/fi';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <FiAlertTriangle className="mx-auto h-16 w-16 text-red-500" />
          <h2 className="mt-6 text-3xl font-bold text-gray-900">Access Denied</h2>
          <p className="mt-2 text-sm text-gray-600">
            You don't have permission to access this page.
          </p>
          <div className="mt-6 space-x-4">
            <Link href="/" className="btn-primary">
              Go to Homepage
            </Link>
            <Link href="/login" className="btn-outline">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}


