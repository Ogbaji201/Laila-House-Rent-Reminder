exports.up = function(knex) {
  return knex.schema.createTable('apartment_units', (table) => {
    table.increments('id').primary();
    table.integer('property_id').unsigned().notNullable();
    table.string('floor');
    table.string('unit_number').notNullable();
    table.decimal('rent_amount', 10, 2);
    table.string('rent_type');
    table.integer('contract_months');
    table.decimal('base_rent', 10, 2);
    table.string('tenant_name');
    table.string('tenant_email');
    table.string('tenant_phone');
    table.boolean('is_active').defaultTo(true);
    table.date('lease_start_date');
    table.date('lease_end_date');
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
    
    // Foreign key constraint
    table.foreign('property_id').references('id').inTable('properties');
    
    // Indexes for better performance
    table.index(['property_id', 'is_active']);
    table.index(['lease_start_date']);
    table.index(['lease_end_date']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('apartment_units');
};
