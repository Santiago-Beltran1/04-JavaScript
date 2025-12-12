const sequelize = require('./db');
const { Usuario, Publicacion, Perfil, Like, Comentario, Seguidor, Mensaje, Grupo, MiembroGrupo, Historia, VistaHistoria } = require('./models');

async function syncDB() {
  try {
    await sequelize.sync({ force: true }); // fuerza creación de todas las tablas
    console.log("✅ Base de datos SQLite creada y tablas sincronizadas.");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error al crear la base de datos:", err);
    process.exit(1);
  }
}

syncDB();
