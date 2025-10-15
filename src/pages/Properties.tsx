import React, { useState } from 'react';
import { usePropertiesContext } from '../contexts/PropertiesContext';
import ApartmentUnitCard from '../components/ApartmentUnitCard/ApartmentUnitCard';
import ApartmentUnitForm from '../components/ApartmentUnitForm/ApartmentUnitForm';

const Properties: React.FC = () => {
  const { properties, apartmentUnits, addApartmentUnit, updateApartmentUnit, deleteApartmentUnit } = usePropertiesContext();
  const [editingUnit, setEditingUnit] = useState<any>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleSubmit = (formData: any) => {
    if (editingUnit) {
      updateApartmentUnit(editingUnit.id, { ...editingUnit, ...formData });
    } else {
      addApartmentUnit({
        ...formData,
        propertyId: '1', // Laila House
        isActive: true
      });
    }
    setIsFormOpen(false);
    setEditingUnit(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this apartment unit?')) {
      deleteApartmentUnit(id);
    }
  };

  const startEdit = (unit: any) => {
    setEditingUnit(unit);
    setIsFormOpen(true);
  };

  const startAdd = () => {
    setEditingUnit(null);
    setIsFormOpen(true);
  };

  const cancelEdit = () => {
    setEditingUnit(null);
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Properties</h1>
          <p className="text-gray-600 mt-1">Manage apartment units and tenants</p>
        </div>
        <button 
          onClick={startAdd}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
        >
          <span>+</span>
          <span>Add Apartment Unit</span>
        </button>
      </div>

      {/* Property Overview */}
      {properties.map(property => (
        <div key={property.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{property.name}</h2>
          <p className="text-gray-600 mb-4">{property.address}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Total Units</p>
              <p className="font-semibold">{apartmentUnits.length}</p>
            </div>
            <div>
              <p className="text-gray-500">Active Units</p>
              <p className="font-semibold">{apartmentUnits.filter(u => u.isActive).length}</p>
            </div>
            <div>
              <p className="text-gray-500">Currency</p>
              <p className="font-semibold">{property.currency}</p>
            </div>
            <div>
              <p className="text-gray-500">Property Type</p>
              <p className="font-semibold capitalize">{property.type?.replace('_', ' ')}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Apartment Units Grid */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Apartment Units</h2>
        
        {apartmentUnits.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <div className="text-6xl mb-4">🏢</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Apartment Units Yet</h3>
            <p className="text-gray-500 mb-6">
              Add your first apartment unit to start managing tenants and rent reminders.
            </p>
            <button 
              onClick={startAdd}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Add Your First Unit
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {apartmentUnits.map(unit => (
              <ApartmentUnitCard
                key={unit.id}
                unit={unit}
                onEdit={() => startEdit(unit)}
                onDelete={() => handleDelete(unit.id)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Apartment Unit Form Modal */}
      {isFormOpen && (
        <ApartmentUnitForm
          unit={editingUnit}
          onSubmit={handleSubmit}
          onCancel={cancelEdit}
        />
      )}
    </div>
  );
};

export default Properties;