import Link from 'next/link';
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiPhone } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">GharSewa</h3>
            <p className="text-sm mb-4">
              Nepal's trusted platform for verified home service professionals.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-400">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-400">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-400">
                <FiTwitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-primary-400">
                  Browse Services
                </Link>
              </li>
              <li>
                <Link href="/rate-card" className="hover:text-primary-400">
                  Rate Card
                </Link>
              </li>
              <li>
                <Link href="/become-tasker" className="hover:text-primary-400">
                  Become a Tasker
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary-400">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/help" className="hover:text-primary-400">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary-400">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="hover:text-primary-400">
                  7-Day Warranty
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <FiPhone className="w-4 h-4" />
                <span>+977 9801234567</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiMail className="w-4 h-4" />
                <span>support@gharsewa.com</span>
              </li>
              <li className="mt-4">
                <p className="font-semibold text-white">Kathmandu, Nepal</p>
                <p>Thamel, Kathmandu 44600</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} GharSewa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}


