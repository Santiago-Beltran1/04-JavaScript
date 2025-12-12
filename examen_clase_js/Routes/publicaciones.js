const express = require('express');
const router = express.Router();
const { Publicacion, Usuario } = require('../models');

// GET /api/publicaciones
router.get('/', async (req, res) => {
  const pubs = await Publicacion.findAll({ include: Usuario });
  res.json(pubs);
});

// POST /api/publicaciones
router.post('/', async (req, res) => {
  const p = await Publicacion.create(req.body);
  res.status(201).json(p);
});

module.exports = router;
