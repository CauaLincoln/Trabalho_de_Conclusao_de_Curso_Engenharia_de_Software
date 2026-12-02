const fs = require('fs');
const path = require('path');

const iconDir = path.join(__dirname, '..', 'public', 'icons');
if (!fs.existsSync(iconDir)) {
  fs.mkdirSync(iconDir, { recursive: true });
}

// Uma imagem PNG de 1x1 pixel vermelha válida em Base64
const base64Png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const buffer = Buffer.from(base64Png, 'base64');

fs.writeFileSync(path.join(iconDir, 'icon-192x192.png'), buffer);
fs.writeFileSync(path.join(iconDir, 'icon-512x512.png'), buffer);

console.log('Ícones PWA criados com sucesso!');
