import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FiCheckCircle, FiShield, FiDollarSign, FiCalendar } from 'react-icons/fi';

export default function BecomeTaskerPage() {
  const benefits = [
    {
      icon: FiDollarSign,
      title: 'Earn Good Income',
      description: 'Set your own rates and earn competitive income for your skills',
    },
    {
      icon: FiCalendar,
      title: 'Flexible Schedule',
      description: 'Work when you want, where you want. You control your availability',
    },
    {
      icon: FiShield,
      title: 'Get Verified',
      description: 'Complete our verification process and build trust with customers',
    },
    {
      icon: FiCheckCircle,
      title: 'Professional Training',
      description: 'Receive free training on soft skills, hygiene, and customer service',
    },
  ];

  const steps = [
    {
      step: 1,
      title: 'Create Account',
      description: 'Sign up as a Tasker with your basic information',
    },
    {
      step: 2,
      title: 'Submit Documents',
      description: 'Upload your citizenship and police clearance certificate',
    },
    {
      step: 3,
      title: 'Attend Training',
      description: 'Complete our 1-day Verification Academy training program',
    },
    {
      step: 4,
      title: 'Get Verified',
      description: 'Receive your certification and start accepting jobs',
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
              Become a GharSewa Tasker
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Turn your skills into income. Join Nepal's most trusted home service platform.
            </p>
            <Link href="/register" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-block">
              Apply Now
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Join GharSewa?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                  <benefit.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How to Get Started
            </h2>
            <p className="text-xl text-gray-600">
              Follow these simple steps to become a verified tasker
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((item) => (
              <div key={item.step} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-full text-2xl font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification Academy */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                GharSewa Verification Academy
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Unlike other platforms, we take your safety and professionalism seriously. 
                Our Verification Academy ensures every tasker is:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <FiCheckCircle className="w-6 h-6 text-success-600 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Background Verified:</strong> Citizenship and police clearance checked
                  </div>
                </li>
                <li className="flex items-start">
                  <FiCheckCircle className="w-6 h-6 text-success-600 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Professionally Trained:</strong> Soft skills, hygiene, and punctuality training
                  </div>
                </li>
                <li className="flex items-start">
                  <FiCheckCircle className="w-6 h-6 text-success-600 mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <strong>Certified:</strong> Receive official GharSewa certification
                  </div>
                </li>
              </ul>
            </div>
            <div className="card bg-primary-50">
              <h3 className="text-xl font-semibold mb-4">Required Documents</h3>
              <ul className="space-y-3 text-gray-700">
                <li>✓ Valid citizenship certificate</li>
                <li>✓ Police clearance report</li>
                <li>✓ Recent passport-size photo</li>
                <li>✓ Contact information</li>
                <li>✓ Skills and experience details</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Earning?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Join thousands of skilled professionals earning with GharSewa
          </p>
          <Link href="/register" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-block">
            Apply as a Tasker
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}


