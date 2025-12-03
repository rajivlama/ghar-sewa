import Link from 'next/link';
import Image from 'next/image';
import { IService } from '@/types';
import { formatCurrency, getCategoryDisplayName } from '@/lib/utils';
import { FiClock, FiShield } from 'react-icons/fi';

interface ServiceCardProps {
  service: IService;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link href={`/services/${service._id}`}>
      <div className="card hover:shadow-lg transition-shadow cursor-pointer h-full">
        {service.image && (
          <div className="relative h-48 -mx-6 -mt-6 mb-4">
            <Image
              src={service.image}
              alt={service.name}
              fill
              className="object-cover rounded-t-lg"
            />
          </div>
        )}
        
        <div className="space-y-3">
          <div>
            <div className="text-xs text-gray-500 mb-1">
              {getCategoryDisplayName(service.category)}
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
            {service.nameNepali && (
              <p className="text-sm text-gray-600">{service.nameNepali}</p>
            )}
          </div>

          <p className="text-sm text-gray-600 line-clamp-2">{service.description}</p>

          <div className="flex items-center justify-between pt-2">
            <div>
              <div className="text-2xl font-bold text-primary-600">
                {formatCurrency(service.basePrice)}
              </div>
              <div className="text-xs text-gray-500">{service.priceUnit}</div>
            </div>

            <div className="flex flex-col items-end space-y-1">
              <div className="flex items-center text-xs text-gray-500">
                <FiClock className="w-3 h-3 mr-1" />
                <span>{service.duration} min</span>
              </div>
              {service.warranty && (
                <div className="flex items-center text-xs text-success-600">
                  <FiShield className="w-3 h-3 mr-1" />
                  <span>{service.warrantyDays}-day warranty</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}


