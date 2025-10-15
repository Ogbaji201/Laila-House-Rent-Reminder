// // src/api/propertyService.ts
// import { Property, ApartmentUnit } from '../types';

// // const API_BASE_URL = 'http://localhost:3002';
// const API_BASE_URL = 'http://localhost:3002/api'; // Change to your backend port


// export const propertyService = {
//   async getAllProperties(): Promise<Property[]> {
//     try {
//       console.log('🔍 Fetching from:', `${API_BASE_URL}/properties`);
      
//       const response = await fetch(`${API_BASE_URL}/properties`);
      
//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }
      
//       const data = await response.json();
//       console.log('✅ Properties data:', data);
//       return data;
//     } catch (error) {
//       console.error('❌ Error fetching properties:', error);
//       throw new Error(`Failed to fetch properties: ${error instanceof Error ? error.message : 'Unknown error'}`);
//     }
//   },

//   async getApartmentUnits(): Promise<ApartmentUnit[]> {
//     try {
//       console.log('🔍 Fetching from:', `${API_BASE_URL}/apartmentUnits`);
      
//       const response = await fetch(`${API_BASE_URL}/apartmentUnits`);
      
//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }
      
//       const data = await response.json();
//       console.log('✅ Apartment units data:', data);
//       return data;
//     } catch (error) {
//       console.error('❌ Error fetching apartment units:', error);
//       throw new Error(`Failed to fetch apartment units: ${error instanceof Error ? error.message : 'Unknown error'}`);
//     }
//   }
// };

// In your frontend: src/api/propertyService.ts

// const API_BASE_URL = '/api'; // <-- use relative path

// // const API_BASE_URL = 'http://localhost:3003/api';

// export const propertyService = {
//   // Properties
//   async getAllProperties(): Promise<any[]> {
//     const response = await fetch(`${API_BASE_URL}/properties`);
//     if (!response.ok) throw new Error('Failed to fetch properties');
//     const result = await response.json();
//     return result.data;
//   },

//   async createProperty(property: any): Promise<any> {
//     const response = await fetch(`${API_BASE_URL}/properties`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(property)
//     });
//     if (!response.ok) throw new Error('Failed to create property');
//     const result = await response.json();
//     return result.data;
//   },

//   async updateProperty(id: string, property: any): Promise<any> {
//     const response = await fetch(`${API_BASE_URL}/properties/${id}`, {
//       method: 'PUT',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(property)
//     });
//     if (!response.ok) throw new Error('Failed to update property');
//     const result = await response.json();
//     return result.data;
//   },

//   async deleteProperty(id: string): Promise<void> {
//     const response = await fetch(`${API_BASE_URL}/properties/${id}`, {
//       method: 'DELETE'
//     });
//     if (!response.ok) throw new Error('Failed to delete property');
//   },

//   // Apartment Units
//   async getAllUnits(): Promise<any[]> {
//     const response = await fetch(`${API_BASE_URL}/units`);
//     if (!response.ok) throw new Error('Failed to fetch units');
//     const result = await response.json();
//     return result.data;
//   },

//   async getActiveUnits(): Promise<any[]> {
//     const response = await fetch(`${API_BASE_URL}/units/active`);
//     if (!response.ok) throw new Error('Failed to fetch active units');
//     const result = await response.json();
//     return result.data;
//   },

//   async createUnit(unit: any): Promise<any> {
//     const response = await fetch(`${API_BASE_URL}/units`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(unit)
//     });
//     if (!response.ok) throw new Error('Failed to create unit');
//     const result = await response.json();
//     return result.data;
//   },

//   async updateUnit(id: string, unit: any): Promise<any> {
//     const response = await fetch(`${API_BASE_URL}/units/${id}`, {
//       method: 'PUT',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(unit)
//     });
//     if (!response.ok) throw new Error('Failed to update unit');
//     const result = await response.json();
//     return result.data;
//   },

//   async deleteUnit(id: string): Promise<void> {
//     const response = await fetch(`${API_BASE_URL}/units/${id}`, {
//       method: 'DELETE'
//     });
//     if (!response.ok) throw new Error('Failed to delete unit');
//   },

//   // Dashboard
//   async getDashboardStats(): Promise<any> {
//     const response = await fetch(`${API_BASE_URL}/dashboard/stats`);
//     if (!response.ok) throw new Error('Failed to fetch dashboard stats');
//     const result = await response.json();
//     return result.data;
//   }
// };

// src/api/propertyService.ts
// const API_BASE_URL = '/api';
const API_BASE_URL = 'http://localhost:3003/api';


export const propertyService = {
  // Properties
  async getAllProperties(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/properties`);
    if (!response.ok) throw new Error('Failed to fetch properties');
    const result = await response.json();
    return result.data; // backend should return { data: [...] }
  },

  async createProperty(property: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/properties`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(property)
    });
    if (!response.ok) throw new Error('Failed to create property');
    const result = await response.json();
    return result.data;
  },

  async updateProperty(id: string, property: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/properties/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(property)
    });
    if (!response.ok) throw new Error('Failed to update property');
    const result = await response.json();
    return result.data;
  },

  async deleteProperty(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/properties/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete property');
  },

  // Apartment Units
  async getAllUnits(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/units`);
    if (!response.ok) throw new Error('Failed to fetch units');
    const result = await response.json();
    return result.data;
  },

  async getActiveUnits(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/units/active`);
    if (!response.ok) throw new Error('Failed to fetch active units');
    const result = await response.json();
    return result.data;
  },

  async createUnit(unit: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/units`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(unit)
    });
    if (!response.ok) throw new Error('Failed to create unit');
    const result = await response.json();
    return result.data;
  },

  async updateUnit(id: string, unit: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/units/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(unit)
    });
    if (!response.ok) throw new Error('Failed to update unit');
    const result = await response.json();
    return result.data;
  },

  async deleteUnit(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/units/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete unit');
  },

  // Dashboard
  async getDashboardStats(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/dashboard/stats`);
    if (!response.ok) throw new Error('Failed to fetch dashboard stats');
    const result = await response.json();
    return result.data;
  }
};
