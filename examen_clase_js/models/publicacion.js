// models/Publicacion.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Publicacion = sequelize.define('Publicacion', {
  contenido: { type: DataTypes.TEXT, allowNull: true },
  tipo: { type: DataTypes.STRING(20), defaultValue: 'texto' },
  visibilidad: { type: DataTypes.STRING(20), defaultValue: 'publico' },
  fecha_creacion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  fecha_actualizacion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  ubicacion: { type: DataTypes.STRING(100), allowNull: true },
  archivo_adjunto: { type: DataTypes.STRING, allowNull: true },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true }
}, {
  tableName: 'publicaciones',
  timestamps: false
});

module.exports = Publicacion;
