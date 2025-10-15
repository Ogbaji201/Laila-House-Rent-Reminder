// backend/src/mock/mockData.js
// Minimal mock data until Postgres is connected

let properties = [
  {
    id: 'prop-1',
    name: 'Laila House',
    address: '123 Example St, City',
    totalUnits: 2
  }
];

let units = [
  {
    id: 'unit-1',
    propertyId: 'prop-1',
    unitNumber: 'Flat 1',
    floor: 'C',
    isActive: true,
    tenantName: 'Ginika Idenmili',
    rentAmount: 525,
    leaseStartDate: '2024-05-01',   // ISO Dates
    leaseEndDate: '2025-04-30'
  },
  {
    id: 'unit-2',
    propertyId: 'prop-1',
    unitNumber: 'Flat 2',
    floor: 'A',
    isActive: true,
    tenantName: 'Kenechukwu Sarah Johnson',
    rentAmount: 480,
    leaseStartDate: '2024-05-01',
    leaseEndDate: '2025-04-30'
  }
];

module.exports = {
  getAllProperties: () => properties,
  setProperties: (next) => { properties = next; },
  getAllUnits: () => units,
  setUnits: (next) => { units = next; },
};
