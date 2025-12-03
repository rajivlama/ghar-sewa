'use client';

import { useState, useEffect } from 'react';
import { IService } from '@/types';
import { formatCurrency, getCategoryDisplayName } from '@/lib/utils';
import { FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi';

export default function AdminServicesPage() {
  const [services, setServices] = useState<IService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await fetch('/api/services');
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

  const deleteService = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service?')) return;

    try {
      const response = await fetch(`/api/services/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchServices();
      }
    } catch (error) {
      console.error('Error deleting service:', error);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Manage Services</h1>
        <button className="btn-primary flex items-center space-x-2">
          <FiPlus className="w-5 h-5" />
          <span>Add Service</span>
        </button>
      </div>

      {/* Services List */}
      <div className="grid grid-cols-1 gap-6">
        {services.map((service) => (
          <div key={service._id.toString()} className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
                  <span className={`badge ${service.isActive ? 'badge-success' : 'badge-error'}`}>
                    {service.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <span className="badge badge-info">
                    {getCategoryDisplayName(service.category)}
                  </span>
                </div>

                <p className="text-gray-600 mb-3">{service.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Price:</span>
                    <p className="font-medium text-primary-600">
                      {formatCurrency(service.basePrice)}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-600">Duration:</span>
                    <p className="font-medium">{service.duration} min</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Warranty:</span>
                    <p className="font-medium">
                      {service.warranty ? `${service.warrantyDays} days` : 'No'}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-600">Price Unit:</span>
                    <p className="font-medium">{service.priceUnit}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 ml-4">
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <FiEdit className="w-5 h-5" />
                </button>
                <button
                  onClick={() => deleteService(service._id.toString())}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <FiTrash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


