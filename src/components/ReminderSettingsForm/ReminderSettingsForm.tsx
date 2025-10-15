import React from 'react';
import { useForm } from 'react-hook-form';
import { ReminderSettings, ReminderSettingsFormData } from '../../types';

interface ReminderSettingsFormProps {
  settings?: ReminderSettings;
  propertyId: string;
  propertyAddress: string;
  onSubmit: (propertyId: string, data: ReminderSettingsFormData) => void;
}

const ReminderSettingsForm: React.FC<ReminderSettingsFormProps> = ({
  settings,
  propertyId,
  propertyAddress,
  onSubmit
}) => {
  const { register, handleSubmit, watch } = useForm<ReminderSettingsFormData>({
    defaultValues: settings ? {
      rentRemindersEnabled: settings.rentRemindersEnabled,
      daysBeforeRentDue: settings.daysBeforeRentDue,
      sendToTenant: settings.sendToTenant,
      sendToLandlord: settings.sendToLandlord,
      leaseEndRemindersEnabled: settings.leaseEndRemindersEnabled,
      daysBeforeLeaseEnd: settings.daysBeforeLeaseEnd,
      notificationMethods: settings.notificationMethods
    } : {
      rentRemindersEnabled: true,
      daysBeforeRentDue: [7, 1],
      sendToTenant: true,
      sendToLandlord: true,
      leaseEndRemindersEnabled: true,
      daysBeforeLeaseEnd: 30,
      notificationMethods: { email: true, sms: false }
    }
  });

  const rentRemindersEnabled = watch('rentRemindersEnabled');
  const leaseEndRemindersEnabled = watch('leaseEndRemindersEnabled');

  const onSubmitForm = (data: ReminderSettingsFormData) => {
    onSubmit(propertyId, data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-8">
      {/* Property Header */}
      <div className="border-b border-gray-200 pb-4">
        <h3 className="text-lg font-semibold text-gray-900">{propertyAddress}</h3>
        <p className="text-sm text-gray-500">Configure reminder settings for this property</p>
      </div>

      {/* Rent Due Reminders */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-lg font-medium text-gray-900">Rent Due Reminders</h4>
            <p className="text-sm text-gray-500">Get notified before rent is due</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              {...register('rentRemindersEnabled')}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {rentRemindersEnabled && (
          <div className="ml-6 space-y-4 bg-gray-50 p-4 rounded-lg">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Remind me before due date:
              </label>
              <div className="space-y-2">
                {[30, 14, 7, 3, 1].map(day => (
                  <label key={day} className="flex items-center">
                    <input
                      type="checkbox"
                      value={day}
                      {...register('daysBeforeRentDue')}
                      className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      {day} {day === 1 ? 'day' : 'days'} before
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Send reminders to:
              </label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    {...register('sendToTenant')}
                    className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Tenant</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    {...register('sendToLandlord')}
                    className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Landlord</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Lease End Reminders */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-lg font-medium text-gray-900">Lease End Reminders</h4>
            <p className="text-sm text-gray-500">Get notified before lease expiration</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              {...register('leaseEndRemindersEnabled')}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>

        {leaseEndRemindersEnabled && (
          <div className="ml-6 space-y-4 bg-gray-50 p-4 rounded-lg">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Remind me before lease ends:
              </label>
              <select
                {...register('daysBeforeLeaseEnd', { valueAsNumber: true })}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              >
                <option value={90}>90 days before</option>
                <option value={60}>60 days before</option>
                <option value={30}>30 days before</option>
                <option value={14}>14 days before</option>
                <option value={7}>7 days before</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Notification Methods */}
      <div className="space-y-4">
        <h4 className="text-lg font-medium text-gray-900">Notification Methods</h4>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="checkbox"
              {...register('notificationMethods.email')}
              className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">Email notifications</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              {...register('notificationMethods.sms')}
              className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">SMS notifications</span>
          </label>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end pt-4 border-t border-gray-200">
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Save Settings
        </button>
      </div>
    </form>
  );
};

export default ReminderSettingsForm;