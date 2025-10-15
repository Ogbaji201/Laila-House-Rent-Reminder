export interface User {
  id: string;
  email: string;
  name: string;
  role: 'tenant' | 'landlord';
}

export interface Property {
  id: string;
  address: string;
  rentAmount: number;
  dueDay: number; // 1-31
  currency: string;
  landlordEmail: string;
  tenantEmail: string;
  createdAt: string;
}

export interface Lease {
  id: string;
  propertyId: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'ended' | 'upcoming';
}

export interface ReminderSettings {
  id: string;
  floor: string;
  propertyId: string;
  daysBeforeDue: number[];
  enabled: boolean;
  sendToTenant: boolean;
  sendToLandlord: boolean;
  leaseEndReminder: boolean;
  leaseEndDays: number;
}

export interface SentReminder {
  id: string;
  propertyId: string;
  type: 'rent_due' | 'lease_end';
  sentAt: string;
  status: 'sent' | 'failed';
  recipients: string[];
}

// Form data for creating/editing properties
export interface PropertyFormData {
  address: string;
  
  rentAmount: number;
  dueDay: number;
  currency: string;
  landlordEmail: string;
  tenantEmail: string;
}


export interface ReminderSettings {
  id: string;
  propertyId: string;
  // Rent due reminders
  rentRemindersEnabled: boolean;
  daysBeforeRentDue: number[];
  sendToTenant: boolean;
  sendToLandlord: boolean;
  // Lease end reminders
  leaseEndRemindersEnabled: boolean;
  daysBeforeLeaseEnd: number;
  // Notification methods
  notificationMethods: {
    email: boolean;
    sms: boolean;
  };
}

export interface GlobalReminderSettings {
  defaultRentReminderDays: number[];
  defaultLeaseReminderDays: number;
  defaultNotificationMethods: {
    email: boolean;
    sms: boolean;
  };
}

// Form data for reminder settings
export interface ReminderSettingsFormData {
  rentRemindersEnabled: boolean;
  daysBeforeRentDue: number[];
  sendToTenant: boolean;
  sendToLandlord: boolean;
  leaseEndRemindersEnabled: boolean;
  daysBeforeLeaseEnd: number;
  notificationMethods: {
    email: boolean;
    sms: boolean;
  };
}

export interface Property {
  id: string;
  name: string; // New field for property name
  address: string;
  
  rentAmount: number;
  dueDay: number;
  currency: string;
  landlordEmail: string;
  tenantEmail: string;
  createdAt: string;
  // New fields for rent structure
  rentType: 'student' | 'professional';
  contractMonths: 6 | 12;
  baseRent: number; // Base rent before discounts
}

export interface PropertyFormData {
  name: string; // New field
  address: string;
  rentType: 'student' | 'professional';
  contractMonths: 6 | 12;
  baseRent: number;
  dueDay: number;
  currency: string;
  landlordEmail: string;
  tenantEmail: string;
}

export interface Property {
  id: string;
  name: string;
  address: string;
  currency: string;
  landlordEmail: string;
  createdAt: string;
  type: 'single' | 'multi_unit'; // New field to distinguish property types
}

export interface ApartmentUnit {
  id: string;
  propertyId: string;
  floor?: string; // New field for floor or section
  unitNumber: string; // e.g., "Flat 1", "A1", "101"
  rentAmount: number;
  
  rentType: 'student' | 'professional';
  contractMonths: 6 | 12;
  baseRent: number;
  tenantName: string;
  tenantEmail: string;
  tenantPhone?: string;
  isActive: boolean;
  leaseStartDate: string;
  leaseEndDate: string;
}

export interface Tenant {
  id: string;
  apartmentUnitId: string;
  name: string;
  email: string;
  phone?: string;
  moveInDate: string;
  moveOutDate?: string;
  isActive: boolean;
}