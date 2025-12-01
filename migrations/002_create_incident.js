// migrations/002_create_incidents.js
exports.up = function(knex) {
  return knex.schema.createTable('incidents', function(table) {
    table.increments('id').primary();
    table.string('title').notNullable();
    table.text('description');
    table.integer('reported_by').unsigned()
         .references('id')
         .inTable('users')
         .onDelete('CASCADE'); // <- ensures users can be deleted
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('incidents');
};
