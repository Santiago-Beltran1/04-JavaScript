const express = require('express');
const router = express.Router();
const { Usuario } = require('../models');

// GET /api/usuarios
router.get('/', async (req, res) => {
  const users = await Usuario.findAll();
  res.json(users);
});

// GET /api/usuarios/:id
router.get('/:id', async (req, res) => {
  const u = await Usuario.findByPk(req.params.id);
  if(!u) return res.status(404).json({error:'No encontrado'});
  res.json(u);
});

// POST /api/usuarios
router.post('/', async (req, res) => {
  const nuevo = await Usuario.create(req.body);
  res.status(201).json(nuevo);
});

module.exports = router;
