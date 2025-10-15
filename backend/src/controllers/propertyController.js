// // Mock data - we'll replace with database later
// let mockProperties = [
//   {
//     id: 1,
//     name: 'Laila House',
//     address: 'Laila House - Professionals & Students first choice for accommodation',
//     currency: 'GBP',
//     landlordEmail: 'management@lailahouse.com',
//     type: 'multi_unit',
//     createdAt: '2024-01-15',
//     updatedAt: '2024-01-15'
//   }
// ];

// exports.getAllProperties = async (req, res) => {
//   try {
//     res.json({
//       success: true,
//       data: mockProperties,
//       count: mockProperties.length
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       error: error.message
//     });
//   }
// };

// exports.getPropertyById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const property = mockProperties.find(p => p.id === parseInt(id));
    
//     if (!property) {
//       return res.status(404).json({
//         success: false,
//         error: 'Property not found'
//       });
//     }
    
//     res.json({
//       success: true,
//       data: property
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       error: error.message
//     });
//   }
// };

// exports.createProperty = async (req, res) => {
//   try {
//     const propertyData = req.body;
    
//     const newProperty = {
//       id: mockProperties.length > 0 ? Math.max(...mockProperties.map(p => p.id)) + 1 : 1,
//       ...propertyData,
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString()
//     };
    
//     mockProperties.push(newProperty);
    
//     res.status(201).json({
//       success: true,
//       data: newProperty,
//       message: 'Property created successfully'
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       error: error.message
//     });
//   }
// };

// exports.updateProperty = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const propertyData = req.body;
    
//     const propertyIndex = mockProperties.findIndex(p => p.id === parseInt(id));
    
//     if (propertyIndex === -1) {
//       return res.status(404).json({
//         success: false,
//         error: 'Property not found'
//       });
//     }
    
//     mockProperties[propertyIndex] = {
//       ...mockProperties[propertyIndex],
//       ...propertyData,
//       updatedAt: new Date().toISOString()
//     };
    
//     res.json({
//       success: true,
//       data: mockProperties[propertyIndex],
//       message: 'Property updated successfully'
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       error: error.message
//     });
//   }
// };

// exports.deleteProperty = async (req, res) => {
//   try {
//     const { id } = req.params;
    
//     const propertyIndex = mockProperties.findIndex(p => p.id === parseInt(id));
    
//     if (propertyIndex === -1) {
//       return res.status(404).json({
//         success: false,
//         error: 'Property not found'
//       });
//     }
    
//     mockProperties = mockProperties.filter(p => p.id !== parseInt(id));
    
//     res.json({
//       success: true,
//       message: 'Property deleted successfully'
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       error: error.message
//     });
//   }
// };

// backend/src/controllers/propertyController.js
const { v4: uuid } = require('uuid');
const mock = require('../mock/mockData');

// GET /api/properties
exports.getAllProperties = async (req, res) => {
  const properties = mock.getAllProperties();
  res.json({ success: true, data: properties });
};

// GET /api/properties/:id
exports.getPropertyById = async (req, res) => {
  const properties = mock.getAllProperties();
  const found = properties.find(p => p.id === req.params.id);
  if (!found) return res.status(404).json({ success: false, error: 'Property not found' });
  res.json({ success: true, data: found });
};

// POST /api/properties
exports.createProperty = async (req, res) => {
  const properties = mock.getAllProperties();
  const newProp = { id: uuid(), totalUnits: 0, ...req.body };
  const next = [...properties, newProp];
  mock.setProperties(next);
  res.status(201).json({ success: true, data: newProp });
};

// PUT /api/properties/:id
exports.updateProperty = async (req, res) => {
  const properties = mock.getAllProperties();
  const idx = properties.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, error: 'Property not found' });
  const updated = { ...properties[idx], ...req.body };
  const next = [...properties];
  next[idx] = updated;
  mock.setProperties(next);
  res.json({ success: true, data: updated });
};

// DELETE /api/properties/:id
exports.deleteProperty = async (req, res) => {
  const properties = mock.getAllProperties();
  const exists = properties.some(p => p.id === req.params.id);
  if (!exists) return res.status(404).json({ success: false, error: 'Property not found' });
  const next = properties.filter(p => p.id !== req.params.id);
  mock.setProperties(next);
  res.status(204).end();
};
