// import React, { createContext, useContext, useState } from 'react';
// import { Property, ApartmentUnit } from '../types';

// interface PropertiesContextType {
//   properties: Property[];
//   apartmentUnits: ApartmentUnit[];
//   addProperty: (property: Property) => void;
//   updateProperty: (id: string, property: Property) => void;
//   deleteProperty: (id: string) => void;
//   addApartmentUnit: (unit: ApartmentUnit) => void;
//   updateApartmentUnit: (id: string, unit: ApartmentUnit) => void;
//   deleteApartmentUnit: (id: string) => void;
// }

// const PropertiesContext = createContext<PropertiesContextType | undefined>(undefined);

// // Updated initial data matching our new structure
// const initialProperties: Property[] = [
//   {
//     id: '1',
//     name: 'Laila House',
//     address: 'Laila House - Professionals & Students first choice for accommodation',
//     currency: 'GBP',
//     landlordEmail: 'management@lailahouse.com',
//     type: 'multi_unit',
//     createdAt: '2024-01-15'
//   }
// ];

// const initialApartmentUnits: ApartmentUnit[] = [
//   {
//     id: '1',
//     propertyId: '1',
//     floor: 'C',
//     unitNumber: 'Flat 1',
//     rentAmount: 525,
//     rentType: 'professional',
//     contractMonths: 12,
//     baseRent: 525,
//     tenantName: 'Ginika Idemnili',
//     tenantEmail: 'john.smith@example.com',
//     tenantPhone: '+44 1234 567890',
//     isActive: true,
//     leaseStartDate: '2024-01-01',
//     leaseEndDate: '2024-12-31'
//   },
//   {
//     id: '2',
//     propertyId: '1',
//     floor: 'A',
//     unitNumber: 'Flat 2',
//     rentAmount: 480,
//     rentType: 'student',
//     contractMonths: 12,
//     baseRent: 480,
//     tenantName: 'Kenechukwu Sarah Johnson',
//     tenantEmail: 'sarah.j@example.com',
//     isActive: true,
//     leaseStartDate: '2024-02-01',
//     leaseEndDate: '2024-07-31'
//   }
// ];

// export const PropertiesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [properties, setProperties] = useState<Property[]>(initialProperties);
//   const [apartmentUnits, setApartmentUnits] = useState<ApartmentUnit[]>(initialApartmentUnits);

//   // Property management
//   const addProperty = (property: Property) => {
//     const newProperty: Property = {
//       ...property,
//       id: Date.now().toString(),
//       createdAt: new Date().toISOString()
//     };
//     setProperties(prev => [...prev, newProperty]);
//   };

//   const updateProperty = (id: string, propertyData: Property) => {
//     setProperties(prev => 
//       prev.map(property => 
//         property.id === id ? { ...property, ...propertyData } : property
//       )
//     );
//   };

//   const deleteProperty = (id: string) => {
//     setProperties(prev => prev.filter(property => property.id !== id));
//   };

//   // Apartment unit management
//   const addApartmentUnit = (unit: ApartmentUnit) => {
//     const newUnit: ApartmentUnit = {
//       ...unit,
//       id: Date.now().toString()
//     };
//     setApartmentUnits(prev => [...prev, newUnit]);
//   };

//   const updateApartmentUnit = (id: string, unitData: ApartmentUnit) => {
//     setApartmentUnits(prev => 
//       prev.map(unit => 
//         unit.id === id ? { ...unit, ...unitData } : unit
//       )
//     );
//   };

//   const deleteApartmentUnit = (id: string) => {
//     setApartmentUnits(prev => prev.filter(unit => unit.id !== id));
//   };

//   return (
//     <PropertiesContext.Provider value={{
//       properties,
//       apartmentUnits,
//       addProperty,
//       updateProperty,
//       deleteProperty,
//       addApartmentUnit,
//       updateApartmentUnit,
//       deleteApartmentUnit
//     }}>
//       {children}
//     </PropertiesContext.Provider>
//   );
// };

// export const usePropertiesContext = () => {
//   const context = useContext(PropertiesContext);
//   if (context === undefined) {
//     throw new Error('usePropertiesContext must be used within a PropertiesProvider');
//   }
//   return context;
// };

// src/contexts/PropertiesContext.tsx
// src/contexts/PropertiesContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Property, ApartmentUnit } from '../types';
import { propertyService } from '../api/propertyService';

interface PropertiesContextType {
  properties: Property[];
  apartmentUnits: ApartmentUnit[];
  loading: boolean;
  error: string | null;
  addProperty: (property: Property) => void;
  updateProperty: (id: string, property: Property) => void;
  deleteProperty: (id: string) => void;
  addApartmentUnit: (unit: ApartmentUnit) => void;
  updateApartmentUnit: (id: string, unit: ApartmentUnit) => void;
  deleteApartmentUnit: (id: string) => void;
  refreshProperties: () => Promise<void>;
}

