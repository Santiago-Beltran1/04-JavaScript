require("dotenv").config();
const express = require("express");
const { Usuario, Publicacion, Perfil, Like } = require("./models");
const path = require("path");

const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Ruta principal: dashboard
app.get("/", async (req, res) => {
  try {
    const totalUsuarios = await Usuario.count();
    const totalPublicaciones = await Publicacion.count();
    const totalLikes = await Like.count();

    // Lista de últimos usuarios
    const ultimosUsuarios = await Usuario.findAll({ limit: 5, order: [["fecha_registro", "DESC"]] });

    res.render("dashboard", { totalUsuarios, totalPublicaciones, totalLikes, ultimosUsuarios });
  } catch (err) {
    res.status(500).send("Error al cargar el dashboard: " + err.message);
  }
});

// Crear usuario de prueba vía formulario
app.post("/usuario", async (req, res) => {
  try {
    const { username, email } = req.body;
    await Usuario.create({ username, email });
    res.redirect("/");
  } catch (err) {
    res.status(500).send("Error al crear usuario: " + err.message);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));
