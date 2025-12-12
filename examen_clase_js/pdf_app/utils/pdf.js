// pdf_app/utils/pdf.js
const PDFDocument = require('pdfkit');
const fs = require('fs');

async function generarPDF(usuario, outputPath) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50 });
      const stream = fs.createWriteStream(outputPath);
      doc.pipe(stream);

      doc.fontSize(20).text('📊 Dashboard del Usuario', { align: 'center' });
      doc.moveDown();

      // Datos del usuario
      const datos = {
        Username: usuario.username || 'N/A',
        Email: usuario.email || 'N/A',
        FechaNacimiento: usuario.fecha_nacimiento || 'N/A',
        Telefono: usuario.telefono || 'N/A',
        Pais: usuario.pais || 'N/A',
        Ciudad: usuario.ciudad || 'N/A'
      };

      // Información textual
      doc.fontSize(12).text('Información del usuario:', { underline: true });
      Object.entries(datos).forEach(([key, value]) => {
        doc.text(`${key}: ${value}`);
      });
      doc.moveDown();

      // Dashboard gráfico de ejemplo: barras con publicaciones, seguidores y siguiendo
      doc.fontSize(14).text('Estadísticas:', { underline: true });
      const stats = {
        Publicaciones: usuario.publicaciones || 0,
        Seguidores: usuario.seguidores || 0,
        Siguiendo: usuario.siguiendo || 0
      };

      let y = doc.y + 10;
      const anchoMax = 200;

      Object.entries(stats).forEach(([key, value]) => {
        doc.text(key, 50, y);
        doc.rect(150, y, value * 5, 20).fill('#4CAF50');
        doc.fillColor('black').text(value.toString(), 150 + value * 5 + 5, y + 5);
        y += 30;
      });

      doc.end();
      stream.on('finish', resolve);
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = { generarPDF };
