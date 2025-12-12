// models/VistaHistoria.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const VistaHistoria = sequelize.define('VistaHistoria', {
  fecha_vista: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
  // historiaId, usuarioId por relaciones
}, {
  tableName: 'vistas_historia',
  timestamps: false
});

module.exports = VistaHistoria;
