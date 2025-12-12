// models/Grupo.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Grupo = sequelize.define('Grupo', {
  nombre: { type: DataTypes.STRING(100), allowNull: false },
  descripcion: { type: DataTypes.TEXT, allowNull: false },
  visibilidad: { 
    type: DataTypes.ENUM('publico','privado','secreto'),
    defaultValue: 'publico'
  },
  fecha_creacion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  avatar: { type: DataTypes.STRING, allowNull: true },
  reglas: { type: DataTypes.TEXT, allowNull: true },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true }
  // creadorId por relación
}, {
  tableName: 'grupos',
  timestamps: false
});

module.exports = Grupo;
