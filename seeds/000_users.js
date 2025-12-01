exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('users').del();

  // Inserts seed entries
  await knex('users').insert([
    { id: 1, name: 'User 1', email: 'user1@example.com', password: 'password123' },
    { id: 2, name: 'User 2', email: 'user2@example.com', password: 'password123' },
    { id: 3, name: 'User 3', email: 'user3@example.com', password: 'password123' }
  ]);
};
