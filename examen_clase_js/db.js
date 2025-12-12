const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'database.sqlite'), // se creará en la raíz
  logging: console.log // opcional, muestra las consultas en consola
});

module.exports = sequelize;
