exports.up = function(knex) {
  return knex.schema.createTable('properties', (table) => {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.text('address');
    table.string('currency').defaultTo('GBP');
    table.string('landlord_email');
    table.string('type').defaultTo('multi_unit');
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('properties');
};
