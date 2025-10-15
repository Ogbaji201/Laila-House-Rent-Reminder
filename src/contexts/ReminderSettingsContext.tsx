import React, { createContext, useContext, useState } from 'react';
import { ReminderSettings, ReminderSettingsFormData, GlobalReminderSettings } from '../types';

interface ReminderSettingsContextType {
  propertySettings: ReminderSettings[];
  globalSettings: GlobalReminderSettings;
  updatePropertySettings: (propertyId: string, settings: ReminderSettingsFormData) => void;
  updateGlobalSettings: (settings: Partial<GlobalReminderSettings>) => void;
  getPropertySettings: (propertyId: string) => ReminderSettings | undefined;
}

const ReminderSettingsContext = createContext<ReminderSettingsContextType | undefined>(undefined);

// Updated initial data
const initialGlobalSettings: GlobalReminderSettings = {
  defaultRentReminderDays: [7, 1],
  defaultLeaseReminderDays: 30,
  defaultNotificationMethods: {
    email: true,
    sms: false
  }
};

const initialPropertySettings: ReminderSettings[] = [
  {
    id: '1',
    propertyId: '1',
    rentRemindersEnabled: true,
    daysBeforeRentDue: [7, 1],
    sendToTenant: true,
    sendToLandlord: true,
    leaseEndRemindersEnabled: true,
    daysBeforeLeaseEnd: 30,
    notificationMethods: {
      email: true,
      sms: false
    }
  }
];

export const ReminderSettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [propertySettings, setPropertySettings] = useState<ReminderSettings[]>(initialPropertySettings);
  const [globalSettings, setGlobalSettings] = useState<GlobalReminderSettings>(initialGlobalSettings);

  const updatePropertySettings = (propertyId: string, formData: ReminderSettingsFormData) => {
    setPropertySettings(prev => {
      const existing = prev.find(setting => setting.propertyId === propertyId);
      if (existing) {
        return prev.map(setting =>
          setting.propertyId === propertyId
            ? { ...setting, ...formData }
            : setting
        );
      } else {
        const newSetting: ReminderSettings = {
          id: Date.now().toString(),
          propertyId,
          ...formData
        };
        return [...prev, newSetting];
      }
    });
  };

  const updateGlobalSettings = (newSettings: Partial<GlobalReminderSettings>) => {
    setGlobalSettings(prev => ({ ...prev, ...newSettings }));
  };

  const getPropertySettings = (propertyId: string) => {
    return propertySettings.find(setting => setting.propertyId === propertyId);
  };

  return (
    <ReminderSettingsContext.Provider value={{
      propertySettings,
      globalSettings,
      updatePropertySettings,
      updateGlobalSettings,
      getPropertySettings
    }}>
      {children}
    </ReminderSettingsContext.Provider>
  );
};

export const useReminderSettings = () => {
  const context = useContext(ReminderSettingsContext);
  if (context === undefined) {
    throw new Error('useReminderSettings must be used within a ReminderSettingsProvider');
  }
  return context;
};