// models/MiembroGrupo.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const MiembroGrupo = sequelize.define('MiembroGrupo', {
  rol: { 
    type: DataTypes.ENUM('administrador','moderador','miembro'),
    defaultValue: 'miembro'
  },
  fecha_union: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  notificaciones_activas: { type: DataTypes.BOOLEAN, defaultValue: true }
  // grupoId, usuarioId por relaciones
}, {
  tableName: 'miembros_grupo',
  timestamps: false
});

module.exports = MiembroGrupo;
