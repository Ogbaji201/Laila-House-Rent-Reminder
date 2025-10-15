import { useState } from 'react';
import { Property } from '../types';
import { usePropertiesContext } from '../contexts/PropertiesContext';

export const useProperties = () => {
  const { properties, addProperty, updateProperty, deleteProperty } = usePropertiesContext();
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const startEdit = (property: Property) => {
    setEditingProperty(property);
    setIsFormOpen(true);
  };

  const startAdd = () => {
    setEditingProperty(null);
    setIsFormOpen(true);
  };

  const cancelEdit = () => {
    setEditingProperty(null);
    setIsFormOpen(false);
  };

  const handleAddProperty = (formData: any) => {
    addProperty(formData);
    setIsFormOpen(false);
  };

  const handleUpdateProperty = (id: string, formData: any) => {
    updateProperty(id, formData);
    setEditingProperty(null);
    setIsFormOpen(false);
  };

  return {
    properties,
    editingProperty,
    isFormOpen,
    addProperty: handleAddProperty,
    updateProperty: handleUpdateProperty,
    deleteProperty,
    startEdit,
    startAdd,
    cancelEdit
  };
};