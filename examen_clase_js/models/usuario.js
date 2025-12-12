// models/Usuario.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Usuario = sequelize.define('Usuario', {
  username: { type: DataTypes.STRING, allowNull: false, unique: true },
  email: { type: DataTypes.STRING, allowNull: true },
  fecha_nacimiento: { type: DataTypes.DATEONLY, allowNull: true },
  telefono: { type: DataTypes.STRING(15), allowNull: true },
  pais: { type: DataTypes.STRING(50), allowNull: true },
  ciudad: { type: DataTypes.STRING(50), allowNull: true },
  biografia: { type: DataTypes.TEXT, allowNull: true },
  sitio_web: { type: DataTypes.STRING, allowNull: true },
  fecha_registro: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  ultima_conexion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  privado: { type: DataTypes.BOOLEAN, defaultValue: false }
}, {
  tableName: 'usuarios',
  timestamps: false
});

module.exports = Usuario;
