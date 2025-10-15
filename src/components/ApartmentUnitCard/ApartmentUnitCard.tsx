import React from 'react';
import { ApartmentUnit } from '../../types';
import { format } from 'date-fns';
import { calculateNextDueDate, getDueDayOfMonth, calculateDaysUntilLeaseEnd } from '../../utils/dateCalculations';

interface ApartmentUnitCardProps {
  unit: ApartmentUnit;
  onEdit: (unit: ApartmentUnit) => void;
  onDelete: (id: string) => void;
}

const ApartmentUnitCard: React.FC<ApartmentUnitCardProps> = ({ unit, onEdit, onDelete }) => {
  const nextDueDate = calculateNextDueDate(unit.leaseStartDate);
  const dueDay = getDueDayOfMonth(unit.leaseStartDate);
  const daysUntilLeaseEnd = calculateDaysUntilLeaseEnd(unit.leaseEndDate);
  const isLeaseEndingSoon = daysUntilLeaseEnd <= 30;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">
            {unit.unitNumber}
          </h3>
          {unit.Floor && (
            <p className="text-sm text-gray-600">Floor {unit.Floor}</p>
          )}
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(unit)}
            className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50 transition-colors"
            title="Edit unit"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(unit.id)}
            className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition-colors"
            title="Delete unit"
          >
            🗑️
          </button>
        </div>
      </div>
      
      <div className="space-y-3 mb-4">
        <div>
          <p className="text-sm text-gray-600">Tenant</p>
          <p className="font-medium text-gray-900">{unit.tenantName}</p>
          <p className="text-sm text-gray-500">{unit.tenantEmail}</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Monthly Rent</p>
            <p className="font-semibold text-gray-900">
              £{unit.rentAmount}
            </p>
            <p className="text-xs text-gray-500 capitalize">{unit.rentType}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Due Day</p>
            <p className="font-semibold text-gray-900">{dueDay}th</p>
          </div>
        </div>

        <div>
          <p className="text-sm text-gray-600">Next Due Date</p>
          <p className="font-semibold text-gray-900">
            {format(nextDueDate, 'MMM do, yyyy')}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-600">Lease End</p>
          <p className={`font-semibold ${isLeaseEndingSoon ? 'text-red-600' : 'text-gray-900'}`}>
            {format(new Date(unit.leaseEndDate), 'MMM do, yyyy')}
            {isLeaseEndingSoon && (
              <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded ml-2">
                {daysUntilLeaseEnd} days
              </span>
            )}
          </p>
        </div>
      </div>

      <div className="border-t pt-4">
        <div className="flex justify-between text-sm">
          <span className={`px-2 py-1 rounded text-xs font-medium ${
            unit.isActive 
              ? 'bg-green-100 text-green-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {unit.isActive ? 'Active' : 'Inactive'}
          </span>
          <span className={`px-2 py-1 rounded text-xs font-medium ${
            unit.rentType === 'student' 
              ? 'bg-purple-100 text-purple-800' 
              : 'bg-blue-100 text-blue-800'
          }`}>
            {unit.rentType}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ApartmentUnitCard;