const PropertiesContext = createContext<PropertiesContextType | undefined>(undefined);

// Fallback initial data
const initialProperties: Property[] = [
  {
    id: '1',
    name: 'Laila House',
    address: 'Laila House - Professionals & Students first choice for accommodation',
    currency: 'GBP',
    landlordEmail: 'management@lailahouse.com',
    type: 'multi_unit',
    createdAt: '2024-01-15'
  }
];

const initialApartmentUnits: ApartmentUnit[] = [
  {
    id: '1',
    propertyId: '1',
    floor: 'C',
    unitNumber: 'Flat 1',
    rentAmount: 525,
    rentType: 'professional',
    contractMonths: 12,
    baseRent: 525,
    tenantName: 'Ginika Idemnili',
    tenantEmail: 'john.smith@example.com',
    tenantPhone: '+44 1234 567890',
    isActive: true,
    leaseStartDate: '2024-01-01',
    leaseEndDate: '2024-12-31'
  },
  {
    id: '2',
    propertyId: '1',
    floor: 'A',
    unitNumber: 'Flat 2',
    rentAmount: 480,
    rentType: 'student',
    contractMonths: 12,
    baseRent: 480,
    tenantName: 'Kenechukwu Sarah Johnson',
    tenantEmail: 'sarah.j@example.com',
    isActive: true,
    leaseStartDate: '2024-02-01',
    leaseEndDate: '2024-07-31'
  }
];

export const PropertiesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [apartmentUnits, setApartmentUnits] = useState<ApartmentUnit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usingFallbackData, setUsingFallbackData] = useState(false);

  // Fetch properties and apartment units from API
  const fetchProperties = async () => {
    try {
      setLoading(true);
      setError(null);
      setUsingFallbackData(false);
      
      console.log('🔄 Starting to fetch data from API...');
      
      // Fetch both properties and apartment units
      const [fetchedProperties, fetchedApartmentUnits] = await Promise.all([
        propertyService.getAllProperties(),
        propertyService.getApartmentUnits()
      ]);
      
      console.log('✅ Successfully fetched data:', {
        properties: fetchedProperties,
        apartmentUnits: fetchedApartmentUnits
      });
      
      setProperties(fetchedProperties);
      setApartmentUnits(fetchedApartmentUnits);
      
    } catch (err) {
      console.error('❌ API fetch failed, using fallback data:', err);
      setError('API connection failed. Using demo data. JSON server is running but connection failed.');
      setUsingFallbackData(true);
      
      // Use fallback data
      setProperties(initialProperties);
      setApartmentUnits(initialApartmentUnits);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const refreshProperties = async () => {
    await fetchProperties();
  };

  // ... rest of your CRUD functions remain the same
  const addProperty = (property: Property) => {
    const newProperty: Property = {
      ...property,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setProperties(prev => [...prev, newProperty]);
  };

  const updateProperty = (id: string, propertyData: Property) => {
    setProperties(prev => 
      prev.map(property => 
        property.id === id ? { ...property, ...propertyData } : property
      )
    );
  };

  const deleteProperty = (id: string) => {
    setProperties(prev => prev.filter(property => property.id !== id));
    setApartmentUnits(prev => prev.filter(unit => unit.propertyId !== id));
  };

  const addApartmentUnit = (unit: ApartmentUnit) => {
    const newUnit: ApartmentUnit = {
      ...unit,
      id: Date.now().toString()
    };
    setApartmentUnits(prev => [...prev, newUnit]);
  };

  const updateApartmentUnit = (id: string, unitData: ApartmentUnit) => {
    setApartmentUnits(prev => 
      prev.map(unit => 
        unit.id === id ? { ...unit, ...unitData } : unit
      )
    );
  };

  const deleteApartmentUnit = (id: string) => {
    setApartmentUnits(prev => prev.filter(unit => unit.id !== id));
  };

  return (
    <PropertiesContext.Provider value={{
      properties,
      apartmentUnits,
      loading,
      error,
      addProperty,
      updateProperty,
      deleteProperty,
      addApartmentUnit,
      updateApartmentUnit,
      deleteApartmentUnit,
      refreshProperties
    }}>
      {children}
    </PropertiesContext.Provider>
  );
};

export const usePropertiesContext = () => {
  const context = useContext(PropertiesContext);
  if (context === undefined) {
    throw new Error('usePropertiesContext must be used within a PropertiesProvider');
  }
  return context;
};