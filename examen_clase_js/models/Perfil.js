// models/Perfil.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Perfil = sequelize.define('Perfil', {
  avatar: { type: DataTypes.STRING, allowNull: true },
  portada: { type: DataTypes.STRING, allowNull: true },
  genero: { type: DataTypes.STRING(20), allowNull: true },
  interes: { type: DataTypes.TEXT, allowNull: true },
  educacion: { type: DataTypes.TEXT, allowNull: true },
  trabajo: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'perfiles',
  timestamps: false
});

module.exports = Perfil;
