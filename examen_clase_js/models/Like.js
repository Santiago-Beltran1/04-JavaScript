// models/Like.js
const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Like = sequelize.define('Like', {
  tipo: { 
    type: DataTypes.ENUM('like','love','haha','wow','sad','angry'),
    defaultValue: 'like'
  },
  fecha_creacion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
  // publicacionId, usuarioId por relaciones
}, {
  tableName: 'likes',
  timestamps: false
});

module.exports = Like;
