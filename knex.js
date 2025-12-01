// C:\Users\Laarnie\Documents\DMRS-Backend\knex.js
const knexConfig = require('./knexfile');
const knex = require('knex')(knexConfig.development);

module.exports = knex;
