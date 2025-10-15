import React from 'react';
import { usePropertiesContext } from '../contexts/PropertiesContext';
import { useReminderSettings } from '../contexts/ReminderSettingsContext';
import PropertySettingsCard from '../components/PropertySettingsCard/PropertySettingsCard';

const ReminderSettings: React.FC = () => {
  const { properties } = usePropertiesContext();
  const { 
    propertySettings, 
    globalSettings, 
    updatePropertySettings,
    updateGlobalSettings 
  } = useReminderSettings();

  const getSettingsForProperty = (propertyId: string) => {
    return propertySettings.find(settings => settings.propertyId === propertyId);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reminder Settings</h1>
        <p className="text-gray-600 mt-1">Configure automated reminder preferences for each property</p>
      </div>

      {/* Global Settings Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Global Defaults</h2>
        <p className="text-gray-600 mb-4">
          These settings will be used as defaults for new properties. You can customize them for each property individually.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Rent Reminders</h4>
            <p className="text-gray-600">
              {globalSettings.defaultRentReminderDays.join(', ')} days before due date
            </p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Lease Reminders</h4>
            <p className="text-gray-600">
              {globalSettings.defaultLeaseReminderDays} days before lease end
            </p>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Notification Methods</h4>
            <p className="text-gray-600">
              {globalSettings.defaultNotificationMethods.email && 'Email '}
              {globalSettings.defaultNotificationMethods.sms && 'SMS'}
              {!globalSettings.defaultNotificationMethods.email && !globalSettings.defaultNotificationMethods.sms && 'None'}
            </p>
          </div>
        </div>
      </div>

      {/* Property-Specific Settings */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Property Settings</h2>
        
        {properties.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <div className="text-6xl mb-4">⏰</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Properties Yet</h3>
            <p className="text-gray-500 mb-6">
              Add properties to configure reminder settings
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {properties.map(property => (
              <PropertySettingsCard
                key={property.id}
                property={property}
                settings={getSettingsForProperty(property.id)}
                onSaveSettings={updatePropertySettings}
              />
            ))}
          </div>
        )}
      </div>

      {/* Information Section */}
      <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
        <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
          ℹ️ How It Works
        </h3>
        <ul className="text-gray-700 space-y-2 text-sm">
          <li>• Rent due reminders are sent to selected recipients before the due date</li>
          <li>• Lease end reminders help you plan for lease renewals or moves</li>
          <li>• You can customize settings for each property individually</li>
          <li>• Both tenants and landlords can receive notifications</li>
        </ul>
      </div>
    </div>
  );
};

export default ReminderSettings;