// pdf_app/index.js
require('dotenv').config();
const readlineSync = require('readline-sync');
const path = require('path');
const nodemailer = require('nodemailer');
const { Usuario } = require('../models'); // Sequelize model
const { generarPDF } = require('./utils/pdf');

// Contraseña de terminal para enviar el PDF
const CONTRASENA = 'MiClaveSegura2025';

async function main() {
  try {
    // Pedir contraseña en terminal
    const input = readlineSync.question('Ingresa la contraseña para enviar el PDF: ');
    if (input !== CONTRASENA) {
      console.log('❌ Contraseña incorrecta. Saliendo...');
      return;
    }
    console.log('✅ Contraseña correcta. Preparando PDF...');

    // Obtener el primer usuario de la base
    const usuario = await Usuario.findOne();
    if (!usuario) {
      console.log('❌ No hay usuarios en la base.');
      return;
    }

    const outputPath = path.join(__dirname, 'dashboard_usuario.pdf');

    // Generar PDF con dashboard visual
    await generarPDF(usuario, outputPath);
    console.log('📄 PDF generado.');

    // Enviar correo
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.TEST_EMAIL_TO,
      subject: 'Dashboard de Usuario',
      text: 'Adjunto el PDF con el dashboard del usuario.',
      attachments: [
        { filename: 'dashboard_usuario.pdf', path: outputPath }
      ]
    });

    console.log('📩 PDF enviado correctamente.');
  } catch (err) {
    console.error('❌ Error:', err);
  }
}

main();
