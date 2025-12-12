// pdf_app/dashboard.js
const { Usuario } = require("../models"); // Asegúrate que la ruta de models sea correcta

async function obtenerDatosUsuario() {
    // Trae solo el primer usuario de la base de datos
    const usuario = await Usuario.findOne();
    if (!usuario) throw new Error("No hay usuarios en la base de datos");

    return {
        nombre: usuario.username,
        email: usuario.email || "No definido",
        fechaNacimiento: usuario.fecha_nacimiento || "No definido",
        ciudad: usuario.ciudad || "No definido",
        biografia: usuario.biografia || "No definida"
    };
}

module.exports = { obtenerDatosUsuario };
