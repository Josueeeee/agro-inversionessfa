import sharp from 'sharp';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f0e0a" stop-opacity="0.85"/>
      <stop offset="60%" stop-color="#0f0e0a" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#0f0e0a" stop-opacity="0.3"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="80" y="180" font-family="Georgia, serif" font-size="42" fill="#e8b441" letter-spacing="6">SAN FRANCISCO DEL VALLE · HONDURAS</text>
  <text x="80" y="320" font-family="Georgia, serif" font-size="108" font-weight="700" fill="#f7f6f2" letter-spacing="-3">Agro Inversiones</text>
  <text x="80" y="430" font-family="Georgia, serif" font-style="italic" font-size="96" fill="#e8b441" letter-spacing="-2">SFA</text>
  <text x="80" y="530" font-family="Arial, sans-serif" font-size="32" fill="#dfdbcf" font-weight="500">Productos · Maquinaria · Servicios de calidad</text>
  <rect x="80" y="560" width="120" height="3" fill="#e8b441"/>
</svg>`;

await sharp(join(root, 'public/og-image.jpg'))
  .resize(1200, 630, { fit: 'cover' })
  .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(join(root, 'public/og-image-final.jpg'));

console.log('OG image generated');
