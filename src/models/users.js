const knexConfig = require('../config/knexfile');
const knex = require('knex')(knexConfig.development);

module.exports = {
  getAll: () => knex('users').select('*'),
  getById: id => knex('users').where({ id }).first()
};

