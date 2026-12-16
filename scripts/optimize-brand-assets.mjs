import { readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve('public/assets/brand');
const categorySources = {
  pdf: 'document-merging-made-easy.png',
  image: 'camera-lens-frames-a-sunset-landscape.png',
  media: 'vibrant-podcast-studio-host.png',
  code: 'confident-coding-window-character.png',
  data: 'document-detective-magnifier.png',
  text: 'resume-success-illustration.png',
  design: 'accessible-color-design-assistant.png',
  calc: 'thinking-calculator-with-rising-charts.png',
  security: 'secure-on-device-processing.png',
  business: 'confident-invoice-mascot-at-the-shop-counter.png',
  social: 'smartphone-thumbnail-design-guide.png',
  files: 'friendly-box-shipping-guide.png',
};

for (const name of await readdir(root)) {
  if (!name.endsWith('.png')) continue;
  const input = path.join(root, name);
  const output = path.join(root, `${path.basename(name, '.png')}.webp`);
  await sharp(input)
    .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile(output);
}

const thumbs = path.resolve('public/assets/categories');
await (await import('node:fs/promises')).mkdir(thumbs, { recursive: true });
for (const [category, source] of Object.entries(categorySources)) {
  await sharp(path.join(root, source))
    .resize(540, 360, { fit: 'contain', background: '#f5f1e8' })
    .webp({ quality: 76, effort: 6 })
    .toFile(path.join(thumbs, `${category}.webp`));
}

console.log(`Optimized ${Object.keys(categorySources).length} category scenes and the brand art.`);
