'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { IService, ServiceCategory } from '@/types';
import { formatCurrency, getCategoryDisplayName } from '@/lib/utils';
import { FiShield, FiClock } from 'react-icons/fi';

export default function RateCardPage() {
  const [services, setServices] = useState<IService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await fetch('/api/services?active=true');
      const data = await response.json();

      if (data.success) {
        setServices(data.data);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  // Group services by category
  const groupedServices = services.reduce((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {} as Record<string, IService[]>);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-gray-50">
        {/* Header */}
        <div className="bg-primary-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Transparent Pricing - Rate Card
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl">
              No hidden charges, no surprises. All our rates are fixed and clearly displayed.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg">
                <FiShield className="w-5 h-5" />
                <span>7-Day Warranty</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg">
                <FiClock className="w-5 h-5" />
                <span>Same-Day Service Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Services by Category */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-gray-600">Loading rate card...</p>
            </div>
          ) : (
            <div className="space-y-12">
              {Object.entries(groupedServices).map(([category, categoryServices]) => (
                <div key={category}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-primary-600 pb-2 inline-block">
                    {getCategoryDisplayName(category)}
                  </h2>
                  <div className="grid gap-4">
                    {categoryServices.map((service) => (
                      <div key={service._id.toString()} className="card hover:shadow-lg transition-shadow">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {service.name}
                            </h3>
                            {service.nameNepali && (
                              <p className="text-sm text-gray-600">{service.nameNepali}</p>
                            )}
                            <p className="text-sm text-gray-600 mt-2">{service.description}</p>
                            
                            {service.whatsIncluded && service.whatsIncluded.length > 0 && (
                              <div className="mt-3">
                                <p className="text-sm font-medium text-gray-700">What's included:</p>
                                <ul className="list-disc list-inside text-sm text-gray-600 mt-1">
                                  {service.whatsIncluded.map((item, index) => (
                                    <li key={index}>{item}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {service.additionalCharges && service.additionalCharges.length > 0 && (
                              <div className="mt-3">
                                <p className="text-sm font-medium text-gray-700">Additional charges:</p>
                                <ul className="text-sm text-gray-600 mt-1 space-y-1">
                                  {service.additionalCharges.map((charge, index) => (
                                    <li key={index}>
                                      • {charge.name}: {formatCurrency(charge.amount)}
                                      {charge.description && ` (${charge.description})`}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            <div className="mt-3 flex flex-wrap gap-3 text-sm">
                              <div className="flex items-center text-gray-600">
                                <FiClock className="w-4 h-4 mr-1" />
                                <span>{service.duration} minutes</span>
                              </div>
                              {service.warranty && (
                                <div className="flex items-center text-success-600">
                                  <FiShield className="w-4 h-4 mr-1" />
                                  <span>{service.warrantyDays}-day warranty</span>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="ml-6 text-right">
                            <div className="text-3xl font-bold text-primary-600">
                              {formatCurrency(service.basePrice)}
                            </div>
                            <div className="text-sm text-gray-500">{service.priceUnit}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Important Notes */}
          <div className="mt-12 card bg-primary-50 border-l-4 border-primary-600">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Important Notes</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• All prices are in Nepali Rupees (NPR)</li>
              <li>• Prices include service charge but exclude materials unless specified</li>
              <li>• All services come with a 7-day warranty (where applicable)</li>
              <li>• Additional charges may apply for urgent requests or remote locations</li>
              <li>• Taskers are background-verified and professionally trained</li>
              <li>• Payment can be made via eSewa, Khalti, or cash</li>
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}


