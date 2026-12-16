import { copyFileSync, mkdirSync } from 'node:fs';
mkdirSync('public/sql', { recursive: true });
for (const ext of ['js', 'wasm'])
  copyFileSync(
    'node_modules/sql.js/dist/sql-wasm-browser.' + ext,
    'public/sql/sql-wasm-browser.' + ext,
  );
copyFileSync('node_modules/sql.js/LICENSE', 'public/sql/LICENSE.txt');
