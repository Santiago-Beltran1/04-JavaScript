// models/Historia.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Historia = sequelize.define('Historia', {
  tipo: { 
    type: DataTypes.ENUM('texto','imagen','video'),
    allowNull: false
  },
  contenido: { type: DataTypes.TEXT, allowNull: true },
  archivo: { type: DataTypes.STRING, allowNull: true },
  fecha_creacion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  fecha_expiracion: { type: DataTypes.DATE, allowNull: true },
  activa: { type: DataTypes.BOOLEAN, defaultValue: true }
  // usuarioId por relación
}, {
  tableName: 'historias',
  timestamps: false
});

module.exports = Historia;
