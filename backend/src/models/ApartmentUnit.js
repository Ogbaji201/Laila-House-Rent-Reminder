const db = require('../config/database');

class ApartmentUnit {
  static async findAll() {
    return db('apartment_units')
      .join('properties', 'apartment_units.property_id', 'properties.id')
      .select(
        'apartment_units.*',
        'properties.name as property_name',
        'properties.currency'
      )
      .orderBy('apartment_units.created_at', 'desc');
  }

  static async findById(id) {
    return db('apartment_units')
      .join('properties', 'apartment_units.property_id', 'properties.id')
      .where('apartment_units.id', id)
      .select(
        'apartment_units.*',
        'properties.name as property_name',
        'properties.currency'
      )
      .first();
  }

  static async findByPropertyId(propertyId) {
    return db('apartment_units')
      .where({ property_id: propertyId })
      .orderBy('unit_number', 'asc');
  }

  static async findActive() {
    return db('apartment_units')
      .join('properties', 'apartment_units.property_id', 'properties.id')
      .where({ 'apartment_units.is_active': true })
      .select(
        'apartment_units.*',
        'properties.name as property_name',
        'properties.currency'
      );
  }

  static async create(unitData) {
    const [unit] = await db('apartment_units')
      .insert({
        ...unitData,
        created_at: new Date(),
        updated_at: new Date()
      })
      .returning('*');
    return unit;
  }

  static async update(id, unitData) {
    const [unit] = await db('apartment_units')
      .where({ id })
      .update({
        ...unitData,
        updated_at: new Date()
      })
      .returning('*');
    return unit;
  }

  static async delete(id) {
    return db('apartment_units').where({ id }).del();
  }

  static async getStats() {
    const stats = await db('apartment_units')
      .select(
        db.raw('COUNT(*) as total_units'),
        db.raw('COUNT(CASE WHEN is_active = true THEN 1 END) as active_units'),
        db.raw('SUM(CASE WHEN is_active = true THEN rent_amount ELSE 0 END) as monthly_revenue')
      )
      .first();
    
    return stats;
  }
}

module.exports = ApartmentUnit;
