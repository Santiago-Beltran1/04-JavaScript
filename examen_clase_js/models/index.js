// models/index.js
const sequelize = require('../db'); // si db.js está en la raíz del proyecto
// importar modelos (misma carpeta -> './Nombre')
const Usuario = require('./usuario');
const Perfil = require('./perfil');
const Publicacion = require('./publicacion');
const Comentario = require('./Comentario');
const Like = require('./Like');
const Seguidor = require('./Seguidor');
const Mensaje = require('./Mensaje');
const Grupo = require('./Grupo');
const MiembroGrupo = require('./MiembroGrupo');
const Historia = require('./Historia');
const VistaHistoria = require('./VistaHistoria');

/** Relaciones usuario <-> perfil **/
Perfil.belongsTo(Usuario, { foreignKey: 'usuarioId' });
Usuario.hasOne(Perfil, { foreignKey: 'usuarioId' });

/** Publicaciones **/
Publicacion.belongsTo(Usuario, { foreignKey: 'usuarioId' });
Usuario.hasMany(Publicacion, { foreignKey: 'usuarioId' });

/** Comentarios **/
Comentario.belongsTo(Publicacion, { foreignKey: 'publicacionId' });
Publicacion.hasMany(Comentario, { foreignKey: 'publicacionId' });

Comentario.belongsTo(Usuario, { foreignKey: 'usuarioId' });
Usuario.hasMany(Comentario, { foreignKey: 'usuarioId' });

Comentario.belongsTo(Comentario, { as: 'comentarioPadre', foreignKey: 'comentarioPadreId' });
Comentario.hasMany(Comentario, { as: 'respuestas', foreignKey: 'comentarioPadreId' });

/** Likes **/
Like.belongsTo(Publicacion, { foreignKey: 'publicacionId' });
Publicacion.hasMany(Like, { foreignKey: 'publicacionId' });

Like.belongsTo(Usuario, { foreignKey: 'usuarioId' });
Usuario.hasMany(Like, { foreignKey: 'usuarioId' });

/** Seguidores (relación usuario-usuario) **/
Seguidor.belongsTo(Usuario, { as: 'seguidor', foreignKey: 'seguidorId' });
Seguidor.belongsTo(Usuario, { as: 'seguido', foreignKey: 'seguidoId' });

Usuario.hasMany(Seguidor, { as: 'siguiendo', foreignKey: 'seguidorId' });
Usuario.hasMany(Seguidor, { as: 'seguidores', foreignKey: 'seguidoId' });

/** Mensajes **/
Mensaje.belongsTo(Usuario, { as: 'remitente', foreignKey: 'remitenteId' });
Mensaje.belongsTo(Usuario, { as: 'destinatario', foreignKey: 'destinatarioId' });

Usuario.hasMany(Mensaje, { as: 'mensajes_enviados', foreignKey: 'remitenteId' });
Usuario.hasMany(Mensaje, { as: 'mensajes_recibidos', foreignKey: 'destinatarioId' });

/** Grupos **/
Grupo.belongsTo(Usuario, { as: 'creador', foreignKey: 'creadorId' });
Usuario.hasMany(Grupo, { as: 'grupos_creados', foreignKey: 'creadorId' });

MiembroGrupo.belongsTo(Grupo, { foreignKey: 'grupoId' });
MiembroGrupo.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Grupo.hasMany(MiembroGrupo, { foreignKey: 'grupoId' });
Usuario.hasMany(MiembroGrupo, { foreignKey: 'usuarioId' });

/** Historias **/
Historia.belongsTo(Usuario, { foreignKey: 'usuarioId' });
Usuario.hasMany(Historia, { foreignKey: 'usuarioId' });

VistaHistoria.belongsTo(Historia, { foreignKey: 'historiaId' });
VistaHistoria.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Historia.hasMany(VistaHistoria, { foreignKey: 'historiaId' });
Usuario.hasMany(VistaHistoria, { foreignKey: 'usuarioId' });

module.exports = {
  sequelize,
  Usuario,
  Perfil,
  Publicacion,
  Comentario,
  Like,
  Seguidor,
  Mensaje,
  Grupo,
  MiembroGrupo,
  Historia,
  VistaHistoria
};
