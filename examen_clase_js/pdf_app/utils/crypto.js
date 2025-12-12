// pdf_app/utils/crypto.js
const fs = require("fs");
const crypto = require("crypto");

async function encriptarArchivo(inputPath, outputPath, password) {
    return new Promise((resolve, reject) => {
        // Generar key y iv a partir de la contraseña
        const key = crypto.createHash("sha256").update(password).digest();
        const iv = crypto.randomBytes(16); // 16 bytes para AES-256-CBC

        const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);

        const input = fs.createReadStream(inputPath);
        const output = fs.createWriteStream(outputPath);

        // Guardamos el IV al inicio del archivo para poder desencriptarlo luego
        output.write(iv);

        input.pipe(cipher).pipe(output);

        output.on("finish", resolve);
        output.on("error", reject);
    });
}

module.exports = { encriptarArchivo };
