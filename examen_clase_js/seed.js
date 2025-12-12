// seed.js
const { 
  sequelize, 
  Usuario, 
  Perfil, 
  Publicacion 
} = require('./models');

async function seed() {
  try {
    // Sincronizamos la DB (crea tablas si no existen)
    await sequelize.sync({ force: true });
    console.log('✅ Base de datos sincronizada');

    // Creamos un usuario
    const usuario = await Usuario.create({
      username: 'santiago',
      email: 'pedrazasantiago7w7@gmail.com',
      fecha_nacimiento: '2007-12-02',
      telefono: '123456789',
      pais: 'Colombia',
      ciudad: 'Bogotá',
      biografia: 'Desarrollador web fullstack',
      sitio_web: 'https://miweb.com',
      privado: false
    });

    // Creamos su perfil
    await Perfil.create({
      avatar: 'avatar.png',
      portada: 'portada.png',
      genero: 'Masculino',
      interes: 'Tecnología, Música',
      educacion: 'Tecnologo',
      trabajo: 'Desarrollador',
      usuarioId: usuario.id
    });

    // Creamos algunas publicaciones
    await Publicacion.bulkCreate([
      { contenido: 'Mi primera publicación', tipo: 'texto', visibilidad: 'publico', usuarioId: usuario.id },
      { contenido: 'Foto del proyecto', tipo: 'imagen', visibilidad: 'publico', usuarioId: usuario.id }
    ]);

    console.log('✅ Datos de prueba insertados correctamente');
    process.exit(0);

  } catch (err) {
    console.error('❌ Error al insertar datos:', err);
    process.exit(1);
  }
}

seed();
