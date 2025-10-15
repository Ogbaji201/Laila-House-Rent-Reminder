// backend/src/controllers/unitController.js
const { v4: uuid } = require('uuid');
const mock = require('../mock/mockData');

// GET /api/units
exports.getAllUnits = async (req, res) => {
  const units = mock.getAllUnits();
  res.json({ success: true, data: units });
};

// GET /api/units/active
exports.getActiveUnits = async (req, res) => {
  const units = mock.getAllUnits().filter(u => u.isActive);
  res.json({ success: true, data: units });
};

// GET /api/units/:id
exports.getUnitById = async (req, res) => {
  const units = mock.getAllUnits();
  const found = units.find(u => u.id === req.params.id);
  if (!found) return res.status(404).json({ success: false, error: 'Unit not found' });
  res.json({ success: true, data: found });
};

// POST /api/units
exports.createUnit = async (req, res) => {
  const units = mock.getAllUnits();
  const newUnit = { id: uuid(), isActive: true, ...req.body };
  const next = [...units, newUnit];
  mock.setUnits(next);
  res.status(201).json({ success: true, data: newUnit });
};

// PUT /api/units/:id
exports.updateUnit = async (req, res) => {
  const units = mock.getAllUnits();
  const idx = units.findIndex(u => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, error: 'Unit not found' });
  const updated = { ...units[idx], ...req.body };
  const next = [...units];
  next[idx] = updated;
  mock.setUnits(next);
  res.json({ success: true, data: updated });
};

// DELETE /api/units/:id
exports.deleteUnit = async (req, res) => {
  const units = mock.getAllUnits();
  const exists = units.some(u => u.id === req.params.id);
  if (!exists) return res.status(404).json({ success: false, error: 'Unit not found' });
  const next = units.filter(u => u.id !== req.params.id);
  mock.setUnits(next);
  res.status(204).end();
};
