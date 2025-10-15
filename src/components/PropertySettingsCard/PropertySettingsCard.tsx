
import React, { useState } from 'react';
import { Property, ReminderSettings } from '../../types';
import ReminderSettingsForm from '../ReminderSettingsForm/ReminderSettingsForm';

interface PropertySettingsCardProps {
  property: Property;
  settings?: ReminderSettings;
  onSaveSettings: (propertyId: string, settings: any) => void;
}

const PropertySettingsCard: React.FC<PropertySettingsCardProps> = ({
  property,
  settings,
  onSaveSettings
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleSaveSettings = (propertyId: string, formData: any) => {
    onSaveSettings(propertyId, formData);
    setIsEditing(false);
  };

  const getActiveRemindersText = (settings?: ReminderSettings) => {
    if (!settings) return 'No settings configured';
    
    const reminders = [];
    if (settings.rentRemindersEnabled) {
      reminders.push(`${settings.daysBeforeRentDue.length} rent reminder(s)`);
    }
    if (settings.leaseEndRemindersEnabled) {
      reminders.push('lease end reminder');
    }
    
    return reminders.length > 0 ? reminders.join(', ') : 'No active reminders';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {property.address}
          </h3>
          <p className="text-sm text-gray-600">
            Rent: {property.currency} {property.rentAmount} • Due on {property.dueDay}th
          </p>
          <p className="text-sm text-gray-500 mt-2">
            <span className="font-medium">Current settings:</span> {getActiveRemindersText(settings)}
          </p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            isEditing
              ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {isEditing ? 'Cancel' : 'Configure'}
        </button>
      </div>

      {isEditing && (
        <div className="border-t pt-4">
          <ReminderSettingsForm
            settings={settings}
            propertyId={property.id}
            propertyAddress={property.address}
            onSubmit={handleSaveSettings}
          />
        </div>
      )}
    </div>
  );
};

export default PropertySettingsCard;