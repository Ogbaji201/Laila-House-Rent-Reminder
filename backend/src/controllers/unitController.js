// Mock data - we'll replace with database later
let mockUnits = [
  {
    id: 1,
    propertyId: 1,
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
    leaseEndDate: '2024-12-31',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
  },
  {
    id: 2,
    propertyId: 1,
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
    leaseEndDate: '2024-07-31',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
  }
];

exports.getAllUnits = async (req, res) => {
  try {
    res.json({
      success: true,
      data: mockUnits,
      count: mockUnits.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

exports.getUnitById = async (req, res) => {
  try {
    const { id } = req.params;
    const unit = mockUnits.find(u => u.id === parseInt(id));
    
    if (!unit) {
      return res.status(404).json({
        success: false,
        error: 'Unit not found'
      });
    }
    
    res.json({
      success: true,
      data: unit
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

exports.getActiveUnits = async (req, res) => {
  try {
    const activeUnits = mockUnits.filter(unit => unit.isActive);
    
    res.json({
      success: true,
      data: activeUnits,
      count: activeUnits.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

exports.createUnit = async (req, res) => {
  try {
    const unitData = req.body;
    
    const newUnit = {
      id: mockUnits.length > 0 ? Math.max(...mockUnits.map(u => u.id)) + 1 : 1,
      ...unitData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    mockUnits.push(newUnit);
    
    res.status(201).json({
      success: true,
      data: newUnit,
      message: 'Unit created successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

exports.updateUnit = async (req, res) => {
  try {
    const { id } = req.params;
    const unitData = req.body;
    
    const unitIndex = mockUnits.findIndex(u => u.id === parseInt(id));
    
    if (unitIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Unit not found'
      });
    }
    
    mockUnits[unitIndex] = {
      ...mockUnits[unitIndex],
      ...unitData,
      updatedAt: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: mockUnits[unitIndex],
      message: 'Unit updated successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

exports.deleteUnit = async (req, res) => {
  try {
    const { id } = req.params;
    
    const unitIndex = mockUnits.findIndex(u => u.id === parseInt(id));
    
    if (unitIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Unit not found'
      });
    }
    
    mockUnits = mockUnits.filter(u => u.id !== parseInt(id));
    
    res.json({
      success: true,
      message: 'Unit deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
