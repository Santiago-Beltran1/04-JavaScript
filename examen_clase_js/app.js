// app.js
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const { sequelize } = require('./models');
const usuariosRouter = require('./Routes/usuarios');
const publicacionesRouter = require('./Routes/publicaciones');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// rutas
app.use('/api/usuarios', usuariosRouter);
app.use('/api/publicaciones', publicacionesRouter);

// ping
app.get('/ping', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Conectado a la DB');
    // crea tablas si no existen (en producción usar migraciones)
    await sequelize.sync();
    app.listen(PORT, () => console.log(`Server en http://localhost:${PORT}`));
  } catch (err) {
    console.error('Error DB:', err);
  }
})();
