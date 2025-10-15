import React from 'react';
import { Property } from '../../types';
import { format } from 'date-fns';
import { getRentDescription } from '../../utils/rentCalculator';

interface PropertyCardProps {
  property: Property;
  onEdit: (property: Property) => void;
  onDelete: (id: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onEdit, onDelete }) => {
  const getNextDueDate = () => {
    const today = new Date();
    const dueDate = new Date(today.getFullYear(), today.getMonth(), property.dueDay);
    
    if (dueDate < today) {
      dueDate.setMonth(dueDate.getMonth() + 1);
    }
    
    return dueDate;
  };

  const rentDescription = getRentDescription(property.rentType, property.contractMonths);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">
            {property.name}
          </h3>
          <p className="text-sm text-gray-600 mt-1">{property.address}</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(property)}
            className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50 transition-colors"
            title="Edit property"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(property.id)}
            className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition-colors"
            title="Delete property"
          >
            🗑️
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-600">Monthly Rent</p>
          <p className="font-semibold text-gray-900">
            {property.currency} {property.rentAmount}
          </p>
          <p className="text-xs text-gray-500">{rentDescription}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Due Day</p>
          <p className="font-semibold text-gray-900">{property.dueDay}</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Next Due Date</p>
          <p className="font-semibold text-gray-900">
            {format(getNextDueDate(), 'MMM do, yyyy')}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Tenant Type</p>
          <p className="font-semibold text-gray-900 capitalize">
            {property.rentType}
          </p>
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="flex justify-between text-sm">
          <div>
            <p className="text-gray-600">Landlord</p>
            <p className="font-medium">{property.landlordEmail}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-600">Tenant</p>
            <p className="font-medium">{property.tenantEmail}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;