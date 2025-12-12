// models/Seguidor.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Seguidor = sequelize.define('Seguidor', {
  fecha_seguimiento: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  notificaciones_activas: { type: DataTypes.BOOLEAN, defaultValue: true }
  // seguidorId, seguidoId por relaciones
}, {
  tableName: 'seguidores',
  timestamps: false
});

module.exports = Seguidor;
