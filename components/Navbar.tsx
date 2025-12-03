'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { UserRole } from '@/types';
import { FiUser, FiLogOut, FiMenu } from 'react-icons/fi';
import { useState } from 'react';

export default function Navbar() {
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getDashboardLink = () => {
    if (!session) return '/login';
    switch (session.user.role) {
      case UserRole.CUSTOMER:
        return '/customer/dashboard';
      case UserRole.TASKER:
        return '/tasker/dashboard';
      case UserRole.ADMIN:
        return '/admin/dashboard';
      default:
        return '/';
    }
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-primary-600">GharSewa</div>
              <div className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">
                घरसेवा
              </div>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <Link href="/services" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                Services
              </Link>
              <Link href="/rate-card" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                Rate Card
              </Link>
              <Link href="/become-tasker" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium">
                Become a Tasker
              </Link>
            </div>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            {session ? (
              <>
                <Link
                  href={getDashboardLink()}
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600"
                >
                  <FiUser className="w-5 h-5" />
                  <span className="text-sm font-medium">{session.user.name}</span>
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="flex items-center space-x-2 text-gray-700 hover:text-red-600"
                >
                  <FiLogOut className="w-5 h-5" />
                  <span className="text-sm font-medium">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="btn-outline">
                  Log In
                </Link>
                <Link href="/register" className="btn-primary">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary-600"
            >
              <FiMenu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/services"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
            >
              Services
            </Link>
            <Link
              href="/rate-card"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
            >
              Rate Card
            </Link>
            <Link
              href="/become-tasker"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
            >
              Become a Tasker
            </Link>
            {session ? (
              <>
                <Link
                  href={getDashboardLink()}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="w-full text-left px-3 py-2 text-base font-medium text-red-600 hover:bg-gray-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  className="block px-3 py-2 text-base font-medium text-primary-600 hover:bg-gray-50"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}


