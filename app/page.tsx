import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiShield, FiDollarSign, FiAward, FiSearch, FiTool, FiHome, FiZap } from 'react-icons/fi';
import { ServiceCategory } from '@/types';

export default function HomePage() {
  const categories = [
    { icon: FiTool, name: 'Plumbing', value: ServiceCategory.PLUMBING, color: 'bg-blue-500' },
    { icon: FiZap, name: 'Electrical', value: ServiceCategory.ELECTRICAL, color: 'bg-yellow-500' },
    { icon: FiHome, name: 'Cleaning', value: ServiceCategory.CLEANING, color: 'bg-green-500' },
    { icon: FiTool, name: 'Furniture Assembly', value: ServiceCategory.FURNITURE_ASSEMBLY, color: 'bg-purple-500' },
    { icon: FiTool, name: 'Painting', value: ServiceCategory.PAINTING, color: 'bg-pink-500' },
    { icon: FiTool, name: 'Appliance Repair', value: ServiceCategory.APPLIANCE_REPAIR, color: 'bg-red-500' },
    { icon: FiTool, name: 'Carpentry', value: ServiceCategory.CARPENTRY, color: 'bg-orange-500' },
    { icon: FiTool, name: 'AC Repair', value: ServiceCategory.AC_REPAIR, color: 'bg-cyan-500' },
  ];

  const features = [
    {
      icon: FiShield,
      title: 'Background Verified',
      description: 'All taskers undergo citizenship verification, police report checks, and soft skills training',
    },
    {
      icon: FiDollarSign,
      title: 'Transparent Pricing',
      description: 'Fixed rates for all services. No hidden charges, no surprises. See what you pay upfront',
    },
    {
      icon: FiAward,
      title: '7-Day Warranty',
      description: 'All work comes with a 7-day warranty. Issues? We fix them at no extra cost',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Nepal's Trusted Home Service Platform
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              घरसेवा - Find verified, background-checked professionals for all your home service needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/services" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
                Browse Services
              </Link>
              <Link href="/rate-card" className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-600 transition-colors">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What do you need help with?
            </h2>
            <p className="text-xl text-gray-600">
              Choose from our wide range of home services
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                href={`/services?category=${category.value}`}
                className="card hover:shadow-lg transition-all text-center group cursor-pointer"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 ${category.color} text-white rounded-full mb-4 group-hover:scale-110 transition-transform`}>
                  <category.icon className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-gray-900">{category.name}</h3>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-primary text-lg px-8 py-4">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How GharSewa Works
            </h2>
            <p className="text-xl text-gray-600">
              Get help in just a few simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-600 text-white rounded-full text-2xl font-bold mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2">Choose a Service</h3>
              <p className="text-gray-600">Browse our services and select what you need</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-600 text-white rounded-full text-2xl font-bold mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2">Pick Date & Time</h3>
              <p className="text-gray-600">Schedule at your convenience</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-600 text-white rounded-full text-2xl font-bold mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2">Get Matched</h3>
              <p className="text-gray-600">We assign a verified tasker to your job</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-600 text-white rounded-full text-2xl font-bold mb-4">
                4
              </div>
              <h3 className="text-lg font-semibold mb-2">Job Done!</h3>
              <p className="text-gray-600">Pay securely and rate your experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Want to earn as a Tasker?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Join our Verification Academy and start earning today
          </p>
          <Link href="/become-tasker" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-block">
            Become a Tasker
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}


