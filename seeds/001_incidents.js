exports.seed = async function(knex) {
  await knex('incidents').del();
  await knex('incidents').insert([
    { id: 1, title: 'Flood in Manila', description: 'Severe flooding', reported_by: 1 },
    { id: 2, title: 'Earthquake in Cebu', description: 'Magnitude 5.2', reported_by: 2 },
    { id: 3, title: 'Typhoon in Bicol', description: 'Heavy rainfall', reported_by: 3 }
  ]);
};

