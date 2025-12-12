// models/Comentario.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Comentario = sequelize.define('Comentario', {
  contenido: { type: DataTypes.TEXT, allowNull: false },
  fecha_creacion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true }
  // publicacionId, usuarioId y comentarioPadreId se crean como claves foráneas desde relaciones
}, {
  tableName: 'comentarios',
  timestamps: false
});

module.exports = Comentario;
