const db = require('../config/database');

class Property {
  static async findAll() {
    return db('properties').select('*').orderBy('created_at', 'desc');
  }

  static async findById(id) {
    return db('properties').where({ id }).first();
  }

  static async create(propertyData) {
    const [property] = await db('properties')
      .insert({
        ...propertyData,
        created_at: new Date(),
        updated_at: new Date()
      })
      .returning('*');
    return property;
  }

  static async update(id, propertyData) {
    const [property] = await db('properties')
      .where({ id })
      .update({
        ...propertyData,
        updated_at: new Date()
      })
      .returning('*');
    return property;
  }

  static async delete(id) {
    return db('properties').where({ id }).del();
  }

  static async getWithUnits() {
    return db('properties')
      .leftJoin('apartment_units', 'properties.id', 'apartment_units.property_id')
      .select(
        'properties.*',
        db.raw('JSON_AGG(apartment_units.*) as apartment_units')
      )
      .groupBy('properties.id');
  }
}

module.exports = Property;
