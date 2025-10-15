import React from 'react';
import { useForm } from 'react-hook-form';
import { ApartmentUnit } from '../../types';
import { calculateRentAmount } from '../../utils/rentCalculator';

interface ApartmentUnitFormProps {
  unit?: ApartmentUnit | null;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

const ApartmentUnitForm: React.FC<ApartmentUnitFormProps> = ({ unit, onSubmit, onCancel }) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: unit ? {
      unitNumber: unit.unitNumber,
      Floor: unit.Floor,
      rentType: unit.rentType,
      contractMonths: unit.contractMonths,
      baseRent: unit.baseRent,
      tenantName: unit.tenantName,
      tenantEmail: unit.tenantEmail,
      tenantPhone: unit.tenantPhone,
      leaseStartDate: unit.leaseStartDate.split('T')[0],
      leaseEndDate: unit.leaseEndDate.split('T')[0],
    } : {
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
            {unit ? 'Edit Apartment Unit' : 'Add New Apartment Unit'}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Unit Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Unit Number *
              </label>
              <input
                type="text"
                {...register('unitNumber', { required: 'Unit number is required' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Flat 1"
              />
              {errors.unitNumber && (
                <p className="text-red-500 text-sm mt-1">{errors.unitNumber.message}</p>
              )}
            </div>

            {/* Floor */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Floor
              </label>
              <input
                type="text"
                {...register('Floor')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="A, B, C, etc."
              />
            </div>

            {/* Tenant Type */}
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

            {/* Contract Months (only for professionals) */}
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

            {/* Tenant Information */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tenant Name *
              </label>
              <input
                type="text"
                {...register('tenantName', { required: 'Tenant name is required' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="John Smith"
              />
            </div>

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
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tenant Phone
              </label>
              <input
                type="tel"
                {...register('tenantPhone')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="+44 1234 567890"
              />
            </div>

            {/* Lease Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Lease Start *
                </label>
                <input
                  type="date"
                  {...register('leaseStartDate', { required: 'Lease start date is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Lease End *
                </label>
                <input
                  type="date"
                  {...register('leaseEndDate', { required: 'Lease end date is required' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Hidden fields */}
            <input type="hidden" {...register('baseRent')} value={calculatedRent} />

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
                {unit ? 'Update Unit' : 'Add Unit'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApartmentUnitForm;