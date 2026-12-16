import { randomUUID } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { MISC_FILES, OFFLINE_PAGE, SHELL_PAGES, renderServiceWorker } from './build-offline.mjs';
import { vendorManifest } from './lib/engines.mjs';

// Generate before Next collects public files. The managed server delivers HTML
// directly, so the worker caches webpack chunks as the browser requests them.
const { version, engines } = vendorManifest('public/vendor');
const template = readFileSync('src/sw/sw.js', 'utf8');
writeFileSync('public/sw.js', renderServiceWorker(template, {
  managed: true,
  build: randomUUID(),
  offline: OFFLINE_PAGE,
  shell: SHELL_PAGES,
  misc: MISC_FILES,
  vendor: { version, engines },
}));
