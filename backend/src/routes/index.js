// const express = require('express');
// const router = express.Router();

// const propertyController = require('../controllers/propertyController');
// const unitController = require('../controllers/unitController');

// // Property routes
// router.get('/properties', propertyController.getAllProperties);
// router.get('/properties/:id', propertyController.getPropertyById);
// router.post('/properties', propertyController.createProperty);
// router.put('/properties/:id', propertyController.updateProperty);
// router.delete('/properties/:id', propertyController.deleteProperty);

// // Apartment unit routes
// router.get('/units', unitController.getAllUnits);
// router.get('/units/active', unitController.getActiveUnits);
// router.get('/units/:id', unitController.getUnitById);
// router.post('/units', unitController.createUnit);
// router.put('/units/:id', unitController.updateUnit);
// router.delete('/units/:id', unitController.deleteUnit);

// // Dashboard stats route
// router.get('/dashboard/stats', async (req, res) => {
//   try {
//     // Mock stats for now - we'll replace with database calls later
//     const stats = {
//       totalProperties: 1,
//       activeUnits: 2,
//       monthlyRevenue: 1005,
//       rentDueSoon: 0,
//       leasesEndingSoon: 1
//     };
    
//     res.json({
//       success: true,
//       data: stats
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       error: error.message
//     });
//   }
// });

// module.exports = router;

// backend/src/routes/index.js
const express = require('express');
const router = express.Router();

const propertyController = require('../controllers/propertyController');
const unitController = require('../controllers/unitController');

// Optional index for /api
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: {
      endpoints: [
        'GET /api/properties',
        'GET /api/properties/:id',
        'POST /api/properties',
        'PUT /api/properties/:id',
        'DELETE /api/properties/:id',
        'GET /api/units',
        'GET /api/units/active',
        'GET /api/units/:id',
        'POST /api/units',
        'PUT /api/units/:id',
        'DELETE /api/units/:id',
        'GET /api/dashboard/stats'
      ]
    }
  });
});

// Property routes
router.get('/properties', propertyController.getAllProperties);
router.get('/properties/:id', propertyController.getPropertyById);
router.post('/properties', propertyController.createProperty);
router.put('/properties/:id', propertyController.updateProperty);
router.delete('/properties/:id', propertyController.deleteProperty);

// Apartment unit routes
router.get('/units', unitController.getAllUnits);
router.get('/units/active', unitController.getActiveUnits);
router.get('/units/:id', unitController.getUnitById);
router.post('/units', unitController.createUnit);
router.put('/units/:id', unitController.updateUnit);
router.delete('/units/:id', unitController.deleteUnit);

// Dashboard stats (mock)
router.get('/dashboard/stats', async (req, res) => {
  try {
    const units = require('../mock/mockData').getAllUnits();
    const activeUnits = units.filter(u => u.isActive);
    const monthlyRevenue = activeUnits.reduce((s, u) => s + (u.rentAmount || 0), 0);

    const stats = {
      totalProperties: new Set(require('../mock/mockData').getAllUnits().map(u => u.propertyId)).size || 1,
      activeUnits: activeUnits.length,
      monthlyRevenue,
      rentDueSoon: 0,         // your frontend recalculates; keep simple
      leasesEndingSoon: 1
    };

    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
