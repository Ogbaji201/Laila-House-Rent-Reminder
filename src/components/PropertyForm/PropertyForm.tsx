import React from 'react';
import { useForm } from 'react-hook-form';
import { Property, PropertyFormData } from '../../types';
import { calculateRentAmount } from '../../utils/rentCalculator';

interface PropertyFormProps {
  property?: Property | null;
  onSubmit: (data: PropertyFormData) => void;
  onCancel: () => void;
}

const PropertyForm: React.FC<PropertyFormProps> = ({ property, onSubmit, onCancel }) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<PropertyFormData>({
    defaultValues: property ? {
      name: property.name,
      address: property.address,
      rentType: property.rentType,
      contractMonths: property.contractMonths,
      baseRent: property.baseRent,
      dueDay: property.dueDay,
      currency: property.currency,
      landlordEmail: property.landlordEmail,
      tenantEmail: property.tenantEmail
    } : {
      currency: 'GBP',
      rentType: 'professional',
      contractMonths: 12,
      baseRent: 550
    }
  });

  const watchRentType = watch('rentType');
  const watchContractMonths = watch('contractMonths');
  const calculatedRent = calculateRentAmount(550, watchRentType, watchContractMonths);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {property ? 'Edit Property' : 'Add New Property'}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Property Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Property Name *
              </label>
              <input
                type="text"
                {...register('name', { required: 'Property name is required' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Laila House"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Property Address *
              </label>
              <textarea
                {...register('address', { required: 'Address is required' })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Full property address..."
              />
              {errors.address && (
                <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
              )}
            </div>

            {/* Rent Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tenant Type *
              </label>
              <select
                {...register('rentType', { required: true })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="professional">Professional</option>
                <option value="student">Student</option>
              </select>
            </div>

            {/* Contract Months (only show for professionals) */}
            {watchRentType === 'professional' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contract Length *
                </label>
                <select
                  {...register('contractMonths', { required: true, valueAsNumber: true })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value={6}>6 Months (£550)</option>
                  <option value={12}>12 Months (£525)</option>
                </select>
              </div>
            )}

            {/* Calculated Rent Display */}
            <div className="bg-blue-50 p-3 rounded-lg">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Monthly Rent
              </label>
              <p className="text-lg font-semibold text-blue-700">
                £{calculatedRent}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {watchRentType === 'student' 
                  ? 'Student rate' 
                  : `${watchContractMonths}-month contract`}
              </p>
            </div>

            {/* Due Day */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rent Due Day *
              </label>
              <select
                {...register('dueDay', { 
                  required: 'Due day is required',
                  valueAsNumber: true 
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                  <option key={day} value={day}>
                    {day} {day === 1 ? 'st' : day === 2 ? 'nd' : day === 3 ? 'rd' : 'th'} of each month
                  </option>
                ))}
              </select>
            </div>

            {/* Landlord Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Landlord Email *
              </label>
              <input
                type="email"
                {...register('landlordEmail', { 
                  required: 'Landlord email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Invalid email address'
                  }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="landlord@example.com"
              />
              {errors.landlordEmail && (
                <p className="text-red-500 text-sm mt-1">{errors.landlordEmail.message}</p>
              )}
            </div>

            {/* Tenant Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tenant Email *
              </label>
              <input
                type="email"
                {...register('tenantEmail', { 
                  required: 'Tenant email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Invalid email address'
                  }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="tenant@example.com"
              />
              {errors.tenantEmail && (
                <p className="text-red-500 text-sm mt-1">{errors.tenantEmail.message}</p>
              )}
            </div>

            {/* Hidden fields for calculated values */}
            <input type="hidden" {...register('baseRent')} value={calculatedRent} />
            <input type="hidden" {...register('currency')} value="GBP" />

            {/* Form Actions */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {property ? 'Update Property' : 'Add Property'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PropertyForm;