// models/Mensaje.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Mensaje = sequelize.define('Mensaje', {
  contenido: { type: DataTypes.TEXT, allowNull: false },
  fecha_envio: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  leido: { type: DataTypes.BOOLEAN, defaultValue: false },
  fecha_lectura: { type: DataTypes.DATE, allowNull: true },
  archivo_adjunto: { type: DataTypes.STRING, allowNull: true }
  // remitenteId, destinatarioId por relaciones
}, {
  tableName: 'mensajes',
  timestamps: false
});

module.exports = Mensaje;
