const knex = require('knex'); // importo knex e la sua configurazione
const knexConfig = require('./knex conf/knexfile'); 

const db = knex(knexConfig); //creo un istanza configurata di knex

module.exports = db;
